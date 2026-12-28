const { execFile } = require('child_process');
const path = require('path');
const fs = require('fs');
const protobuf = require('protobufjs');

const PROTO_DIR = path.resolve(__dirname, 'proto');
const PBJS = require.resolve('protobufjs-cli/bin/pbjs');

function getProtoFiles(dir) {
   return fs
      .readdirSync(dir, { withFileTypes: true })
      .flatMap((file) => {
         const filePath = path.join(dir, file.name);
         return file.isDirectory() ? getProtoFiles(filePath) : filePath;
      })
      .filter((file) => file.endsWith('.proto'))
      .sort();
}

function runPbjs(file) {
   return new Promise((resolve, reject) => {
      const outputJS = file.replace(/\.proto$/, '.js');
      execFile(
         process.execPath,
         [PBJS, '-t', 'static-module', '-w', 'commonjs', '-o', outputJS, file],
         { maxBuffer: 16 * 1024 * 1024 },
         (error, stdout, stderr) => {
            if (error) {
               reject(
                  new Error(
                     `pbjs failed for ${file}\n${stdout || ''}${stderr || ''}`
                  )
               );
               return;
            }
            resolve();
         }
      );
   });
}

(async () => {
   const protoFiles = getProtoFiles(PROTO_DIR);
   if (!protoFiles.length) {
      throw new Error('No .proto files found in the proto directory.');
   }
   console.log(`Found ${protoFiles.length} proto files.`);

   const root = protobuf.loadSync(protoFiles);
   root.resolveAll();
   console.log('All proto files resolve successfully.');

   let next = 0;
   const workers = Array.from(
      { length: Math.min(4, protoFiles.length) },
      async () => {
         while (next < protoFiles.length) {
            const file = protoFiles[next++];
            console.log(`Generating JS for ${path.basename(file)}...`);
            await runPbjs(file);
         }
      }
   );
   await Promise.all(workers);

   const index = protoFiles
      .map((file) => path.basename(file, '.proto'))
      .sort()
      .map(
         (protoName) =>
            `exports.${protoName} = require('./${protoName}/${protoName}').${protoName};`
      )
      .join('\n');
   fs.writeFileSync(path.join(PROTO_DIR, 'index.js'), `${index}\n`);

   console.log('DONE.');
})().catch((error) => {
   console.error(error);
   process.exit(1);
});
