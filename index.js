const protobuf = require('protobufjs');
const acorn = require('acorn');
const walk = require('acorn-walk');
const fs = require('fs/promises');
const path = require('path');

const addPrefix = (lines, prefix) => lines.map((line) => prefix + line);
const unspecName = (name) => (name.endsWith('Spec') ? name.slice(0, -4) : name);
const unnestName = (name) => name.split('$').slice(-1)[0];
const getNesting = (name) => name.split('$').slice(0, -1).join('$');
const protoNameForModule = (moduleName) =>
   moduleName
      .replace(/^(WAWebProtobufs|WAWebProtobuf|WAProtobufs|WA)/, '')
      .replace(/\.pb$/, '');

const extractAllExpressions = (node) => {
   const expressions = [node];
   const exp = node.expression;
   if (exp) {
      expressions.push(exp);
   }
   if (node?.expression?.arguments?.length) {
      for (const arg of node.expression.arguments) {
         if (arg?.body?.body?.length) {
            for (const child of arg.body.body) {
               expressions.push(...extractAllExpressions(child));
            }
         }
      }
   }
   if (node?.body?.body?.length) {
      for (const child of node.body.body) {
         if (child.expression) {
            expressions.push(...extractAllExpressions(child.expression));
         }
      }
   }
   if (node.expression?.expressions?.length) {
      for (const child of node.expression.expressions) {
         expressions.push(...extractAllExpressions(child));
      }
   }
   return expressions;
};

async function fetchText(url, headers) {
   const response = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(60000),
   });
   if (!response.ok) {
      throw new Error(`GET ${url} failed with HTTP ${response.status}`);
   }
   return response.text();
}

