/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
var $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error, $RangeError = $util.global.RangeError, $TypeError = $util.global.TypeError, $String = $util.global.String, $parseInt = $util.global.parseInt, $BigInt = $util.global.BigInt, $Number = $util.global.Number, $Boolean = $util.global.Boolean, $Array = $util.global.Array;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.DeviceCapabilities = (function() {

    /**
     * Namespace DeviceCapabilities.
     * @exports DeviceCapabilities
     * @namespace
     */
    var DeviceCapabilities = {};

    DeviceCapabilities.DeviceCapabilities = (function() {

        /**
         * Properties of a DeviceCapabilities.
         * @typedef {Object} DeviceCapabilities.DeviceCapabilities.$Properties
         * @property {DeviceCapabilities.DeviceCapabilities.ChatLockSupportLevel|null} [chatLockSupportLevel] DeviceCapabilities chatLockSupportLevel
         * @property {DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties|null} [lidMigration] DeviceCapabilities lidMigration
         * @property {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties|null} [businessBroadcast] DeviceCapabilities businessBroadcast
         * @property {DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties|null} [userHasAvatar] DeviceCapabilities userHasAvatar
         * @property {DeviceCapabilities.DeviceCapabilities.MemberNameTagPrimarySupport|null} [memberNameTagPrimarySupport] DeviceCapabilities memberNameTagPrimarySupport
         * @property {DeviceCapabilities.DeviceCapabilities.AiThread.$Properties|null} [aiThread] DeviceCapabilities aiThread
         * @property {DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties|null} [aiFbidMigration] DeviceCapabilities aiFbidMigration
         * @property {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties|null} [bizAiSettingsSync] DeviceCapabilities bizAiSettingsSync
         * @property {DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties|null} [contactRefresh] DeviceCapabilities contactRefresh
         * @property {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties|null} [reverseHistorySync] DeviceCapabilities reverseHistorySync
         * @property {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties|null} [newsletterChatsMigration] DeviceCapabilities newsletterChatsMigration
         * @property {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties|null} [hostWriteMutationSupport] DeviceCapabilities hostWriteMutationSupport
         * @property {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties|null} [bizAiWebOnboarding] DeviceCapabilities bizAiWebOnboarding
         * @property {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties|null} [phoneNumberSharing] DeviceCapabilities phoneNumberSharing
         * @property {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties|null} [recentConversationsOnDemand] DeviceCapabilities recentConversationsOnDemand
         * @property {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties|null} [aiMuseJarvisGzip] DeviceCapabilities aiMuseJarvisGzip
         * @property {DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties|null} [draftSync] DeviceCapabilities draftSync
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a DeviceCapabilities.
         * @memberof DeviceCapabilities
         * @interface IDeviceCapabilities
         * @augments DeviceCapabilities.DeviceCapabilities.$Properties
         * @deprecated Use DeviceCapabilities.DeviceCapabilities.$Properties instead.
         */

        /**
         * Shape of a DeviceCapabilities.
         * @typedef {DeviceCapabilities.DeviceCapabilities.$Properties} DeviceCapabilities.DeviceCapabilities.$Shape
         */

        /**
         * Constructs a new DeviceCapabilities.
         * @memberof DeviceCapabilities
         * @classdesc Represents a DeviceCapabilities.
         * @constructor
         * @param {DeviceCapabilities.DeviceCapabilities.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var DeviceCapabilities = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * DeviceCapabilities chatLockSupportLevel.
         * @member {DeviceCapabilities.DeviceCapabilities.ChatLockSupportLevel|null|undefined} chatLockSupportLevel
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.chatLockSupportLevel = null;

        /**
         * DeviceCapabilities lidMigration.
         * @member {DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties|null|undefined} lidMigration
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.lidMigration = null;

        /**
         * DeviceCapabilities businessBroadcast.
         * @member {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties|null|undefined} businessBroadcast
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.businessBroadcast = null;

        /**
         * DeviceCapabilities userHasAvatar.
         * @member {DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties|null|undefined} userHasAvatar
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.userHasAvatar = null;

        /**
         * DeviceCapabilities memberNameTagPrimarySupport.
         * @member {DeviceCapabilities.DeviceCapabilities.MemberNameTagPrimarySupport|null|undefined} memberNameTagPrimarySupport
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.memberNameTagPrimarySupport = null;

        /**
         * DeviceCapabilities aiThread.
         * @member {DeviceCapabilities.DeviceCapabilities.AiThread.$Properties|null|undefined} aiThread
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.aiThread = null;

        /**
         * DeviceCapabilities aiFbidMigration.
         * @member {DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties|null|undefined} aiFbidMigration
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.aiFbidMigration = null;

        /**
         * DeviceCapabilities bizAiSettingsSync.
         * @member {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties|null|undefined} bizAiSettingsSync
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.bizAiSettingsSync = null;

        /**
         * DeviceCapabilities contactRefresh.
         * @member {DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties|null|undefined} contactRefresh
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.contactRefresh = null;

        /**
         * DeviceCapabilities reverseHistorySync.
         * @member {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties|null|undefined} reverseHistorySync
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.reverseHistorySync = null;

        /**
         * DeviceCapabilities newsletterChatsMigration.
         * @member {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties|null|undefined} newsletterChatsMigration
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.newsletterChatsMigration = null;

        /**
         * DeviceCapabilities hostWriteMutationSupport.
         * @member {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties|null|undefined} hostWriteMutationSupport
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.hostWriteMutationSupport = null;

        /**
         * DeviceCapabilities bizAiWebOnboarding.
         * @member {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties|null|undefined} bizAiWebOnboarding
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.bizAiWebOnboarding = null;

        /**
         * DeviceCapabilities phoneNumberSharing.
         * @member {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties|null|undefined} phoneNumberSharing
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.phoneNumberSharing = null;

        /**
         * DeviceCapabilities recentConversationsOnDemand.
         * @member {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties|null|undefined} recentConversationsOnDemand
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.recentConversationsOnDemand = null;

        /**
         * DeviceCapabilities aiMuseJarvisGzip.
         * @member {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties|null|undefined} aiMuseJarvisGzip
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.aiMuseJarvisGzip = null;

        /**
         * DeviceCapabilities draftSync.
         * @member {DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties|null|undefined} draftSync
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         */
        DeviceCapabilities.prototype.draftSync = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_chatLockSupportLevel", {
            get: $util.oneOfGetter($oneOfFields = ["chatLockSupportLevel"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_lidMigration", {
            get: $util.oneOfGetter($oneOfFields = ["lidMigration"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_businessBroadcast", {
            get: $util.oneOfGetter($oneOfFields = ["businessBroadcast"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_userHasAvatar", {
            get: $util.oneOfGetter($oneOfFields = ["userHasAvatar"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_memberNameTagPrimarySupport", {
            get: $util.oneOfGetter($oneOfFields = ["memberNameTagPrimarySupport"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_aiThread", {
            get: $util.oneOfGetter($oneOfFields = ["aiThread"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_aiFbidMigration", {
            get: $util.oneOfGetter($oneOfFields = ["aiFbidMigration"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_bizAiSettingsSync", {
            get: $util.oneOfGetter($oneOfFields = ["bizAiSettingsSync"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_contactRefresh", {
            get: $util.oneOfGetter($oneOfFields = ["contactRefresh"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_reverseHistorySync", {
            get: $util.oneOfGetter($oneOfFields = ["reverseHistorySync"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_newsletterChatsMigration", {
            get: $util.oneOfGetter($oneOfFields = ["newsletterChatsMigration"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_hostWriteMutationSupport", {
            get: $util.oneOfGetter($oneOfFields = ["hostWriteMutationSupport"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_bizAiWebOnboarding", {
            get: $util.oneOfGetter($oneOfFields = ["bizAiWebOnboarding"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_phoneNumberSharing", {
            get: $util.oneOfGetter($oneOfFields = ["phoneNumberSharing"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_recentConversationsOnDemand", {
            get: $util.oneOfGetter($oneOfFields = ["recentConversationsOnDemand"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_aiMuseJarvisGzip", {
            get: $util.oneOfGetter($oneOfFields = ["aiMuseJarvisGzip"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(DeviceCapabilities.prototype, "_draftSync", {
            get: $util.oneOfGetter($oneOfFields = ["draftSync"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new DeviceCapabilities instance using the specified properties.
         * @function create
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @static
         * @param {DeviceCapabilities.DeviceCapabilities.$Properties=} [properties] Properties to set
         * @returns {DeviceCapabilities.DeviceCapabilities} DeviceCapabilities instance
         * @type {{
         *   (properties: DeviceCapabilities.DeviceCapabilities.$Shape): DeviceCapabilities.DeviceCapabilities & DeviceCapabilities.DeviceCapabilities.$Shape;
         *   (properties?: DeviceCapabilities.DeviceCapabilities.$Properties): DeviceCapabilities.DeviceCapabilities;
         * }}
         */
        DeviceCapabilities.create = function(properties) {
            return new DeviceCapabilities(properties);
        };

        /**
         * Encodes the specified DeviceCapabilities message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.verify|verify} messages.
         * @function encode
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @static
         * @param {DeviceCapabilities.DeviceCapabilities.$Properties} message DeviceCapabilities message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DeviceCapabilities.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.chatLockSupportLevel != null && $Object.hasOwnProperty.call(message, "chatLockSupportLevel"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.chatLockSupportLevel);
            if (message.lidMigration != null && $Object.hasOwnProperty.call(message, "lidMigration"))
                $root.DeviceCapabilities.DeviceCapabilities.LIDMigration.encode(message.lidMigration, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
            if (message.businessBroadcast != null && $Object.hasOwnProperty.call(message, "businessBroadcast"))
                $root.DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.encode(message.businessBroadcast, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
            if (message.userHasAvatar != null && $Object.hasOwnProperty.call(message, "userHasAvatar"))
                $root.DeviceCapabilities.DeviceCapabilities.UserHasAvatar.encode(message.userHasAvatar, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
            if (message.memberNameTagPrimarySupport != null && $Object.hasOwnProperty.call(message, "memberNameTagPrimarySupport"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.memberNameTagPrimarySupport);
            if (message.aiThread != null && $Object.hasOwnProperty.call(message, "aiThread"))
                $root.DeviceCapabilities.DeviceCapabilities.AiThread.encode(message.aiThread, writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
            if (message.aiFbidMigration != null && $Object.hasOwnProperty.call(message, "aiFbidMigration"))
                $root.DeviceCapabilities.DeviceCapabilities.AiFbidMigration.encode(message.aiFbidMigration, writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
            if (message.bizAiSettingsSync != null && $Object.hasOwnProperty.call(message, "bizAiSettingsSync"))
                $root.DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.encode(message.bizAiSettingsSync, writer.uint32(/* id 8, wireType 2 =*/66).fork(), _depth + 1).ldelim();
            if (message.contactRefresh != null && $Object.hasOwnProperty.call(message, "contactRefresh"))
                $root.DeviceCapabilities.DeviceCapabilities.ContactRefresh.encode(message.contactRefresh, writer.uint32(/* id 9, wireType 2 =*/74).fork(), _depth + 1).ldelim();
            if (message.reverseHistorySync != null && $Object.hasOwnProperty.call(message, "reverseHistorySync"))
                $root.DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.encode(message.reverseHistorySync, writer.uint32(/* id 10, wireType 2 =*/82).fork(), _depth + 1).ldelim();
            if (message.newsletterChatsMigration != null && $Object.hasOwnProperty.call(message, "newsletterChatsMigration"))
                $root.DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.encode(message.newsletterChatsMigration, writer.uint32(/* id 11, wireType 2 =*/90).fork(), _depth + 1).ldelim();
            if (message.hostWriteMutationSupport != null && $Object.hasOwnProperty.call(message, "hostWriteMutationSupport"))
                $root.DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.encode(message.hostWriteMutationSupport, writer.uint32(/* id 12, wireType 2 =*/98).fork(), _depth + 1).ldelim();
            if (message.bizAiWebOnboarding != null && $Object.hasOwnProperty.call(message, "bizAiWebOnboarding"))
                $root.DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.encode(message.bizAiWebOnboarding, writer.uint32(/* id 13, wireType 2 =*/106).fork(), _depth + 1).ldelim();
            if (message.phoneNumberSharing != null && $Object.hasOwnProperty.call(message, "phoneNumberSharing"))
                $root.DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.encode(message.phoneNumberSharing, writer.uint32(/* id 14, wireType 2 =*/114).fork(), _depth + 1).ldelim();
            if (message.recentConversationsOnDemand != null && $Object.hasOwnProperty.call(message, "recentConversationsOnDemand"))
                $root.DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.encode(message.recentConversationsOnDemand, writer.uint32(/* id 15, wireType 2 =*/122).fork(), _depth + 1).ldelim();
            if (message.aiMuseJarvisGzip != null && $Object.hasOwnProperty.call(message, "aiMuseJarvisGzip"))
                $root.DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.encode(message.aiMuseJarvisGzip, writer.uint32(/* id 16, wireType 2 =*/130).fork(), _depth + 1).ldelim();
            if (message.draftSync != null && $Object.hasOwnProperty.call(message, "draftSync"))
                $root.DeviceCapabilities.DeviceCapabilities.DraftSync.encode(message.draftSync, writer.uint32(/* id 17, wireType 2 =*/138).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified DeviceCapabilities message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.verify|verify} messages.
         * @function encodeDelimited
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @static
         * @param {DeviceCapabilities.DeviceCapabilities.$Properties} message DeviceCapabilities message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DeviceCapabilities.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a DeviceCapabilities message from the specified reader or buffer.
         * @function decode
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {DeviceCapabilities.DeviceCapabilities & DeviceCapabilities.DeviceCapabilities.$Shape} DeviceCapabilities
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DeviceCapabilities.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.DeviceCapabilities.DeviceCapabilities();
            while (reader.pos < end) {
                var start = reader.pos;
                var tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                var wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        message.chatLockSupportLevel = reader.int32();
                        message._chatLockSupportLevel = "chatLockSupportLevel";
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        message.lidMigration = $root.DeviceCapabilities.DeviceCapabilities.LIDMigration.decode(reader, reader.size(), $undefined, _depth + 1, message.lidMigration);
                        message._lidMigration = "lidMigration";
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.businessBroadcast = $root.DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.decode(reader, reader.size(), $undefined, _depth + 1, message.businessBroadcast);
                        message._businessBroadcast = "businessBroadcast";
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        message.userHasAvatar = $root.DeviceCapabilities.DeviceCapabilities.UserHasAvatar.decode(reader, reader.size(), $undefined, _depth + 1, message.userHasAvatar);
                        message._userHasAvatar = "userHasAvatar";
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        message.memberNameTagPrimarySupport = reader.int32();
                        message._memberNameTagPrimarySupport = "memberNameTagPrimarySupport";
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        message.aiThread = $root.DeviceCapabilities.DeviceCapabilities.AiThread.decode(reader, reader.size(), $undefined, _depth + 1, message.aiThread);
                        message._aiThread = "aiThread";
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        message.aiFbidMigration = $root.DeviceCapabilities.DeviceCapabilities.AiFbidMigration.decode(reader, reader.size(), $undefined, _depth + 1, message.aiFbidMigration);
                        message._aiFbidMigration = "aiFbidMigration";
                        continue;
                    }
                case 8: {
                        if (wireType !== 2)
                            break;
                        message.bizAiSettingsSync = $root.DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.decode(reader, reader.size(), $undefined, _depth + 1, message.bizAiSettingsSync);
                        message._bizAiSettingsSync = "bizAiSettingsSync";
                        continue;
                    }
                case 9: {
                        if (wireType !== 2)
                            break;
                        message.contactRefresh = $root.DeviceCapabilities.DeviceCapabilities.ContactRefresh.decode(reader, reader.size(), $undefined, _depth + 1, message.contactRefresh);
                        message._contactRefresh = "contactRefresh";
                        continue;
                    }
                case 10: {
                        if (wireType !== 2)
                            break;
                        message.reverseHistorySync = $root.DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.decode(reader, reader.size(), $undefined, _depth + 1, message.reverseHistorySync);
                        message._reverseHistorySync = "reverseHistorySync";
                        continue;
                    }
                case 11: {
                        if (wireType !== 2)
                            break;
                        message.newsletterChatsMigration = $root.DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.decode(reader, reader.size(), $undefined, _depth + 1, message.newsletterChatsMigration);
                        message._newsletterChatsMigration = "newsletterChatsMigration";
                        continue;
                    }
                case 12: {
                        if (wireType !== 2)
                            break;
                        message.hostWriteMutationSupport = $root.DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.decode(reader, reader.size(), $undefined, _depth + 1, message.hostWriteMutationSupport);
                        message._hostWriteMutationSupport = "hostWriteMutationSupport";
                        continue;
                    }
                case 13: {
                        if (wireType !== 2)
                            break;
                        message.bizAiWebOnboarding = $root.DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.decode(reader, reader.size(), $undefined, _depth + 1, message.bizAiWebOnboarding);
                        message._bizAiWebOnboarding = "bizAiWebOnboarding";
                        continue;
                    }
                case 14: {
                        if (wireType !== 2)
                            break;
                        message.phoneNumberSharing = $root.DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.decode(reader, reader.size(), $undefined, _depth + 1, message.phoneNumberSharing);
                        message._phoneNumberSharing = "phoneNumberSharing";
                        continue;
                    }
                case 15: {
                        if (wireType !== 2)
                            break;
                        message.recentConversationsOnDemand = $root.DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.decode(reader, reader.size(), $undefined, _depth + 1, message.recentConversationsOnDemand);
                        message._recentConversationsOnDemand = "recentConversationsOnDemand";
                        continue;
                    }
                case 16: {
                        if (wireType !== 2)
                            break;
                        message.aiMuseJarvisGzip = $root.DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.decode(reader, reader.size(), $undefined, _depth + 1, message.aiMuseJarvisGzip);
                        message._aiMuseJarvisGzip = "aiMuseJarvisGzip";
                        continue;
                    }
                case 17: {
                        if (wireType !== 2)
                            break;
                        message.draftSync = $root.DeviceCapabilities.DeviceCapabilities.DraftSync.decode(reader, reader.size(), $undefined, _depth + 1, message.draftSync);
                        message._draftSync = "draftSync";
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a DeviceCapabilities message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {DeviceCapabilities.DeviceCapabilities & DeviceCapabilities.DeviceCapabilities.$Shape} DeviceCapabilities
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DeviceCapabilities.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a DeviceCapabilities message.
         * @function verify
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DeviceCapabilities.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            var properties = {};
            if (message.chatLockSupportLevel != null && $Object.hasOwnProperty.call(message, "chatLockSupportLevel")) {
                properties._chatLockSupportLevel = 1;
                if (typeof message.chatLockSupportLevel !== "number" || (message.chatLockSupportLevel | 0) !== message.chatLockSupportLevel)
                    return "chatLockSupportLevel: enum value expected";
            }
            if (message.lidMigration != null && $Object.hasOwnProperty.call(message, "lidMigration")) {
                properties._lidMigration = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.LIDMigration.verify(message.lidMigration, _depth + 1);
                    if (error)
                        return "lidMigration." + error;
                }
            }
            if (message.businessBroadcast != null && $Object.hasOwnProperty.call(message, "businessBroadcast")) {
                properties._businessBroadcast = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.verify(message.businessBroadcast, _depth + 1);
                    if (error)
                        return "businessBroadcast." + error;
                }
            }
            if (message.userHasAvatar != null && $Object.hasOwnProperty.call(message, "userHasAvatar")) {
                properties._userHasAvatar = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.UserHasAvatar.verify(message.userHasAvatar, _depth + 1);
                    if (error)
                        return "userHasAvatar." + error;
                }
            }
            if (message.memberNameTagPrimarySupport != null && $Object.hasOwnProperty.call(message, "memberNameTagPrimarySupport")) {
                properties._memberNameTagPrimarySupport = 1;
                if (typeof message.memberNameTagPrimarySupport !== "number" || (message.memberNameTagPrimarySupport | 0) !== message.memberNameTagPrimarySupport)
                    return "memberNameTagPrimarySupport: enum value expected";
            }
            if (message.aiThread != null && $Object.hasOwnProperty.call(message, "aiThread")) {
                properties._aiThread = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.AiThread.verify(message.aiThread, _depth + 1);
                    if (error)
                        return "aiThread." + error;
                }
            }
            if (message.aiFbidMigration != null && $Object.hasOwnProperty.call(message, "aiFbidMigration")) {
                properties._aiFbidMigration = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.AiFbidMigration.verify(message.aiFbidMigration, _depth + 1);
                    if (error)
                        return "aiFbidMigration." + error;
                }
            }
            if (message.bizAiSettingsSync != null && $Object.hasOwnProperty.call(message, "bizAiSettingsSync")) {
                properties._bizAiSettingsSync = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.verify(message.bizAiSettingsSync, _depth + 1);
                    if (error)
                        return "bizAiSettingsSync." + error;
                }
            }
            if (message.contactRefresh != null && $Object.hasOwnProperty.call(message, "contactRefresh")) {
                properties._contactRefresh = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.ContactRefresh.verify(message.contactRefresh, _depth + 1);
                    if (error)
                        return "contactRefresh." + error;
                }
            }
            if (message.reverseHistorySync != null && $Object.hasOwnProperty.call(message, "reverseHistorySync")) {
                properties._reverseHistorySync = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.verify(message.reverseHistorySync, _depth + 1);
                    if (error)
                        return "reverseHistorySync." + error;
                }
            }
            if (message.newsletterChatsMigration != null && $Object.hasOwnProperty.call(message, "newsletterChatsMigration")) {
                properties._newsletterChatsMigration = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.verify(message.newsletterChatsMigration, _depth + 1);
                    if (error)
                        return "newsletterChatsMigration." + error;
                }
            }
            if (message.hostWriteMutationSupport != null && $Object.hasOwnProperty.call(message, "hostWriteMutationSupport")) {
                properties._hostWriteMutationSupport = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.verify(message.hostWriteMutationSupport, _depth + 1);
                    if (error)
                        return "hostWriteMutationSupport." + error;
                }
            }
            if (message.bizAiWebOnboarding != null && $Object.hasOwnProperty.call(message, "bizAiWebOnboarding")) {
                properties._bizAiWebOnboarding = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.verify(message.bizAiWebOnboarding, _depth + 1);
                    if (error)
                        return "bizAiWebOnboarding." + error;
                }
            }
            if (message.phoneNumberSharing != null && $Object.hasOwnProperty.call(message, "phoneNumberSharing")) {
                properties._phoneNumberSharing = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.verify(message.phoneNumberSharing, _depth + 1);
                    if (error)
                        return "phoneNumberSharing." + error;
                }
            }
            if (message.recentConversationsOnDemand != null && $Object.hasOwnProperty.call(message, "recentConversationsOnDemand")) {
                properties._recentConversationsOnDemand = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.verify(message.recentConversationsOnDemand, _depth + 1);
                    if (error)
                        return "recentConversationsOnDemand." + error;
                }
            }
            if (message.aiMuseJarvisGzip != null && $Object.hasOwnProperty.call(message, "aiMuseJarvisGzip")) {
                properties._aiMuseJarvisGzip = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.verify(message.aiMuseJarvisGzip, _depth + 1);
                    if (error)
                        return "aiMuseJarvisGzip." + error;
                }
            }
            if (message.draftSync != null && $Object.hasOwnProperty.call(message, "draftSync")) {
                properties._draftSync = 1;
                {
                    var error = $root.DeviceCapabilities.DeviceCapabilities.DraftSync.verify(message.draftSync, _depth + 1);
                    if (error)
                        return "draftSync." + error;
                }
            }
            return null;
        };

        /**
         * Creates a DeviceCapabilities message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {DeviceCapabilities.DeviceCapabilities} DeviceCapabilities
         */
        DeviceCapabilities.fromObject = function (object, _depth) {
            if (object instanceof $root.DeviceCapabilities.DeviceCapabilities)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".DeviceCapabilities.DeviceCapabilities: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.DeviceCapabilities.DeviceCapabilities();
            switch (object.chatLockSupportLevel) {
            case "NONE":
            case 0:
                message.chatLockSupportLevel = 0;
                break;
            case "MINIMAL":
            case 1:
                message.chatLockSupportLevel = 1;
                break;
            case "FULL":
            case 2:
                message.chatLockSupportLevel = 2;
                break;
            default:
                if (typeof object.chatLockSupportLevel === "number" && (object.chatLockSupportLevel | 0) === object.chatLockSupportLevel)
                    message.chatLockSupportLevel = object.chatLockSupportLevel;
            }
            if (object.lidMigration != null) {
                if (!$util.isObject(object.lidMigration))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.lidMigration: object expected");
                message.lidMigration = $root.DeviceCapabilities.DeviceCapabilities.LIDMigration.fromObject(object.lidMigration, _depth + 1);
            }
            if (object.businessBroadcast != null) {
                if (!$util.isObject(object.businessBroadcast))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.businessBroadcast: object expected");
                message.businessBroadcast = $root.DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.fromObject(object.businessBroadcast, _depth + 1);
            }
            if (object.userHasAvatar != null) {
                if (!$util.isObject(object.userHasAvatar))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.userHasAvatar: object expected");
                message.userHasAvatar = $root.DeviceCapabilities.DeviceCapabilities.UserHasAvatar.fromObject(object.userHasAvatar, _depth + 1);
            }
            switch (object.memberNameTagPrimarySupport) {
            case "DISABLED":
            case 0:
                message.memberNameTagPrimarySupport = 0;
                break;
            case "RECEIVER_ENABLED":
            case 1:
                message.memberNameTagPrimarySupport = 1;
                break;
            case "SENDER_ENABLED":
            case 2:
                message.memberNameTagPrimarySupport = 2;
                break;
            default:
                if (typeof object.memberNameTagPrimarySupport === "number" && (object.memberNameTagPrimarySupport | 0) === object.memberNameTagPrimarySupport)
                    message.memberNameTagPrimarySupport = object.memberNameTagPrimarySupport;
            }
            if (object.aiThread != null) {
                if (!$util.isObject(object.aiThread))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.aiThread: object expected");
                message.aiThread = $root.DeviceCapabilities.DeviceCapabilities.AiThread.fromObject(object.aiThread, _depth + 1);
            }
            if (object.aiFbidMigration != null) {
                if (!$util.isObject(object.aiFbidMigration))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.aiFbidMigration: object expected");
                message.aiFbidMigration = $root.DeviceCapabilities.DeviceCapabilities.AiFbidMigration.fromObject(object.aiFbidMigration, _depth + 1);
            }
            if (object.bizAiSettingsSync != null) {
                if (!$util.isObject(object.bizAiSettingsSync))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.bizAiSettingsSync: object expected");
                message.bizAiSettingsSync = $root.DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.fromObject(object.bizAiSettingsSync, _depth + 1);
            }
            if (object.contactRefresh != null) {
                if (!$util.isObject(object.contactRefresh))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.contactRefresh: object expected");
                message.contactRefresh = $root.DeviceCapabilities.DeviceCapabilities.ContactRefresh.fromObject(object.contactRefresh, _depth + 1);
            }
            if (object.reverseHistorySync != null) {
                if (!$util.isObject(object.reverseHistorySync))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.reverseHistorySync: object expected");
                message.reverseHistorySync = $root.DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.fromObject(object.reverseHistorySync, _depth + 1);
            }
            if (object.newsletterChatsMigration != null) {
                if (!$util.isObject(object.newsletterChatsMigration))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.newsletterChatsMigration: object expected");
                message.newsletterChatsMigration = $root.DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.fromObject(object.newsletterChatsMigration, _depth + 1);
            }
            if (object.hostWriteMutationSupport != null) {
                if (!$util.isObject(object.hostWriteMutationSupport))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.hostWriteMutationSupport: object expected");
                message.hostWriteMutationSupport = $root.DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.fromObject(object.hostWriteMutationSupport, _depth + 1);
            }
            if (object.bizAiWebOnboarding != null) {
                if (!$util.isObject(object.bizAiWebOnboarding))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.bizAiWebOnboarding: object expected");
                message.bizAiWebOnboarding = $root.DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.fromObject(object.bizAiWebOnboarding, _depth + 1);
            }
            if (object.phoneNumberSharing != null) {
                if (!$util.isObject(object.phoneNumberSharing))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.phoneNumberSharing: object expected");
                message.phoneNumberSharing = $root.DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.fromObject(object.phoneNumberSharing, _depth + 1);
            }
            if (object.recentConversationsOnDemand != null) {
                if (!$util.isObject(object.recentConversationsOnDemand))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.recentConversationsOnDemand: object expected");
                message.recentConversationsOnDemand = $root.DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.fromObject(object.recentConversationsOnDemand, _depth + 1);
            }
            if (object.aiMuseJarvisGzip != null) {
                if (!$util.isObject(object.aiMuseJarvisGzip))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.aiMuseJarvisGzip: object expected");
                message.aiMuseJarvisGzip = $root.DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.fromObject(object.aiMuseJarvisGzip, _depth + 1);
            }
            if (object.draftSync != null) {
                if (!$util.isObject(object.draftSync))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.draftSync: object expected");
                message.draftSync = $root.DeviceCapabilities.DeviceCapabilities.DraftSync.fromObject(object.draftSync, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a DeviceCapabilities message. Also converts values to other types if specified.
         * @function toObject
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @static
         * @param {DeviceCapabilities.DeviceCapabilities} message DeviceCapabilities
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DeviceCapabilities.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (message.chatLockSupportLevel != null && $Object.hasOwnProperty.call(message, "chatLockSupportLevel"))
                object.chatLockSupportLevel = options.enums === $String ? $root.DeviceCapabilities.DeviceCapabilities.ChatLockSupportLevel[message.chatLockSupportLevel] === $undefined ? message.chatLockSupportLevel : $root.DeviceCapabilities.DeviceCapabilities.ChatLockSupportLevel[message.chatLockSupportLevel] : message.chatLockSupportLevel;
            if (message.lidMigration != null && $Object.hasOwnProperty.call(message, "lidMigration"))
                object.lidMigration = $root.DeviceCapabilities.DeviceCapabilities.LIDMigration.toObject(message.lidMigration, options, _depth + 1);
            if (message.businessBroadcast != null && $Object.hasOwnProperty.call(message, "businessBroadcast"))
                object.businessBroadcast = $root.DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.toObject(message.businessBroadcast, options, _depth + 1);
            if (message.userHasAvatar != null && $Object.hasOwnProperty.call(message, "userHasAvatar"))
                object.userHasAvatar = $root.DeviceCapabilities.DeviceCapabilities.UserHasAvatar.toObject(message.userHasAvatar, options, _depth + 1);
            if (message.memberNameTagPrimarySupport != null && $Object.hasOwnProperty.call(message, "memberNameTagPrimarySupport"))
                object.memberNameTagPrimarySupport = options.enums === $String ? $root.DeviceCapabilities.DeviceCapabilities.MemberNameTagPrimarySupport[message.memberNameTagPrimarySupport] === $undefined ? message.memberNameTagPrimarySupport : $root.DeviceCapabilities.DeviceCapabilities.MemberNameTagPrimarySupport[message.memberNameTagPrimarySupport] : message.memberNameTagPrimarySupport;
            if (message.aiThread != null && $Object.hasOwnProperty.call(message, "aiThread"))
                object.aiThread = $root.DeviceCapabilities.DeviceCapabilities.AiThread.toObject(message.aiThread, options, _depth + 1);
            if (message.aiFbidMigration != null && $Object.hasOwnProperty.call(message, "aiFbidMigration"))
                object.aiFbidMigration = $root.DeviceCapabilities.DeviceCapabilities.AiFbidMigration.toObject(message.aiFbidMigration, options, _depth + 1);
            if (message.bizAiSettingsSync != null && $Object.hasOwnProperty.call(message, "bizAiSettingsSync"))
                object.bizAiSettingsSync = $root.DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.toObject(message.bizAiSettingsSync, options, _depth + 1);
            if (message.contactRefresh != null && $Object.hasOwnProperty.call(message, "contactRefresh"))
                object.contactRefresh = $root.DeviceCapabilities.DeviceCapabilities.ContactRefresh.toObject(message.contactRefresh, options, _depth + 1);
            if (message.reverseHistorySync != null && $Object.hasOwnProperty.call(message, "reverseHistorySync"))
                object.reverseHistorySync = $root.DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.toObject(message.reverseHistorySync, options, _depth + 1);
            if (message.newsletterChatsMigration != null && $Object.hasOwnProperty.call(message, "newsletterChatsMigration"))
                object.newsletterChatsMigration = $root.DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.toObject(message.newsletterChatsMigration, options, _depth + 1);
            if (message.hostWriteMutationSupport != null && $Object.hasOwnProperty.call(message, "hostWriteMutationSupport"))
                object.hostWriteMutationSupport = $root.DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.toObject(message.hostWriteMutationSupport, options, _depth + 1);
            if (message.bizAiWebOnboarding != null && $Object.hasOwnProperty.call(message, "bizAiWebOnboarding"))
                object.bizAiWebOnboarding = $root.DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.toObject(message.bizAiWebOnboarding, options, _depth + 1);
            if (message.phoneNumberSharing != null && $Object.hasOwnProperty.call(message, "phoneNumberSharing"))
                object.phoneNumberSharing = $root.DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.toObject(message.phoneNumberSharing, options, _depth + 1);
            if (message.recentConversationsOnDemand != null && $Object.hasOwnProperty.call(message, "recentConversationsOnDemand"))
                object.recentConversationsOnDemand = $root.DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.toObject(message.recentConversationsOnDemand, options, _depth + 1);
            if (message.aiMuseJarvisGzip != null && $Object.hasOwnProperty.call(message, "aiMuseJarvisGzip"))
                object.aiMuseJarvisGzip = $root.DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.toObject(message.aiMuseJarvisGzip, options, _depth + 1);
            if (message.draftSync != null && $Object.hasOwnProperty.call(message, "draftSync"))
                object.draftSync = $root.DeviceCapabilities.DeviceCapabilities.DraftSync.toObject(message.draftSync, options, _depth + 1);
            return object;
        };

        /**
         * Converts this DeviceCapabilities to JSON.
         * @function toJSON
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DeviceCapabilities.prototype.toJSON = function() {
            return DeviceCapabilities.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for DeviceCapabilities
         * @function getTypeUrl
         * @memberof DeviceCapabilities.DeviceCapabilities
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        DeviceCapabilities.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/DeviceCapabilities.DeviceCapabilities";
        };

        DeviceCapabilities.AiFbidMigration = (function() {

            /**
             * Properties of an AiFbidMigration.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties
             * @property {number|Long|null} [chatDbMigrationTimestamp] AiFbidMigration chatDbMigrationTimestamp
             * @property {number|null} [supportVersion] AiFbidMigration supportVersion
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of an AiFbidMigration.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IAiFbidMigration
             * @augments DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties instead.
             */

            /**
             * Shape of an AiFbidMigration.
             * @typedef {DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties} DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Shape
             */

            /**
             * Constructs a new AiFbidMigration.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents an AiFbidMigration.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var AiFbidMigration = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * AiFbidMigration chatDbMigrationTimestamp.
             * @member {number|Long|null|undefined} chatDbMigrationTimestamp
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @instance
             */
            AiFbidMigration.prototype.chatDbMigrationTimestamp = null;

            /**
             * AiFbidMigration supportVersion.
             * @member {number|null|undefined} supportVersion
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @instance
             */
            AiFbidMigration.prototype.supportVersion = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(AiFbidMigration.prototype, "_chatDbMigrationTimestamp", {
                get: $util.oneOfGetter($oneOfFields = ["chatDbMigrationTimestamp"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(AiFbidMigration.prototype, "_supportVersion", {
                get: $util.oneOfGetter($oneOfFields = ["supportVersion"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new AiFbidMigration instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.AiFbidMigration} AiFbidMigration instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Shape): DeviceCapabilities.DeviceCapabilities.AiFbidMigration & DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties): DeviceCapabilities.DeviceCapabilities.AiFbidMigration;
             * }}
             */
            AiFbidMigration.create = function(properties) {
                return new AiFbidMigration(properties);
            };

            /**
             * Encodes the specified AiFbidMigration message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.AiFbidMigration.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties} message AiFbidMigration message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            AiFbidMigration.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.chatDbMigrationTimestamp != null && $Object.hasOwnProperty.call(message, "chatDbMigrationTimestamp"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.chatDbMigrationTimestamp);
                if (message.supportVersion != null && $Object.hasOwnProperty.call(message, "supportVersion"))
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.supportVersion);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified AiFbidMigration message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.AiFbidMigration.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Properties} message AiFbidMigration message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            AiFbidMigration.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes an AiFbidMigration message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.AiFbidMigration & DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Shape} AiFbidMigration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            AiFbidMigration.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.AiFbidMigration();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.chatDbMigrationTimestamp = reader.uint64();
                            message._chatDbMigrationTimestamp = "chatDbMigrationTimestamp";
                            continue;
                        }
                    case 2: {
                            if (wireType !== 0)
                                break;
                            message.supportVersion = reader.uint32();
                            message._supportVersion = "supportVersion";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes an AiFbidMigration message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.AiFbidMigration & DeviceCapabilities.DeviceCapabilities.AiFbidMigration.$Shape} AiFbidMigration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            AiFbidMigration.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies an AiFbidMigration message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            AiFbidMigration.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.chatDbMigrationTimestamp != null && $Object.hasOwnProperty.call(message, "chatDbMigrationTimestamp")) {
                    properties._chatDbMigrationTimestamp = 1;
                    if (!$util.isInteger(message.chatDbMigrationTimestamp) && !(message.chatDbMigrationTimestamp && $util.isInteger(message.chatDbMigrationTimestamp.low) && $util.isInteger(message.chatDbMigrationTimestamp.high)))
                        return "chatDbMigrationTimestamp: integer|Long expected";
                }
                if (message.supportVersion != null && $Object.hasOwnProperty.call(message, "supportVersion")) {
                    properties._supportVersion = 1;
                    if (!$util.isInteger(message.supportVersion))
                        return "supportVersion: integer expected";
                }
                return null;
            };

            /**
             * Creates an AiFbidMigration message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.AiFbidMigration} AiFbidMigration
             */
            AiFbidMigration.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.AiFbidMigration)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.AiFbidMigration: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.AiFbidMigration();
                if (object.chatDbMigrationTimestamp != null)
                    if ($util.Long)
                        message.chatDbMigrationTimestamp = $util.Long.fromValue(object.chatDbMigrationTimestamp, true);
                    else if (typeof object.chatDbMigrationTimestamp === "string")
                        message.chatDbMigrationTimestamp = $parseInt(object.chatDbMigrationTimestamp, 10);
                    else if (typeof object.chatDbMigrationTimestamp === "number")
                        message.chatDbMigrationTimestamp = object.chatDbMigrationTimestamp;
                    else if (typeof object.chatDbMigrationTimestamp === "object")
                        message.chatDbMigrationTimestamp = new $util.LongBits(object.chatDbMigrationTimestamp.low >>> 0, object.chatDbMigrationTimestamp.high >>> 0).toNumber(true);
                if (object.supportVersion != null)
                    message.supportVersion = object.supportVersion >>> 0;
                return message;
            };

            /**
             * Creates a plain object from an AiFbidMigration message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiFbidMigration} message AiFbidMigration
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            AiFbidMigration.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.chatDbMigrationTimestamp != null && $Object.hasOwnProperty.call(message, "chatDbMigrationTimestamp"))
                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                        object.chatDbMigrationTimestamp = typeof message.chatDbMigrationTimestamp === "number" ? $BigInt(message.chatDbMigrationTimestamp) : $util.Long.fromBits(message.chatDbMigrationTimestamp.low >>> 0, message.chatDbMigrationTimestamp.high >>> 0, true).toBigInt();
                    else if (typeof message.chatDbMigrationTimestamp === "number")
                        object.chatDbMigrationTimestamp = options.longs === $String ? $String(message.chatDbMigrationTimestamp) : message.chatDbMigrationTimestamp;
                    else
                        object.chatDbMigrationTimestamp = options.longs === $String ? $util.Long.prototype.toString.call(message.chatDbMigrationTimestamp) : options.longs === $Number ? new $util.LongBits(message.chatDbMigrationTimestamp.low >>> 0, message.chatDbMigrationTimestamp.high >>> 0).toNumber(true) : message.chatDbMigrationTimestamp;
                if (message.supportVersion != null && $Object.hasOwnProperty.call(message, "supportVersion"))
                    object.supportVersion = message.supportVersion;
                return object;
            };

            /**
             * Converts this AiFbidMigration to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            AiFbidMigration.prototype.toJSON = function() {
                return AiFbidMigration.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for AiFbidMigration
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.AiFbidMigration
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            AiFbidMigration.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.AiFbidMigration";
            };

            return AiFbidMigration;
        })();

        DeviceCapabilities.AiMuseJarvisGzip = (function() {

            /**
             * Properties of an AiMuseJarvisGzip.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties
             * @property {number|null} [supportVersion] AiMuseJarvisGzip supportVersion
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of an AiMuseJarvisGzip.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IAiMuseJarvisGzip
             * @augments DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties instead.
             */

            /**
             * Shape of an AiMuseJarvisGzip.
             * @typedef {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties} DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Shape
             */

            /**
             * Constructs a new AiMuseJarvisGzip.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents an AiMuseJarvisGzip.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var AiMuseJarvisGzip = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * AiMuseJarvisGzip supportVersion.
             * @member {number|null|undefined} supportVersion
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @instance
             */
            AiMuseJarvisGzip.prototype.supportVersion = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(AiMuseJarvisGzip.prototype, "_supportVersion", {
                get: $util.oneOfGetter($oneOfFields = ["supportVersion"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new AiMuseJarvisGzip instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip} AiMuseJarvisGzip instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Shape): DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip & DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties): DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip;
             * }}
             */
            AiMuseJarvisGzip.create = function(properties) {
                return new AiMuseJarvisGzip(properties);
            };

            /**
             * Encodes the specified AiMuseJarvisGzip message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties} message AiMuseJarvisGzip message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            AiMuseJarvisGzip.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.supportVersion != null && $Object.hasOwnProperty.call(message, "supportVersion"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.supportVersion);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified AiMuseJarvisGzip message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Properties} message AiMuseJarvisGzip message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            AiMuseJarvisGzip.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes an AiMuseJarvisGzip message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip & DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Shape} AiMuseJarvisGzip
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            AiMuseJarvisGzip.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.supportVersion = reader.uint32();
                            message._supportVersion = "supportVersion";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes an AiMuseJarvisGzip message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip & DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip.$Shape} AiMuseJarvisGzip
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            AiMuseJarvisGzip.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies an AiMuseJarvisGzip message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            AiMuseJarvisGzip.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.supportVersion != null && $Object.hasOwnProperty.call(message, "supportVersion")) {
                    properties._supportVersion = 1;
                    if (!$util.isInteger(message.supportVersion))
                        return "supportVersion: integer expected";
                }
                return null;
            };

            /**
             * Creates an AiMuseJarvisGzip message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip} AiMuseJarvisGzip
             */
            AiMuseJarvisGzip.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip();
                if (object.supportVersion != null)
                    message.supportVersion = object.supportVersion >>> 0;
                return message;
            };

            /**
             * Creates a plain object from an AiMuseJarvisGzip message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip} message AiMuseJarvisGzip
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            AiMuseJarvisGzip.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.supportVersion != null && $Object.hasOwnProperty.call(message, "supportVersion"))
                    object.supportVersion = message.supportVersion;
                return object;
            };

            /**
             * Converts this AiMuseJarvisGzip to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            AiMuseJarvisGzip.prototype.toJSON = function() {
                return AiMuseJarvisGzip.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for AiMuseJarvisGzip
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            AiMuseJarvisGzip.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.AiMuseJarvisGzip";
            };

            return AiMuseJarvisGzip;
        })();

        DeviceCapabilities.AiThread = (function() {

            /**
             * Properties of an AiThread.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.AiThread.$Properties
             * @property {DeviceCapabilities.DeviceCapabilities.AiThread.SupportLevel|null} [supportLevel] AiThread supportLevel
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of an AiThread.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IAiThread
             * @augments DeviceCapabilities.DeviceCapabilities.AiThread.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.AiThread.$Properties instead.
             */

            /**
             * Shape of an AiThread.
             * @typedef {DeviceCapabilities.DeviceCapabilities.AiThread.$Properties} DeviceCapabilities.DeviceCapabilities.AiThread.$Shape
             */

            /**
             * Constructs a new AiThread.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents an AiThread.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.AiThread.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var AiThread = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * AiThread supportLevel.
             * @member {DeviceCapabilities.DeviceCapabilities.AiThread.SupportLevel|null|undefined} supportLevel
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @instance
             */
            AiThread.prototype.supportLevel = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(AiThread.prototype, "_supportLevel", {
                get: $util.oneOfGetter($oneOfFields = ["supportLevel"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new AiThread instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiThread.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.AiThread} AiThread instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.AiThread.$Shape): DeviceCapabilities.DeviceCapabilities.AiThread & DeviceCapabilities.DeviceCapabilities.AiThread.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.AiThread.$Properties): DeviceCapabilities.DeviceCapabilities.AiThread;
             * }}
             */
            AiThread.create = function(properties) {
                return new AiThread(properties);
            };

            /**
             * Encodes the specified AiThread message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.AiThread.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiThread.$Properties} message AiThread message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            AiThread.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.supportLevel != null && $Object.hasOwnProperty.call(message, "supportLevel"))
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.supportLevel);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified AiThread message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.AiThread.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiThread.$Properties} message AiThread message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            AiThread.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes an AiThread message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.AiThread & DeviceCapabilities.DeviceCapabilities.AiThread.$Shape} AiThread
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            AiThread.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message, value;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.AiThread();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.supportLevel = reader.int32();
                            message._supportLevel = "supportLevel";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes an AiThread message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.AiThread & DeviceCapabilities.DeviceCapabilities.AiThread.$Shape} AiThread
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            AiThread.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies an AiThread message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            AiThread.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.supportLevel != null && $Object.hasOwnProperty.call(message, "supportLevel")) {
                    properties._supportLevel = 1;
                    if (typeof message.supportLevel !== "number" || (message.supportLevel | 0) !== message.supportLevel)
                        return "supportLevel: enum value expected";
                }
                return null;
            };

            /**
             * Creates an AiThread message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.AiThread} AiThread
             */
            AiThread.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.AiThread)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.AiThread: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.AiThread();
                switch (object.supportLevel) {
                case "NONE":
                case 0:
                    message.supportLevel = 0;
                    break;
                case "INFRA":
                case 1:
                    message.supportLevel = 1;
                    break;
                case "FULL":
                case 2:
                    message.supportLevel = 2;
                    break;
                default:
                    if (typeof object.supportLevel === "number" && (object.supportLevel | 0) === object.supportLevel)
                        message.supportLevel = object.supportLevel;
                }
                return message;
            };

            /**
             * Creates a plain object from an AiThread message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.AiThread} message AiThread
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            AiThread.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.supportLevel != null && $Object.hasOwnProperty.call(message, "supportLevel"))
                    object.supportLevel = options.enums === $String ? $root.DeviceCapabilities.DeviceCapabilities.AiThread.SupportLevel[message.supportLevel] === $undefined ? message.supportLevel : $root.DeviceCapabilities.DeviceCapabilities.AiThread.SupportLevel[message.supportLevel] : message.supportLevel;
                return object;
            };

            /**
             * Converts this AiThread to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            AiThread.prototype.toJSON = function() {
                return AiThread.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for AiThread
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.AiThread
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            AiThread.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.AiThread";
            };

            /**
             * SupportLevel enum.
             * @name DeviceCapabilities.DeviceCapabilities.AiThread.SupportLevel
             * @enum {number}
             * @property {number} NONE=0 NONE value
             * @property {number} INFRA=1 INFRA value
             * @property {number} FULL=2 FULL value
             */
            AiThread.SupportLevel = (function() {
                var valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[0] = "NONE"] = 0;
                values[valuesById[1] = "INFRA"] = 1;
                values[valuesById[2] = "FULL"] = 2;
                return values;
            })();

            return AiThread;
        })();

        DeviceCapabilities.BizAiSettingsSync = (function() {

            /**
             * Properties of a BizAiSettingsSync.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties
             * @property {boolean|null} [handoffRemovalTimingEnabled] BizAiSettingsSync handoffRemovalTimingEnabled
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a BizAiSettingsSync.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IBizAiSettingsSync
             * @augments DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties instead.
             */

            /**
             * Shape of a BizAiSettingsSync.
             * @typedef {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties} DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Shape
             */

            /**
             * Constructs a new BizAiSettingsSync.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a BizAiSettingsSync.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var BizAiSettingsSync = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * BizAiSettingsSync handoffRemovalTimingEnabled.
             * @member {boolean|null|undefined} handoffRemovalTimingEnabled
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @instance
             */
            BizAiSettingsSync.prototype.handoffRemovalTimingEnabled = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(BizAiSettingsSync.prototype, "_handoffRemovalTimingEnabled", {
                get: $util.oneOfGetter($oneOfFields = ["handoffRemovalTimingEnabled"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new BizAiSettingsSync instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync} BizAiSettingsSync instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Shape): DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync & DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties): DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync;
             * }}
             */
            BizAiSettingsSync.create = function(properties) {
                return new BizAiSettingsSync(properties);
            };

            /**
             * Encodes the specified BizAiSettingsSync message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties} message BizAiSettingsSync message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BizAiSettingsSync.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.handoffRemovalTimingEnabled != null && $Object.hasOwnProperty.call(message, "handoffRemovalTimingEnabled"))
                    writer.uint32(/* id 1, wireType 0 =*/8).bool(message.handoffRemovalTimingEnabled);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified BizAiSettingsSync message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Properties} message BizAiSettingsSync message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BizAiSettingsSync.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a BizAiSettingsSync message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync & DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Shape} BizAiSettingsSync
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BizAiSettingsSync.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.handoffRemovalTimingEnabled = reader.bool();
                            message._handoffRemovalTimingEnabled = "handoffRemovalTimingEnabled";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a BizAiSettingsSync message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync & DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync.$Shape} BizAiSettingsSync
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BizAiSettingsSync.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a BizAiSettingsSync message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BizAiSettingsSync.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.handoffRemovalTimingEnabled != null && $Object.hasOwnProperty.call(message, "handoffRemovalTimingEnabled")) {
                    properties._handoffRemovalTimingEnabled = 1;
                    if (typeof message.handoffRemovalTimingEnabled !== "boolean")
                        return "handoffRemovalTimingEnabled: boolean expected";
                }
                return null;
            };

            /**
             * Creates a BizAiSettingsSync message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync} BizAiSettingsSync
             */
            BizAiSettingsSync.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync();
                if (object.handoffRemovalTimingEnabled != null)
                    message.handoffRemovalTimingEnabled = $Boolean(object.handoffRemovalTimingEnabled);
                return message;
            };

            /**
             * Creates a plain object from a BizAiSettingsSync message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync} message BizAiSettingsSync
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BizAiSettingsSync.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.handoffRemovalTimingEnabled != null && $Object.hasOwnProperty.call(message, "handoffRemovalTimingEnabled"))
                    object.handoffRemovalTimingEnabled = message.handoffRemovalTimingEnabled;
                return object;
            };

            /**
             * Converts this BizAiSettingsSync to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BizAiSettingsSync.prototype.toJSON = function() {
                return BizAiSettingsSync.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for BizAiSettingsSync
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            BizAiSettingsSync.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.BizAiSettingsSync";
            };

            return BizAiSettingsSync;
        })();

        DeviceCapabilities.BizAiWebOnboarding = (function() {

            /**
             * Properties of a BizAiWebOnboarding.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties
             * @property {number|null} [version] BizAiWebOnboarding version
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a BizAiWebOnboarding.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IBizAiWebOnboarding
             * @augments DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties instead.
             */

            /**
             * Shape of a BizAiWebOnboarding.
             * @typedef {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties} DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Shape
             */

            /**
             * Constructs a new BizAiWebOnboarding.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a BizAiWebOnboarding.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var BizAiWebOnboarding = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * BizAiWebOnboarding version.
             * @member {number|null|undefined} version
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @instance
             */
            BizAiWebOnboarding.prototype.version = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(BizAiWebOnboarding.prototype, "_version", {
                get: $util.oneOfGetter($oneOfFields = ["version"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new BizAiWebOnboarding instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding} BizAiWebOnboarding instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Shape): DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding & DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties): DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding;
             * }}
             */
            BizAiWebOnboarding.create = function(properties) {
                return new BizAiWebOnboarding(properties);
            };

            /**
             * Encodes the specified BizAiWebOnboarding message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties} message BizAiWebOnboarding message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BizAiWebOnboarding.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.version != null && $Object.hasOwnProperty.call(message, "version"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.version);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified BizAiWebOnboarding message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Properties} message BizAiWebOnboarding message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BizAiWebOnboarding.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a BizAiWebOnboarding message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding & DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Shape} BizAiWebOnboarding
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BizAiWebOnboarding.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.version = reader.uint32();
                            message._version = "version";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a BizAiWebOnboarding message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding & DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding.$Shape} BizAiWebOnboarding
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BizAiWebOnboarding.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a BizAiWebOnboarding message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BizAiWebOnboarding.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.version != null && $Object.hasOwnProperty.call(message, "version")) {
                    properties._version = 1;
                    if (!$util.isInteger(message.version))
                        return "version: integer expected";
                }
                return null;
            };

            /**
             * Creates a BizAiWebOnboarding message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding} BizAiWebOnboarding
             */
            BizAiWebOnboarding.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding();
                if (object.version != null)
                    message.version = object.version >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a BizAiWebOnboarding message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding} message BizAiWebOnboarding
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BizAiWebOnboarding.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.version != null && $Object.hasOwnProperty.call(message, "version"))
                    object.version = message.version;
                return object;
            };

            /**
             * Converts this BizAiWebOnboarding to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BizAiWebOnboarding.prototype.toJSON = function() {
                return BizAiWebOnboarding.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for BizAiWebOnboarding
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            BizAiWebOnboarding.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.BizAiWebOnboarding";
            };

            return BizAiWebOnboarding;
        })();

        DeviceCapabilities.BusinessBroadcast = (function() {

            /**
             * Properties of a BusinessBroadcast.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties
             * @property {boolean|null} [importListEnabled] BusinessBroadcast importListEnabled
             * @property {boolean|null} [companionSupportEnabled] BusinessBroadcast companionSupportEnabled
             * @property {boolean|null} [campaignSyncEnabled] BusinessBroadcast campaignSyncEnabled
             * @property {boolean|null} [insightsSyncEnabled] BusinessBroadcast insightsSyncEnabled
             * @property {number|null} [recipientLimit] BusinessBroadcast recipientLimit
             * @property {boolean|null} [proCompanionSupportEnabled] BusinessBroadcast proCompanionSupportEnabled
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a BusinessBroadcast.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IBusinessBroadcast
             * @augments DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties instead.
             */

            /**
             * Shape of a BusinessBroadcast.
             * @typedef {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties} DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Shape
             */

            /**
             * Constructs a new BusinessBroadcast.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a BusinessBroadcast.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var BusinessBroadcast = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * BusinessBroadcast importListEnabled.
             * @member {boolean|null|undefined} importListEnabled
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @instance
             */
            BusinessBroadcast.prototype.importListEnabled = null;

            /**
             * BusinessBroadcast companionSupportEnabled.
             * @member {boolean|null|undefined} companionSupportEnabled
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @instance
             */
            BusinessBroadcast.prototype.companionSupportEnabled = null;

            /**
             * BusinessBroadcast campaignSyncEnabled.
             * @member {boolean|null|undefined} campaignSyncEnabled
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @instance
             */
            BusinessBroadcast.prototype.campaignSyncEnabled = null;

            /**
             * BusinessBroadcast insightsSyncEnabled.
             * @member {boolean|null|undefined} insightsSyncEnabled
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @instance
             */
            BusinessBroadcast.prototype.insightsSyncEnabled = null;

            /**
             * BusinessBroadcast recipientLimit.
             * @member {number|null|undefined} recipientLimit
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @instance
             */
            BusinessBroadcast.prototype.recipientLimit = null;

            /**
             * BusinessBroadcast proCompanionSupportEnabled.
             * @member {boolean|null|undefined} proCompanionSupportEnabled
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @instance
             */
            BusinessBroadcast.prototype.proCompanionSupportEnabled = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(BusinessBroadcast.prototype, "_importListEnabled", {
                get: $util.oneOfGetter($oneOfFields = ["importListEnabled"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(BusinessBroadcast.prototype, "_companionSupportEnabled", {
                get: $util.oneOfGetter($oneOfFields = ["companionSupportEnabled"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(BusinessBroadcast.prototype, "_campaignSyncEnabled", {
                get: $util.oneOfGetter($oneOfFields = ["campaignSyncEnabled"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(BusinessBroadcast.prototype, "_insightsSyncEnabled", {
                get: $util.oneOfGetter($oneOfFields = ["insightsSyncEnabled"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(BusinessBroadcast.prototype, "_recipientLimit", {
                get: $util.oneOfGetter($oneOfFields = ["recipientLimit"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(BusinessBroadcast.prototype, "_proCompanionSupportEnabled", {
                get: $util.oneOfGetter($oneOfFields = ["proCompanionSupportEnabled"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new BusinessBroadcast instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast} BusinessBroadcast instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Shape): DeviceCapabilities.DeviceCapabilities.BusinessBroadcast & DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties): DeviceCapabilities.DeviceCapabilities.BusinessBroadcast;
             * }}
             */
            BusinessBroadcast.create = function(properties) {
                return new BusinessBroadcast(properties);
            };

            /**
             * Encodes the specified BusinessBroadcast message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties} message BusinessBroadcast message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BusinessBroadcast.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.importListEnabled != null && $Object.hasOwnProperty.call(message, "importListEnabled"))
                    writer.uint32(/* id 1, wireType 0 =*/8).bool(message.importListEnabled);
                if (message.companionSupportEnabled != null && $Object.hasOwnProperty.call(message, "companionSupportEnabled"))
                    writer.uint32(/* id 2, wireType 0 =*/16).bool(message.companionSupportEnabled);
                if (message.campaignSyncEnabled != null && $Object.hasOwnProperty.call(message, "campaignSyncEnabled"))
                    writer.uint32(/* id 3, wireType 0 =*/24).bool(message.campaignSyncEnabled);
                if (message.insightsSyncEnabled != null && $Object.hasOwnProperty.call(message, "insightsSyncEnabled"))
                    writer.uint32(/* id 4, wireType 0 =*/32).bool(message.insightsSyncEnabled);
                if (message.recipientLimit != null && $Object.hasOwnProperty.call(message, "recipientLimit"))
                    writer.uint32(/* id 5, wireType 0 =*/40).int32(message.recipientLimit);
                if (message.proCompanionSupportEnabled != null && $Object.hasOwnProperty.call(message, "proCompanionSupportEnabled"))
                    writer.uint32(/* id 6, wireType 0 =*/48).bool(message.proCompanionSupportEnabled);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified BusinessBroadcast message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Properties} message BusinessBroadcast message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BusinessBroadcast.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a BusinessBroadcast message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast & DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Shape} BusinessBroadcast
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BusinessBroadcast.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.BusinessBroadcast();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.importListEnabled = reader.bool();
                            message._importListEnabled = "importListEnabled";
                            continue;
                        }
                    case 2: {
                            if (wireType !== 0)
                                break;
                            message.companionSupportEnabled = reader.bool();
                            message._companionSupportEnabled = "companionSupportEnabled";
                            continue;
                        }
                    case 3: {
                            if (wireType !== 0)
                                break;
                            message.campaignSyncEnabled = reader.bool();
                            message._campaignSyncEnabled = "campaignSyncEnabled";
                            continue;
                        }
                    case 4: {
                            if (wireType !== 0)
                                break;
                            message.insightsSyncEnabled = reader.bool();
                            message._insightsSyncEnabled = "insightsSyncEnabled";
                            continue;
                        }
                    case 5: {
                            if (wireType !== 0)
                                break;
                            message.recipientLimit = reader.int32();
                            message._recipientLimit = "recipientLimit";
                            continue;
                        }
                    case 6: {
                            if (wireType !== 0)
                                break;
                            message.proCompanionSupportEnabled = reader.bool();
                            message._proCompanionSupportEnabled = "proCompanionSupportEnabled";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a BusinessBroadcast message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast & DeviceCapabilities.DeviceCapabilities.BusinessBroadcast.$Shape} BusinessBroadcast
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BusinessBroadcast.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a BusinessBroadcast message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BusinessBroadcast.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.importListEnabled != null && $Object.hasOwnProperty.call(message, "importListEnabled")) {
                    properties._importListEnabled = 1;
                    if (typeof message.importListEnabled !== "boolean")
                        return "importListEnabled: boolean expected";
                }
                if (message.companionSupportEnabled != null && $Object.hasOwnProperty.call(message, "companionSupportEnabled")) {
                    properties._companionSupportEnabled = 1;
                    if (typeof message.companionSupportEnabled !== "boolean")
                        return "companionSupportEnabled: boolean expected";
                }
                if (message.campaignSyncEnabled != null && $Object.hasOwnProperty.call(message, "campaignSyncEnabled")) {
                    properties._campaignSyncEnabled = 1;
                    if (typeof message.campaignSyncEnabled !== "boolean")
                        return "campaignSyncEnabled: boolean expected";
                }
                if (message.insightsSyncEnabled != null && $Object.hasOwnProperty.call(message, "insightsSyncEnabled")) {
                    properties._insightsSyncEnabled = 1;
                    if (typeof message.insightsSyncEnabled !== "boolean")
                        return "insightsSyncEnabled: boolean expected";
                }
                if (message.recipientLimit != null && $Object.hasOwnProperty.call(message, "recipientLimit")) {
                    properties._recipientLimit = 1;
                    if (!$util.isInteger(message.recipientLimit))
                        return "recipientLimit: integer expected";
                }
                if (message.proCompanionSupportEnabled != null && $Object.hasOwnProperty.call(message, "proCompanionSupportEnabled")) {
                    properties._proCompanionSupportEnabled = 1;
                    if (typeof message.proCompanionSupportEnabled !== "boolean")
                        return "proCompanionSupportEnabled: boolean expected";
                }
                return null;
            };

            /**
             * Creates a BusinessBroadcast message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast} BusinessBroadcast
             */
            BusinessBroadcast.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.BusinessBroadcast)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.BusinessBroadcast: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.BusinessBroadcast();
                if (object.importListEnabled != null)
                    message.importListEnabled = $Boolean(object.importListEnabled);
                if (object.companionSupportEnabled != null)
                    message.companionSupportEnabled = $Boolean(object.companionSupportEnabled);
                if (object.campaignSyncEnabled != null)
                    message.campaignSyncEnabled = $Boolean(object.campaignSyncEnabled);
                if (object.insightsSyncEnabled != null)
                    message.insightsSyncEnabled = $Boolean(object.insightsSyncEnabled);
                if (object.recipientLimit != null)
                    message.recipientLimit = object.recipientLimit | 0;
                if (object.proCompanionSupportEnabled != null)
                    message.proCompanionSupportEnabled = $Boolean(object.proCompanionSupportEnabled);
                return message;
            };

            /**
             * Creates a plain object from a BusinessBroadcast message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.BusinessBroadcast} message BusinessBroadcast
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BusinessBroadcast.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.importListEnabled != null && $Object.hasOwnProperty.call(message, "importListEnabled"))
                    object.importListEnabled = message.importListEnabled;
                if (message.companionSupportEnabled != null && $Object.hasOwnProperty.call(message, "companionSupportEnabled"))
                    object.companionSupportEnabled = message.companionSupportEnabled;
                if (message.campaignSyncEnabled != null && $Object.hasOwnProperty.call(message, "campaignSyncEnabled"))
                    object.campaignSyncEnabled = message.campaignSyncEnabled;
                if (message.insightsSyncEnabled != null && $Object.hasOwnProperty.call(message, "insightsSyncEnabled"))
                    object.insightsSyncEnabled = message.insightsSyncEnabled;
                if (message.recipientLimit != null && $Object.hasOwnProperty.call(message, "recipientLimit"))
                    object.recipientLimit = message.recipientLimit;
                if (message.proCompanionSupportEnabled != null && $Object.hasOwnProperty.call(message, "proCompanionSupportEnabled"))
                    object.proCompanionSupportEnabled = message.proCompanionSupportEnabled;
                return object;
            };

            /**
             * Converts this BusinessBroadcast to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BusinessBroadcast.prototype.toJSON = function() {
                return BusinessBroadcast.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for BusinessBroadcast
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.BusinessBroadcast
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            BusinessBroadcast.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.BusinessBroadcast";
            };

            return BusinessBroadcast;
        })();

        /**
         * ChatLockSupportLevel enum.
         * @name DeviceCapabilities.DeviceCapabilities.ChatLockSupportLevel
         * @enum {number}
         * @property {number} NONE=0 NONE value
         * @property {number} MINIMAL=1 MINIMAL value
         * @property {number} FULL=2 FULL value
         */
        DeviceCapabilities.ChatLockSupportLevel = (function() {
            var valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "NONE"] = 0;
            values[valuesById[1] = "MINIMAL"] = 1;
            values[valuesById[2] = "FULL"] = 2;
            return values;
        })();

        DeviceCapabilities.ContactRefresh = (function() {

            /**
             * Properties of a ContactRefresh.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties
             * @property {boolean|null} [refreshSupported] ContactRefresh refreshSupported
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a ContactRefresh.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IContactRefresh
             * @augments DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties instead.
             */

            /**
             * Shape of a ContactRefresh.
             * @typedef {DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties} DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Shape
             */

            /**
             * Constructs a new ContactRefresh.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a ContactRefresh.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var ContactRefresh = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * ContactRefresh refreshSupported.
             * @member {boolean|null|undefined} refreshSupported
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @instance
             */
            ContactRefresh.prototype.refreshSupported = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(ContactRefresh.prototype, "_refreshSupported", {
                get: $util.oneOfGetter($oneOfFields = ["refreshSupported"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new ContactRefresh instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.ContactRefresh} ContactRefresh instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Shape): DeviceCapabilities.DeviceCapabilities.ContactRefresh & DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties): DeviceCapabilities.DeviceCapabilities.ContactRefresh;
             * }}
             */
            ContactRefresh.create = function(properties) {
                return new ContactRefresh(properties);
            };

            /**
             * Encodes the specified ContactRefresh message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.ContactRefresh.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties} message ContactRefresh message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ContactRefresh.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.refreshSupported != null && $Object.hasOwnProperty.call(message, "refreshSupported"))
                    writer.uint32(/* id 1, wireType 0 =*/8).bool(message.refreshSupported);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified ContactRefresh message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.ContactRefresh.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Properties} message ContactRefresh message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ContactRefresh.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a ContactRefresh message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.ContactRefresh & DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Shape} ContactRefresh
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ContactRefresh.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.ContactRefresh();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.refreshSupported = reader.bool();
                            message._refreshSupported = "refreshSupported";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a ContactRefresh message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.ContactRefresh & DeviceCapabilities.DeviceCapabilities.ContactRefresh.$Shape} ContactRefresh
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ContactRefresh.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a ContactRefresh message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ContactRefresh.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.refreshSupported != null && $Object.hasOwnProperty.call(message, "refreshSupported")) {
                    properties._refreshSupported = 1;
                    if (typeof message.refreshSupported !== "boolean")
                        return "refreshSupported: boolean expected";
                }
                return null;
            };

            /**
             * Creates a ContactRefresh message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.ContactRefresh} ContactRefresh
             */
            ContactRefresh.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.ContactRefresh)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.ContactRefresh: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.ContactRefresh();
                if (object.refreshSupported != null)
                    message.refreshSupported = $Boolean(object.refreshSupported);
                return message;
            };

            /**
             * Creates a plain object from a ContactRefresh message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.ContactRefresh} message ContactRefresh
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ContactRefresh.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.refreshSupported != null && $Object.hasOwnProperty.call(message, "refreshSupported"))
                    object.refreshSupported = message.refreshSupported;
                return object;
            };

            /**
             * Converts this ContactRefresh to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ContactRefresh.prototype.toJSON = function() {
                return ContactRefresh.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for ContactRefresh
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.ContactRefresh
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            ContactRefresh.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.ContactRefresh";
            };

            return ContactRefresh;
        })();

        DeviceCapabilities.DraftSync = (function() {

            /**
             * Properties of a DraftSync.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties
             * @property {number|null} [version] DraftSync version
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a DraftSync.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IDraftSync
             * @augments DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties instead.
             */

            /**
             * Shape of a DraftSync.
             * @typedef {DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties} DeviceCapabilities.DeviceCapabilities.DraftSync.$Shape
             */

            /**
             * Constructs a new DraftSync.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a DraftSync.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var DraftSync = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * DraftSync version.
             * @member {number|null|undefined} version
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @instance
             */
            DraftSync.prototype.version = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(DraftSync.prototype, "_version", {
                get: $util.oneOfGetter($oneOfFields = ["version"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new DraftSync instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.DraftSync} DraftSync instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.DraftSync.$Shape): DeviceCapabilities.DeviceCapabilities.DraftSync & DeviceCapabilities.DeviceCapabilities.DraftSync.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties): DeviceCapabilities.DeviceCapabilities.DraftSync;
             * }}
             */
            DraftSync.create = function(properties) {
                return new DraftSync(properties);
            };

            /**
             * Encodes the specified DraftSync message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.DraftSync.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties} message DraftSync message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            DraftSync.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.version != null && $Object.hasOwnProperty.call(message, "version"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.version);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified DraftSync message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.DraftSync.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.DraftSync.$Properties} message DraftSync message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            DraftSync.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a DraftSync message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.DraftSync & DeviceCapabilities.DeviceCapabilities.DraftSync.$Shape} DraftSync
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            DraftSync.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.DraftSync();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.version = reader.uint32();
                            message._version = "version";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a DraftSync message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.DraftSync & DeviceCapabilities.DeviceCapabilities.DraftSync.$Shape} DraftSync
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            DraftSync.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a DraftSync message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            DraftSync.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.version != null && $Object.hasOwnProperty.call(message, "version")) {
                    properties._version = 1;
                    if (!$util.isInteger(message.version))
                        return "version: integer expected";
                }
                return null;
            };

            /**
             * Creates a DraftSync message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.DraftSync} DraftSync
             */
            DraftSync.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.DraftSync)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.DraftSync: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.DraftSync();
                if (object.version != null)
                    message.version = object.version >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a DraftSync message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.DraftSync} message DraftSync
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            DraftSync.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.version != null && $Object.hasOwnProperty.call(message, "version"))
                    object.version = message.version;
                return object;
            };

            /**
             * Converts this DraftSync to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            DraftSync.prototype.toJSON = function() {
                return DraftSync.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for DraftSync
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.DraftSync
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            DraftSync.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.DraftSync";
            };

            return DraftSync;
        })();

        DeviceCapabilities.HostWriteMutationSupport = (function() {

            /**
             * Properties of a HostWriteMutationSupport.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties
             * @property {Array.<string>|null} [mutationNames] HostWriteMutationSupport mutationNames
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a HostWriteMutationSupport.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IHostWriteMutationSupport
             * @augments DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties instead.
             */

            /**
             * Shape of a HostWriteMutationSupport.
             * @typedef {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties} DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Shape
             */

            /**
             * Constructs a new HostWriteMutationSupport.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a HostWriteMutationSupport.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var HostWriteMutationSupport = function (properties) {
                this.mutationNames = [];
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * HostWriteMutationSupport mutationNames.
             * @member {Array.<string>} mutationNames
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @instance
             */
            HostWriteMutationSupport.prototype.mutationNames = $util.emptyArray;

            /**
             * Creates a new HostWriteMutationSupport instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport} HostWriteMutationSupport instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Shape): DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport & DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties): DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport;
             * }}
             */
            HostWriteMutationSupport.create = function(properties) {
                return new HostWriteMutationSupport(properties);
            };

            /**
             * Encodes the specified HostWriteMutationSupport message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties} message HostWriteMutationSupport message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            HostWriteMutationSupport.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.mutationNames != null && message.mutationNames.length)
                    for (var i = 0; i < message.mutationNames.length; ++i)
                        writer.uint32(/* id 1, wireType 2 =*/10).string(message.mutationNames[i]);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified HostWriteMutationSupport message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Properties} message HostWriteMutationSupport message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            HostWriteMutationSupport.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a HostWriteMutationSupport message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport & DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Shape} HostWriteMutationSupport
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            HostWriteMutationSupport.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 2)
                                break;
                            if (!(message.mutationNames && message.mutationNames.length))
                                message.mutationNames = [];
                            message.mutationNames.push(reader.stringVerify());
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a HostWriteMutationSupport message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport & DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.$Shape} HostWriteMutationSupport
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            HostWriteMutationSupport.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a HostWriteMutationSupport message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            HostWriteMutationSupport.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                if (message.mutationNames != null && $Object.hasOwnProperty.call(message, "mutationNames")) {
                    if (!$Array.isArray(message.mutationNames))
                        return "mutationNames: array expected";
                    for (var i = 0; i < message.mutationNames.length; ++i)
                        if (!$util.isString(message.mutationNames[i]))
                            return "mutationNames: string[] expected";
                }
                return null;
            };

            /**
             * Creates a HostWriteMutationSupport message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport} HostWriteMutationSupport
             */
            HostWriteMutationSupport.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport();
                if (object.mutationNames) {
                    if (!$Array.isArray(object.mutationNames))
                        throw $TypeError(".DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport.mutationNames: array expected");
                    message.mutationNames = $Array(object.mutationNames.length);
                    for (var i = 0; i < object.mutationNames.length; ++i)
                        message.mutationNames[i] = $String(object.mutationNames[i]);
                }
                return message;
            };

            /**
             * Creates a plain object from a HostWriteMutationSupport message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport} message HostWriteMutationSupport
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            HostWriteMutationSupport.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (options.arrays || options.defaults)
                    object.mutationNames = [];
                if (message.mutationNames && message.mutationNames.length) {
                    object.mutationNames = $Array(message.mutationNames.length);
                    for (var j = 0; j < message.mutationNames.length; ++j)
                        object.mutationNames[j] = message.mutationNames[j];
                }
                return object;
            };

            /**
             * Converts this HostWriteMutationSupport to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            HostWriteMutationSupport.prototype.toJSON = function() {
                return HostWriteMutationSupport.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for HostWriteMutationSupport
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            HostWriteMutationSupport.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.HostWriteMutationSupport";
            };

            return HostWriteMutationSupport;
        })();

        DeviceCapabilities.LIDMigration = (function() {

            /**
             * Properties of a LIDMigration.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties
             * @property {number|Long|null} [chatDbMigrationTimestamp] LIDMigration chatDbMigrationTimestamp
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a LIDMigration.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface ILIDMigration
             * @augments DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties instead.
             */

            /**
             * Shape of a LIDMigration.
             * @typedef {DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties} DeviceCapabilities.DeviceCapabilities.LIDMigration.$Shape
             */

            /**
             * Constructs a new LIDMigration.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a LIDMigration.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var LIDMigration = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * LIDMigration chatDbMigrationTimestamp.
             * @member {number|Long|null|undefined} chatDbMigrationTimestamp
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @instance
             */
            LIDMigration.prototype.chatDbMigrationTimestamp = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(LIDMigration.prototype, "_chatDbMigrationTimestamp", {
                get: $util.oneOfGetter($oneOfFields = ["chatDbMigrationTimestamp"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new LIDMigration instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.LIDMigration} LIDMigration instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.LIDMigration.$Shape): DeviceCapabilities.DeviceCapabilities.LIDMigration & DeviceCapabilities.DeviceCapabilities.LIDMigration.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties): DeviceCapabilities.DeviceCapabilities.LIDMigration;
             * }}
             */
            LIDMigration.create = function(properties) {
                return new LIDMigration(properties);
            };

            /**
             * Encodes the specified LIDMigration message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.LIDMigration.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties} message LIDMigration message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            LIDMigration.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.chatDbMigrationTimestamp != null && $Object.hasOwnProperty.call(message, "chatDbMigrationTimestamp"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.chatDbMigrationTimestamp);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified LIDMigration message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.LIDMigration.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.LIDMigration.$Properties} message LIDMigration message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            LIDMigration.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a LIDMigration message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.LIDMigration & DeviceCapabilities.DeviceCapabilities.LIDMigration.$Shape} LIDMigration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            LIDMigration.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.LIDMigration();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.chatDbMigrationTimestamp = reader.uint64();
                            message._chatDbMigrationTimestamp = "chatDbMigrationTimestamp";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a LIDMigration message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.LIDMigration & DeviceCapabilities.DeviceCapabilities.LIDMigration.$Shape} LIDMigration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            LIDMigration.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a LIDMigration message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            LIDMigration.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.chatDbMigrationTimestamp != null && $Object.hasOwnProperty.call(message, "chatDbMigrationTimestamp")) {
                    properties._chatDbMigrationTimestamp = 1;
                    if (!$util.isInteger(message.chatDbMigrationTimestamp) && !(message.chatDbMigrationTimestamp && $util.isInteger(message.chatDbMigrationTimestamp.low) && $util.isInteger(message.chatDbMigrationTimestamp.high)))
                        return "chatDbMigrationTimestamp: integer|Long expected";
                }
                return null;
            };

            /**
             * Creates a LIDMigration message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.LIDMigration} LIDMigration
             */
            LIDMigration.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.LIDMigration)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.LIDMigration: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.LIDMigration();
                if (object.chatDbMigrationTimestamp != null)
                    if ($util.Long)
                        message.chatDbMigrationTimestamp = $util.Long.fromValue(object.chatDbMigrationTimestamp, true);
                    else if (typeof object.chatDbMigrationTimestamp === "string")
                        message.chatDbMigrationTimestamp = $parseInt(object.chatDbMigrationTimestamp, 10);
                    else if (typeof object.chatDbMigrationTimestamp === "number")
                        message.chatDbMigrationTimestamp = object.chatDbMigrationTimestamp;
                    else if (typeof object.chatDbMigrationTimestamp === "object")
                        message.chatDbMigrationTimestamp = new $util.LongBits(object.chatDbMigrationTimestamp.low >>> 0, object.chatDbMigrationTimestamp.high >>> 0).toNumber(true);
                return message;
            };

            /**
             * Creates a plain object from a LIDMigration message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.LIDMigration} message LIDMigration
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            LIDMigration.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.chatDbMigrationTimestamp != null && $Object.hasOwnProperty.call(message, "chatDbMigrationTimestamp"))
                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                        object.chatDbMigrationTimestamp = typeof message.chatDbMigrationTimestamp === "number" ? $BigInt(message.chatDbMigrationTimestamp) : $util.Long.fromBits(message.chatDbMigrationTimestamp.low >>> 0, message.chatDbMigrationTimestamp.high >>> 0, true).toBigInt();
                    else if (typeof message.chatDbMigrationTimestamp === "number")
                        object.chatDbMigrationTimestamp = options.longs === $String ? $String(message.chatDbMigrationTimestamp) : message.chatDbMigrationTimestamp;
                    else
                        object.chatDbMigrationTimestamp = options.longs === $String ? $util.Long.prototype.toString.call(message.chatDbMigrationTimestamp) : options.longs === $Number ? new $util.LongBits(message.chatDbMigrationTimestamp.low >>> 0, message.chatDbMigrationTimestamp.high >>> 0).toNumber(true) : message.chatDbMigrationTimestamp;
                return object;
            };

            /**
             * Converts this LIDMigration to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            LIDMigration.prototype.toJSON = function() {
                return LIDMigration.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for LIDMigration
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.LIDMigration
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            LIDMigration.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.LIDMigration";
            };

            return LIDMigration;
        })();

        /**
         * MemberNameTagPrimarySupport enum.
         * @name DeviceCapabilities.DeviceCapabilities.MemberNameTagPrimarySupport
         * @enum {number}
         * @property {number} DISABLED=0 DISABLED value
         * @property {number} RECEIVER_ENABLED=1 RECEIVER_ENABLED value
         * @property {number} SENDER_ENABLED=2 SENDER_ENABLED value
         */
        DeviceCapabilities.MemberNameTagPrimarySupport = (function() {
            var valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "DISABLED"] = 0;
            values[valuesById[1] = "RECEIVER_ENABLED"] = 1;
            values[valuesById[2] = "SENDER_ENABLED"] = 2;
            return values;
        })();

        DeviceCapabilities.NewsletterChatsMigration = (function() {

            /**
             * Properties of a NewsletterChatsMigration.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties
             * @property {boolean|null} [effectiveMigrated] NewsletterChatsMigration effectiveMigrated
             * @property {number|Long|null} [countdownEndsAt] NewsletterChatsMigration countdownEndsAt
             * @property {boolean|null} [rolledBack] NewsletterChatsMigration rolledBack
             * @property {boolean|null} [channelsFolder] NewsletterChatsMigration channelsFolder
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a NewsletterChatsMigration.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface INewsletterChatsMigration
             * @augments DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties instead.
             */

            /**
             * Shape of a NewsletterChatsMigration.
             * @typedef {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties} DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Shape
             */

            /**
             * Constructs a new NewsletterChatsMigration.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a NewsletterChatsMigration.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var NewsletterChatsMigration = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * NewsletterChatsMigration effectiveMigrated.
             * @member {boolean|null|undefined} effectiveMigrated
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @instance
             */
            NewsletterChatsMigration.prototype.effectiveMigrated = null;

            /**
             * NewsletterChatsMigration countdownEndsAt.
             * @member {number|Long|null|undefined} countdownEndsAt
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @instance
             */
            NewsletterChatsMigration.prototype.countdownEndsAt = null;

            /**
             * NewsletterChatsMigration rolledBack.
             * @member {boolean|null|undefined} rolledBack
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @instance
             */
            NewsletterChatsMigration.prototype.rolledBack = null;

            /**
             * NewsletterChatsMigration channelsFolder.
             * @member {boolean|null|undefined} channelsFolder
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @instance
             */
            NewsletterChatsMigration.prototype.channelsFolder = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(NewsletterChatsMigration.prototype, "_effectiveMigrated", {
                get: $util.oneOfGetter($oneOfFields = ["effectiveMigrated"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(NewsletterChatsMigration.prototype, "_countdownEndsAt", {
                get: $util.oneOfGetter($oneOfFields = ["countdownEndsAt"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(NewsletterChatsMigration.prototype, "_rolledBack", {
                get: $util.oneOfGetter($oneOfFields = ["rolledBack"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(NewsletterChatsMigration.prototype, "_channelsFolder", {
                get: $util.oneOfGetter($oneOfFields = ["channelsFolder"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new NewsletterChatsMigration instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration} NewsletterChatsMigration instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Shape): DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration & DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties): DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration;
             * }}
             */
            NewsletterChatsMigration.create = function(properties) {
                return new NewsletterChatsMigration(properties);
            };

            /**
             * Encodes the specified NewsletterChatsMigration message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties} message NewsletterChatsMigration message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            NewsletterChatsMigration.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.effectiveMigrated != null && $Object.hasOwnProperty.call(message, "effectiveMigrated"))
                    writer.uint32(/* id 1, wireType 0 =*/8).bool(message.effectiveMigrated);
                if (message.countdownEndsAt != null && $Object.hasOwnProperty.call(message, "countdownEndsAt"))
                    writer.uint32(/* id 2, wireType 0 =*/16).int64(message.countdownEndsAt);
                if (message.rolledBack != null && $Object.hasOwnProperty.call(message, "rolledBack"))
                    writer.uint32(/* id 3, wireType 0 =*/24).bool(message.rolledBack);
                if (message.channelsFolder != null && $Object.hasOwnProperty.call(message, "channelsFolder"))
                    writer.uint32(/* id 4, wireType 0 =*/32).bool(message.channelsFolder);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified NewsletterChatsMigration message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Properties} message NewsletterChatsMigration message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            NewsletterChatsMigration.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a NewsletterChatsMigration message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration & DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Shape} NewsletterChatsMigration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            NewsletterChatsMigration.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.effectiveMigrated = reader.bool();
                            message._effectiveMigrated = "effectiveMigrated";
                            continue;
                        }
                    case 2: {
                            if (wireType !== 0)
                                break;
                            message.countdownEndsAt = reader.int64();
                            message._countdownEndsAt = "countdownEndsAt";
                            continue;
                        }
                    case 3: {
                            if (wireType !== 0)
                                break;
                            message.rolledBack = reader.bool();
                            message._rolledBack = "rolledBack";
                            continue;
                        }
                    case 4: {
                            if (wireType !== 0)
                                break;
                            message.channelsFolder = reader.bool();
                            message._channelsFolder = "channelsFolder";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a NewsletterChatsMigration message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration & DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration.$Shape} NewsletterChatsMigration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            NewsletterChatsMigration.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a NewsletterChatsMigration message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            NewsletterChatsMigration.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.effectiveMigrated != null && $Object.hasOwnProperty.call(message, "effectiveMigrated")) {
                    properties._effectiveMigrated = 1;
                    if (typeof message.effectiveMigrated !== "boolean")
                        return "effectiveMigrated: boolean expected";
                }
                if (message.countdownEndsAt != null && $Object.hasOwnProperty.call(message, "countdownEndsAt")) {
                    properties._countdownEndsAt = 1;
                    if (!$util.isInteger(message.countdownEndsAt) && !(message.countdownEndsAt && $util.isInteger(message.countdownEndsAt.low) && $util.isInteger(message.countdownEndsAt.high)))
                        return "countdownEndsAt: integer|Long expected";
                }
                if (message.rolledBack != null && $Object.hasOwnProperty.call(message, "rolledBack")) {
                    properties._rolledBack = 1;
                    if (typeof message.rolledBack !== "boolean")
                        return "rolledBack: boolean expected";
                }
                if (message.channelsFolder != null && $Object.hasOwnProperty.call(message, "channelsFolder")) {
                    properties._channelsFolder = 1;
                    if (typeof message.channelsFolder !== "boolean")
                        return "channelsFolder: boolean expected";
                }
                return null;
            };

            /**
             * Creates a NewsletterChatsMigration message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration} NewsletterChatsMigration
             */
            NewsletterChatsMigration.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration();
                if (object.effectiveMigrated != null)
                    message.effectiveMigrated = $Boolean(object.effectiveMigrated);
                if (object.countdownEndsAt != null)
                    if ($util.Long)
                        message.countdownEndsAt = $util.Long.fromValue(object.countdownEndsAt, false);
                    else if (typeof object.countdownEndsAt === "string")
                        message.countdownEndsAt = $parseInt(object.countdownEndsAt, 10);
                    else if (typeof object.countdownEndsAt === "number")
                        message.countdownEndsAt = object.countdownEndsAt;
                    else if (typeof object.countdownEndsAt === "object")
                        message.countdownEndsAt = new $util.LongBits(object.countdownEndsAt.low >>> 0, object.countdownEndsAt.high >>> 0).toNumber();
                if (object.rolledBack != null)
                    message.rolledBack = $Boolean(object.rolledBack);
                if (object.channelsFolder != null)
                    message.channelsFolder = $Boolean(object.channelsFolder);
                return message;
            };

            /**
             * Creates a plain object from a NewsletterChatsMigration message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration} message NewsletterChatsMigration
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            NewsletterChatsMigration.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.effectiveMigrated != null && $Object.hasOwnProperty.call(message, "effectiveMigrated"))
                    object.effectiveMigrated = message.effectiveMigrated;
                if (message.countdownEndsAt != null && $Object.hasOwnProperty.call(message, "countdownEndsAt"))
                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                        object.countdownEndsAt = typeof message.countdownEndsAt === "number" ? $BigInt(message.countdownEndsAt) : $util.Long.fromBits(message.countdownEndsAt.low >>> 0, message.countdownEndsAt.high >>> 0, false).toBigInt();
                    else if (typeof message.countdownEndsAt === "number")
                        object.countdownEndsAt = options.longs === $String ? $String(message.countdownEndsAt) : message.countdownEndsAt;
                    else
                        object.countdownEndsAt = options.longs === $String ? $util.Long.prototype.toString.call(message.countdownEndsAt) : options.longs === $Number ? new $util.LongBits(message.countdownEndsAt.low >>> 0, message.countdownEndsAt.high >>> 0).toNumber() : message.countdownEndsAt;
                if (message.rolledBack != null && $Object.hasOwnProperty.call(message, "rolledBack"))
                    object.rolledBack = message.rolledBack;
                if (message.channelsFolder != null && $Object.hasOwnProperty.call(message, "channelsFolder"))
                    object.channelsFolder = message.channelsFolder;
                return object;
            };

            /**
             * Converts this NewsletterChatsMigration to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            NewsletterChatsMigration.prototype.toJSON = function() {
                return NewsletterChatsMigration.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for NewsletterChatsMigration
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            NewsletterChatsMigration.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.NewsletterChatsMigration";
            };

            return NewsletterChatsMigration;
        })();

        DeviceCapabilities.PhoneNumberSharing = (function() {

            /**
             * Properties of a PhoneNumberSharing.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties
             * @property {boolean|null} [phoneSharingSupported] PhoneNumberSharing phoneSharingSupported
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a PhoneNumberSharing.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IPhoneNumberSharing
             * @augments DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties instead.
             */

            /**
             * Shape of a PhoneNumberSharing.
             * @typedef {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties} DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Shape
             */

            /**
             * Constructs a new PhoneNumberSharing.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a PhoneNumberSharing.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var PhoneNumberSharing = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * PhoneNumberSharing phoneSharingSupported.
             * @member {boolean|null|undefined} phoneSharingSupported
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @instance
             */
            PhoneNumberSharing.prototype.phoneSharingSupported = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(PhoneNumberSharing.prototype, "_phoneSharingSupported", {
                get: $util.oneOfGetter($oneOfFields = ["phoneSharingSupported"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new PhoneNumberSharing instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing} PhoneNumberSharing instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Shape): DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing & DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties): DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing;
             * }}
             */
            PhoneNumberSharing.create = function(properties) {
                return new PhoneNumberSharing(properties);
            };

            /**
             * Encodes the specified PhoneNumberSharing message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties} message PhoneNumberSharing message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PhoneNumberSharing.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.phoneSharingSupported != null && $Object.hasOwnProperty.call(message, "phoneSharingSupported"))
                    writer.uint32(/* id 1, wireType 0 =*/8).bool(message.phoneSharingSupported);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified PhoneNumberSharing message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Properties} message PhoneNumberSharing message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PhoneNumberSharing.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a PhoneNumberSharing message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing & DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Shape} PhoneNumberSharing
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PhoneNumberSharing.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.phoneSharingSupported = reader.bool();
                            message._phoneSharingSupported = "phoneSharingSupported";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a PhoneNumberSharing message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing & DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing.$Shape} PhoneNumberSharing
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PhoneNumberSharing.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a PhoneNumberSharing message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PhoneNumberSharing.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.phoneSharingSupported != null && $Object.hasOwnProperty.call(message, "phoneSharingSupported")) {
                    properties._phoneSharingSupported = 1;
                    if (typeof message.phoneSharingSupported !== "boolean")
                        return "phoneSharingSupported: boolean expected";
                }
                return null;
            };

            /**
             * Creates a PhoneNumberSharing message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing} PhoneNumberSharing
             */
            PhoneNumberSharing.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing();
                if (object.phoneSharingSupported != null)
                    message.phoneSharingSupported = $Boolean(object.phoneSharingSupported);
                return message;
            };

            /**
             * Creates a plain object from a PhoneNumberSharing message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing} message PhoneNumberSharing
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PhoneNumberSharing.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.phoneSharingSupported != null && $Object.hasOwnProperty.call(message, "phoneSharingSupported"))
                    object.phoneSharingSupported = message.phoneSharingSupported;
                return object;
            };

            /**
             * Converts this PhoneNumberSharing to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PhoneNumberSharing.prototype.toJSON = function() {
                return PhoneNumberSharing.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for PhoneNumberSharing
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            PhoneNumberSharing.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.PhoneNumberSharing";
            };

            return PhoneNumberSharing;
        })();

        DeviceCapabilities.RecentConversationsOnDemand = (function() {

            /**
             * Properties of a RecentConversationsOnDemand.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties
             * @property {boolean|null} [supported] RecentConversationsOnDemand supported
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a RecentConversationsOnDemand.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IRecentConversationsOnDemand
             * @augments DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties instead.
             */

            /**
             * Shape of a RecentConversationsOnDemand.
             * @typedef {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties} DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Shape
             */

            /**
             * Constructs a new RecentConversationsOnDemand.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a RecentConversationsOnDemand.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var RecentConversationsOnDemand = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * RecentConversationsOnDemand supported.
             * @member {boolean|null|undefined} supported
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @instance
             */
            RecentConversationsOnDemand.prototype.supported = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(RecentConversationsOnDemand.prototype, "_supported", {
                get: $util.oneOfGetter($oneOfFields = ["supported"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new RecentConversationsOnDemand instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand} RecentConversationsOnDemand instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Shape): DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand & DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties): DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand;
             * }}
             */
            RecentConversationsOnDemand.create = function(properties) {
                return new RecentConversationsOnDemand(properties);
            };

            /**
             * Encodes the specified RecentConversationsOnDemand message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties} message RecentConversationsOnDemand message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            RecentConversationsOnDemand.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.supported != null && $Object.hasOwnProperty.call(message, "supported"))
                    writer.uint32(/* id 1, wireType 0 =*/8).bool(message.supported);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified RecentConversationsOnDemand message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Properties} message RecentConversationsOnDemand message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            RecentConversationsOnDemand.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a RecentConversationsOnDemand message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand & DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Shape} RecentConversationsOnDemand
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            RecentConversationsOnDemand.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.supported = reader.bool();
                            message._supported = "supported";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a RecentConversationsOnDemand message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand & DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand.$Shape} RecentConversationsOnDemand
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            RecentConversationsOnDemand.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a RecentConversationsOnDemand message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            RecentConversationsOnDemand.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.supported != null && $Object.hasOwnProperty.call(message, "supported")) {
                    properties._supported = 1;
                    if (typeof message.supported !== "boolean")
                        return "supported: boolean expected";
                }
                return null;
            };

            /**
             * Creates a RecentConversationsOnDemand message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand} RecentConversationsOnDemand
             */
            RecentConversationsOnDemand.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand();
                if (object.supported != null)
                    message.supported = $Boolean(object.supported);
                return message;
            };

            /**
             * Creates a plain object from a RecentConversationsOnDemand message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand} message RecentConversationsOnDemand
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            RecentConversationsOnDemand.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.supported != null && $Object.hasOwnProperty.call(message, "supported"))
                    object.supported = message.supported;
                return object;
            };

            /**
             * Converts this RecentConversationsOnDemand to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            RecentConversationsOnDemand.prototype.toJSON = function() {
                return RecentConversationsOnDemand.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for RecentConversationsOnDemand
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            RecentConversationsOnDemand.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.RecentConversationsOnDemand";
            };

            return RecentConversationsOnDemand;
        })();

        DeviceCapabilities.ReverseHistorySync = (function() {

            /**
             * Properties of a ReverseHistorySync.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties
             * @property {Array.<DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.Product>|null} [enabledProducts] ReverseHistorySync enabledProducts
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a ReverseHistorySync.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IReverseHistorySync
             * @augments DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties instead.
             */

            /**
             * Shape of a ReverseHistorySync.
             * @typedef {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties} DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Shape
             */

            /**
             * Constructs a new ReverseHistorySync.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a ReverseHistorySync.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var ReverseHistorySync = function (properties) {
                this.enabledProducts = [];
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * ReverseHistorySync enabledProducts.
             * @member {Array.<DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.Product>} enabledProducts
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @instance
             */
            ReverseHistorySync.prototype.enabledProducts = $util.emptyArray;

            /**
             * Creates a new ReverseHistorySync instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync} ReverseHistorySync instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Shape): DeviceCapabilities.DeviceCapabilities.ReverseHistorySync & DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties): DeviceCapabilities.DeviceCapabilities.ReverseHistorySync;
             * }}
             */
            ReverseHistorySync.create = function(properties) {
                return new ReverseHistorySync(properties);
            };

            /**
             * Encodes the specified ReverseHistorySync message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties} message ReverseHistorySync message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ReverseHistorySync.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.enabledProducts != null && message.enabledProducts.length)
                    writer.uint32(/* id 1, wireType 2 =*/10).int32s(message.enabledProducts);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified ReverseHistorySync message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Properties} message ReverseHistorySync message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ReverseHistorySync.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a ReverseHistorySync message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync & DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Shape} ReverseHistorySync
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ReverseHistorySync.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message, value;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.ReverseHistorySync();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType === 2) {
                                if (!(message.enabledProducts && message.enabledProducts.length))
                                    message.enabledProducts = [];
                                reader.int32s(message.enabledProducts);
                                continue;
                            }
                            if (wireType !== 0)
                                break;
                            if (!(message.enabledProducts && message.enabledProducts.length))
                                message.enabledProducts = [];
                            message.enabledProducts.push(reader.int32());
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a ReverseHistorySync message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync & DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.$Shape} ReverseHistorySync
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ReverseHistorySync.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a ReverseHistorySync message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ReverseHistorySync.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                if (message.enabledProducts != null && $Object.hasOwnProperty.call(message, "enabledProducts")) {
                    if (!$Array.isArray(message.enabledProducts))
                        return "enabledProducts: array expected";
                    for (var i = 0; i < message.enabledProducts.length; ++i)
                        if (typeof message.enabledProducts[i] !== "number" || (message.enabledProducts[i] | 0) !== message.enabledProducts[i])
                            return "enabledProducts: enum value[] expected";
                }
                return null;
            };

            /**
             * Creates a ReverseHistorySync message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync} ReverseHistorySync
             */
            ReverseHistorySync.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.ReverseHistorySync)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.ReverseHistorySync: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.ReverseHistorySync();
                if (object.enabledProducts) {
                    if (!$Array.isArray(object.enabledProducts))
                        throw $TypeError(".DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.enabledProducts: array expected");
                    message.enabledProducts = [];
                    for (var i = 0; i < object.enabledProducts.length; ++i)
                        switch (object.enabledProducts[i]) {
                        case "PRODUCT_UNSPECIFIED":
                        case 0:
                            message.enabledProducts[message.enabledProducts.length] = 0;
                            break;
                        case "HATCH":
                        case 1:
                            message.enabledProducts[message.enabledProducts.length] = 1;
                            break;
                        default:
                            if (typeof object.enabledProducts[i] === "number" && (object.enabledProducts[i] | 0) === object.enabledProducts[i])
                                message.enabledProducts[message.enabledProducts.length] = object.enabledProducts[i];
                        }
                }
                return message;
            };

            /**
             * Creates a plain object from a ReverseHistorySync message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.ReverseHistorySync} message ReverseHistorySync
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ReverseHistorySync.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (options.arrays || options.defaults)
                    object.enabledProducts = [];
                if (message.enabledProducts && message.enabledProducts.length) {
                    object.enabledProducts = $Array(message.enabledProducts.length);
                    for (var j = 0; j < message.enabledProducts.length; ++j)
                        object.enabledProducts[j] = options.enums === $String ? $root.DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.Product[message.enabledProducts[j]] === $undefined ? message.enabledProducts[j] : $root.DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.Product[message.enabledProducts[j]] : message.enabledProducts[j];
                }
                return object;
            };

            /**
             * Converts this ReverseHistorySync to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ReverseHistorySync.prototype.toJSON = function() {
                return ReverseHistorySync.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for ReverseHistorySync
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.ReverseHistorySync
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            ReverseHistorySync.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.ReverseHistorySync";
            };

            /**
             * Product enum.
             * @name DeviceCapabilities.DeviceCapabilities.ReverseHistorySync.Product
             * @enum {number}
             * @property {number} PRODUCT_UNSPECIFIED=0 PRODUCT_UNSPECIFIED value
             * @property {number} HATCH=1 HATCH value
             */
            ReverseHistorySync.Product = (function() {
                var valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[0] = "PRODUCT_UNSPECIFIED"] = 0;
                values[valuesById[1] = "HATCH"] = 1;
                return values;
            })();

            return ReverseHistorySync;
        })();

        DeviceCapabilities.UserHasAvatar = (function() {

            /**
             * Properties of a UserHasAvatar.
             * @typedef {Object} DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties
             * @property {boolean|null} [userHasAvatar] UserHasAvatar userHasAvatar
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a UserHasAvatar.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @interface IUserHasAvatar
             * @augments DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties
             * @deprecated Use DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties instead.
             */

            /**
             * Shape of a UserHasAvatar.
             * @typedef {DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties} DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Shape
             */

            /**
             * Constructs a new UserHasAvatar.
             * @memberof DeviceCapabilities.DeviceCapabilities
             * @classdesc Represents a UserHasAvatar.
             * @constructor
             * @param {DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var UserHasAvatar = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * UserHasAvatar userHasAvatar.
             * @member {boolean|null|undefined} userHasAvatar
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @instance
             */
            UserHasAvatar.prototype.userHasAvatar = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(UserHasAvatar.prototype, "_userHasAvatar", {
                get: $util.oneOfGetter($oneOfFields = ["userHasAvatar"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new UserHasAvatar instance using the specified properties.
             * @function create
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties=} [properties] Properties to set
             * @returns {DeviceCapabilities.DeviceCapabilities.UserHasAvatar} UserHasAvatar instance
             * @type {{
             *   (properties: DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Shape): DeviceCapabilities.DeviceCapabilities.UserHasAvatar & DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Shape;
             *   (properties?: DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties): DeviceCapabilities.DeviceCapabilities.UserHasAvatar;
             * }}
             */
            UserHasAvatar.create = function(properties) {
                return new UserHasAvatar(properties);
            };

            /**
             * Encodes the specified UserHasAvatar message. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.UserHasAvatar.verify|verify} messages.
             * @function encode
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties} message UserHasAvatar message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            UserHasAvatar.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.userHasAvatar != null && $Object.hasOwnProperty.call(message, "userHasAvatar"))
                    writer.uint32(/* id 1, wireType 0 =*/8).bool(message.userHasAvatar);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified UserHasAvatar message, length delimited. Does not implicitly {@link DeviceCapabilities.DeviceCapabilities.UserHasAvatar.verify|verify} messages.
             * @function encodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Properties} message UserHasAvatar message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            UserHasAvatar.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a UserHasAvatar message from the specified reader or buffer.
             * @function decode
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {DeviceCapabilities.DeviceCapabilities.UserHasAvatar & DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Shape} UserHasAvatar
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            UserHasAvatar.decode = function (reader, length, _end, _depth, _target) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var end, message;
                if (length === $undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw $RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = _target || new $root.DeviceCapabilities.DeviceCapabilities.UserHasAvatar();
                while (reader.pos < end) {
                    var start = reader.pos;
                    var tag = reader.tag();
                    if (tag === _end) {
                        _end = $undefined;
                        break;
                    }
                    var wireType = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (wireType !== 0)
                                break;
                            message.userHasAvatar = reader.bool();
                            message._userHasAvatar = "userHasAvatar";
                            continue;
                        }
                    }
                    reader.skipType(wireType, _depth, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                    }
                }
                if (length !== $undefined) {
                    if (reader.pos !== end)
                        throw $RangeError("index out of range");
                    reader.len = length;
                }
                if (_end !== $undefined)
                    throw $Error("missing end group");
                return message;
            };

            /**
             * Decodes a UserHasAvatar message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {DeviceCapabilities.DeviceCapabilities.UserHasAvatar & DeviceCapabilities.DeviceCapabilities.UserHasAvatar.$Shape} UserHasAvatar
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            UserHasAvatar.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a UserHasAvatar message.
             * @function verify
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            UserHasAvatar.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.userHasAvatar != null && $Object.hasOwnProperty.call(message, "userHasAvatar")) {
                    properties._userHasAvatar = 1;
                    if (typeof message.userHasAvatar !== "boolean")
                        return "userHasAvatar: boolean expected";
                }
                return null;
            };

            /**
             * Creates a UserHasAvatar message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {DeviceCapabilities.DeviceCapabilities.UserHasAvatar} UserHasAvatar
             */
            UserHasAvatar.fromObject = function (object, _depth) {
                if (object instanceof $root.DeviceCapabilities.DeviceCapabilities.UserHasAvatar)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".DeviceCapabilities.DeviceCapabilities.UserHasAvatar: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.DeviceCapabilities.DeviceCapabilities.UserHasAvatar();
                if (object.userHasAvatar != null)
                    message.userHasAvatar = $Boolean(object.userHasAvatar);
                return message;
            };

            /**
             * Creates a plain object from a UserHasAvatar message. Also converts values to other types if specified.
             * @function toObject
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @static
             * @param {DeviceCapabilities.DeviceCapabilities.UserHasAvatar} message UserHasAvatar
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            UserHasAvatar.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.userHasAvatar != null && $Object.hasOwnProperty.call(message, "userHasAvatar"))
                    object.userHasAvatar = message.userHasAvatar;
                return object;
            };

            /**
             * Converts this UserHasAvatar to JSON.
             * @function toJSON
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            UserHasAvatar.prototype.toJSON = function() {
                return UserHasAvatar.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for UserHasAvatar
             * @function getTypeUrl
             * @memberof DeviceCapabilities.DeviceCapabilities.UserHasAvatar
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            UserHasAvatar.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/DeviceCapabilities.DeviceCapabilities.UserHasAvatar";
            };

            return UserHasAvatar;
        })();

        return DeviceCapabilities;
    })();

    return DeviceCapabilities;
})();

module.exports = $root;