async function findAppModules() {
   let version = process.env.WA_PROTO_VERSION;
   let bundle;

   if (process.env.WA_PROTO_BUNDLE_FILE) {
      bundle = await fs.readFile(process.env.WA_PROTO_BUNDLE_FILE, 'utf8');
      version = version || 'local';
      console.log(`Current version: ${version}`);
      console.info(
         'Reading source JS from local file:',
         process.env.WA_PROTO_BUNDLE_FILE
      );
   } else {
      const headers = {
         'User-Agent':
            'Mozilla/5.0 (X11; Linux x86_64; rv:100.0) Gecko/20100101 Firefox/100.0',
         'Sec-Fetch-Dest': 'script',
         'Sec-Fetch-Mode': 'no-cors',
         'Sec-Fetch-Site': 'same-origin',
         Referer: 'https://web.whatsapp.com/',
         Accept: '*/*',
         'Accept-Language': 'en-US,en;q=0.5',
      };
      const baseURL = 'https://web.whatsapp.com';
      const serviceWorker = await fetchText(`${baseURL}/sw.js`, headers);

      const versions = [
         ...serviceWorker.matchAll(/client_revision\\":([\d.]+),/g),
      ].map((match) => match[1]);
      if (!versions.length) {
         throw new Error('Unable to find client_revision in sw.js');
      }
      version = `2.3000.${versions[0]}`;
      console.log(`Current version: ${version}`);

      const scripts = serviceWorker
         .replaceAll('/*BTDS*/', '')
         .match(/(?<=importScripts\(["'])(.*?)(?=["']\);)/g);
      if (!scripts?.length) {
         throw new Error('Unable to find bootstrap script URL in sw.js');
      }
      const bootstrapURL = new URL(scripts[0].replaceAll('\\', '')).href;
      console.info('Found source JS URL:', bootstrapURL);
      bundle = await fetchText(bootstrapURL, headers);
   }

   const modules = acorn
      .parse(bundle, { ecmaVersion: 'latest' })
      .body.filter((module) =>
         extractAllExpressions(module).some(
            (expression) => expression?.left?.property?.name === 'internalSpec'
         )
      );
   if (!modules.length) {
      throw new Error('No protobuf modules found in the WhatsApp Web bundle');
   }
   return { version, modules };
}

function literalValue(node) {
   if (!node) return undefined;
   if (node.type === 'Literal') return String(node.value);
   if (
      node.type === 'UnaryExpression' &&
      (node.operator === '-' || node.operator === '+')
   ) {
      const value = literalValue(node.argument);
      return value === undefined ? undefined : `${node.operator}${value}`;
   }
   if (node.type === 'MemberExpression') {
      return node.property?.name ?? node.property?.value;
   }
   if (node.type === 'Identifier') return node.name;
   return undefined;
}

(async () => {
   const { version, modules } = await findAppModules();

   const modulesInfo = new Map();
   for (const module of modules) {
      const moduleName = module.expression.arguments[0].value;
      if (!modulesInfo.has(moduleName)) {
         modulesInfo.set(moduleName, {
            moduleName,
            protoName: protoNameForModule(moduleName),
            crossRefs: new Map(),
            identifiers: new Map(),
            aliasToIdent: new Map(),
            indentation: new Map(),
            externalProtos: new Set(),
            specNodes: [],
            defaultsNodes: [],
            aliasAssignments: [],
            assignments: [],
            enumAliases: new Map(),
         });
      }
   }

   // One walk per module collects cross references, assignments, enum values,
   // defaults and message specifications.
   for (const module of modules) {
      const moduleName = module.expression.arguments[0].value;
      const modInfo = modulesInfo.get(moduleName);

      walk.ancestor(module, {
         AssignmentExpression(node) {
            if (
               node.right?.type === 'CallExpression' &&
               node.right.arguments?.length === 1 &&
               node.right.arguments[0].type !== 'ObjectExpression' &&
               node.left?.type === 'Identifier' &&
               typeof node.right.arguments[0].value === 'string'
            ) {
               modInfo.crossRefs.set(
                  node.left.name,
                  node.right.arguments[0].value
               );
            }

            const left = node.left;
            if (left?.type !== 'MemberExpression') return;
            const propertyName = left.property?.name;
            if (!propertyName) return;
            if (propertyName === 'internalSpec') {
               if (node.right?.type === 'ObjectExpression') {
                  modInfo.specNodes.push(node);
               }
            } else if (propertyName === 'internalDefaults') {
               if (node.right?.type === 'ObjectExpression') {
                  modInfo.defaultsNodes.push(node);
               }
            } else if (propertyName !== 'name') {
               modInfo.assignments.push(left);
               modInfo.aliasAssignments.push(node);
            }
         },
         Property(node, ancestors) {
            const fatherNode = ancestors[ancestors.length - 3];
            const fatherFather = ancestors[ancestors.length - 4];
            if (
               fatherNode?.type === 'AssignmentExpression' &&
               fatherNode.left?.property?.name === 'internalSpec' &&
               fatherNode.right?.properties?.length
            ) {
               const values = fatherNode.right.properties.map((property) => ({
                  name: property.key.name ?? property.key.value,
                  id: property.value.value,
               }));
               modInfo.enumAliases.set(fatherNode.left.name, values);
            } else if (
               node.key?.name &&
               fatherNode?.arguments?.length > 0 &&
               fatherNode.arguments[0]?.properties
            ) {
               const values = fatherNode.arguments[0].properties.map(
                  (property) => ({
                     name: property.key.name ?? property.key.value,
                     id: property.value.value,
                  })
               );
               const nameAlias =
                  fatherFather?.left?.name || fatherFather?.id?.name;
               if (nameAlias) modInfo.enumAliases.set(nameAlias, values);
            }
         },
      });
   }

   // Build identifier and alias indexes for every module before resolving
   // references, so inline cross-module references can be checked directly.
   for (const modInfo of modulesInfo.values()) {
      for (const assignment of modInfo.assignments) {
         const key = unspecName(assignment.property.name);
         if (modInfo.identifiers.has(key)) continue;
         const indentation = getNesting(key);
         modInfo.identifiers.set(key, {
            name: key,
            defaults: new Map(),
         });
         if (!modInfo.indentation.has(key)) {
            modInfo.indentation.set(key, { indentation, members: new Set() });
         }
         if (indentation) {
            if (!modInfo.indentation.has(indentation)) {
               modInfo.indentation.set(indentation, {
                  indentation: getNesting(indentation),
                  members: new Set(),
               });
            }
            modInfo.indentation.get(indentation).members.add(key);
         }
      }

      for (const node of modInfo.aliasAssignments) {
         const ident = modInfo.identifiers.get(
            unspecName(node.left.property.name)
         );
         if (!ident || node.right?.type !== 'Identifier') continue;
         ident.alias = node.right.name;
         ident.enumValues = modInfo.enumAliases.get(ident.alias);
         if (!modInfo.aliasToIdent.has(ident.alias)) {
            modInfo.aliasToIdent.set(ident.alias, ident);
         }
      }

      for (const node of modInfo.defaultsNodes) {
         const ident = modInfo.aliasToIdent.get(node.left.object?.name);
         if (!ident) continue;
         for (const property of node.right.properties) {
            const field = property.key.name ?? property.key.value;
            const value = literalValue(property.value);
            if (field && value !== undefined) ident.defaults.set(field, value);
         }
      }
   }

   const resolveReference = (modInfo, node, context) => {
      while (node?.type === 'AssignmentExpression') node = node.right;
      if (node?.type === 'Identifier') {
         const ident = modInfo.aliasToIdent.get(node.name);
         if (!ident) {
            throw new Error(
               `Unable to find reference of alias '${node.name}' ${context}`
            );
         }
         return { name: ident.name, externalProto: null };
      }

      if (node?.type === 'MemberExpression') {
         const propertyName = node.property?.name ?? node.property?.value;
         if (!propertyName) {
            throw new Error(`Unable to resolve reference ${context}`);
         }
         const identName = unspecName(propertyName);
         let targetInfo = null;
         let object = node.object;
         while (object?.type === 'AssignmentExpression') object = object.right;

         if (
            object?.type === 'CallExpression' &&
            typeof object.arguments?.[0]?.value === 'string'
         ) {
            targetInfo = modulesInfo.get(object.arguments[0].value);
         } else if (object?.type === 'Identifier') {
            const targetModule = modInfo.crossRefs.get(object.name);
            if (targetModule && targetModule !== '$InternalEnum') {
               targetInfo = modulesInfo.get(targetModule);
            }
         }

         if (targetInfo?.identifiers.has(identName)) {
            return {
               name: identName,
               externalProto:
                  targetInfo.protoName === modInfo.protoName
                     ? null
                     : targetInfo.protoName,
            };
         }
         if (modInfo.identifiers.has(identName)) {
            return { name: identName, externalProto: null };
         }
         throw new Error(
            `Unable to find reference '${propertyName}' ${context}`
         );
      }

      throw new Error(`Unable to resolve reference ${context}`);
   };

   // Resolve message contents.
   for (const modInfo of modulesInfo.values()) {
      for (const node of modInfo.specNodes) {
         const targetIdent = modInfo.aliasToIdent.get(node.left.object?.name);
         if (!targetIdent) {
            throw new Error(
               `Found message specification for unknown identifier alias '${node.left.object?.name}' in ${modInfo.moduleName}`
            );
         }

         const constraints = [];
         let members = [];
         for (const property of node.right.properties) {
            const keyName =
               property.key.type === 'Identifier'
                  ? property.key.name
                  : property.key.value;
            const target = keyName.startsWith('__') ? constraints : members;
            target.push({ ...property, keyName });
         }

         members = members.map(({ keyName: name, value }) => {
            const elements = value.elements;
            const context = `from member '${name}' of message '${targetIdent.name}' in ${modInfo.moduleName}`;
            let type;
            let externalProto = null;
            let mapValue = null;
            const flags = [];
            const unwrapBinaryOr = (current) =>
               current.type === 'BinaryExpression' && current.operator === '|'
                  ? [
                       ...unwrapBinaryOr(current.left),
                       ...unwrapBinaryOr(current.right),
                    ]
                  : [current];

            for (const part of unwrapBinaryOr(elements[1])) {
               if (
                  part.type !== 'MemberExpression' ||
                  part.object?.type !== 'MemberExpression'
               ) {
                  continue;
               }
               if (part.object.property?.name === 'TYPES') {
                  type = part.property.name.toLowerCase();
               } else if (part.object.property?.name === 'FLAGS') {
                  flags.push(part.property.name.toLowerCase());
               }
            }

            if (!type) throw new Error(`Missing type ${context}`);

            if (type === 'map') {
               if (elements[2]?.type !== 'ArrayExpression') {
                  throw new Error(`Missing map element types ${context}`);
               }
               const [keyElement, valueElement] = elements[2].elements;
               const mapKey =
                  keyElement?.property?.name?.toLowerCase() ??
                  resolveReference(modInfo, keyElement, context).name;
               if (valueElement?.property?.name) {
                  mapValue = {
                     name: valueElement.property.name.toLowerCase(),
                     externalProto: null,
                  };
               } else {
                  mapValue = resolveReference(modInfo, valueElement, context);
               }
               if (mapValue.externalProto) {
                  modInfo.externalProtos.add(mapValue.externalProto);
               }
               type = `map<${mapKey}, ${mapValue.name}>`;
               externalProto = mapValue.externalProto;
            } else if (type === 'message' || type === 'enum') {
               const resolved = resolveReference(modInfo, elements[2], context);
               type = resolved.name;
               externalProto = resolved.externalProto;
               if (externalProto) modInfo.externalProtos.add(externalProto);
            }

            return {
               name,
               id: elements[0].value,
               type,
               externalProto,
               mapValue,
               flags,
               required: flags.includes('required'),
               defaultValue: targetIdent.defaults.get(name),
            };
         });

         for (const constraint of constraints) {
            if (constraint.keyName !== '__oneofs__') {
               throw new Error(
                  `Unsupported constraint '${constraint.keyName}' in message '${targetIdent.name}' in ${modInfo.moduleName}`
               );
            }
            if (constraint.value.type !== 'ObjectExpression') continue;
            const oneofs = constraint.value.properties.map((property) => ({
               name: property.key.name ?? property.key.value,
               type: '__oneof__',
               members: property.value.elements.map((element) => {
                  const index = members.findIndex(
                     (member) => member.name === element.value
                  );
                  if (index === -1) {
                     throw new Error(
                        `Oneof '${property.key.name}' references unknown member '${element.value}' in message '${targetIdent.name}'`
                     );
                  }
                  return members.splice(index, 1)[0];
               }),
            }));
            members.push(...oneofs);
         }

         targetIdent.members = members;
      }
   }

   const decodedProtoMap = new Map();

   for (const modInfo of modulesInfo.values()) {
      const spaceIndent = ' '.repeat(4);

      const stringifyEnum = (ident, overrideName = null) => [
         `enum ${overrideName || ident.displayName || ident.name} {`,
         ...addPrefix(
            ident.enumValues.map((value) => `${value.name} = ${value.id};`),
            spaceIndent
         ),
         '}',
      ];

      const qualifiedTypeName = (info, parentName) => {
         if (info.mapValue) {
            const valueName = qualifiedTypeName(
               {
                  type: info.mapValue.name,
                  externalProto: info.mapValue.externalProto,
               },
               parentName
            );
            return info.type.replace(/, [^>]+>$/, `, ${valueName}>`);
         }
         const indentation = getNesting(info.type);
         let typeName = unnestName(info.type);
         if (indentation && indentation !== parentName) {
            typeName = `${indentation.replaceAll('$', '.')}.${typeName}`;
         }
         if (info.externalProto) {
            typeName = `${info.externalProto}.${typeName}`;
         }
         return typeName;
      };

      const stringifyMember = (info, completeFlags, parentName) => {
         if (info.type === '__oneof__') {
            return [
               `oneof ${info.name} {`,
               ...addPrefix(
                  info.members.flatMap((member) =>
                     stringifyMember(member, false, undefined)
                  ),
                  spaceIndent
               ),
               '}',
            ];
         }

         const flags = info.flags.filter(
            (flag) => flag !== 'packed' && flag !== 'required'
         );
         const packed = info.flags.includes('packed') ? ' [packed=true]' : '';
         if (
            completeFlags &&
            flags.length === 0 &&
            !info.type.startsWith('map<')
         ) {
            flags.push('optional');
         }
         const comments = [];
         if (info.required) comments.push('required');
         if (info.defaultValue !== undefined) {
            comments.push(`default: ${info.defaultValue}`);
         }
         const comment = comments.length ? ` // ${comments.join('; ')}` : '';
         const label = flags.length ? `${flags.join(' ')} ` : '';
         return [
            `${label}${qualifiedTypeName(info, parentName)} ${info.name} = ${info.id}${packed};${comment}`,
         ];
      };

      const getEntity = (ident) => {
         if (ident.members) return stringifyMessage(ident);
         if (ident.enumValues?.length) return stringifyEnum(ident);
         return [`// Unknown entity ${ident.name}`];
      };

      const stringifyMessage = (ident) => {
         const result = [
            `message ${ident.displayName || ident.name} {`,
            ...addPrefix(
               ident.members.flatMap((member) =>
                  stringifyMember(member, true, ident.name)
               ),
               spaceIndent
            ),
         ];
         const nested = modInfo.indentation.get(ident.name)?.members;
         if (nested?.size) {
            for (const memberName of [...nested].sort()) {
               const entity = modInfo.identifiers.get(memberName);
               if (!entity) {
                  throw new Error(
                     `Missing nested entity '${memberName}' in ${modInfo.moduleName}`
                  );
               }
               result.push(
                  ...addPrefix(
                     getEntity({
                        ...entity,
                        displayName: entity.name.slice(ident.name.length + 1),
                     }),
                     spaceIndent
                  )
               );
            }
         }
         result.push('}');
         return result;
      };

      if (!decodedProtoMap.has(modInfo.protoName)) {
         decodedProtoMap.set(modInfo.protoName, {
            entries: new Map(),
            externalProtos: new Set(),
         });
      }
      const decoded = decodedProtoMap.get(modInfo.protoName);
      for (const externalProto of modInfo.externalProtos) {
         if (externalProto !== modInfo.protoName) {
            decoded.externalProtos.add(externalProto);
         }
      }

      for (const ident of [...modInfo.identifiers.values()].reverse()) {
         if (getNesting(ident.name)) continue;
         const content = getEntity(ident).join('\n');
         const score =
            (ident.members?.length || 0) + (ident.enumValues?.length || 0);
         const existing = decoded.entries.get(ident.name);
         if (!existing || score > existing.score) {
            decoded.entries.set(ident.name, { content, score });
         }
      }
   }

   const protoFiles = new Map();
   for (const [protoName, decoded] of decodedProtoMap) {
      const imports = [...decoded.externalProtos]
         .sort()
         .map((proto) => `import "../${proto}/${proto}.proto";`)
         .join('\n');
      const contents = [...decoded.entries.values()].map(
         (entry) => entry.content
      );
      protoFiles.set(
         protoName,
         `syntax = "proto3";\npackage ${protoName};\n\n${
            imports ? `${imports}\n\n` : ''
         }${contents.join('\n\n')}\n`
      );
   }

   // Validate every generated file together before replacing proto/.
   const root = new protobuf.Root();
   for (const [protoName, content] of protoFiles) {
      protobuf.parse(content, root, { keepCase: true });
      if (!root.lookup(protoName)) {
         throw new Error(`Generated package '${protoName}' was not parsed`);
      }
   }
   root.resolveAll();

   const protoDir = path.resolve(__dirname, 'proto');
   await fs.rm(protoDir, { recursive: true, force: true });
   await fs.mkdir(protoDir, { recursive: true });

   for (const [protoName, content] of protoFiles) {
      const dir = path.join(protoDir, protoName);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, `${protoName}.proto`), content);
   }

   const index = [...protoFiles.keys()]
      .sort()
      .map(
         (protoName) =>
            `exports.${protoName} = require('./${protoName}/${protoName}').${protoName};`
      )
      .join('\n');
   await fs.writeFile(path.join(protoDir, 'index.js'), `${index}\n`);
   if (version !== 'local') {
      await fs.writeFile(path.join(protoDir, '.version'), `${version}\n`);
   }

   console.log('Proto files generated successfully');
})().catch((error) => {
   console.error(error);
   process.exit(1);
});
