/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
var $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error, $RangeError = $util.global.RangeError, $Array = $util.global.Array, $TypeError = $util.global.TypeError, $String = $util.global.String, $Number = $util.global.Number, $Boolean = $util.global.Boolean, $parseInt = $util.global.parseInt, $isFinite = $util.global.isFinite, $BigInt = $util.global.BigInt;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.MdStorageMsgRowOpaqueData = (function() {

    /**
     * Namespace MdStorageMsgRowOpaqueData.
     * @exports MdStorageMsgRowOpaqueData
     * @namespace
     */
    var MdStorageMsgRowOpaqueData = {};

    MdStorageMsgRowOpaqueData.MsgOpaqueData = (function() {

        /**
         * Properties of a MsgOpaqueData.
         * @typedef {Object} MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties
         * @property {string|null} [body] MsgOpaqueData body
         * @property {string|null} [caption] MsgOpaqueData caption
         * @property {number|null} [lng] MsgOpaqueData lng
         * @property {boolean|null} [isLive] MsgOpaqueData isLive
         * @property {number|null} [lat] MsgOpaqueData lat
         * @property {number|null} [paymentAmount1000] MsgOpaqueData paymentAmount1000
         * @property {string|null} [paymentNoteMsgBody] MsgOpaqueData paymentNoteMsgBody
         * @property {string|null} [matchedText] MsgOpaqueData matchedText
         * @property {string|null} [title] MsgOpaqueData title
         * @property {string|null} [description] MsgOpaqueData description
         * @property {Uint8Array|null} [futureproofBuffer] MsgOpaqueData futureproofBuffer
         * @property {string|null} [clientUrl] MsgOpaqueData clientUrl
         * @property {string|null} [loc] MsgOpaqueData loc
         * @property {string|null} [pollName] MsgOpaqueData pollName
         * @property {Array.<MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties>|null} [pollOptions] MsgOpaqueData pollOptions
         * @property {number|null} [pollSelectableOptionsCount] MsgOpaqueData pollSelectableOptionsCount
         * @property {Uint8Array|null} [messageSecret] MsgOpaqueData messageSecret
         * @property {string|null} [originalSelfAuthor] MsgOpaqueData originalSelfAuthor
         * @property {number|Long|null} [senderTimestampMs] MsgOpaqueData senderTimestampMs
         * @property {string|null} [pollUpdateParentKey] MsgOpaqueData pollUpdateParentKey
         * @property {MdStorageMsgRowOpaqueData.PollEncValue.$Properties|null} [encPollVote] MsgOpaqueData encPollVote
         * @property {boolean|null} [isSentCagPollCreation] MsgOpaqueData isSentCagPollCreation
         * @property {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollContentType|null} [pollContentType] MsgOpaqueData pollContentType
         * @property {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollType|null} [pollType] MsgOpaqueData pollType
         * @property {number|null} [correctOptionIndex] MsgOpaqueData correctOptionIndex
         * @property {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties|null} [pollVotesSnapshot] MsgOpaqueData pollVotesSnapshot
         * @property {string|null} [encReactionTargetMessageKey] MsgOpaqueData encReactionTargetMessageKey
         * @property {Uint8Array|null} [encReactionEncPayload] MsgOpaqueData encReactionEncPayload
         * @property {Uint8Array|null} [encReactionEncIv] MsgOpaqueData encReactionEncIv
         * @property {Uint8Array|null} [botMessageSecret] MsgOpaqueData botMessageSecret
         * @property {string|null} [targetMessageKey] MsgOpaqueData targetMessageKey
         * @property {Uint8Array|null} [encPayload] MsgOpaqueData encPayload
         * @property {Uint8Array|null} [encIv] MsgOpaqueData encIv
         * @property {string|null} [eventName] MsgOpaqueData eventName
         * @property {boolean|null} [isEventCanceled] MsgOpaqueData isEventCanceled
         * @property {string|null} [eventDescription] MsgOpaqueData eventDescription
         * @property {string|null} [eventJoinLink] MsgOpaqueData eventJoinLink
         * @property {number|Long|null} [eventStartTime] MsgOpaqueData eventStartTime
         * @property {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties|null} [eventLocation] MsgOpaqueData eventLocation
         * @property {number|Long|null} [eventEndTime] MsgOpaqueData eventEndTime
         * @property {boolean|null} [eventIsScheduledCall] MsgOpaqueData eventIsScheduledCall
         * @property {boolean|null} [eventExtraGuestsAllowed] MsgOpaqueData eventExtraGuestsAllowed
         * @property {Uint8Array|null} [plainProtobufBytes] MsgOpaqueData plainProtobufBytes
         * @property {string|null} [quarantineExtractedText] MsgOpaqueData quarantineExtractedText
         * @property {number|Long|null} [pollEndTime] MsgOpaqueData pollEndTime
         * @property {boolean|null} [pollHideVoterNames] MsgOpaqueData pollHideVoterNames
         * @property {boolean|null} [pollAllowAddOption] MsgOpaqueData pollAllowAddOption
         * @property {string|null} [sharableEventInviteId] MsgOpaqueData sharableEventInviteId
         * @property {string|null} [sharableEventInviteTitle] MsgOpaqueData sharableEventInviteTitle
         * @property {number|Long|null} [sharableEventInviteStartTime] MsgOpaqueData sharableEventInviteStartTime
         * @property {number|Long|null} [sharableEventInviteEndTime] MsgOpaqueData sharableEventInviteEndTime
         * @property {string|null} [sharableEventInviteCaption] MsgOpaqueData sharableEventInviteCaption
         * @property {boolean|null} [sharableEventInviteIsCanceled] MsgOpaqueData sharableEventInviteIsCanceled
         * @property {Uint8Array|null} [sharableEventInviteJpegThumbnail] MsgOpaqueData sharableEventInviteJpegThumbnail
         * @property {string|null} [sharableEventInviteCallLink] MsgOpaqueData sharableEventInviteCallLink
         * @property {string|null} [mediaPngThumbnail] MsgOpaqueData mediaPngThumbnail
         * @property {string|null} [qrUrl] MsgOpaqueData qrUrl
         * @property {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties|null} [musicData] MsgOpaqueData musicData
         * @property {string|null} [pollAddedOptionName] MsgOpaqueData pollAddedOptionName
         * @property {string|null} [sharableEventInviteStatus] MsgOpaqueData sharableEventInviteStatus
         * @property {string|null} [sharableEventInviteLocationName] MsgOpaqueData sharableEventInviteLocationName
         * @property {string|null} [sharableEventInviteCoverImageHandle] MsgOpaqueData sharableEventInviteCoverImageHandle
         * @property {number|Long|null} [sharableEventInviteLastUpdatedTsUsec] MsgOpaqueData sharableEventInviteLastUpdatedTsUsec
         * @property {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties|null} [reportingTokenContentInfo] MsgOpaqueData reportingTokenContentInfo
         * @property {boolean|null} [pollShuffleOptions] MsgOpaqueData pollShuffleOptions
         * @property {MdStorageMsgRowOpaqueData.MsgOpaqueData.OpeningEncryptionNoticeOrigin|null} [openingEncryptionNoticeOrigin] MsgOpaqueData openingEncryptionNoticeOrigin
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a MsgOpaqueData.
         * @memberof MdStorageMsgRowOpaqueData
         * @interface IMsgOpaqueData
         * @augments MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties
         * @deprecated Use MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties instead.
         */

        /**
         * Shape of a MsgOpaqueData.
         * @typedef {MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties} MdStorageMsgRowOpaqueData.MsgOpaqueData.$Shape
         */

        /**
         * Constructs a new MsgOpaqueData.
         * @memberof MdStorageMsgRowOpaqueData
         * @classdesc Represents a MsgOpaqueData.
         * @constructor
         * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var MsgOpaqueData = function (properties) {
            this.pollOptions = [];
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * MsgOpaqueData body.
         * @member {string|null|undefined} body
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.body = null;

        /**
         * MsgOpaqueData caption.
         * @member {string|null|undefined} caption
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.caption = null;

        /**
         * MsgOpaqueData lng.
         * @member {number|null|undefined} lng
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.lng = null;

        /**
         * MsgOpaqueData isLive.
         * @member {boolean|null|undefined} isLive
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.isLive = null;

        /**
         * MsgOpaqueData lat.
         * @member {number|null|undefined} lat
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.lat = null;

        /**
         * MsgOpaqueData paymentAmount1000.
         * @member {number|null|undefined} paymentAmount1000
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.paymentAmount1000 = null;

        /**
         * MsgOpaqueData paymentNoteMsgBody.
         * @member {string|null|undefined} paymentNoteMsgBody
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.paymentNoteMsgBody = null;

        /**
         * MsgOpaqueData matchedText.
         * @member {string|null|undefined} matchedText
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.matchedText = null;

        /**
         * MsgOpaqueData title.
         * @member {string|null|undefined} title
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.title = null;

        /**
         * MsgOpaqueData description.
         * @member {string|null|undefined} description
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.description = null;

        /**
         * MsgOpaqueData futureproofBuffer.
         * @member {Uint8Array|null|undefined} futureproofBuffer
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.futureproofBuffer = null;

        /**
         * MsgOpaqueData clientUrl.
         * @member {string|null|undefined} clientUrl
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.clientUrl = null;

        /**
         * MsgOpaqueData loc.
         * @member {string|null|undefined} loc
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.loc = null;

        /**
         * MsgOpaqueData pollName.
         * @member {string|null|undefined} pollName
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollName = null;

        /**
         * MsgOpaqueData pollOptions.
         * @member {Array.<MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties>} pollOptions
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollOptions = $util.emptyArray;

        /**
         * MsgOpaqueData pollSelectableOptionsCount.
         * @member {number|null|undefined} pollSelectableOptionsCount
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollSelectableOptionsCount = null;

        /**
         * MsgOpaqueData messageSecret.
         * @member {Uint8Array|null|undefined} messageSecret
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.messageSecret = null;

        /**
         * MsgOpaqueData originalSelfAuthor.
         * @member {string|null|undefined} originalSelfAuthor
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.originalSelfAuthor = null;

        /**
         * MsgOpaqueData senderTimestampMs.
         * @member {number|Long|null|undefined} senderTimestampMs
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.senderTimestampMs = null;

        /**
         * MsgOpaqueData pollUpdateParentKey.
         * @member {string|null|undefined} pollUpdateParentKey
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollUpdateParentKey = null;

        /**
         * MsgOpaqueData encPollVote.
         * @member {MdStorageMsgRowOpaqueData.PollEncValue.$Properties|null|undefined} encPollVote
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.encPollVote = null;

        /**
         * MsgOpaqueData isSentCagPollCreation.
         * @member {boolean|null|undefined} isSentCagPollCreation
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.isSentCagPollCreation = null;

        /**
         * MsgOpaqueData pollContentType.
         * @member {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollContentType|null|undefined} pollContentType
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollContentType = null;

        /**
         * MsgOpaqueData pollType.
         * @member {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollType|null|undefined} pollType
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollType = null;

        /**
         * MsgOpaqueData correctOptionIndex.
         * @member {number|null|undefined} correctOptionIndex
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.correctOptionIndex = null;

        /**
         * MsgOpaqueData pollVotesSnapshot.
         * @member {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties|null|undefined} pollVotesSnapshot
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollVotesSnapshot = null;

        /**
         * MsgOpaqueData encReactionTargetMessageKey.
         * @member {string|null|undefined} encReactionTargetMessageKey
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.encReactionTargetMessageKey = null;

        /**
         * MsgOpaqueData encReactionEncPayload.
         * @member {Uint8Array|null|undefined} encReactionEncPayload
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.encReactionEncPayload = null;

        /**
         * MsgOpaqueData encReactionEncIv.
         * @member {Uint8Array|null|undefined} encReactionEncIv
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.encReactionEncIv = null;

        /**
         * MsgOpaqueData botMessageSecret.
         * @member {Uint8Array|null|undefined} botMessageSecret
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.botMessageSecret = null;

        /**
         * MsgOpaqueData targetMessageKey.
         * @member {string|null|undefined} targetMessageKey
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.targetMessageKey = null;

        /**
         * MsgOpaqueData encPayload.
         * @member {Uint8Array|null|undefined} encPayload
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.encPayload = null;

        /**
         * MsgOpaqueData encIv.
         * @member {Uint8Array|null|undefined} encIv
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.encIv = null;

        /**
         * MsgOpaqueData eventName.
         * @member {string|null|undefined} eventName
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.eventName = null;

        /**
         * MsgOpaqueData isEventCanceled.
         * @member {boolean|null|undefined} isEventCanceled
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.isEventCanceled = null;

        /**
         * MsgOpaqueData eventDescription.
         * @member {string|null|undefined} eventDescription
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.eventDescription = null;

        /**
         * MsgOpaqueData eventJoinLink.
         * @member {string|null|undefined} eventJoinLink
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.eventJoinLink = null;

        /**
         * MsgOpaqueData eventStartTime.
         * @member {number|Long|null|undefined} eventStartTime
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.eventStartTime = null;

        /**
         * MsgOpaqueData eventLocation.
         * @member {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties|null|undefined} eventLocation
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.eventLocation = null;

        /**
         * MsgOpaqueData eventEndTime.
         * @member {number|Long|null|undefined} eventEndTime
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.eventEndTime = null;

        /**
         * MsgOpaqueData eventIsScheduledCall.
         * @member {boolean|null|undefined} eventIsScheduledCall
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.eventIsScheduledCall = null;

        /**
         * MsgOpaqueData eventExtraGuestsAllowed.
         * @member {boolean|null|undefined} eventExtraGuestsAllowed
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.eventExtraGuestsAllowed = null;

        /**
         * MsgOpaqueData plainProtobufBytes.
         * @member {Uint8Array|null|undefined} plainProtobufBytes
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.plainProtobufBytes = null;

        /**
         * MsgOpaqueData quarantineExtractedText.
         * @member {string|null|undefined} quarantineExtractedText
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.quarantineExtractedText = null;

        /**
         * MsgOpaqueData pollEndTime.
         * @member {number|Long|null|undefined} pollEndTime
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollEndTime = null;

        /**
         * MsgOpaqueData pollHideVoterNames.
         * @member {boolean|null|undefined} pollHideVoterNames
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollHideVoterNames = null;

        /**
         * MsgOpaqueData pollAllowAddOption.
         * @member {boolean|null|undefined} pollAllowAddOption
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollAllowAddOption = null;

        /**
         * MsgOpaqueData sharableEventInviteId.
         * @member {string|null|undefined} sharableEventInviteId
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteId = null;

        /**
         * MsgOpaqueData sharableEventInviteTitle.
         * @member {string|null|undefined} sharableEventInviteTitle
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteTitle = null;

        /**
         * MsgOpaqueData sharableEventInviteStartTime.
         * @member {number|Long|null|undefined} sharableEventInviteStartTime
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteStartTime = null;

        /**
         * MsgOpaqueData sharableEventInviteEndTime.
         * @member {number|Long|null|undefined} sharableEventInviteEndTime
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteEndTime = null;

        /**
         * MsgOpaqueData sharableEventInviteCaption.
         * @member {string|null|undefined} sharableEventInviteCaption
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteCaption = null;

        /**
         * MsgOpaqueData sharableEventInviteIsCanceled.
         * @member {boolean|null|undefined} sharableEventInviteIsCanceled
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteIsCanceled = null;

        /**
         * MsgOpaqueData sharableEventInviteJpegThumbnail.
         * @member {Uint8Array|null|undefined} sharableEventInviteJpegThumbnail
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteJpegThumbnail = null;

        /**
         * MsgOpaqueData sharableEventInviteCallLink.
         * @member {string|null|undefined} sharableEventInviteCallLink
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteCallLink = null;

        /**
         * MsgOpaqueData mediaPngThumbnail.
         * @member {string|null|undefined} mediaPngThumbnail
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.mediaPngThumbnail = null;

        /**
         * MsgOpaqueData qrUrl.
         * @member {string|null|undefined} qrUrl
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.qrUrl = null;

        /**
         * MsgOpaqueData musicData.
         * @member {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties|null|undefined} musicData
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.musicData = null;

        /**
         * MsgOpaqueData pollAddedOptionName.
         * @member {string|null|undefined} pollAddedOptionName
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollAddedOptionName = null;

        /**
         * MsgOpaqueData sharableEventInviteStatus.
         * @member {string|null|undefined} sharableEventInviteStatus
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteStatus = null;

        /**
         * MsgOpaqueData sharableEventInviteLocationName.
         * @member {string|null|undefined} sharableEventInviteLocationName
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteLocationName = null;

        /**
         * MsgOpaqueData sharableEventInviteCoverImageHandle.
         * @member {string|null|undefined} sharableEventInviteCoverImageHandle
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteCoverImageHandle = null;

        /**
         * MsgOpaqueData sharableEventInviteLastUpdatedTsUsec.
         * @member {number|Long|null|undefined} sharableEventInviteLastUpdatedTsUsec
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.sharableEventInviteLastUpdatedTsUsec = null;

        /**
         * MsgOpaqueData reportingTokenContentInfo.
         * @member {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties|null|undefined} reportingTokenContentInfo
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.reportingTokenContentInfo = null;

        /**
         * MsgOpaqueData pollShuffleOptions.
         * @member {boolean|null|undefined} pollShuffleOptions
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.pollShuffleOptions = null;

        /**
         * MsgOpaqueData openingEncryptionNoticeOrigin.
         * @member {MdStorageMsgRowOpaqueData.MsgOpaqueData.OpeningEncryptionNoticeOrigin|null|undefined} openingEncryptionNoticeOrigin
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         */
        MsgOpaqueData.prototype.openingEncryptionNoticeOrigin = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_body", {
            get: $util.oneOfGetter($oneOfFields = ["body"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_caption", {
            get: $util.oneOfGetter($oneOfFields = ["caption"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_lng", {
            get: $util.oneOfGetter($oneOfFields = ["lng"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_isLive", {
            get: $util.oneOfGetter($oneOfFields = ["isLive"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_lat", {
            get: $util.oneOfGetter($oneOfFields = ["lat"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_paymentAmount1000", {
            get: $util.oneOfGetter($oneOfFields = ["paymentAmount1000"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_paymentNoteMsgBody", {
            get: $util.oneOfGetter($oneOfFields = ["paymentNoteMsgBody"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_matchedText", {
            get: $util.oneOfGetter($oneOfFields = ["matchedText"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_title", {
            get: $util.oneOfGetter($oneOfFields = ["title"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_description", {
            get: $util.oneOfGetter($oneOfFields = ["description"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_futureproofBuffer", {
            get: $util.oneOfGetter($oneOfFields = ["futureproofBuffer"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_clientUrl", {
            get: $util.oneOfGetter($oneOfFields = ["clientUrl"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_loc", {
            get: $util.oneOfGetter($oneOfFields = ["loc"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollName", {
            get: $util.oneOfGetter($oneOfFields = ["pollName"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollSelectableOptionsCount", {
            get: $util.oneOfGetter($oneOfFields = ["pollSelectableOptionsCount"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_messageSecret", {
            get: $util.oneOfGetter($oneOfFields = ["messageSecret"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_originalSelfAuthor", {
            get: $util.oneOfGetter($oneOfFields = ["originalSelfAuthor"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_senderTimestampMs", {
            get: $util.oneOfGetter($oneOfFields = ["senderTimestampMs"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollUpdateParentKey", {
            get: $util.oneOfGetter($oneOfFields = ["pollUpdateParentKey"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_encPollVote", {
            get: $util.oneOfGetter($oneOfFields = ["encPollVote"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_isSentCagPollCreation", {
            get: $util.oneOfGetter($oneOfFields = ["isSentCagPollCreation"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollContentType", {
            get: $util.oneOfGetter($oneOfFields = ["pollContentType"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollType", {
            get: $util.oneOfGetter($oneOfFields = ["pollType"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_correctOptionIndex", {
            get: $util.oneOfGetter($oneOfFields = ["correctOptionIndex"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollVotesSnapshot", {
            get: $util.oneOfGetter($oneOfFields = ["pollVotesSnapshot"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_encReactionTargetMessageKey", {
            get: $util.oneOfGetter($oneOfFields = ["encReactionTargetMessageKey"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_encReactionEncPayload", {
            get: $util.oneOfGetter($oneOfFields = ["encReactionEncPayload"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_encReactionEncIv", {
            get: $util.oneOfGetter($oneOfFields = ["encReactionEncIv"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_botMessageSecret", {
            get: $util.oneOfGetter($oneOfFields = ["botMessageSecret"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_targetMessageKey", {
            get: $util.oneOfGetter($oneOfFields = ["targetMessageKey"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_encPayload", {
            get: $util.oneOfGetter($oneOfFields = ["encPayload"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_encIv", {
            get: $util.oneOfGetter($oneOfFields = ["encIv"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_eventName", {
            get: $util.oneOfGetter($oneOfFields = ["eventName"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_isEventCanceled", {
            get: $util.oneOfGetter($oneOfFields = ["isEventCanceled"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_eventDescription", {
            get: $util.oneOfGetter($oneOfFields = ["eventDescription"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_eventJoinLink", {
            get: $util.oneOfGetter($oneOfFields = ["eventJoinLink"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_eventStartTime", {
            get: $util.oneOfGetter($oneOfFields = ["eventStartTime"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_eventLocation", {
            get: $util.oneOfGetter($oneOfFields = ["eventLocation"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_eventEndTime", {
            get: $util.oneOfGetter($oneOfFields = ["eventEndTime"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_eventIsScheduledCall", {
            get: $util.oneOfGetter($oneOfFields = ["eventIsScheduledCall"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_eventExtraGuestsAllowed", {
            get: $util.oneOfGetter($oneOfFields = ["eventExtraGuestsAllowed"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_plainProtobufBytes", {
            get: $util.oneOfGetter($oneOfFields = ["plainProtobufBytes"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_quarantineExtractedText", {
            get: $util.oneOfGetter($oneOfFields = ["quarantineExtractedText"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollEndTime", {
            get: $util.oneOfGetter($oneOfFields = ["pollEndTime"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollHideVoterNames", {
            get: $util.oneOfGetter($oneOfFields = ["pollHideVoterNames"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollAllowAddOption", {
            get: $util.oneOfGetter($oneOfFields = ["pollAllowAddOption"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteId", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteTitle", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteTitle"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteStartTime", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteStartTime"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteEndTime", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteEndTime"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteCaption", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteCaption"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteIsCanceled", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteIsCanceled"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteJpegThumbnail", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteJpegThumbnail"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteCallLink", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteCallLink"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_mediaPngThumbnail", {
            get: $util.oneOfGetter($oneOfFields = ["mediaPngThumbnail"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_qrUrl", {
            get: $util.oneOfGetter($oneOfFields = ["qrUrl"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_musicData", {
            get: $util.oneOfGetter($oneOfFields = ["musicData"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollAddedOptionName", {
            get: $util.oneOfGetter($oneOfFields = ["pollAddedOptionName"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteStatus", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteStatus"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteLocationName", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteLocationName"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteCoverImageHandle", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteCoverImageHandle"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_sharableEventInviteLastUpdatedTsUsec", {
            get: $util.oneOfGetter($oneOfFields = ["sharableEventInviteLastUpdatedTsUsec"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_reportingTokenContentInfo", {
            get: $util.oneOfGetter($oneOfFields = ["reportingTokenContentInfo"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_pollShuffleOptions", {
            get: $util.oneOfGetter($oneOfFields = ["pollShuffleOptions"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgOpaqueData.prototype, "_openingEncryptionNoticeOrigin", {
            get: $util.oneOfGetter($oneOfFields = ["openingEncryptionNoticeOrigin"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new MsgOpaqueData instance using the specified properties.
         * @function create
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @static
         * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties=} [properties] Properties to set
         * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData} MsgOpaqueData instance
         * @type {{
         *   (properties: MdStorageMsgRowOpaqueData.MsgOpaqueData.$Shape): MdStorageMsgRowOpaqueData.MsgOpaqueData & MdStorageMsgRowOpaqueData.MsgOpaqueData.$Shape;
         *   (properties?: MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties): MdStorageMsgRowOpaqueData.MsgOpaqueData;
         * }}
         */
        MsgOpaqueData.create = function(properties) {
            return new MsgOpaqueData(properties);
        };

        /**
         * Encodes the specified MsgOpaqueData message. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.verify|verify} messages.
         * @function encode
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @static
         * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties} message MsgOpaqueData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MsgOpaqueData.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.body != null && $Object.hasOwnProperty.call(message, "body"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.body);
            if (message.caption != null && $Object.hasOwnProperty.call(message, "caption"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.caption);
            if (message.lng != null && $Object.hasOwnProperty.call(message, "lng"))
                writer.uint32(/* id 5, wireType 1 =*/41).double(message.lng);
            if (message.isLive != null && $Object.hasOwnProperty.call(message, "isLive"))
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.isLive);
            if (message.lat != null && $Object.hasOwnProperty.call(message, "lat"))
                writer.uint32(/* id 7, wireType 1 =*/57).double(message.lat);
            if (message.paymentAmount1000 != null && $Object.hasOwnProperty.call(message, "paymentAmount1000"))
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.paymentAmount1000);
            if (message.paymentNoteMsgBody != null && $Object.hasOwnProperty.call(message, "paymentNoteMsgBody"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.paymentNoteMsgBody);
            if (message.matchedText != null && $Object.hasOwnProperty.call(message, "matchedText"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.matchedText);
            if (message.title != null && $Object.hasOwnProperty.call(message, "title"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.title);
            if (message.description != null && $Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 13, wireType 2 =*/106).string(message.description);
            if (message.futureproofBuffer != null && $Object.hasOwnProperty.call(message, "futureproofBuffer"))
                writer.uint32(/* id 14, wireType 2 =*/114).bytes(message.futureproofBuffer);
            if (message.clientUrl != null && $Object.hasOwnProperty.call(message, "clientUrl"))
                writer.uint32(/* id 15, wireType 2 =*/122).string(message.clientUrl);
            if (message.loc != null && $Object.hasOwnProperty.call(message, "loc"))
                writer.uint32(/* id 16, wireType 2 =*/130).string(message.loc);
            if (message.pollName != null && $Object.hasOwnProperty.call(message, "pollName"))
                writer.uint32(/* id 17, wireType 2 =*/138).string(message.pollName);
            if (message.pollOptions != null && message.pollOptions.length)
                for (var i = 0; i < message.pollOptions.length; ++i)
                    $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.encode(message.pollOptions[i], writer.uint32(/* id 18, wireType 2 =*/146).fork(), _depth + 1).ldelim();
            if (message.pollSelectableOptionsCount != null && $Object.hasOwnProperty.call(message, "pollSelectableOptionsCount"))
                writer.uint32(/* id 20, wireType 0 =*/160).uint32(message.pollSelectableOptionsCount);
            if (message.messageSecret != null && $Object.hasOwnProperty.call(message, "messageSecret"))
                writer.uint32(/* id 21, wireType 2 =*/170).bytes(message.messageSecret);
            if (message.senderTimestampMs != null && $Object.hasOwnProperty.call(message, "senderTimestampMs"))
                writer.uint32(/* id 22, wireType 0 =*/176).int64(message.senderTimestampMs);
            if (message.pollUpdateParentKey != null && $Object.hasOwnProperty.call(message, "pollUpdateParentKey"))
                writer.uint32(/* id 23, wireType 2 =*/186).string(message.pollUpdateParentKey);
            if (message.encPollVote != null && $Object.hasOwnProperty.call(message, "encPollVote"))
                $root.MdStorageMsgRowOpaqueData.PollEncValue.encode(message.encPollVote, writer.uint32(/* id 24, wireType 2 =*/194).fork(), _depth + 1).ldelim();
            if (message.encReactionTargetMessageKey != null && $Object.hasOwnProperty.call(message, "encReactionTargetMessageKey"))
                writer.uint32(/* id 25, wireType 2 =*/202).string(message.encReactionTargetMessageKey);
            if (message.encReactionEncPayload != null && $Object.hasOwnProperty.call(message, "encReactionEncPayload"))
                writer.uint32(/* id 26, wireType 2 =*/210).bytes(message.encReactionEncPayload);
            if (message.encReactionEncIv != null && $Object.hasOwnProperty.call(message, "encReactionEncIv"))
                writer.uint32(/* id 27, wireType 2 =*/218).bytes(message.encReactionEncIv);
            if (message.isSentCagPollCreation != null && $Object.hasOwnProperty.call(message, "isSentCagPollCreation"))
                writer.uint32(/* id 28, wireType 0 =*/224).bool(message.isSentCagPollCreation);
            if (message.botMessageSecret != null && $Object.hasOwnProperty.call(message, "botMessageSecret"))
                writer.uint32(/* id 29, wireType 2 =*/234).bytes(message.botMessageSecret);
            if (message.targetMessageKey != null && $Object.hasOwnProperty.call(message, "targetMessageKey"))
                writer.uint32(/* id 30, wireType 2 =*/242).string(message.targetMessageKey);
            if (message.encPayload != null && $Object.hasOwnProperty.call(message, "encPayload"))
                writer.uint32(/* id 31, wireType 2 =*/250).bytes(message.encPayload);
            if (message.encIv != null && $Object.hasOwnProperty.call(message, "encIv"))
                writer.uint32(/* id 32, wireType 2 =*/258).bytes(message.encIv);
            if (message.eventName != null && $Object.hasOwnProperty.call(message, "eventName"))
                writer.uint32(/* id 33, wireType 2 =*/266).string(message.eventName);
            if (message.isEventCanceled != null && $Object.hasOwnProperty.call(message, "isEventCanceled"))
                writer.uint32(/* id 34, wireType 0 =*/272).bool(message.isEventCanceled);
            if (message.eventDescription != null && $Object.hasOwnProperty.call(message, "eventDescription"))
                writer.uint32(/* id 35, wireType 2 =*/282).string(message.eventDescription);
            if (message.eventJoinLink != null && $Object.hasOwnProperty.call(message, "eventJoinLink"))
                writer.uint32(/* id 36, wireType 2 =*/290).string(message.eventJoinLink);
            if (message.eventStartTime != null && $Object.hasOwnProperty.call(message, "eventStartTime"))
                writer.uint32(/* id 37, wireType 0 =*/296).int64(message.eventStartTime);
            if (message.eventLocation != null && $Object.hasOwnProperty.call(message, "eventLocation"))
                $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.encode(message.eventLocation, writer.uint32(/* id 38, wireType 2 =*/306).fork(), _depth + 1).ldelim();
            if (message.eventEndTime != null && $Object.hasOwnProperty.call(message, "eventEndTime"))
                writer.uint32(/* id 40, wireType 0 =*/320).int64(message.eventEndTime);
            if (message.pollVotesSnapshot != null && $Object.hasOwnProperty.call(message, "pollVotesSnapshot"))
                $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.encode(message.pollVotesSnapshot, writer.uint32(/* id 41, wireType 2 =*/330).fork(), _depth + 1).ldelim();
            if (message.pollContentType != null && $Object.hasOwnProperty.call(message, "pollContentType"))
                writer.uint32(/* id 42, wireType 0 =*/336).int32(message.pollContentType);
            if (message.plainProtobufBytes != null && $Object.hasOwnProperty.call(message, "plainProtobufBytes"))
                writer.uint32(/* id 43, wireType 2 =*/346).bytes(message.plainProtobufBytes);
            if (message.eventIsScheduledCall != null && $Object.hasOwnProperty.call(message, "eventIsScheduledCall"))
                writer.uint32(/* id 44, wireType 0 =*/352).bool(message.eventIsScheduledCall);
            if (message.eventExtraGuestsAllowed != null && $Object.hasOwnProperty.call(message, "eventExtraGuestsAllowed"))
                writer.uint32(/* id 45, wireType 0 =*/360).bool(message.eventExtraGuestsAllowed);
            if (message.pollType != null && $Object.hasOwnProperty.call(message, "pollType"))
                writer.uint32(/* id 46, wireType 0 =*/368).int32(message.pollType);
            if (message.correctOptionIndex != null && $Object.hasOwnProperty.call(message, "correctOptionIndex"))
                writer.uint32(/* id 47, wireType 0 =*/376).int32(message.correctOptionIndex);
            if (message.quarantineExtractedText != null && $Object.hasOwnProperty.call(message, "quarantineExtractedText"))
                writer.uint32(/* id 48, wireType 2 =*/386).string(message.quarantineExtractedText);
            if (message.pollEndTime != null && $Object.hasOwnProperty.call(message, "pollEndTime"))
                writer.uint32(/* id 49, wireType 0 =*/392).int64(message.pollEndTime);
            if (message.pollHideVoterNames != null && $Object.hasOwnProperty.call(message, "pollHideVoterNames"))
                writer.uint32(/* id 50, wireType 0 =*/400).bool(message.pollHideVoterNames);
            if (message.originalSelfAuthor != null && $Object.hasOwnProperty.call(message, "originalSelfAuthor"))
                writer.uint32(/* id 51, wireType 2 =*/410).string(message.originalSelfAuthor);
            if (message.pollAllowAddOption != null && $Object.hasOwnProperty.call(message, "pollAllowAddOption"))
                writer.uint32(/* id 52, wireType 0 =*/416).bool(message.pollAllowAddOption);
            if (message.sharableEventInviteId != null && $Object.hasOwnProperty.call(message, "sharableEventInviteId"))
                writer.uint32(/* id 53, wireType 2 =*/426).string(message.sharableEventInviteId);
            if (message.sharableEventInviteTitle != null && $Object.hasOwnProperty.call(message, "sharableEventInviteTitle"))
                writer.uint32(/* id 54, wireType 2 =*/434).string(message.sharableEventInviteTitle);
            if (message.sharableEventInviteStartTime != null && $Object.hasOwnProperty.call(message, "sharableEventInviteStartTime"))
                writer.uint32(/* id 55, wireType 0 =*/440).int64(message.sharableEventInviteStartTime);
            if (message.sharableEventInviteEndTime != null && $Object.hasOwnProperty.call(message, "sharableEventInviteEndTime"))
                writer.uint32(/* id 56, wireType 0 =*/448).int64(message.sharableEventInviteEndTime);
            if (message.sharableEventInviteCaption != null && $Object.hasOwnProperty.call(message, "sharableEventInviteCaption"))
                writer.uint32(/* id 57, wireType 2 =*/458).string(message.sharableEventInviteCaption);
            if (message.sharableEventInviteIsCanceled != null && $Object.hasOwnProperty.call(message, "sharableEventInviteIsCanceled"))
                writer.uint32(/* id 58, wireType 0 =*/464).bool(message.sharableEventInviteIsCanceled);
            if (message.sharableEventInviteJpegThumbnail != null && $Object.hasOwnProperty.call(message, "sharableEventInviteJpegThumbnail"))
                writer.uint32(/* id 59, wireType 2 =*/474).bytes(message.sharableEventInviteJpegThumbnail);
            if (message.sharableEventInviteCallLink != null && $Object.hasOwnProperty.call(message, "sharableEventInviteCallLink"))
                writer.uint32(/* id 60, wireType 2 =*/482).string(message.sharableEventInviteCallLink);
            if (message.mediaPngThumbnail != null && $Object.hasOwnProperty.call(message, "mediaPngThumbnail"))
                writer.uint32(/* id 61, wireType 2 =*/490).string(message.mediaPngThumbnail);
            if (message.qrUrl != null && $Object.hasOwnProperty.call(message, "qrUrl"))
                writer.uint32(/* id 62, wireType 2 =*/498).string(message.qrUrl);
            if (message.musicData != null && $Object.hasOwnProperty.call(message, "musicData"))
                $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.encode(message.musicData, writer.uint32(/* id 63, wireType 2 =*/506).fork(), _depth + 1).ldelim();
            if (message.pollAddedOptionName != null && $Object.hasOwnProperty.call(message, "pollAddedOptionName"))
                writer.uint32(/* id 64, wireType 2 =*/514).string(message.pollAddedOptionName);
            if (message.sharableEventInviteStatus != null && $Object.hasOwnProperty.call(message, "sharableEventInviteStatus"))
                writer.uint32(/* id 65, wireType 2 =*/522).string(message.sharableEventInviteStatus);
            if (message.sharableEventInviteLocationName != null && $Object.hasOwnProperty.call(message, "sharableEventInviteLocationName"))
                writer.uint32(/* id 66, wireType 2 =*/530).string(message.sharableEventInviteLocationName);
            if (message.sharableEventInviteCoverImageHandle != null && $Object.hasOwnProperty.call(message, "sharableEventInviteCoverImageHandle"))
                writer.uint32(/* id 67, wireType 2 =*/538).string(message.sharableEventInviteCoverImageHandle);
            if (message.sharableEventInviteLastUpdatedTsUsec != null && $Object.hasOwnProperty.call(message, "sharableEventInviteLastUpdatedTsUsec"))
                writer.uint32(/* id 68, wireType 0 =*/544).int64(message.sharableEventInviteLastUpdatedTsUsec);
            if (message.reportingTokenContentInfo != null && $Object.hasOwnProperty.call(message, "reportingTokenContentInfo"))
                $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.encode(message.reportingTokenContentInfo, writer.uint32(/* id 69, wireType 2 =*/554).fork(), _depth + 1).ldelim();
            if (message.pollShuffleOptions != null && $Object.hasOwnProperty.call(message, "pollShuffleOptions"))
                writer.uint32(/* id 70, wireType 0 =*/560).bool(message.pollShuffleOptions);
            if (message.openingEncryptionNoticeOrigin != null && $Object.hasOwnProperty.call(message, "openingEncryptionNoticeOrigin"))
                writer.uint32(/* id 71, wireType 0 =*/568).int32(message.openingEncryptionNoticeOrigin);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified MsgOpaqueData message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.verify|verify} messages.
         * @function encodeDelimited
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @static
         * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties} message MsgOpaqueData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MsgOpaqueData.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a MsgOpaqueData message from the specified reader or buffer.
         * @function decode
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData & MdStorageMsgRowOpaqueData.MsgOpaqueData.$Shape} MsgOpaqueData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MsgOpaqueData.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData();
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
                        message.body = reader.stringVerify();
                        message._body = "body";
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.caption = reader.stringVerify();
                        message._caption = "caption";
                        continue;
                    }
                case 5: {
                        if (wireType !== 1)
                            break;
                        message.lng = reader.double();
                        message._lng = "lng";
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        message.isLive = reader.bool();
                        message._isLive = "isLive";
                        continue;
                    }
                case 7: {
                        if (wireType !== 1)
                            break;
                        message.lat = reader.double();
                        message._lat = "lat";
                        continue;
                    }
                case 8: {
                        if (wireType !== 0)
                            break;
                        message.paymentAmount1000 = reader.int32();
                        message._paymentAmount1000 = "paymentAmount1000";
                        continue;
                    }
                case 9: {
                        if (wireType !== 2)
                            break;
                        message.paymentNoteMsgBody = reader.stringVerify();
                        message._paymentNoteMsgBody = "paymentNoteMsgBody";
                        continue;
                    }
                case 11: {
                        if (wireType !== 2)
                            break;
                        message.matchedText = reader.stringVerify();
                        message._matchedText = "matchedText";
                        continue;
                    }
                case 12: {
                        if (wireType !== 2)
                            break;
                        message.title = reader.stringVerify();
                        message._title = "title";
                        continue;
                    }
                case 13: {
                        if (wireType !== 2)
                            break;
                        message.description = reader.stringVerify();
                        message._description = "description";
                        continue;
                    }
                case 14: {
                        if (wireType !== 2)
                            break;
                        message.futureproofBuffer = reader.bytes();
                        message._futureproofBuffer = "futureproofBuffer";
                        continue;
                    }
                case 15: {
                        if (wireType !== 2)
                            break;
                        message.clientUrl = reader.stringVerify();
                        message._clientUrl = "clientUrl";
                        continue;
                    }
                case 16: {
                        if (wireType !== 2)
                            break;
                        message.loc = reader.stringVerify();
                        message._loc = "loc";
                        continue;
                    }
                case 17: {
                        if (wireType !== 2)
                            break;
                        message.pollName = reader.stringVerify();
                        message._pollName = "pollName";
                        continue;
                    }
                case 18: {
                        if (wireType !== 2)
                            break;
                        if (!(message.pollOptions && message.pollOptions.length))
                            message.pollOptions = [];
                        message.pollOptions.push($root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.decode(reader, reader.size(), $undefined, _depth + 1));
                        continue;
                    }
                case 20: {
                        if (wireType !== 0)
                            break;
                        message.pollSelectableOptionsCount = reader.uint32();
                        message._pollSelectableOptionsCount = "pollSelectableOptionsCount";
                        continue;
                    }
                case 21: {
                        if (wireType !== 2)
                            break;
                        message.messageSecret = reader.bytes();
                        message._messageSecret = "messageSecret";
                        continue;
                    }
                case 51: {
                        if (wireType !== 2)
                            break;
                        message.originalSelfAuthor = reader.stringVerify();
                        message._originalSelfAuthor = "originalSelfAuthor";
                        continue;
                    }
                case 22: {
                        if (wireType !== 0)
                            break;
                        message.senderTimestampMs = reader.int64();
                        message._senderTimestampMs = "senderTimestampMs";
                        continue;
                    }
                case 23: {
                        if (wireType !== 2)
                            break;
                        message.pollUpdateParentKey = reader.stringVerify();
                        message._pollUpdateParentKey = "pollUpdateParentKey";
                        continue;
                    }
                case 24: {
                        if (wireType !== 2)
                            break;
                        message.encPollVote = $root.MdStorageMsgRowOpaqueData.PollEncValue.decode(reader, reader.size(), $undefined, _depth + 1, message.encPollVote);
                        message._encPollVote = "encPollVote";
                        continue;
                    }
                case 28: {
                        if (wireType !== 0)
                            break;
                        message.isSentCagPollCreation = reader.bool();
                        message._isSentCagPollCreation = "isSentCagPollCreation";
                        continue;
                    }
                case 42: {
                        if (wireType !== 0)
                            break;
                        message.pollContentType = reader.int32();
                        message._pollContentType = "pollContentType";
                        continue;
                    }
                case 46: {
                        if (wireType !== 0)
                            break;
                        message.pollType = reader.int32();
                        message._pollType = "pollType";
                        continue;
                    }
                case 47: {
                        if (wireType !== 0)
                            break;
                        message.correctOptionIndex = reader.int32();
                        message._correctOptionIndex = "correctOptionIndex";
                        continue;
                    }
                case 41: {
                        if (wireType !== 2)
                            break;
                        message.pollVotesSnapshot = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.decode(reader, reader.size(), $undefined, _depth + 1, message.pollVotesSnapshot);
                        message._pollVotesSnapshot = "pollVotesSnapshot";
                        continue;
                    }
                case 25: {
                        if (wireType !== 2)
                            break;
                        message.encReactionTargetMessageKey = reader.stringVerify();
                        message._encReactionTargetMessageKey = "encReactionTargetMessageKey";
                        continue;
                    }
                case 26: {
                        if (wireType !== 2)
                            break;
                        message.encReactionEncPayload = reader.bytes();
                        message._encReactionEncPayload = "encReactionEncPayload";
                        continue;
                    }
                case 27: {
                        if (wireType !== 2)
                            break;
                        message.encReactionEncIv = reader.bytes();
                        message._encReactionEncIv = "encReactionEncIv";
                        continue;
                    }
                case 29: {
                        if (wireType !== 2)
                            break;
                        message.botMessageSecret = reader.bytes();
                        message._botMessageSecret = "botMessageSecret";
                        continue;
                    }
                case 30: {
                        if (wireType !== 2)
                            break;
                        message.targetMessageKey = reader.stringVerify();
                        message._targetMessageKey = "targetMessageKey";
                        continue;
                    }
                case 31: {
                        if (wireType !== 2)
                            break;
                        message.encPayload = reader.bytes();
                        message._encPayload = "encPayload";
                        continue;
                    }
                case 32: {
                        if (wireType !== 2)
                            break;
                        message.encIv = reader.bytes();
                        message._encIv = "encIv";
                        continue;
                    }
                case 33: {
                        if (wireType !== 2)
                            break;
                        message.eventName = reader.stringVerify();
                        message._eventName = "eventName";
                        continue;
                    }
                case 34: {
                        if (wireType !== 0)
                            break;
                        message.isEventCanceled = reader.bool();
                        message._isEventCanceled = "isEventCanceled";
                        continue;
                    }
                case 35: {
                        if (wireType !== 2)
                            break;
                        message.eventDescription = reader.stringVerify();
                        message._eventDescription = "eventDescription";
                        continue;
                    }
                case 36: {
                        if (wireType !== 2)
                            break;
                        message.eventJoinLink = reader.stringVerify();
                        message._eventJoinLink = "eventJoinLink";
                        continue;
                    }
                case 37: {
                        if (wireType !== 0)
                            break;
                        message.eventStartTime = reader.int64();
                        message._eventStartTime = "eventStartTime";
                        continue;
                    }
                case 38: {
                        if (wireType !== 2)
                            break;
                        message.eventLocation = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.decode(reader, reader.size(), $undefined, _depth + 1, message.eventLocation);
                        message._eventLocation = "eventLocation";
                        continue;
                    }
                case 40: {
                        if (wireType !== 0)
                            break;
                        message.eventEndTime = reader.int64();
                        message._eventEndTime = "eventEndTime";
                        continue;
                    }
                case 44: {
                        if (wireType !== 0)
                            break;
                        message.eventIsScheduledCall = reader.bool();
                        message._eventIsScheduledCall = "eventIsScheduledCall";
                        continue;
                    }
                case 45: {
                        if (wireType !== 0)
                            break;
                        message.eventExtraGuestsAllowed = reader.bool();
                        message._eventExtraGuestsAllowed = "eventExtraGuestsAllowed";
                        continue;
                    }
                case 43: {
                        if (wireType !== 2)
                            break;
                        message.plainProtobufBytes = reader.bytes();
                        message._plainProtobufBytes = "plainProtobufBytes";
                        continue;
                    }
                case 48: {
                        if (wireType !== 2)
                            break;
                        message.quarantineExtractedText = reader.stringVerify();
                        message._quarantineExtractedText = "quarantineExtractedText";
                        continue;
                    }
                case 49: {
                        if (wireType !== 0)
                            break;
                        message.pollEndTime = reader.int64();
                        message._pollEndTime = "pollEndTime";
                        continue;
                    }
                case 50: {
                        if (wireType !== 0)
                            break;
                        message.pollHideVoterNames = reader.bool();
                        message._pollHideVoterNames = "pollHideVoterNames";
                        continue;
                    }
                case 52: {
                        if (wireType !== 0)
                            break;
                        message.pollAllowAddOption = reader.bool();
                        message._pollAllowAddOption = "pollAllowAddOption";
                        continue;
                    }
                case 53: {
                        if (wireType !== 2)
                            break;
                        message.sharableEventInviteId = reader.stringVerify();
                        message._sharableEventInviteId = "sharableEventInviteId";
                        continue;
                    }
                case 54: {
                        if (wireType !== 2)
                            break;
                        message.sharableEventInviteTitle = reader.stringVerify();
                        message._sharableEventInviteTitle = "sharableEventInviteTitle";
                        continue;
                    }
                case 55: {
                        if (wireType !== 0)
                            break;
                        message.sharableEventInviteStartTime = reader.int64();
                        message._sharableEventInviteStartTime = "sharableEventInviteStartTime";
                        continue;
                    }
                case 56: {
                        if (wireType !== 0)
                            break;
                        message.sharableEventInviteEndTime = reader.int64();
                        message._sharableEventInviteEndTime = "sharableEventInviteEndTime";
                        continue;
                    }
                case 57: {
                        if (wireType !== 2)
                            break;
                        message.sharableEventInviteCaption = reader.stringVerify();
                        message._sharableEventInviteCaption = "sharableEventInviteCaption";
                        continue;
                    }
                case 58: {
                        if (wireType !== 0)
                            break;
                        message.sharableEventInviteIsCanceled = reader.bool();
                        message._sharableEventInviteIsCanceled = "sharableEventInviteIsCanceled";
                        continue;
                    }
                case 59: {
                        if (wireType !== 2)
                            break;
                        message.sharableEventInviteJpegThumbnail = reader.bytes();
                        message._sharableEventInviteJpegThumbnail = "sharableEventInviteJpegThumbnail";
                        continue;
                    }
                case 60: {
                        if (wireType !== 2)
                            break;
                        message.sharableEventInviteCallLink = reader.stringVerify();
                        message._sharableEventInviteCallLink = "sharableEventInviteCallLink";
                        continue;
                    }
                case 61: {
                        if (wireType !== 2)
                            break;
                        message.mediaPngThumbnail = reader.stringVerify();
                        message._mediaPngThumbnail = "mediaPngThumbnail";
                        continue;
                    }
                case 62: {
                        if (wireType !== 2)
                            break;
                        message.qrUrl = reader.stringVerify();
                        message._qrUrl = "qrUrl";
                        continue;
                    }
                case 63: {
                        if (wireType !== 2)
                            break;
                        message.musicData = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.decode(reader, reader.size(), $undefined, _depth + 1, message.musicData);
                        message._musicData = "musicData";
                        continue;
                    }
                case 64: {
                        if (wireType !== 2)
                            break;
                        message.pollAddedOptionName = reader.stringVerify();
                        message._pollAddedOptionName = "pollAddedOptionName";
                        continue;
                    }
                case 65: {
                        if (wireType !== 2)
                            break;
                        message.sharableEventInviteStatus = reader.stringVerify();
                        message._sharableEventInviteStatus = "sharableEventInviteStatus";
                        continue;
                    }
                case 66: {
                        if (wireType !== 2)
                            break;
                        message.sharableEventInviteLocationName = reader.stringVerify();
                        message._sharableEventInviteLocationName = "sharableEventInviteLocationName";
                        continue;
                    }
                case 67: {
                        if (wireType !== 2)
                            break;
                        message.sharableEventInviteCoverImageHandle = reader.stringVerify();
                        message._sharableEventInviteCoverImageHandle = "sharableEventInviteCoverImageHandle";
                        continue;
                    }
                case 68: {
                        if (wireType !== 0)
                            break;
                        message.sharableEventInviteLastUpdatedTsUsec = reader.int64();
                        message._sharableEventInviteLastUpdatedTsUsec = "sharableEventInviteLastUpdatedTsUsec";
                        continue;
                    }
                case 69: {
                        if (wireType !== 2)
                            break;
                        message.reportingTokenContentInfo = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.decode(reader, reader.size(), $undefined, _depth + 1, message.reportingTokenContentInfo);
                        message._reportingTokenContentInfo = "reportingTokenContentInfo";
                        continue;
                    }
                case 70: {
                        if (wireType !== 0)
                            break;
                        message.pollShuffleOptions = reader.bool();
                        message._pollShuffleOptions = "pollShuffleOptions";
                        continue;
                    }
                case 71: {
                        if (wireType !== 0)
                            break;
                        message.openingEncryptionNoticeOrigin = reader.int32();
                        message._openingEncryptionNoticeOrigin = "openingEncryptionNoticeOrigin";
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
         * Decodes a MsgOpaqueData message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData & MdStorageMsgRowOpaqueData.MsgOpaqueData.$Shape} MsgOpaqueData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MsgOpaqueData.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a MsgOpaqueData message.
         * @function verify
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MsgOpaqueData.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            var properties = {};
            if (message.body != null && $Object.hasOwnProperty.call(message, "body")) {
                properties._body = 1;
                if (!$util.isString(message.body))
                    return "body: string expected";
            }
            if (message.caption != null && $Object.hasOwnProperty.call(message, "caption")) {
                properties._caption = 1;
                if (!$util.isString(message.caption))
                    return "caption: string expected";
            }
            if (message.lng != null && $Object.hasOwnProperty.call(message, "lng")) {
                properties._lng = 1;
                if (typeof message.lng !== "number")
                    return "lng: number expected";
            }
            if (message.isLive != null && $Object.hasOwnProperty.call(message, "isLive")) {
                properties._isLive = 1;
                if (typeof message.isLive !== "boolean")
                    return "isLive: boolean expected";
            }
            if (message.lat != null && $Object.hasOwnProperty.call(message, "lat")) {
                properties._lat = 1;
                if (typeof message.lat !== "number")
                    return "lat: number expected";
            }
            if (message.paymentAmount1000 != null && $Object.hasOwnProperty.call(message, "paymentAmount1000")) {
                properties._paymentAmount1000 = 1;
                if (!$util.isInteger(message.paymentAmount1000))
                    return "paymentAmount1000: integer expected";
            }
            if (message.paymentNoteMsgBody != null && $Object.hasOwnProperty.call(message, "paymentNoteMsgBody")) {
                properties._paymentNoteMsgBody = 1;
                if (!$util.isString(message.paymentNoteMsgBody))
                    return "paymentNoteMsgBody: string expected";
            }
            if (message.matchedText != null && $Object.hasOwnProperty.call(message, "matchedText")) {
                properties._matchedText = 1;
                if (!$util.isString(message.matchedText))
                    return "matchedText: string expected";
            }
            if (message.title != null && $Object.hasOwnProperty.call(message, "title")) {
                properties._title = 1;
                if (!$util.isString(message.title))
                    return "title: string expected";
            }
            if (message.description != null && $Object.hasOwnProperty.call(message, "description")) {
                properties._description = 1;
                if (!$util.isString(message.description))
                    return "description: string expected";
            }
            if (message.futureproofBuffer != null && $Object.hasOwnProperty.call(message, "futureproofBuffer")) {
                properties._futureproofBuffer = 1;
                if (!(message.futureproofBuffer && typeof message.futureproofBuffer.length === "number" || $util.isString(message.futureproofBuffer)))
                    return "futureproofBuffer: buffer expected";
            }
            if (message.clientUrl != null && $Object.hasOwnProperty.call(message, "clientUrl")) {
                properties._clientUrl = 1;
                if (!$util.isString(message.clientUrl))
                    return "clientUrl: string expected";
            }
            if (message.loc != null && $Object.hasOwnProperty.call(message, "loc")) {
                properties._loc = 1;
                if (!$util.isString(message.loc))
                    return "loc: string expected";
            }
            if (message.pollName != null && $Object.hasOwnProperty.call(message, "pollName")) {
                properties._pollName = 1;
                if (!$util.isString(message.pollName))
                    return "pollName: string expected";
            }
            if (message.pollOptions != null && $Object.hasOwnProperty.call(message, "pollOptions")) {
                if (!$Array.isArray(message.pollOptions))
                    return "pollOptions: array expected";
                for (var i = 0; i < message.pollOptions.length; ++i) {
                    var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.verify(message.pollOptions[i], _depth + 1);
                    if (error)
                        return "pollOptions." + error;
                }
            }
            if (message.pollSelectableOptionsCount != null && $Object.hasOwnProperty.call(message, "pollSelectableOptionsCount")) {
                properties._pollSelectableOptionsCount = 1;
                if (!$util.isInteger(message.pollSelectableOptionsCount))
                    return "pollSelectableOptionsCount: integer expected";
            }
            if (message.messageSecret != null && $Object.hasOwnProperty.call(message, "messageSecret")) {
                properties._messageSecret = 1;
                if (!(message.messageSecret && typeof message.messageSecret.length === "number" || $util.isString(message.messageSecret)))
                    return "messageSecret: buffer expected";
            }
            if (message.originalSelfAuthor != null && $Object.hasOwnProperty.call(message, "originalSelfAuthor")) {
                properties._originalSelfAuthor = 1;
                if (!$util.isString(message.originalSelfAuthor))
                    return "originalSelfAuthor: string expected";
            }
            if (message.senderTimestampMs != null && $Object.hasOwnProperty.call(message, "senderTimestampMs")) {
                properties._senderTimestampMs = 1;
                if (!$util.isInteger(message.senderTimestampMs) && !(message.senderTimestampMs && $util.isInteger(message.senderTimestampMs.low) && $util.isInteger(message.senderTimestampMs.high)))
                    return "senderTimestampMs: integer|Long expected";
            }
            if (message.pollUpdateParentKey != null && $Object.hasOwnProperty.call(message, "pollUpdateParentKey")) {
                properties._pollUpdateParentKey = 1;
                if (!$util.isString(message.pollUpdateParentKey))
                    return "pollUpdateParentKey: string expected";
            }
            if (message.encPollVote != null && $Object.hasOwnProperty.call(message, "encPollVote")) {
                properties._encPollVote = 1;
                {
                    var error = $root.MdStorageMsgRowOpaqueData.PollEncValue.verify(message.encPollVote, _depth + 1);
                    if (error)
                        return "encPollVote." + error;
                }
            }
            if (message.isSentCagPollCreation != null && $Object.hasOwnProperty.call(message, "isSentCagPollCreation")) {
                properties._isSentCagPollCreation = 1;
                if (typeof message.isSentCagPollCreation !== "boolean")
                    return "isSentCagPollCreation: boolean expected";
            }
            if (message.pollContentType != null && $Object.hasOwnProperty.call(message, "pollContentType")) {
                properties._pollContentType = 1;
                if (typeof message.pollContentType !== "number" || (message.pollContentType | 0) !== message.pollContentType)
                    return "pollContentType: enum value expected";
            }
            if (message.pollType != null && $Object.hasOwnProperty.call(message, "pollType")) {
                properties._pollType = 1;
                if (typeof message.pollType !== "number" || (message.pollType | 0) !== message.pollType)
                    return "pollType: enum value expected";
            }
            if (message.correctOptionIndex != null && $Object.hasOwnProperty.call(message, "correctOptionIndex")) {
                properties._correctOptionIndex = 1;
                if (!$util.isInteger(message.correctOptionIndex))
                    return "correctOptionIndex: integer expected";
            }
            if (message.pollVotesSnapshot != null && $Object.hasOwnProperty.call(message, "pollVotesSnapshot")) {
                properties._pollVotesSnapshot = 1;
                {
                    var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.verify(message.pollVotesSnapshot, _depth + 1);
                    if (error)
                        return "pollVotesSnapshot." + error;
                }
            }
            if (message.encReactionTargetMessageKey != null && $Object.hasOwnProperty.call(message, "encReactionTargetMessageKey")) {
                properties._encReactionTargetMessageKey = 1;
                if (!$util.isString(message.encReactionTargetMessageKey))
                    return "encReactionTargetMessageKey: string expected";
            }
            if (message.encReactionEncPayload != null && $Object.hasOwnProperty.call(message, "encReactionEncPayload")) {
                properties._encReactionEncPayload = 1;
                if (!(message.encReactionEncPayload && typeof message.encReactionEncPayload.length === "number" || $util.isString(message.encReactionEncPayload)))
                    return "encReactionEncPayload: buffer expected";
            }
            if (message.encReactionEncIv != null && $Object.hasOwnProperty.call(message, "encReactionEncIv")) {
                properties._encReactionEncIv = 1;
                if (!(message.encReactionEncIv && typeof message.encReactionEncIv.length === "number" || $util.isString(message.encReactionEncIv)))
                    return "encReactionEncIv: buffer expected";
            }
            if (message.botMessageSecret != null && $Object.hasOwnProperty.call(message, "botMessageSecret")) {
                properties._botMessageSecret = 1;
                if (!(message.botMessageSecret && typeof message.botMessageSecret.length === "number" || $util.isString(message.botMessageSecret)))
                    return "botMessageSecret: buffer expected";
            }
            if (message.targetMessageKey != null && $Object.hasOwnProperty.call(message, "targetMessageKey")) {
                properties._targetMessageKey = 1;
                if (!$util.isString(message.targetMessageKey))
                    return "targetMessageKey: string expected";
            }
            if (message.encPayload != null && $Object.hasOwnProperty.call(message, "encPayload")) {
                properties._encPayload = 1;
                if (!(message.encPayload && typeof message.encPayload.length === "number" || $util.isString(message.encPayload)))
                    return "encPayload: buffer expected";
            }
            if (message.encIv != null && $Object.hasOwnProperty.call(message, "encIv")) {
                properties._encIv = 1;
                if (!(message.encIv && typeof message.encIv.length === "number" || $util.isString(message.encIv)))
                    return "encIv: buffer expected";
            }
            if (message.eventName != null && $Object.hasOwnProperty.call(message, "eventName")) {
                properties._eventName = 1;
                if (!$util.isString(message.eventName))
                    return "eventName: string expected";
            }
            if (message.isEventCanceled != null && $Object.hasOwnProperty.call(message, "isEventCanceled")) {
                properties._isEventCanceled = 1;
                if (typeof message.isEventCanceled !== "boolean")
                    return "isEventCanceled: boolean expected";
            }
            if (message.eventDescription != null && $Object.hasOwnProperty.call(message, "eventDescription")) {
                properties._eventDescription = 1;
                if (!$util.isString(message.eventDescription))
                    return "eventDescription: string expected";
            }
            if (message.eventJoinLink != null && $Object.hasOwnProperty.call(message, "eventJoinLink")) {
                properties._eventJoinLink = 1;
                if (!$util.isString(message.eventJoinLink))
                    return "eventJoinLink: string expected";
            }
            if (message.eventStartTime != null && $Object.hasOwnProperty.call(message, "eventStartTime")) {
                properties._eventStartTime = 1;
                if (!$util.isInteger(message.eventStartTime) && !(message.eventStartTime && $util.isInteger(message.eventStartTime.low) && $util.isInteger(message.eventStartTime.high)))
                    return "eventStartTime: integer|Long expected";
            }
            if (message.eventLocation != null && $Object.hasOwnProperty.call(message, "eventLocation")) {
                properties._eventLocation = 1;
                {
                    var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.verify(message.eventLocation, _depth + 1);
                    if (error)
                        return "eventLocation." + error;
                }
            }
            if (message.eventEndTime != null && $Object.hasOwnProperty.call(message, "eventEndTime")) {
                properties._eventEndTime = 1;
                if (!$util.isInteger(message.eventEndTime) && !(message.eventEndTime && $util.isInteger(message.eventEndTime.low) && $util.isInteger(message.eventEndTime.high)))
                    return "eventEndTime: integer|Long expected";
            }
            if (message.eventIsScheduledCall != null && $Object.hasOwnProperty.call(message, "eventIsScheduledCall")) {
                properties._eventIsScheduledCall = 1;
                if (typeof message.eventIsScheduledCall !== "boolean")
                    return "eventIsScheduledCall: boolean expected";
            }
            if (message.eventExtraGuestsAllowed != null && $Object.hasOwnProperty.call(message, "eventExtraGuestsAllowed")) {
                properties._eventExtraGuestsAllowed = 1;
                if (typeof message.eventExtraGuestsAllowed !== "boolean")
                    return "eventExtraGuestsAllowed: boolean expected";
            }
            if (message.plainProtobufBytes != null && $Object.hasOwnProperty.call(message, "plainProtobufBytes")) {
                properties._plainProtobufBytes = 1;
                if (!(message.plainProtobufBytes && typeof message.plainProtobufBytes.length === "number" || $util.isString(message.plainProtobufBytes)))
                    return "plainProtobufBytes: buffer expected";
            }
            if (message.quarantineExtractedText != null && $Object.hasOwnProperty.call(message, "quarantineExtractedText")) {
                properties._quarantineExtractedText = 1;
                if (!$util.isString(message.quarantineExtractedText))
                    return "quarantineExtractedText: string expected";
            }
            if (message.pollEndTime != null && $Object.hasOwnProperty.call(message, "pollEndTime")) {
                properties._pollEndTime = 1;
                if (!$util.isInteger(message.pollEndTime) && !(message.pollEndTime && $util.isInteger(message.pollEndTime.low) && $util.isInteger(message.pollEndTime.high)))
                    return "pollEndTime: integer|Long expected";
            }
            if (message.pollHideVoterNames != null && $Object.hasOwnProperty.call(message, "pollHideVoterNames")) {
                properties._pollHideVoterNames = 1;
                if (typeof message.pollHideVoterNames !== "boolean")
                    return "pollHideVoterNames: boolean expected";
            }
            if (message.pollAllowAddOption != null && $Object.hasOwnProperty.call(message, "pollAllowAddOption")) {
                properties._pollAllowAddOption = 1;
                if (typeof message.pollAllowAddOption !== "boolean")
                    return "pollAllowAddOption: boolean expected";
            }
            if (message.sharableEventInviteId != null && $Object.hasOwnProperty.call(message, "sharableEventInviteId")) {
                properties._sharableEventInviteId = 1;
                if (!$util.isString(message.sharableEventInviteId))
                    return "sharableEventInviteId: string expected";
            }
            if (message.sharableEventInviteTitle != null && $Object.hasOwnProperty.call(message, "sharableEventInviteTitle")) {
                properties._sharableEventInviteTitle = 1;
                if (!$util.isString(message.sharableEventInviteTitle))
                    return "sharableEventInviteTitle: string expected";
            }
            if (message.sharableEventInviteStartTime != null && $Object.hasOwnProperty.call(message, "sharableEventInviteStartTime")) {
                properties._sharableEventInviteStartTime = 1;
                if (!$util.isInteger(message.sharableEventInviteStartTime) && !(message.sharableEventInviteStartTime && $util.isInteger(message.sharableEventInviteStartTime.low) && $util.isInteger(message.sharableEventInviteStartTime.high)))
                    return "sharableEventInviteStartTime: integer|Long expected";
            }
            if (message.sharableEventInviteEndTime != null && $Object.hasOwnProperty.call(message, "sharableEventInviteEndTime")) {
                properties._sharableEventInviteEndTime = 1;
                if (!$util.isInteger(message.sharableEventInviteEndTime) && !(message.sharableEventInviteEndTime && $util.isInteger(message.sharableEventInviteEndTime.low) && $util.isInteger(message.sharableEventInviteEndTime.high)))
                    return "sharableEventInviteEndTime: integer|Long expected";
            }
            if (message.sharableEventInviteCaption != null && $Object.hasOwnProperty.call(message, "sharableEventInviteCaption")) {
                properties._sharableEventInviteCaption = 1;
                if (!$util.isString(message.sharableEventInviteCaption))
                    return "sharableEventInviteCaption: string expected";
            }
            if (message.sharableEventInviteIsCanceled != null && $Object.hasOwnProperty.call(message, "sharableEventInviteIsCanceled")) {
                properties._sharableEventInviteIsCanceled = 1;
                if (typeof message.sharableEventInviteIsCanceled !== "boolean")
                    return "sharableEventInviteIsCanceled: boolean expected";
            }
            if (message.sharableEventInviteJpegThumbnail != null && $Object.hasOwnProperty.call(message, "sharableEventInviteJpegThumbnail")) {
                properties._sharableEventInviteJpegThumbnail = 1;
                if (!(message.sharableEventInviteJpegThumbnail && typeof message.sharableEventInviteJpegThumbnail.length === "number" || $util.isString(message.sharableEventInviteJpegThumbnail)))
                    return "sharableEventInviteJpegThumbnail: buffer expected";
            }
            if (message.sharableEventInviteCallLink != null && $Object.hasOwnProperty.call(message, "sharableEventInviteCallLink")) {
                properties._sharableEventInviteCallLink = 1;
                if (!$util.isString(message.sharableEventInviteCallLink))
                    return "sharableEventInviteCallLink: string expected";
            }
            if (message.mediaPngThumbnail != null && $Object.hasOwnProperty.call(message, "mediaPngThumbnail")) {
                properties._mediaPngThumbnail = 1;
                if (!$util.isString(message.mediaPngThumbnail))
                    return "mediaPngThumbnail: string expected";
            }
            if (message.qrUrl != null && $Object.hasOwnProperty.call(message, "qrUrl")) {
                properties._qrUrl = 1;
                if (!$util.isString(message.qrUrl))
                    return "qrUrl: string expected";
            }
            if (message.musicData != null && $Object.hasOwnProperty.call(message, "musicData")) {
                properties._musicData = 1;
                {
                    var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.verify(message.musicData, _depth + 1);
                    if (error)
                        return "musicData." + error;
                }
            }
            if (message.pollAddedOptionName != null && $Object.hasOwnProperty.call(message, "pollAddedOptionName")) {
                properties._pollAddedOptionName = 1;
                if (!$util.isString(message.pollAddedOptionName))
                    return "pollAddedOptionName: string expected";
            }
            if (message.sharableEventInviteStatus != null && $Object.hasOwnProperty.call(message, "sharableEventInviteStatus")) {
                properties._sharableEventInviteStatus = 1;
                if (!$util.isString(message.sharableEventInviteStatus))
                    return "sharableEventInviteStatus: string expected";
            }
            if (message.sharableEventInviteLocationName != null && $Object.hasOwnProperty.call(message, "sharableEventInviteLocationName")) {
                properties._sharableEventInviteLocationName = 1;
                if (!$util.isString(message.sharableEventInviteLocationName))
                    return "sharableEventInviteLocationName: string expected";
            }
            if (message.sharableEventInviteCoverImageHandle != null && $Object.hasOwnProperty.call(message, "sharableEventInviteCoverImageHandle")) {
                properties._sharableEventInviteCoverImageHandle = 1;
                if (!$util.isString(message.sharableEventInviteCoverImageHandle))
                    return "sharableEventInviteCoverImageHandle: string expected";
            }
            if (message.sharableEventInviteLastUpdatedTsUsec != null && $Object.hasOwnProperty.call(message, "sharableEventInviteLastUpdatedTsUsec")) {
                properties._sharableEventInviteLastUpdatedTsUsec = 1;
                if (!$util.isInteger(message.sharableEventInviteLastUpdatedTsUsec) && !(message.sharableEventInviteLastUpdatedTsUsec && $util.isInteger(message.sharableEventInviteLastUpdatedTsUsec.low) && $util.isInteger(message.sharableEventInviteLastUpdatedTsUsec.high)))
                    return "sharableEventInviteLastUpdatedTsUsec: integer|Long expected";
            }
            if (message.reportingTokenContentInfo != null && $Object.hasOwnProperty.call(message, "reportingTokenContentInfo")) {
                properties._reportingTokenContentInfo = 1;
                {
                    var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.verify(message.reportingTokenContentInfo, _depth + 1);
                    if (error)
                        return "reportingTokenContentInfo." + error;
                }
            }
            if (message.pollShuffleOptions != null && $Object.hasOwnProperty.call(message, "pollShuffleOptions")) {
                properties._pollShuffleOptions = 1;
                if (typeof message.pollShuffleOptions !== "boolean")
                    return "pollShuffleOptions: boolean expected";
            }
            if (message.openingEncryptionNoticeOrigin != null && $Object.hasOwnProperty.call(message, "openingEncryptionNoticeOrigin")) {
                properties._openingEncryptionNoticeOrigin = 1;
                if (typeof message.openingEncryptionNoticeOrigin !== "number" || (message.openingEncryptionNoticeOrigin | 0) !== message.openingEncryptionNoticeOrigin)
                    return "openingEncryptionNoticeOrigin: enum value expected";
            }
            return null;
        };

        /**
         * Creates a MsgOpaqueData message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData} MsgOpaqueData
         */
        MsgOpaqueData.fromObject = function (object, _depth) {
            if (object instanceof $root.MdStorageMsgRowOpaqueData.MsgOpaqueData)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData();
            if (object.body != null)
                message.body = $String(object.body);
            if (object.caption != null)
                message.caption = $String(object.caption);
            if (object.lng != null)
                message.lng = $Number(object.lng);
            if (object.isLive != null)
                message.isLive = $Boolean(object.isLive);
            if (object.lat != null)
                message.lat = $Number(object.lat);
            if (object.paymentAmount1000 != null)
                message.paymentAmount1000 = object.paymentAmount1000 | 0;
            if (object.paymentNoteMsgBody != null)
                message.paymentNoteMsgBody = $String(object.paymentNoteMsgBody);
            if (object.matchedText != null)
                message.matchedText = $String(object.matchedText);
            if (object.title != null)
                message.title = $String(object.title);
            if (object.description != null)
                message.description = $String(object.description);
            if (object.futureproofBuffer != null)
                if (typeof object.futureproofBuffer === "string")
                    $util.base64.decode(object.futureproofBuffer, message.futureproofBuffer = $util.newBuffer($util.base64.length(object.futureproofBuffer)), 0);
                else if (object.futureproofBuffer.length >= 0)
                    message.futureproofBuffer = object.futureproofBuffer;
            if (object.clientUrl != null)
                message.clientUrl = $String(object.clientUrl);
            if (object.loc != null)
                message.loc = $String(object.loc);
            if (object.pollName != null)
                message.pollName = $String(object.pollName);
            if (object.pollOptions) {
                if (!$Array.isArray(object.pollOptions))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.pollOptions: array expected");
                message.pollOptions = $Array(object.pollOptions.length);
                for (var i = 0; i < object.pollOptions.length; ++i) {
                    if (!$util.isObject(object.pollOptions[i]))
                        throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.pollOptions: object expected");
                    message.pollOptions[i] = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.fromObject(object.pollOptions[i], _depth + 1);
                }
            }
            if (object.pollSelectableOptionsCount != null)
                message.pollSelectableOptionsCount = object.pollSelectableOptionsCount >>> 0;
            if (object.messageSecret != null)
                if (typeof object.messageSecret === "string")
                    $util.base64.decode(object.messageSecret, message.messageSecret = $util.newBuffer($util.base64.length(object.messageSecret)), 0);
                else if (object.messageSecret.length >= 0)
                    message.messageSecret = object.messageSecret;
            if (object.originalSelfAuthor != null)
                message.originalSelfAuthor = $String(object.originalSelfAuthor);
            if (object.senderTimestampMs != null)
                if ($util.Long)
                    message.senderTimestampMs = $util.Long.fromValue(object.senderTimestampMs, false);
                else if (typeof object.senderTimestampMs === "string")
                    message.senderTimestampMs = $parseInt(object.senderTimestampMs, 10);
                else if (typeof object.senderTimestampMs === "number")
                    message.senderTimestampMs = object.senderTimestampMs;
                else if (typeof object.senderTimestampMs === "object")
                    message.senderTimestampMs = new $util.LongBits(object.senderTimestampMs.low >>> 0, object.senderTimestampMs.high >>> 0).toNumber();
            if (object.pollUpdateParentKey != null)
                message.pollUpdateParentKey = $String(object.pollUpdateParentKey);
            if (object.encPollVote != null) {
                if (!$util.isObject(object.encPollVote))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.encPollVote: object expected");
                message.encPollVote = $root.MdStorageMsgRowOpaqueData.PollEncValue.fromObject(object.encPollVote, _depth + 1);
            }
            if (object.isSentCagPollCreation != null)
                message.isSentCagPollCreation = $Boolean(object.isSentCagPollCreation);
            switch (object.pollContentType) {
            case "UNKNOWN":
            case 0:
                message.pollContentType = 0;
                break;
            case "TEXT":
            case 1:
                message.pollContentType = 1;
                break;
            case "IMAGE":
            case 2:
                message.pollContentType = 2;
                break;
            default:
                if (typeof object.pollContentType === "number" && (object.pollContentType | 0) === object.pollContentType)
                    message.pollContentType = object.pollContentType;
            }
            switch (object.pollType) {
            case "POLL":
            case 0:
                message.pollType = 0;
                break;
            case "QUIZ":
            case 1:
                message.pollType = 1;
                break;
            default:
                if (typeof object.pollType === "number" && (object.pollType | 0) === object.pollType)
                    message.pollType = object.pollType;
            }
            if (object.correctOptionIndex != null)
                message.correctOptionIndex = object.correctOptionIndex | 0;
            if (object.pollVotesSnapshot != null) {
                if (!$util.isObject(object.pollVotesSnapshot))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.pollVotesSnapshot: object expected");
                message.pollVotesSnapshot = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.fromObject(object.pollVotesSnapshot, _depth + 1);
            }
            if (object.encReactionTargetMessageKey != null)
                message.encReactionTargetMessageKey = $String(object.encReactionTargetMessageKey);
            if (object.encReactionEncPayload != null)
                if (typeof object.encReactionEncPayload === "string")
                    $util.base64.decode(object.encReactionEncPayload, message.encReactionEncPayload = $util.newBuffer($util.base64.length(object.encReactionEncPayload)), 0);
                else if (object.encReactionEncPayload.length >= 0)
                    message.encReactionEncPayload = object.encReactionEncPayload;
            if (object.encReactionEncIv != null)
                if (typeof object.encReactionEncIv === "string")
                    $util.base64.decode(object.encReactionEncIv, message.encReactionEncIv = $util.newBuffer($util.base64.length(object.encReactionEncIv)), 0);
                else if (object.encReactionEncIv.length >= 0)
                    message.encReactionEncIv = object.encReactionEncIv;
            if (object.botMessageSecret != null)
                if (typeof object.botMessageSecret === "string")
                    $util.base64.decode(object.botMessageSecret, message.botMessageSecret = $util.newBuffer($util.base64.length(object.botMessageSecret)), 0);
                else if (object.botMessageSecret.length >= 0)
                    message.botMessageSecret = object.botMessageSecret;
            if (object.targetMessageKey != null)
                message.targetMessageKey = $String(object.targetMessageKey);
            if (object.encPayload != null)
                if (typeof object.encPayload === "string")
                    $util.base64.decode(object.encPayload, message.encPayload = $util.newBuffer($util.base64.length(object.encPayload)), 0);
                else if (object.encPayload.length >= 0)
                    message.encPayload = object.encPayload;
            if (object.encIv != null)
                if (typeof object.encIv === "string")
                    $util.base64.decode(object.encIv, message.encIv = $util.newBuffer($util.base64.length(object.encIv)), 0);
                else if (object.encIv.length >= 0)
                    message.encIv = object.encIv;
            if (object.eventName != null)
                message.eventName = $String(object.eventName);
            if (object.isEventCanceled != null)
                message.isEventCanceled = $Boolean(object.isEventCanceled);
            if (object.eventDescription != null)
                message.eventDescription = $String(object.eventDescription);
            if (object.eventJoinLink != null)
                message.eventJoinLink = $String(object.eventJoinLink);
            if (object.eventStartTime != null)
                if ($util.Long)
                    message.eventStartTime = $util.Long.fromValue(object.eventStartTime, false);
                else if (typeof object.eventStartTime === "string")
                    message.eventStartTime = $parseInt(object.eventStartTime, 10);
                else if (typeof object.eventStartTime === "number")
                    message.eventStartTime = object.eventStartTime;
                else if (typeof object.eventStartTime === "object")
                    message.eventStartTime = new $util.LongBits(object.eventStartTime.low >>> 0, object.eventStartTime.high >>> 0).toNumber();
            if (object.eventLocation != null) {
                if (!$util.isObject(object.eventLocation))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.eventLocation: object expected");
                message.eventLocation = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.fromObject(object.eventLocation, _depth + 1);
            }
            if (object.eventEndTime != null)
                if ($util.Long)
                    message.eventEndTime = $util.Long.fromValue(object.eventEndTime, false);
                else if (typeof object.eventEndTime === "string")
                    message.eventEndTime = $parseInt(object.eventEndTime, 10);
                else if (typeof object.eventEndTime === "number")
                    message.eventEndTime = object.eventEndTime;
                else if (typeof object.eventEndTime === "object")
                    message.eventEndTime = new $util.LongBits(object.eventEndTime.low >>> 0, object.eventEndTime.high >>> 0).toNumber();
            if (object.eventIsScheduledCall != null)
                message.eventIsScheduledCall = $Boolean(object.eventIsScheduledCall);
            if (object.eventExtraGuestsAllowed != null)
                message.eventExtraGuestsAllowed = $Boolean(object.eventExtraGuestsAllowed);
            if (object.plainProtobufBytes != null)
                if (typeof object.plainProtobufBytes === "string")
                    $util.base64.decode(object.plainProtobufBytes, message.plainProtobufBytes = $util.newBuffer($util.base64.length(object.plainProtobufBytes)), 0);
                else if (object.plainProtobufBytes.length >= 0)
                    message.plainProtobufBytes = object.plainProtobufBytes;
            if (object.quarantineExtractedText != null)
                message.quarantineExtractedText = $String(object.quarantineExtractedText);
            if (object.pollEndTime != null)
                if ($util.Long)
                    message.pollEndTime = $util.Long.fromValue(object.pollEndTime, false);
                else if (typeof object.pollEndTime === "string")
                    message.pollEndTime = $parseInt(object.pollEndTime, 10);
                else if (typeof object.pollEndTime === "number")
                    message.pollEndTime = object.pollEndTime;
                else if (typeof object.pollEndTime === "object")
                    message.pollEndTime = new $util.LongBits(object.pollEndTime.low >>> 0, object.pollEndTime.high >>> 0).toNumber();
            if (object.pollHideVoterNames != null)
                message.pollHideVoterNames = $Boolean(object.pollHideVoterNames);
            if (object.pollAllowAddOption != null)
                message.pollAllowAddOption = $Boolean(object.pollAllowAddOption);
            if (object.sharableEventInviteId != null)
                message.sharableEventInviteId = $String(object.sharableEventInviteId);
            if (object.sharableEventInviteTitle != null)
                message.sharableEventInviteTitle = $String(object.sharableEventInviteTitle);
            if (object.sharableEventInviteStartTime != null)
                if ($util.Long)
                    message.sharableEventInviteStartTime = $util.Long.fromValue(object.sharableEventInviteStartTime, false);
                else if (typeof object.sharableEventInviteStartTime === "string")
                    message.sharableEventInviteStartTime = $parseInt(object.sharableEventInviteStartTime, 10);
                else if (typeof object.sharableEventInviteStartTime === "number")
                    message.sharableEventInviteStartTime = object.sharableEventInviteStartTime;
                else if (typeof object.sharableEventInviteStartTime === "object")
                    message.sharableEventInviteStartTime = new $util.LongBits(object.sharableEventInviteStartTime.low >>> 0, object.sharableEventInviteStartTime.high >>> 0).toNumber();
            if (object.sharableEventInviteEndTime != null)
                if ($util.Long)
                    message.sharableEventInviteEndTime = $util.Long.fromValue(object.sharableEventInviteEndTime, false);
                else if (typeof object.sharableEventInviteEndTime === "string")
                    message.sharableEventInviteEndTime = $parseInt(object.sharableEventInviteEndTime, 10);
                else if (typeof object.sharableEventInviteEndTime === "number")
                    message.sharableEventInviteEndTime = object.sharableEventInviteEndTime;
                else if (typeof object.sharableEventInviteEndTime === "object")
                    message.sharableEventInviteEndTime = new $util.LongBits(object.sharableEventInviteEndTime.low >>> 0, object.sharableEventInviteEndTime.high >>> 0).toNumber();
            if (object.sharableEventInviteCaption != null)
                message.sharableEventInviteCaption = $String(object.sharableEventInviteCaption);
            if (object.sharableEventInviteIsCanceled != null)
                message.sharableEventInviteIsCanceled = $Boolean(object.sharableEventInviteIsCanceled);
            if (object.sharableEventInviteJpegThumbnail != null)
                if (typeof object.sharableEventInviteJpegThumbnail === "string")
                    $util.base64.decode(object.sharableEventInviteJpegThumbnail, message.sharableEventInviteJpegThumbnail = $util.newBuffer($util.base64.length(object.sharableEventInviteJpegThumbnail)), 0);
                else if (object.sharableEventInviteJpegThumbnail.length >= 0)
                    message.sharableEventInviteJpegThumbnail = object.sharableEventInviteJpegThumbnail;
            if (object.sharableEventInviteCallLink != null)
                message.sharableEventInviteCallLink = $String(object.sharableEventInviteCallLink);
            if (object.mediaPngThumbnail != null)
                message.mediaPngThumbnail = $String(object.mediaPngThumbnail);
            if (object.qrUrl != null)
                message.qrUrl = $String(object.qrUrl);
            if (object.musicData != null) {
                if (!$util.isObject(object.musicData))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.musicData: object expected");
                message.musicData = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.fromObject(object.musicData, _depth + 1);
            }
            if (object.pollAddedOptionName != null)
                message.pollAddedOptionName = $String(object.pollAddedOptionName);
            if (object.sharableEventInviteStatus != null)
                message.sharableEventInviteStatus = $String(object.sharableEventInviteStatus);
            if (object.sharableEventInviteLocationName != null)
                message.sharableEventInviteLocationName = $String(object.sharableEventInviteLocationName);
            if (object.sharableEventInviteCoverImageHandle != null)
                message.sharableEventInviteCoverImageHandle = $String(object.sharableEventInviteCoverImageHandle);
            if (object.sharableEventInviteLastUpdatedTsUsec != null)
                if ($util.Long)
                    message.sharableEventInviteLastUpdatedTsUsec = $util.Long.fromValue(object.sharableEventInviteLastUpdatedTsUsec, false);
                else if (typeof object.sharableEventInviteLastUpdatedTsUsec === "string")
                    message.sharableEventInviteLastUpdatedTsUsec = $parseInt(object.sharableEventInviteLastUpdatedTsUsec, 10);
                else if (typeof object.sharableEventInviteLastUpdatedTsUsec === "number")
                    message.sharableEventInviteLastUpdatedTsUsec = object.sharableEventInviteLastUpdatedTsUsec;
                else if (typeof object.sharableEventInviteLastUpdatedTsUsec === "object")
                    message.sharableEventInviteLastUpdatedTsUsec = new $util.LongBits(object.sharableEventInviteLastUpdatedTsUsec.low >>> 0, object.sharableEventInviteLastUpdatedTsUsec.high >>> 0).toNumber();
            if (object.reportingTokenContentInfo != null) {
                if (!$util.isObject(object.reportingTokenContentInfo))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.reportingTokenContentInfo: object expected");
                message.reportingTokenContentInfo = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.fromObject(object.reportingTokenContentInfo, _depth + 1);
            }
            if (object.pollShuffleOptions != null)
                message.pollShuffleOptions = $Boolean(object.pollShuffleOptions);
            switch (object.openingEncryptionNoticeOrigin) {
            case "UNKNOWN":
            case 0:
                message.openingEncryptionNoticeOrigin = 0;
                break;
            case "WEB":
            case 1:
                message.openingEncryptionNoticeOrigin = 1;
                break;
            case "OMITTED_HISTORY":
            case 2:
                message.openingEncryptionNoticeOrigin = 2;
                break;
            default:
                if (typeof object.openingEncryptionNoticeOrigin === "number" && (object.openingEncryptionNoticeOrigin | 0) === object.openingEncryptionNoticeOrigin)
                    message.openingEncryptionNoticeOrigin = object.openingEncryptionNoticeOrigin;
            }
            return message;
        };

        /**
         * Creates a plain object from a MsgOpaqueData message. Also converts values to other types if specified.
         * @function toObject
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @static
         * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData} message MsgOpaqueData
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MsgOpaqueData.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (options.arrays || options.defaults)
                object.pollOptions = [];
            if (message.body != null && $Object.hasOwnProperty.call(message, "body"))
                object.body = message.body;
            if (message.caption != null && $Object.hasOwnProperty.call(message, "caption"))
                object.caption = message.caption;
            if (message.lng != null && $Object.hasOwnProperty.call(message, "lng"))
                object.lng = options.json && !$isFinite(message.lng) ? $String(message.lng) : message.lng;
            if (message.isLive != null && $Object.hasOwnProperty.call(message, "isLive"))
                object.isLive = message.isLive;
            if (message.lat != null && $Object.hasOwnProperty.call(message, "lat"))
                object.lat = options.json && !$isFinite(message.lat) ? $String(message.lat) : message.lat;
            if (message.paymentAmount1000 != null && $Object.hasOwnProperty.call(message, "paymentAmount1000"))
                object.paymentAmount1000 = message.paymentAmount1000;
            if (message.paymentNoteMsgBody != null && $Object.hasOwnProperty.call(message, "paymentNoteMsgBody"))
                object.paymentNoteMsgBody = message.paymentNoteMsgBody;
            if (message.matchedText != null && $Object.hasOwnProperty.call(message, "matchedText"))
                object.matchedText = message.matchedText;
            if (message.title != null && $Object.hasOwnProperty.call(message, "title"))
                object.title = message.title;
            if (message.description != null && $Object.hasOwnProperty.call(message, "description"))
                object.description = message.description;
            if (message.futureproofBuffer != null && $Object.hasOwnProperty.call(message, "futureproofBuffer"))
                object.futureproofBuffer = options.bytes === $String ? $util.base64.encode(message.futureproofBuffer, 0, message.futureproofBuffer.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.futureproofBuffer) : message.futureproofBuffer;
            if (message.clientUrl != null && $Object.hasOwnProperty.call(message, "clientUrl"))
                object.clientUrl = message.clientUrl;
            if (message.loc != null && $Object.hasOwnProperty.call(message, "loc"))
                object.loc = message.loc;
            if (message.pollName != null && $Object.hasOwnProperty.call(message, "pollName"))
                object.pollName = message.pollName;
            if (message.pollOptions && message.pollOptions.length) {
                object.pollOptions = $Array(message.pollOptions.length);
                for (var j = 0; j < message.pollOptions.length; ++j)
                    object.pollOptions[j] = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.toObject(message.pollOptions[j], options, _depth + 1);
            }
            if (message.pollSelectableOptionsCount != null && $Object.hasOwnProperty.call(message, "pollSelectableOptionsCount"))
                object.pollSelectableOptionsCount = message.pollSelectableOptionsCount;
            if (message.messageSecret != null && $Object.hasOwnProperty.call(message, "messageSecret"))
                object.messageSecret = options.bytes === $String ? $util.base64.encode(message.messageSecret, 0, message.messageSecret.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.messageSecret) : message.messageSecret;
            if (message.senderTimestampMs != null && $Object.hasOwnProperty.call(message, "senderTimestampMs"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.senderTimestampMs = typeof message.senderTimestampMs === "number" ? $BigInt(message.senderTimestampMs) : $util.Long.fromBits(message.senderTimestampMs.low >>> 0, message.senderTimestampMs.high >>> 0, false).toBigInt();
                else if (typeof message.senderTimestampMs === "number")
                    object.senderTimestampMs = options.longs === $String ? $String(message.senderTimestampMs) : message.senderTimestampMs;
                else
                    object.senderTimestampMs = options.longs === $String ? $util.Long.prototype.toString.call(message.senderTimestampMs) : options.longs === $Number ? new $util.LongBits(message.senderTimestampMs.low >>> 0, message.senderTimestampMs.high >>> 0).toNumber() : message.senderTimestampMs;
            if (message.pollUpdateParentKey != null && $Object.hasOwnProperty.call(message, "pollUpdateParentKey"))
                object.pollUpdateParentKey = message.pollUpdateParentKey;
            if (message.encPollVote != null && $Object.hasOwnProperty.call(message, "encPollVote"))
                object.encPollVote = $root.MdStorageMsgRowOpaqueData.PollEncValue.toObject(message.encPollVote, options, _depth + 1);
            if (message.encReactionTargetMessageKey != null && $Object.hasOwnProperty.call(message, "encReactionTargetMessageKey"))
                object.encReactionTargetMessageKey = message.encReactionTargetMessageKey;
            if (message.encReactionEncPayload != null && $Object.hasOwnProperty.call(message, "encReactionEncPayload"))
                object.encReactionEncPayload = options.bytes === $String ? $util.base64.encode(message.encReactionEncPayload, 0, message.encReactionEncPayload.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.encReactionEncPayload) : message.encReactionEncPayload;
            if (message.encReactionEncIv != null && $Object.hasOwnProperty.call(message, "encReactionEncIv"))
                object.encReactionEncIv = options.bytes === $String ? $util.base64.encode(message.encReactionEncIv, 0, message.encReactionEncIv.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.encReactionEncIv) : message.encReactionEncIv;
            if (message.isSentCagPollCreation != null && $Object.hasOwnProperty.call(message, "isSentCagPollCreation"))
                object.isSentCagPollCreation = message.isSentCagPollCreation;
            if (message.botMessageSecret != null && $Object.hasOwnProperty.call(message, "botMessageSecret"))
                object.botMessageSecret = options.bytes === $String ? $util.base64.encode(message.botMessageSecret, 0, message.botMessageSecret.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.botMessageSecret) : message.botMessageSecret;
            if (message.targetMessageKey != null && $Object.hasOwnProperty.call(message, "targetMessageKey"))
                object.targetMessageKey = message.targetMessageKey;
            if (message.encPayload != null && $Object.hasOwnProperty.call(message, "encPayload"))
                object.encPayload = options.bytes === $String ? $util.base64.encode(message.encPayload, 0, message.encPayload.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.encPayload) : message.encPayload;
            if (message.encIv != null && $Object.hasOwnProperty.call(message, "encIv"))
                object.encIv = options.bytes === $String ? $util.base64.encode(message.encIv, 0, message.encIv.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.encIv) : message.encIv;
            if (message.eventName != null && $Object.hasOwnProperty.call(message, "eventName"))
                object.eventName = message.eventName;
            if (message.isEventCanceled != null && $Object.hasOwnProperty.call(message, "isEventCanceled"))
                object.isEventCanceled = message.isEventCanceled;
            if (message.eventDescription != null && $Object.hasOwnProperty.call(message, "eventDescription"))
                object.eventDescription = message.eventDescription;
            if (message.eventJoinLink != null && $Object.hasOwnProperty.call(message, "eventJoinLink"))
                object.eventJoinLink = message.eventJoinLink;
            if (message.eventStartTime != null && $Object.hasOwnProperty.call(message, "eventStartTime"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.eventStartTime = typeof message.eventStartTime === "number" ? $BigInt(message.eventStartTime) : $util.Long.fromBits(message.eventStartTime.low >>> 0, message.eventStartTime.high >>> 0, false).toBigInt();
                else if (typeof message.eventStartTime === "number")
                    object.eventStartTime = options.longs === $String ? $String(message.eventStartTime) : message.eventStartTime;
                else
                    object.eventStartTime = options.longs === $String ? $util.Long.prototype.toString.call(message.eventStartTime) : options.longs === $Number ? new $util.LongBits(message.eventStartTime.low >>> 0, message.eventStartTime.high >>> 0).toNumber() : message.eventStartTime;
            if (message.eventLocation != null && $Object.hasOwnProperty.call(message, "eventLocation"))
                object.eventLocation = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.toObject(message.eventLocation, options, _depth + 1);
            if (message.eventEndTime != null && $Object.hasOwnProperty.call(message, "eventEndTime"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.eventEndTime = typeof message.eventEndTime === "number" ? $BigInt(message.eventEndTime) : $util.Long.fromBits(message.eventEndTime.low >>> 0, message.eventEndTime.high >>> 0, false).toBigInt();
                else if (typeof message.eventEndTime === "number")
                    object.eventEndTime = options.longs === $String ? $String(message.eventEndTime) : message.eventEndTime;
                else
                    object.eventEndTime = options.longs === $String ? $util.Long.prototype.toString.call(message.eventEndTime) : options.longs === $Number ? new $util.LongBits(message.eventEndTime.low >>> 0, message.eventEndTime.high >>> 0).toNumber() : message.eventEndTime;
            if (message.pollVotesSnapshot != null && $Object.hasOwnProperty.call(message, "pollVotesSnapshot"))
                object.pollVotesSnapshot = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.toObject(message.pollVotesSnapshot, options, _depth + 1);
            if (message.pollContentType != null && $Object.hasOwnProperty.call(message, "pollContentType"))
                object.pollContentType = options.enums === $String ? $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollContentType[message.pollContentType] === $undefined ? message.pollContentType : $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollContentType[message.pollContentType] : message.pollContentType;
            if (message.plainProtobufBytes != null && $Object.hasOwnProperty.call(message, "plainProtobufBytes"))
                object.plainProtobufBytes = options.bytes === $String ? $util.base64.encode(message.plainProtobufBytes, 0, message.plainProtobufBytes.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.plainProtobufBytes) : message.plainProtobufBytes;
            if (message.eventIsScheduledCall != null && $Object.hasOwnProperty.call(message, "eventIsScheduledCall"))
                object.eventIsScheduledCall = message.eventIsScheduledCall;
            if (message.eventExtraGuestsAllowed != null && $Object.hasOwnProperty.call(message, "eventExtraGuestsAllowed"))
                object.eventExtraGuestsAllowed = message.eventExtraGuestsAllowed;
            if (message.pollType != null && $Object.hasOwnProperty.call(message, "pollType"))
                object.pollType = options.enums === $String ? $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollType[message.pollType] === $undefined ? message.pollType : $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollType[message.pollType] : message.pollType;
            if (message.correctOptionIndex != null && $Object.hasOwnProperty.call(message, "correctOptionIndex"))
                object.correctOptionIndex = message.correctOptionIndex;
            if (message.quarantineExtractedText != null && $Object.hasOwnProperty.call(message, "quarantineExtractedText"))
                object.quarantineExtractedText = message.quarantineExtractedText;
            if (message.pollEndTime != null && $Object.hasOwnProperty.call(message, "pollEndTime"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.pollEndTime = typeof message.pollEndTime === "number" ? $BigInt(message.pollEndTime) : $util.Long.fromBits(message.pollEndTime.low >>> 0, message.pollEndTime.high >>> 0, false).toBigInt();
                else if (typeof message.pollEndTime === "number")
                    object.pollEndTime = options.longs === $String ? $String(message.pollEndTime) : message.pollEndTime;
                else
                    object.pollEndTime = options.longs === $String ? $util.Long.prototype.toString.call(message.pollEndTime) : options.longs === $Number ? new $util.LongBits(message.pollEndTime.low >>> 0, message.pollEndTime.high >>> 0).toNumber() : message.pollEndTime;
            if (message.pollHideVoterNames != null && $Object.hasOwnProperty.call(message, "pollHideVoterNames"))
                object.pollHideVoterNames = message.pollHideVoterNames;
            if (message.originalSelfAuthor != null && $Object.hasOwnProperty.call(message, "originalSelfAuthor"))
                object.originalSelfAuthor = message.originalSelfAuthor;
            if (message.pollAllowAddOption != null && $Object.hasOwnProperty.call(message, "pollAllowAddOption"))
                object.pollAllowAddOption = message.pollAllowAddOption;
            if (message.sharableEventInviteId != null && $Object.hasOwnProperty.call(message, "sharableEventInviteId"))
                object.sharableEventInviteId = message.sharableEventInviteId;
            if (message.sharableEventInviteTitle != null && $Object.hasOwnProperty.call(message, "sharableEventInviteTitle"))
                object.sharableEventInviteTitle = message.sharableEventInviteTitle;
            if (message.sharableEventInviteStartTime != null && $Object.hasOwnProperty.call(message, "sharableEventInviteStartTime"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.sharableEventInviteStartTime = typeof message.sharableEventInviteStartTime === "number" ? $BigInt(message.sharableEventInviteStartTime) : $util.Long.fromBits(message.sharableEventInviteStartTime.low >>> 0, message.sharableEventInviteStartTime.high >>> 0, false).toBigInt();
                else if (typeof message.sharableEventInviteStartTime === "number")
                    object.sharableEventInviteStartTime = options.longs === $String ? $String(message.sharableEventInviteStartTime) : message.sharableEventInviteStartTime;
                else
                    object.sharableEventInviteStartTime = options.longs === $String ? $util.Long.prototype.toString.call(message.sharableEventInviteStartTime) : options.longs === $Number ? new $util.LongBits(message.sharableEventInviteStartTime.low >>> 0, message.sharableEventInviteStartTime.high >>> 0).toNumber() : message.sharableEventInviteStartTime;
            if (message.sharableEventInviteEndTime != null && $Object.hasOwnProperty.call(message, "sharableEventInviteEndTime"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.sharableEventInviteEndTime = typeof message.sharableEventInviteEndTime === "number" ? $BigInt(message.sharableEventInviteEndTime) : $util.Long.fromBits(message.sharableEventInviteEndTime.low >>> 0, message.sharableEventInviteEndTime.high >>> 0, false).toBigInt();
                else if (typeof message.sharableEventInviteEndTime === "number")
                    object.sharableEventInviteEndTime = options.longs === $String ? $String(message.sharableEventInviteEndTime) : message.sharableEventInviteEndTime;
                else
                    object.sharableEventInviteEndTime = options.longs === $String ? $util.Long.prototype.toString.call(message.sharableEventInviteEndTime) : options.longs === $Number ? new $util.LongBits(message.sharableEventInviteEndTime.low >>> 0, message.sharableEventInviteEndTime.high >>> 0).toNumber() : message.sharableEventInviteEndTime;
            if (message.sharableEventInviteCaption != null && $Object.hasOwnProperty.call(message, "sharableEventInviteCaption"))
                object.sharableEventInviteCaption = message.sharableEventInviteCaption;
            if (message.sharableEventInviteIsCanceled != null && $Object.hasOwnProperty.call(message, "sharableEventInviteIsCanceled"))
                object.sharableEventInviteIsCanceled = message.sharableEventInviteIsCanceled;
            if (message.sharableEventInviteJpegThumbnail != null && $Object.hasOwnProperty.call(message, "sharableEventInviteJpegThumbnail"))
                object.sharableEventInviteJpegThumbnail = options.bytes === $String ? $util.base64.encode(message.sharableEventInviteJpegThumbnail, 0, message.sharableEventInviteJpegThumbnail.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.sharableEventInviteJpegThumbnail) : message.sharableEventInviteJpegThumbnail;
            if (message.sharableEventInviteCallLink != null && $Object.hasOwnProperty.call(message, "sharableEventInviteCallLink"))
                object.sharableEventInviteCallLink = message.sharableEventInviteCallLink;
            if (message.mediaPngThumbnail != null && $Object.hasOwnProperty.call(message, "mediaPngThumbnail"))
                object.mediaPngThumbnail = message.mediaPngThumbnail;
            if (message.qrUrl != null && $Object.hasOwnProperty.call(message, "qrUrl"))
                object.qrUrl = message.qrUrl;
            if (message.musicData != null && $Object.hasOwnProperty.call(message, "musicData"))
                object.musicData = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.toObject(message.musicData, options, _depth + 1);
            if (message.pollAddedOptionName != null && $Object.hasOwnProperty.call(message, "pollAddedOptionName"))
                object.pollAddedOptionName = message.pollAddedOptionName;
            if (message.sharableEventInviteStatus != null && $Object.hasOwnProperty.call(message, "sharableEventInviteStatus"))
                object.sharableEventInviteStatus = message.sharableEventInviteStatus;
            if (message.sharableEventInviteLocationName != null && $Object.hasOwnProperty.call(message, "sharableEventInviteLocationName"))
                object.sharableEventInviteLocationName = message.sharableEventInviteLocationName;
            if (message.sharableEventInviteCoverImageHandle != null && $Object.hasOwnProperty.call(message, "sharableEventInviteCoverImageHandle"))
                object.sharableEventInviteCoverImageHandle = message.sharableEventInviteCoverImageHandle;
            if (message.sharableEventInviteLastUpdatedTsUsec != null && $Object.hasOwnProperty.call(message, "sharableEventInviteLastUpdatedTsUsec"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.sharableEventInviteLastUpdatedTsUsec = typeof message.sharableEventInviteLastUpdatedTsUsec === "number" ? $BigInt(message.sharableEventInviteLastUpdatedTsUsec) : $util.Long.fromBits(message.sharableEventInviteLastUpdatedTsUsec.low >>> 0, message.sharableEventInviteLastUpdatedTsUsec.high >>> 0, false).toBigInt();
                else if (typeof message.sharableEventInviteLastUpdatedTsUsec === "number")
                    object.sharableEventInviteLastUpdatedTsUsec = options.longs === $String ? $String(message.sharableEventInviteLastUpdatedTsUsec) : message.sharableEventInviteLastUpdatedTsUsec;
                else
                    object.sharableEventInviteLastUpdatedTsUsec = options.longs === $String ? $util.Long.prototype.toString.call(message.sharableEventInviteLastUpdatedTsUsec) : options.longs === $Number ? new $util.LongBits(message.sharableEventInviteLastUpdatedTsUsec.low >>> 0, message.sharableEventInviteLastUpdatedTsUsec.high >>> 0).toNumber() : message.sharableEventInviteLastUpdatedTsUsec;
            if (message.reportingTokenContentInfo != null && $Object.hasOwnProperty.call(message, "reportingTokenContentInfo"))
                object.reportingTokenContentInfo = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.toObject(message.reportingTokenContentInfo, options, _depth + 1);
            if (message.pollShuffleOptions != null && $Object.hasOwnProperty.call(message, "pollShuffleOptions"))
                object.pollShuffleOptions = message.pollShuffleOptions;
            if (message.openingEncryptionNoticeOrigin != null && $Object.hasOwnProperty.call(message, "openingEncryptionNoticeOrigin"))
                object.openingEncryptionNoticeOrigin = options.enums === $String ? $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.OpeningEncryptionNoticeOrigin[message.openingEncryptionNoticeOrigin] === $undefined ? message.openingEncryptionNoticeOrigin : $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.OpeningEncryptionNoticeOrigin[message.openingEncryptionNoticeOrigin] : message.openingEncryptionNoticeOrigin;
            return object;
        };

        /**
         * Converts this MsgOpaqueData to JSON.
         * @function toJSON
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MsgOpaqueData.prototype.toJSON = function() {
            return MsgOpaqueData.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for MsgOpaqueData
         * @function getTypeUrl
         * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        MsgOpaqueData.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/MdStorageMsgRowOpaqueData.MsgOpaqueData";
        };

        MsgOpaqueData.EventLocation = (function() {

            /**
             * Properties of an EventLocation.
             * @typedef {Object} MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties
             * @property {number|null} [degreesLatitude] EventLocation degreesLatitude
             * @property {number|null} [degreesLongitude] EventLocation degreesLongitude
             * @property {string|null} [name] EventLocation name
             * @property {string|null} [address] EventLocation address
             * @property {string|null} [url] EventLocation url
             * @property {Uint8Array|null} [jpegThumbnail] EventLocation jpegThumbnail
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of an EventLocation.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @interface IEventLocation
             * @augments MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties
             * @deprecated Use MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties instead.
             */

            /**
             * Shape of an EventLocation.
             * @typedef {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties} MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Shape
             */

            /**
             * Constructs a new EventLocation.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @classdesc Represents an EventLocation.
             * @constructor
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var EventLocation = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * EventLocation degreesLatitude.
             * @member {number|null|undefined} degreesLatitude
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @instance
             */
            EventLocation.prototype.degreesLatitude = null;

            /**
             * EventLocation degreesLongitude.
             * @member {number|null|undefined} degreesLongitude
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @instance
             */
            EventLocation.prototype.degreesLongitude = null;

            /**
             * EventLocation name.
             * @member {string|null|undefined} name
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @instance
             */
            EventLocation.prototype.name = null;

            /**
             * EventLocation address.
             * @member {string|null|undefined} address
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @instance
             */
            EventLocation.prototype.address = null;

            /**
             * EventLocation url.
             * @member {string|null|undefined} url
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @instance
             */
            EventLocation.prototype.url = null;

            /**
             * EventLocation jpegThumbnail.
             * @member {Uint8Array|null|undefined} jpegThumbnail
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @instance
             */
            EventLocation.prototype.jpegThumbnail = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(EventLocation.prototype, "_degreesLatitude", {
                get: $util.oneOfGetter($oneOfFields = ["degreesLatitude"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(EventLocation.prototype, "_degreesLongitude", {
                get: $util.oneOfGetter($oneOfFields = ["degreesLongitude"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(EventLocation.prototype, "_name", {
                get: $util.oneOfGetter($oneOfFields = ["name"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(EventLocation.prototype, "_address", {
                get: $util.oneOfGetter($oneOfFields = ["address"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(EventLocation.prototype, "_url", {
                get: $util.oneOfGetter($oneOfFields = ["url"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(EventLocation.prototype, "_jpegThumbnail", {
                get: $util.oneOfGetter($oneOfFields = ["jpegThumbnail"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new EventLocation instance using the specified properties.
             * @function create
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties=} [properties] Properties to set
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation} EventLocation instance
             * @type {{
             *   (properties: MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Shape): MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation & MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Shape;
             *   (properties?: MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties): MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation;
             * }}
             */
            EventLocation.create = function(properties) {
                return new EventLocation(properties);
            };

            /**
             * Encodes the specified EventLocation message. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.verify|verify} messages.
             * @function encode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties} message EventLocation message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            EventLocation.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.degreesLatitude != null && $Object.hasOwnProperty.call(message, "degreesLatitude"))
                    writer.uint32(/* id 1, wireType 1 =*/9).double(message.degreesLatitude);
                if (message.degreesLongitude != null && $Object.hasOwnProperty.call(message, "degreesLongitude"))
                    writer.uint32(/* id 2, wireType 1 =*/17).double(message.degreesLongitude);
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.name);
                if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.address);
                if (message.url != null && $Object.hasOwnProperty.call(message, "url"))
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.url);
                if (message.jpegThumbnail != null && $Object.hasOwnProperty.call(message, "jpegThumbnail"))
                    writer.uint32(/* id 6, wireType 2 =*/50).bytes(message.jpegThumbnail);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified EventLocation message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.verify|verify} messages.
             * @function encodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Properties} message EventLocation message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            EventLocation.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes an EventLocation message from the specified reader or buffer.
             * @function decode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation & MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Shape} EventLocation
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EventLocation.decode = function (reader, length, _end, _depth, _target) {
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
                message = _target || new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation();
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
                            if (wireType !== 1)
                                break;
                            message.degreesLatitude = reader.double();
                            message._degreesLatitude = "degreesLatitude";
                            continue;
                        }
                    case 2: {
                            if (wireType !== 1)
                                break;
                            message.degreesLongitude = reader.double();
                            message._degreesLongitude = "degreesLongitude";
                            continue;
                        }
                    case 3: {
                            if (wireType !== 2)
                                break;
                            message.name = reader.stringVerify();
                            message._name = "name";
                            continue;
                        }
                    case 4: {
                            if (wireType !== 2)
                                break;
                            message.address = reader.stringVerify();
                            message._address = "address";
                            continue;
                        }
                    case 5: {
                            if (wireType !== 2)
                                break;
                            message.url = reader.stringVerify();
                            message._url = "url";
                            continue;
                        }
                    case 6: {
                            if (wireType !== 2)
                                break;
                            message.jpegThumbnail = reader.bytes();
                            message._jpegThumbnail = "jpegThumbnail";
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
             * Decodes an EventLocation message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation & MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation.$Shape} EventLocation
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EventLocation.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies an EventLocation message.
             * @function verify
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            EventLocation.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.degreesLatitude != null && $Object.hasOwnProperty.call(message, "degreesLatitude")) {
                    properties._degreesLatitude = 1;
                    if (typeof message.degreesLatitude !== "number")
                        return "degreesLatitude: number expected";
                }
                if (message.degreesLongitude != null && $Object.hasOwnProperty.call(message, "degreesLongitude")) {
                    properties._degreesLongitude = 1;
                    if (typeof message.degreesLongitude !== "number")
                        return "degreesLongitude: number expected";
                }
                if (message.name != null && $Object.hasOwnProperty.call(message, "name")) {
                    properties._name = 1;
                    if (!$util.isString(message.name))
                        return "name: string expected";
                }
                if (message.address != null && $Object.hasOwnProperty.call(message, "address")) {
                    properties._address = 1;
                    if (!$util.isString(message.address))
                        return "address: string expected";
                }
                if (message.url != null && $Object.hasOwnProperty.call(message, "url")) {
                    properties._url = 1;
                    if (!$util.isString(message.url))
                        return "url: string expected";
                }
                if (message.jpegThumbnail != null && $Object.hasOwnProperty.call(message, "jpegThumbnail")) {
                    properties._jpegThumbnail = 1;
                    if (!(message.jpegThumbnail && typeof message.jpegThumbnail.length === "number" || $util.isString(message.jpegThumbnail)))
                        return "jpegThumbnail: buffer expected";
                }
                return null;
            };

            /**
             * Creates an EventLocation message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation} EventLocation
             */
            EventLocation.fromObject = function (object, _depth) {
                if (object instanceof $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation();
                if (object.degreesLatitude != null)
                    message.degreesLatitude = $Number(object.degreesLatitude);
                if (object.degreesLongitude != null)
                    message.degreesLongitude = $Number(object.degreesLongitude);
                if (object.name != null)
                    message.name = $String(object.name);
                if (object.address != null)
                    message.address = $String(object.address);
                if (object.url != null)
                    message.url = $String(object.url);
                if (object.jpegThumbnail != null)
                    if (typeof object.jpegThumbnail === "string")
                        $util.base64.decode(object.jpegThumbnail, message.jpegThumbnail = $util.newBuffer($util.base64.length(object.jpegThumbnail)), 0);
                    else if (object.jpegThumbnail.length >= 0)
                        message.jpegThumbnail = object.jpegThumbnail;
                return message;
            };

            /**
             * Creates a plain object from an EventLocation message. Also converts values to other types if specified.
             * @function toObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation} message EventLocation
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            EventLocation.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.degreesLatitude != null && $Object.hasOwnProperty.call(message, "degreesLatitude"))
                    object.degreesLatitude = options.json && !$isFinite(message.degreesLatitude) ? $String(message.degreesLatitude) : message.degreesLatitude;
                if (message.degreesLongitude != null && $Object.hasOwnProperty.call(message, "degreesLongitude"))
                    object.degreesLongitude = options.json && !$isFinite(message.degreesLongitude) ? $String(message.degreesLongitude) : message.degreesLongitude;
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.address != null && $Object.hasOwnProperty.call(message, "address"))
                    object.address = message.address;
                if (message.url != null && $Object.hasOwnProperty.call(message, "url"))
                    object.url = message.url;
                if (message.jpegThumbnail != null && $Object.hasOwnProperty.call(message, "jpegThumbnail"))
                    object.jpegThumbnail = options.bytes === $String ? $util.base64.encode(message.jpegThumbnail, 0, message.jpegThumbnail.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.jpegThumbnail) : message.jpegThumbnail;
                return object;
            };

            /**
             * Converts this EventLocation to JSON.
             * @function toJSON
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            EventLocation.prototype.toJSON = function() {
                return EventLocation.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for EventLocation
             * @function getTypeUrl
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            EventLocation.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/MdStorageMsgRowOpaqueData.MsgOpaqueData.EventLocation";
            };

            return EventLocation;
        })();

        MsgOpaqueData.MusicData = (function() {

            /**
             * Properties of a MusicData.
             * @typedef {Object} MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties
             * @property {string|null} [musicContentMediaId] MusicData musicContentMediaId
             * @property {string|null} [songId] MusicData songId
             * @property {string|null} [author] MusicData author
             * @property {string|null} [title] MusicData title
             * @property {string|null} [songUri] MusicData songUri
             * @property {string|null} [artworkUri] MusicData artworkUri
             * @property {number|null} [style] MusicData style
             * @property {number|null} [songStartTimeMs] MusicData songStartTimeMs
             * @property {number|null} [clipDurationMs] MusicData clipDurationMs
             * @property {boolean|null} [isExplicit] MusicData isExplicit
             * @property {Uint8Array|null} [countryBlocklist] MusicData countryBlocklist
             * @property {string|null} [artistAttribution] MusicData artistAttribution
             * @property {string|null} [artworkDirectPath] MusicData artworkDirectPath
             * @property {Uint8Array|null} [artworkSha256] MusicData artworkSha256
             * @property {Uint8Array|null} [artworkEncSha256] MusicData artworkEncSha256
             * @property {Uint8Array|null} [artworkMediaKey] MusicData artworkMediaKey
             * @property {number|Long|null} [consumptionCheckedAtS] MusicData consumptionCheckedAtS
             * @property {boolean|null} [isAvailableForConsumption] MusicData isAvailableForConsumption
             * @property {Array.<MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties>|null} [lyrics] MusicData lyrics
             * @property {number|Long|null} [lyricsConfirmedAtS] MusicData lyricsConfirmedAtS
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a MusicData.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @interface IMusicData
             * @augments MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties
             * @deprecated Use MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties instead.
             */

            /**
             * Shape of a MusicData.
             * @typedef {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties} MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Shape
             */

            /**
             * Constructs a new MusicData.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @classdesc Represents a MusicData.
             * @constructor
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var MusicData = function (properties) {
                this.lyrics = [];
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * MusicData musicContentMediaId.
             * @member {string|null|undefined} musicContentMediaId
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.musicContentMediaId = null;

            /**
             * MusicData songId.
             * @member {string|null|undefined} songId
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.songId = null;

            /**
             * MusicData author.
             * @member {string|null|undefined} author
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.author = null;

            /**
             * MusicData title.
             * @member {string|null|undefined} title
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.title = null;

            /**
             * MusicData songUri.
             * @member {string|null|undefined} songUri
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.songUri = null;

            /**
             * MusicData artworkUri.
             * @member {string|null|undefined} artworkUri
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.artworkUri = null;

            /**
             * MusicData style.
             * @member {number|null|undefined} style
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.style = null;

            /**
             * MusicData songStartTimeMs.
             * @member {number|null|undefined} songStartTimeMs
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.songStartTimeMs = null;

            /**
             * MusicData clipDurationMs.
             * @member {number|null|undefined} clipDurationMs
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.clipDurationMs = null;

            /**
             * MusicData isExplicit.
             * @member {boolean|null|undefined} isExplicit
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.isExplicit = null;

            /**
             * MusicData countryBlocklist.
             * @member {Uint8Array|null|undefined} countryBlocklist
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.countryBlocklist = null;

            /**
             * MusicData artistAttribution.
             * @member {string|null|undefined} artistAttribution
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.artistAttribution = null;

            /**
             * MusicData artworkDirectPath.
             * @member {string|null|undefined} artworkDirectPath
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.artworkDirectPath = null;

            /**
             * MusicData artworkSha256.
             * @member {Uint8Array|null|undefined} artworkSha256
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.artworkSha256 = null;

            /**
             * MusicData artworkEncSha256.
             * @member {Uint8Array|null|undefined} artworkEncSha256
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.artworkEncSha256 = null;

            /**
             * MusicData artworkMediaKey.
             * @member {Uint8Array|null|undefined} artworkMediaKey
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.artworkMediaKey = null;

            /**
             * MusicData consumptionCheckedAtS.
             * @member {number|Long|null|undefined} consumptionCheckedAtS
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.consumptionCheckedAtS = null;

            /**
             * MusicData isAvailableForConsumption.
             * @member {boolean|null|undefined} isAvailableForConsumption
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.isAvailableForConsumption = null;

            /**
             * MusicData lyrics.
             * @member {Array.<MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties>} lyrics
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.lyrics = $util.emptyArray;

            /**
             * MusicData lyricsConfirmedAtS.
             * @member {number|Long|null|undefined} lyricsConfirmedAtS
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             */
            MusicData.prototype.lyricsConfirmedAtS = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_musicContentMediaId", {
                get: $util.oneOfGetter($oneOfFields = ["musicContentMediaId"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_songId", {
                get: $util.oneOfGetter($oneOfFields = ["songId"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_author", {
                get: $util.oneOfGetter($oneOfFields = ["author"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_title", {
                get: $util.oneOfGetter($oneOfFields = ["title"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_songUri", {
                get: $util.oneOfGetter($oneOfFields = ["songUri"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_artworkUri", {
                get: $util.oneOfGetter($oneOfFields = ["artworkUri"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_style", {
                get: $util.oneOfGetter($oneOfFields = ["style"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_songStartTimeMs", {
                get: $util.oneOfGetter($oneOfFields = ["songStartTimeMs"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_clipDurationMs", {
                get: $util.oneOfGetter($oneOfFields = ["clipDurationMs"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_isExplicit", {
                get: $util.oneOfGetter($oneOfFields = ["isExplicit"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_countryBlocklist", {
                get: $util.oneOfGetter($oneOfFields = ["countryBlocklist"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_artistAttribution", {
                get: $util.oneOfGetter($oneOfFields = ["artistAttribution"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_artworkDirectPath", {
                get: $util.oneOfGetter($oneOfFields = ["artworkDirectPath"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_artworkSha256", {
                get: $util.oneOfGetter($oneOfFields = ["artworkSha256"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_artworkEncSha256", {
                get: $util.oneOfGetter($oneOfFields = ["artworkEncSha256"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_artworkMediaKey", {
                get: $util.oneOfGetter($oneOfFields = ["artworkMediaKey"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_consumptionCheckedAtS", {
                get: $util.oneOfGetter($oneOfFields = ["consumptionCheckedAtS"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_isAvailableForConsumption", {
                get: $util.oneOfGetter($oneOfFields = ["isAvailableForConsumption"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(MusicData.prototype, "_lyricsConfirmedAtS", {
                get: $util.oneOfGetter($oneOfFields = ["lyricsConfirmedAtS"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new MusicData instance using the specified properties.
             * @function create
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties=} [properties] Properties to set
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData} MusicData instance
             * @type {{
             *   (properties: MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Shape): MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData & MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Shape;
             *   (properties?: MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties): MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData;
             * }}
             */
            MusicData.create = function(properties) {
                return new MusicData(properties);
            };

            /**
             * Encodes the specified MusicData message. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.verify|verify} messages.
             * @function encode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties} message MusicData message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            MusicData.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.musicContentMediaId != null && $Object.hasOwnProperty.call(message, "musicContentMediaId"))
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.musicContentMediaId);
                if (message.songId != null && $Object.hasOwnProperty.call(message, "songId"))
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.songId);
                if (message.author != null && $Object.hasOwnProperty.call(message, "author"))
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.author);
                if (message.title != null && $Object.hasOwnProperty.call(message, "title"))
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.title);
                if (message.songUri != null && $Object.hasOwnProperty.call(message, "songUri"))
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.songUri);
                if (message.artworkUri != null && $Object.hasOwnProperty.call(message, "artworkUri"))
                    writer.uint32(/* id 6, wireType 2 =*/50).string(message.artworkUri);
                if (message.style != null && $Object.hasOwnProperty.call(message, "style"))
                    writer.uint32(/* id 7, wireType 0 =*/56).int32(message.style);
                if (message.songStartTimeMs != null && $Object.hasOwnProperty.call(message, "songStartTimeMs"))
                    writer.uint32(/* id 8, wireType 0 =*/64).int32(message.songStartTimeMs);
                if (message.clipDurationMs != null && $Object.hasOwnProperty.call(message, "clipDurationMs"))
                    writer.uint32(/* id 9, wireType 0 =*/72).int32(message.clipDurationMs);
                if (message.isExplicit != null && $Object.hasOwnProperty.call(message, "isExplicit"))
                    writer.uint32(/* id 10, wireType 0 =*/80).bool(message.isExplicit);
                if (message.countryBlocklist != null && $Object.hasOwnProperty.call(message, "countryBlocklist"))
                    writer.uint32(/* id 11, wireType 2 =*/90).bytes(message.countryBlocklist);
                if (message.artistAttribution != null && $Object.hasOwnProperty.call(message, "artistAttribution"))
                    writer.uint32(/* id 12, wireType 2 =*/98).string(message.artistAttribution);
                if (message.artworkDirectPath != null && $Object.hasOwnProperty.call(message, "artworkDirectPath"))
                    writer.uint32(/* id 13, wireType 2 =*/106).string(message.artworkDirectPath);
                if (message.artworkSha256 != null && $Object.hasOwnProperty.call(message, "artworkSha256"))
                    writer.uint32(/* id 14, wireType 2 =*/114).bytes(message.artworkSha256);
                if (message.artworkEncSha256 != null && $Object.hasOwnProperty.call(message, "artworkEncSha256"))
                    writer.uint32(/* id 15, wireType 2 =*/122).bytes(message.artworkEncSha256);
                if (message.artworkMediaKey != null && $Object.hasOwnProperty.call(message, "artworkMediaKey"))
                    writer.uint32(/* id 16, wireType 2 =*/130).bytes(message.artworkMediaKey);
                if (message.consumptionCheckedAtS != null && $Object.hasOwnProperty.call(message, "consumptionCheckedAtS"))
                    writer.uint32(/* id 17, wireType 0 =*/136).int64(message.consumptionCheckedAtS);
                if (message.isAvailableForConsumption != null && $Object.hasOwnProperty.call(message, "isAvailableForConsumption"))
                    writer.uint32(/* id 18, wireType 0 =*/144).bool(message.isAvailableForConsumption);
                if (message.lyrics != null && message.lyrics.length)
                    for (var i = 0; i < message.lyrics.length; ++i)
                        $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.encode(message.lyrics[i], writer.uint32(/* id 19, wireType 2 =*/154).fork(), _depth + 1).ldelim();
                if (message.lyricsConfirmedAtS != null && $Object.hasOwnProperty.call(message, "lyricsConfirmedAtS"))
                    writer.uint32(/* id 20, wireType 0 =*/160).int64(message.lyricsConfirmedAtS);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified MusicData message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.verify|verify} messages.
             * @function encodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Properties} message MusicData message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            MusicData.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a MusicData message from the specified reader or buffer.
             * @function decode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData & MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Shape} MusicData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            MusicData.decode = function (reader, length, _end, _depth, _target) {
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
                message = _target || new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData();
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
                            message.musicContentMediaId = reader.stringVerify();
                            message._musicContentMediaId = "musicContentMediaId";
                            continue;
                        }
                    case 2: {
                            if (wireType !== 2)
                                break;
                            message.songId = reader.stringVerify();
                            message._songId = "songId";
                            continue;
                        }
                    case 3: {
                            if (wireType !== 2)
                                break;
                            message.author = reader.stringVerify();
                            message._author = "author";
                            continue;
                        }
                    case 4: {
                            if (wireType !== 2)
                                break;
                            message.title = reader.stringVerify();
                            message._title = "title";
                            continue;
                        }
                    case 5: {
                            if (wireType !== 2)
                                break;
                            message.songUri = reader.stringVerify();
                            message._songUri = "songUri";
                            continue;
                        }
                    case 6: {
                            if (wireType !== 2)
                                break;
                            message.artworkUri = reader.stringVerify();
                            message._artworkUri = "artworkUri";
                            continue;
                        }
                    case 7: {
                            if (wireType !== 0)
                                break;
                            message.style = reader.int32();
                            message._style = "style";
                            continue;
                        }
                    case 8: {
                            if (wireType !== 0)
                                break;
                            message.songStartTimeMs = reader.int32();
                            message._songStartTimeMs = "songStartTimeMs";
                            continue;
                        }
                    case 9: {
                            if (wireType !== 0)
                                break;
                            message.clipDurationMs = reader.int32();
                            message._clipDurationMs = "clipDurationMs";
                            continue;
                        }
                    case 10: {
                            if (wireType !== 0)
                                break;
                            message.isExplicit = reader.bool();
                            message._isExplicit = "isExplicit";
                            continue;
                        }
                    case 11: {
                            if (wireType !== 2)
                                break;
                            message.countryBlocklist = reader.bytes();
                            message._countryBlocklist = "countryBlocklist";
                            continue;
                        }
                    case 12: {
                            if (wireType !== 2)
                                break;
                            message.artistAttribution = reader.stringVerify();
                            message._artistAttribution = "artistAttribution";
                            continue;
                        }
                    case 13: {
                            if (wireType !== 2)
                                break;
                            message.artworkDirectPath = reader.stringVerify();
                            message._artworkDirectPath = "artworkDirectPath";
                            continue;
                        }
                    case 14: {
                            if (wireType !== 2)
                                break;
                            message.artworkSha256 = reader.bytes();
                            message._artworkSha256 = "artworkSha256";
                            continue;
                        }
                    case 15: {
                            if (wireType !== 2)
                                break;
                            message.artworkEncSha256 = reader.bytes();
                            message._artworkEncSha256 = "artworkEncSha256";
                            continue;
                        }
                    case 16: {
                            if (wireType !== 2)
                                break;
                            message.artworkMediaKey = reader.bytes();
                            message._artworkMediaKey = "artworkMediaKey";
                            continue;
                        }
                    case 17: {
                            if (wireType !== 0)
                                break;
                            message.consumptionCheckedAtS = reader.int64();
                            message._consumptionCheckedAtS = "consumptionCheckedAtS";
                            continue;
                        }
                    case 18: {
                            if (wireType !== 0)
                                break;
                            message.isAvailableForConsumption = reader.bool();
                            message._isAvailableForConsumption = "isAvailableForConsumption";
                            continue;
                        }
                    case 19: {
                            if (wireType !== 2)
                                break;
                            if (!(message.lyrics && message.lyrics.length))
                                message.lyrics = [];
                            message.lyrics.push($root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.decode(reader, reader.size(), $undefined, _depth + 1));
                            continue;
                        }
                    case 20: {
                            if (wireType !== 0)
                                break;
                            message.lyricsConfirmedAtS = reader.int64();
                            message._lyricsConfirmedAtS = "lyricsConfirmedAtS";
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
             * Decodes a MusicData message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData & MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.$Shape} MusicData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            MusicData.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a MusicData message.
             * @function verify
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            MusicData.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.musicContentMediaId != null && $Object.hasOwnProperty.call(message, "musicContentMediaId")) {
                    properties._musicContentMediaId = 1;
                    if (!$util.isString(message.musicContentMediaId))
                        return "musicContentMediaId: string expected";
                }
                if (message.songId != null && $Object.hasOwnProperty.call(message, "songId")) {
                    properties._songId = 1;
                    if (!$util.isString(message.songId))
                        return "songId: string expected";
                }
                if (message.author != null && $Object.hasOwnProperty.call(message, "author")) {
                    properties._author = 1;
                    if (!$util.isString(message.author))
                        return "author: string expected";
                }
                if (message.title != null && $Object.hasOwnProperty.call(message, "title")) {
                    properties._title = 1;
                    if (!$util.isString(message.title))
                        return "title: string expected";
                }
                if (message.songUri != null && $Object.hasOwnProperty.call(message, "songUri")) {
                    properties._songUri = 1;
                    if (!$util.isString(message.songUri))
                        return "songUri: string expected";
                }
                if (message.artworkUri != null && $Object.hasOwnProperty.call(message, "artworkUri")) {
                    properties._artworkUri = 1;
                    if (!$util.isString(message.artworkUri))
                        return "artworkUri: string expected";
                }
                if (message.style != null && $Object.hasOwnProperty.call(message, "style")) {
                    properties._style = 1;
                    if (!$util.isInteger(message.style))
                        return "style: integer expected";
                }
                if (message.songStartTimeMs != null && $Object.hasOwnProperty.call(message, "songStartTimeMs")) {
                    properties._songStartTimeMs = 1;
                    if (!$util.isInteger(message.songStartTimeMs))
                        return "songStartTimeMs: integer expected";
                }
                if (message.clipDurationMs != null && $Object.hasOwnProperty.call(message, "clipDurationMs")) {
                    properties._clipDurationMs = 1;
                    if (!$util.isInteger(message.clipDurationMs))
                        return "clipDurationMs: integer expected";
                }
                if (message.isExplicit != null && $Object.hasOwnProperty.call(message, "isExplicit")) {
                    properties._isExplicit = 1;
                    if (typeof message.isExplicit !== "boolean")
                        return "isExplicit: boolean expected";
                }
                if (message.countryBlocklist != null && $Object.hasOwnProperty.call(message, "countryBlocklist")) {
                    properties._countryBlocklist = 1;
                    if (!(message.countryBlocklist && typeof message.countryBlocklist.length === "number" || $util.isString(message.countryBlocklist)))
                        return "countryBlocklist: buffer expected";
                }
                if (message.artistAttribution != null && $Object.hasOwnProperty.call(message, "artistAttribution")) {
                    properties._artistAttribution = 1;
                    if (!$util.isString(message.artistAttribution))
                        return "artistAttribution: string expected";
                }
                if (message.artworkDirectPath != null && $Object.hasOwnProperty.call(message, "artworkDirectPath")) {
                    properties._artworkDirectPath = 1;
                    if (!$util.isString(message.artworkDirectPath))
                        return "artworkDirectPath: string expected";
                }
                if (message.artworkSha256 != null && $Object.hasOwnProperty.call(message, "artworkSha256")) {
                    properties._artworkSha256 = 1;
                    if (!(message.artworkSha256 && typeof message.artworkSha256.length === "number" || $util.isString(message.artworkSha256)))
                        return "artworkSha256: buffer expected";
                }
                if (message.artworkEncSha256 != null && $Object.hasOwnProperty.call(message, "artworkEncSha256")) {
                    properties._artworkEncSha256 = 1;
                    if (!(message.artworkEncSha256 && typeof message.artworkEncSha256.length === "number" || $util.isString(message.artworkEncSha256)))
                        return "artworkEncSha256: buffer expected";
                }
                if (message.artworkMediaKey != null && $Object.hasOwnProperty.call(message, "artworkMediaKey")) {
                    properties._artworkMediaKey = 1;
                    if (!(message.artworkMediaKey && typeof message.artworkMediaKey.length === "number" || $util.isString(message.artworkMediaKey)))
                        return "artworkMediaKey: buffer expected";
                }
                if (message.consumptionCheckedAtS != null && $Object.hasOwnProperty.call(message, "consumptionCheckedAtS")) {
                    properties._consumptionCheckedAtS = 1;
                    if (!$util.isInteger(message.consumptionCheckedAtS) && !(message.consumptionCheckedAtS && $util.isInteger(message.consumptionCheckedAtS.low) && $util.isInteger(message.consumptionCheckedAtS.high)))
                        return "consumptionCheckedAtS: integer|Long expected";
                }
                if (message.isAvailableForConsumption != null && $Object.hasOwnProperty.call(message, "isAvailableForConsumption")) {
                    properties._isAvailableForConsumption = 1;
                    if (typeof message.isAvailableForConsumption !== "boolean")
                        return "isAvailableForConsumption: boolean expected";
                }
                if (message.lyrics != null && $Object.hasOwnProperty.call(message, "lyrics")) {
                    if (!$Array.isArray(message.lyrics))
                        return "lyrics: array expected";
                    for (var i = 0; i < message.lyrics.length; ++i) {
                        var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.verify(message.lyrics[i], _depth + 1);
                        if (error)
                            return "lyrics." + error;
                    }
                }
                if (message.lyricsConfirmedAtS != null && $Object.hasOwnProperty.call(message, "lyricsConfirmedAtS")) {
                    properties._lyricsConfirmedAtS = 1;
                    if (!$util.isInteger(message.lyricsConfirmedAtS) && !(message.lyricsConfirmedAtS && $util.isInteger(message.lyricsConfirmedAtS.low) && $util.isInteger(message.lyricsConfirmedAtS.high)))
                        return "lyricsConfirmedAtS: integer|Long expected";
                }
                return null;
            };

            /**
             * Creates a MusicData message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData} MusicData
             */
            MusicData.fromObject = function (object, _depth) {
                if (object instanceof $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData();
                if (object.musicContentMediaId != null)
                    message.musicContentMediaId = $String(object.musicContentMediaId);
                if (object.songId != null)
                    message.songId = $String(object.songId);
                if (object.author != null)
                    message.author = $String(object.author);
                if (object.title != null)
                    message.title = $String(object.title);
                if (object.songUri != null)
                    message.songUri = $String(object.songUri);
                if (object.artworkUri != null)
                    message.artworkUri = $String(object.artworkUri);
                if (object.style != null)
                    message.style = object.style | 0;
                if (object.songStartTimeMs != null)
                    message.songStartTimeMs = object.songStartTimeMs | 0;
                if (object.clipDurationMs != null)
                    message.clipDurationMs = object.clipDurationMs | 0;
                if (object.isExplicit != null)
                    message.isExplicit = $Boolean(object.isExplicit);
                if (object.countryBlocklist != null)
                    if (typeof object.countryBlocklist === "string")
                        $util.base64.decode(object.countryBlocklist, message.countryBlocklist = $util.newBuffer($util.base64.length(object.countryBlocklist)), 0);
                    else if (object.countryBlocklist.length >= 0)
                        message.countryBlocklist = object.countryBlocklist;
                if (object.artistAttribution != null)
                    message.artistAttribution = $String(object.artistAttribution);
                if (object.artworkDirectPath != null)
                    message.artworkDirectPath = $String(object.artworkDirectPath);
                if (object.artworkSha256 != null)
                    if (typeof object.artworkSha256 === "string")
                        $util.base64.decode(object.artworkSha256, message.artworkSha256 = $util.newBuffer($util.base64.length(object.artworkSha256)), 0);
                    else if (object.artworkSha256.length >= 0)
                        message.artworkSha256 = object.artworkSha256;
                if (object.artworkEncSha256 != null)
                    if (typeof object.artworkEncSha256 === "string")
                        $util.base64.decode(object.artworkEncSha256, message.artworkEncSha256 = $util.newBuffer($util.base64.length(object.artworkEncSha256)), 0);
                    else if (object.artworkEncSha256.length >= 0)
                        message.artworkEncSha256 = object.artworkEncSha256;
                if (object.artworkMediaKey != null)
                    if (typeof object.artworkMediaKey === "string")
                        $util.base64.decode(object.artworkMediaKey, message.artworkMediaKey = $util.newBuffer($util.base64.length(object.artworkMediaKey)), 0);
                    else if (object.artworkMediaKey.length >= 0)
                        message.artworkMediaKey = object.artworkMediaKey;
                if (object.consumptionCheckedAtS != null)
                    if ($util.Long)
                        message.consumptionCheckedAtS = $util.Long.fromValue(object.consumptionCheckedAtS, false);
                    else if (typeof object.consumptionCheckedAtS === "string")
                        message.consumptionCheckedAtS = $parseInt(object.consumptionCheckedAtS, 10);
                    else if (typeof object.consumptionCheckedAtS === "number")
                        message.consumptionCheckedAtS = object.consumptionCheckedAtS;
                    else if (typeof object.consumptionCheckedAtS === "object")
                        message.consumptionCheckedAtS = new $util.LongBits(object.consumptionCheckedAtS.low >>> 0, object.consumptionCheckedAtS.high >>> 0).toNumber();
                if (object.isAvailableForConsumption != null)
                    message.isAvailableForConsumption = $Boolean(object.isAvailableForConsumption);
                if (object.lyrics) {
                    if (!$Array.isArray(object.lyrics))
                        throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.lyrics: array expected");
                    message.lyrics = $Array(object.lyrics.length);
                    for (var i = 0; i < object.lyrics.length; ++i) {
                        if (!$util.isObject(object.lyrics[i]))
                            throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.lyrics: object expected");
                        message.lyrics[i] = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.fromObject(object.lyrics[i], _depth + 1);
                    }
                }
                if (object.lyricsConfirmedAtS != null)
                    if ($util.Long)
                        message.lyricsConfirmedAtS = $util.Long.fromValue(object.lyricsConfirmedAtS, false);
                    else if (typeof object.lyricsConfirmedAtS === "string")
                        message.lyricsConfirmedAtS = $parseInt(object.lyricsConfirmedAtS, 10);
                    else if (typeof object.lyricsConfirmedAtS === "number")
                        message.lyricsConfirmedAtS = object.lyricsConfirmedAtS;
                    else if (typeof object.lyricsConfirmedAtS === "object")
                        message.lyricsConfirmedAtS = new $util.LongBits(object.lyricsConfirmedAtS.low >>> 0, object.lyricsConfirmedAtS.high >>> 0).toNumber();
                return message;
            };

            /**
             * Creates a plain object from a MusicData message. Also converts values to other types if specified.
             * @function toObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData} message MusicData
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            MusicData.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (options.arrays || options.defaults)
                    object.lyrics = [];
                if (message.musicContentMediaId != null && $Object.hasOwnProperty.call(message, "musicContentMediaId"))
                    object.musicContentMediaId = message.musicContentMediaId;
                if (message.songId != null && $Object.hasOwnProperty.call(message, "songId"))
                    object.songId = message.songId;
                if (message.author != null && $Object.hasOwnProperty.call(message, "author"))
                    object.author = message.author;
                if (message.title != null && $Object.hasOwnProperty.call(message, "title"))
                    object.title = message.title;
                if (message.songUri != null && $Object.hasOwnProperty.call(message, "songUri"))
                    object.songUri = message.songUri;
                if (message.artworkUri != null && $Object.hasOwnProperty.call(message, "artworkUri"))
                    object.artworkUri = message.artworkUri;
                if (message.style != null && $Object.hasOwnProperty.call(message, "style"))
                    object.style = message.style;
                if (message.songStartTimeMs != null && $Object.hasOwnProperty.call(message, "songStartTimeMs"))
                    object.songStartTimeMs = message.songStartTimeMs;
                if (message.clipDurationMs != null && $Object.hasOwnProperty.call(message, "clipDurationMs"))
                    object.clipDurationMs = message.clipDurationMs;
                if (message.isExplicit != null && $Object.hasOwnProperty.call(message, "isExplicit"))
                    object.isExplicit = message.isExplicit;
                if (message.countryBlocklist != null && $Object.hasOwnProperty.call(message, "countryBlocklist"))
                    object.countryBlocklist = options.bytes === $String ? $util.base64.encode(message.countryBlocklist, 0, message.countryBlocklist.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.countryBlocklist) : message.countryBlocklist;
                if (message.artistAttribution != null && $Object.hasOwnProperty.call(message, "artistAttribution"))
                    object.artistAttribution = message.artistAttribution;
                if (message.artworkDirectPath != null && $Object.hasOwnProperty.call(message, "artworkDirectPath"))
                    object.artworkDirectPath = message.artworkDirectPath;
                if (message.artworkSha256 != null && $Object.hasOwnProperty.call(message, "artworkSha256"))
                    object.artworkSha256 = options.bytes === $String ? $util.base64.encode(message.artworkSha256, 0, message.artworkSha256.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.artworkSha256) : message.artworkSha256;
                if (message.artworkEncSha256 != null && $Object.hasOwnProperty.call(message, "artworkEncSha256"))
                    object.artworkEncSha256 = options.bytes === $String ? $util.base64.encode(message.artworkEncSha256, 0, message.artworkEncSha256.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.artworkEncSha256) : message.artworkEncSha256;
                if (message.artworkMediaKey != null && $Object.hasOwnProperty.call(message, "artworkMediaKey"))
                    object.artworkMediaKey = options.bytes === $String ? $util.base64.encode(message.artworkMediaKey, 0, message.artworkMediaKey.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.artworkMediaKey) : message.artworkMediaKey;
                if (message.consumptionCheckedAtS != null && $Object.hasOwnProperty.call(message, "consumptionCheckedAtS"))
                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                        object.consumptionCheckedAtS = typeof message.consumptionCheckedAtS === "number" ? $BigInt(message.consumptionCheckedAtS) : $util.Long.fromBits(message.consumptionCheckedAtS.low >>> 0, message.consumptionCheckedAtS.high >>> 0, false).toBigInt();
                    else if (typeof message.consumptionCheckedAtS === "number")
                        object.consumptionCheckedAtS = options.longs === $String ? $String(message.consumptionCheckedAtS) : message.consumptionCheckedAtS;
                    else
                        object.consumptionCheckedAtS = options.longs === $String ? $util.Long.prototype.toString.call(message.consumptionCheckedAtS) : options.longs === $Number ? new $util.LongBits(message.consumptionCheckedAtS.low >>> 0, message.consumptionCheckedAtS.high >>> 0).toNumber() : message.consumptionCheckedAtS;
                if (message.isAvailableForConsumption != null && $Object.hasOwnProperty.call(message, "isAvailableForConsumption"))
                    object.isAvailableForConsumption = message.isAvailableForConsumption;
                if (message.lyrics && message.lyrics.length) {
                    object.lyrics = $Array(message.lyrics.length);
                    for (var j = 0; j < message.lyrics.length; ++j)
                        object.lyrics[j] = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.toObject(message.lyrics[j], options, _depth + 1);
                }
                if (message.lyricsConfirmedAtS != null && $Object.hasOwnProperty.call(message, "lyricsConfirmedAtS"))
                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                        object.lyricsConfirmedAtS = typeof message.lyricsConfirmedAtS === "number" ? $BigInt(message.lyricsConfirmedAtS) : $util.Long.fromBits(message.lyricsConfirmedAtS.low >>> 0, message.lyricsConfirmedAtS.high >>> 0, false).toBigInt();
                    else if (typeof message.lyricsConfirmedAtS === "number")
                        object.lyricsConfirmedAtS = options.longs === $String ? $String(message.lyricsConfirmedAtS) : message.lyricsConfirmedAtS;
                    else
                        object.lyricsConfirmedAtS = options.longs === $String ? $util.Long.prototype.toString.call(message.lyricsConfirmedAtS) : options.longs === $Number ? new $util.LongBits(message.lyricsConfirmedAtS.low >>> 0, message.lyricsConfirmedAtS.high >>> 0).toNumber() : message.lyricsConfirmedAtS;
                return object;
            };

            /**
             * Converts this MusicData to JSON.
             * @function toJSON
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            MusicData.prototype.toJSON = function() {
                return MusicData.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for MusicData
             * @function getTypeUrl
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            MusicData.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData";
            };

            MusicData.LyricsLine = (function() {

                /**
                 * Properties of a LyricsLine.
                 * @typedef {Object} MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties
                 * @property {number|null} [startTimeMs] LyricsLine startTimeMs
                 * @property {number|null} [endTimeMs] LyricsLine endTimeMs
                 * @property {string|null} [text] LyricsLine text
                 * @property {Array.<MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties>|null} [wordOffsets] LyricsLine wordOffsets
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */

                /**
                 * Properties of a LyricsLine.
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
                 * @interface ILyricsLine
                 * @augments MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties
                 * @deprecated Use MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties instead.
                 */

                /**
                 * Shape of a LyricsLine.
                 * @typedef {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties} MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Shape
                 */

                /**
                 * Constructs a new LyricsLine.
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData
                 * @classdesc Represents a LyricsLine.
                 * @constructor
                 * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties=} [properties] Properties to set
                 * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                 */
                var LyricsLine = function (properties) {
                    this.wordOffsets = [];
                    if (properties)
                        for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                            if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                this[keys[i]] = properties[keys[i]];
                };

                /**
                 * LyricsLine startTimeMs.
                 * @member {number|null|undefined} startTimeMs
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @instance
                 */
                LyricsLine.prototype.startTimeMs = null;

                /**
                 * LyricsLine endTimeMs.
                 * @member {number|null|undefined} endTimeMs
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @instance
                 */
                LyricsLine.prototype.endTimeMs = null;

                /**
                 * LyricsLine text.
                 * @member {string|null|undefined} text
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @instance
                 */
                LyricsLine.prototype.text = null;

                /**
                 * LyricsLine wordOffsets.
                 * @member {Array.<MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties>} wordOffsets
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @instance
                 */
                LyricsLine.prototype.wordOffsets = $util.emptyArray;

                // OneOf field names bound to virtual getters and setters
                var $oneOfFields;

                // Virtual OneOf for proto3 optional field
                $Object.defineProperty(LyricsLine.prototype, "_startTimeMs", {
                    get: $util.oneOfGetter($oneOfFields = ["startTimeMs"]),
                    set: $util.oneOfSetter($oneOfFields)
                });

                // Virtual OneOf for proto3 optional field
                $Object.defineProperty(LyricsLine.prototype, "_endTimeMs", {
                    get: $util.oneOfGetter($oneOfFields = ["endTimeMs"]),
                    set: $util.oneOfSetter($oneOfFields)
                });

                // Virtual OneOf for proto3 optional field
                $Object.defineProperty(LyricsLine.prototype, "_text", {
                    get: $util.oneOfGetter($oneOfFields = ["text"]),
                    set: $util.oneOfSetter($oneOfFields)
                });

                /**
                 * Creates a new LyricsLine instance using the specified properties.
                 * @function create
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @static
                 * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties=} [properties] Properties to set
                 * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine} LyricsLine instance
                 * @type {{
                 *   (properties: MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Shape): MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine & MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Shape;
                 *   (properties?: MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties): MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine;
                 * }}
                 */
                LyricsLine.create = function(properties) {
                    return new LyricsLine(properties);
                };

                /**
                 * Encodes the specified LyricsLine message. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.verify|verify} messages.
                 * @function encode
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @static
                 * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties} message LyricsLine message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                LyricsLine.encode = function (message, writer, _depth) {
                    if (!writer)
                        writer = $Writer.create();
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    if (message.startTimeMs != null && $Object.hasOwnProperty.call(message, "startTimeMs"))
                        writer.uint32(/* id 1, wireType 0 =*/8).int32(message.startTimeMs);
                    if (message.endTimeMs != null && $Object.hasOwnProperty.call(message, "endTimeMs"))
                        writer.uint32(/* id 2, wireType 0 =*/16).int32(message.endTimeMs);
                    if (message.text != null && $Object.hasOwnProperty.call(message, "text"))
                        writer.uint32(/* id 3, wireType 2 =*/26).string(message.text);
                    if (message.wordOffsets != null && message.wordOffsets.length)
                        for (var i = 0; i < message.wordOffsets.length; ++i)
                            $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.encode(message.wordOffsets[i], writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
                    if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                        for (var i = 0; i < message.$unknowns.length; ++i)
                            writer.raw(message.$unknowns[i]);
                    return writer;
                };

                /**
                 * Encodes the specified LyricsLine message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.verify|verify} messages.
                 * @function encodeDelimited
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @static
                 * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Properties} message LyricsLine message or plain object to encode
                 * @param {$protobuf.Writer} [writer] Writer to encode to
                 * @returns {$protobuf.Writer} Writer
                 */
                LyricsLine.encodeDelimited = function(message, writer) {
                    return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                };

                /**
                 * Decodes a LyricsLine message from the specified reader or buffer.
                 * @function decode
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @param {number} [length] Message length if known beforehand
                 * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine & MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Shape} LyricsLine
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                LyricsLine.decode = function (reader, length, _end, _depth, _target) {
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
                    message = _target || new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine();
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
                                message.startTimeMs = reader.int32();
                                message._startTimeMs = "startTimeMs";
                                continue;
                            }
                        case 2: {
                                if (wireType !== 0)
                                    break;
                                message.endTimeMs = reader.int32();
                                message._endTimeMs = "endTimeMs";
                                continue;
                            }
                        case 3: {
                                if (wireType !== 2)
                                    break;
                                message.text = reader.stringVerify();
                                message._text = "text";
                                continue;
                            }
                        case 4: {
                                if (wireType !== 2)
                                    break;
                                if (!(message.wordOffsets && message.wordOffsets.length))
                                    message.wordOffsets = [];
                                message.wordOffsets.push($root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.decode(reader, reader.size(), $undefined, _depth + 1));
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
                 * Decodes a LyricsLine message from the specified reader or buffer, length delimited.
                 * @function decodeDelimited
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @static
                 * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                 * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine & MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.$Shape} LyricsLine
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                LyricsLine.decodeDelimited = function(reader) {
                    if (!(reader instanceof $Reader))
                        reader = new $Reader(reader);
                    return this.decode(reader, reader.size());
                };

                /**
                 * Verifies a LyricsLine message.
                 * @function verify
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @static
                 * @param {Object.<string,*>} message Plain object to verify
                 * @returns {string|null} `null` if valid, otherwise the reason why it is not
                 */
                LyricsLine.verify = function (message, _depth) {
                    if (typeof message !== "object" || message === null)
                        return "object expected";
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        return "max depth exceeded";
                    var properties = {};
                    if (message.startTimeMs != null && $Object.hasOwnProperty.call(message, "startTimeMs")) {
                        properties._startTimeMs = 1;
                        if (!$util.isInteger(message.startTimeMs))
                            return "startTimeMs: integer expected";
                    }
                    if (message.endTimeMs != null && $Object.hasOwnProperty.call(message, "endTimeMs")) {
                        properties._endTimeMs = 1;
                        if (!$util.isInteger(message.endTimeMs))
                            return "endTimeMs: integer expected";
                    }
                    if (message.text != null && $Object.hasOwnProperty.call(message, "text")) {
                        properties._text = 1;
                        if (!$util.isString(message.text))
                            return "text: string expected";
                    }
                    if (message.wordOffsets != null && $Object.hasOwnProperty.call(message, "wordOffsets")) {
                        if (!$Array.isArray(message.wordOffsets))
                            return "wordOffsets: array expected";
                        for (var i = 0; i < message.wordOffsets.length; ++i) {
                            var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.verify(message.wordOffsets[i], _depth + 1);
                            if (error)
                                return "wordOffsets." + error;
                        }
                    }
                    return null;
                };

                /**
                 * Creates a LyricsLine message from a plain object. Also converts values to their respective internal types.
                 * @function fromObject
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @static
                 * @param {Object.<string,*>} object Plain object
                 * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine} LyricsLine
                 */
                LyricsLine.fromObject = function (object, _depth) {
                    if (object instanceof $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine)
                        return object;
                    if (!$util.isObject(object))
                        throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine: object expected");
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var message = new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine();
                    if (object.startTimeMs != null)
                        message.startTimeMs = object.startTimeMs | 0;
                    if (object.endTimeMs != null)
                        message.endTimeMs = object.endTimeMs | 0;
                    if (object.text != null)
                        message.text = $String(object.text);
                    if (object.wordOffsets) {
                        if (!$Array.isArray(object.wordOffsets))
                            throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.wordOffsets: array expected");
                        message.wordOffsets = $Array(object.wordOffsets.length);
                        for (var i = 0; i < object.wordOffsets.length; ++i) {
                            if (!$util.isObject(object.wordOffsets[i]))
                                throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.wordOffsets: object expected");
                            message.wordOffsets[i] = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.fromObject(object.wordOffsets[i], _depth + 1);
                        }
                    }
                    return message;
                };

                /**
                 * Creates a plain object from a LyricsLine message. Also converts values to other types if specified.
                 * @function toObject
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @static
                 * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine} message LyricsLine
                 * @param {$protobuf.IConversionOptions} [options] Conversion options
                 * @returns {Object.<string,*>} Plain object
                 */
                LyricsLine.toObject = function (message, options, _depth) {
                    if (!options)
                        options = {};
                    if (_depth === $undefined)
                        _depth = 0;
                    if (_depth > $util.recursionLimit)
                        throw $Error("max depth exceeded");
                    var object = {};
                    if (options.arrays || options.defaults)
                        object.wordOffsets = [];
                    if (message.startTimeMs != null && $Object.hasOwnProperty.call(message, "startTimeMs"))
                        object.startTimeMs = message.startTimeMs;
                    if (message.endTimeMs != null && $Object.hasOwnProperty.call(message, "endTimeMs"))
                        object.endTimeMs = message.endTimeMs;
                    if (message.text != null && $Object.hasOwnProperty.call(message, "text"))
                        object.text = message.text;
                    if (message.wordOffsets && message.wordOffsets.length) {
                        object.wordOffsets = $Array(message.wordOffsets.length);
                        for (var j = 0; j < message.wordOffsets.length; ++j)
                            object.wordOffsets[j] = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.toObject(message.wordOffsets[j], options, _depth + 1);
                    }
                    return object;
                };

                /**
                 * Converts this LyricsLine to JSON.
                 * @function toJSON
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @instance
                 * @returns {Object.<string,*>} JSON object
                 */
                LyricsLine.prototype.toJSON = function() {
                    return LyricsLine.toObject(this, $protobuf.util.toJSONOptions);
                };

                /**
                 * Gets the type url for LyricsLine
                 * @function getTypeUrl
                 * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                 * @static
                 * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                 * @returns {string} The type url
                 */
                LyricsLine.getTypeUrl = function(prefix) {
                    if (prefix === $undefined)
                        prefix = "type.googleapis.com";
                    return prefix + "/MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine";
                };

                LyricsLine.WordOffset = (function() {

                    /**
                     * Properties of a WordOffset.
                     * @typedef {Object} MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties
                     * @property {number|null} [startIndex] WordOffset startIndex
                     * @property {number|null} [endIndex] WordOffset endIndex
                     * @property {number|null} [startOffsetMs] WordOffset startOffsetMs
                     * @property {number|null} [endOffsetMs] WordOffset endOffsetMs
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */

                    /**
                     * Properties of a WordOffset.
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                     * @interface IWordOffset
                     * @augments MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties
                     * @deprecated Use MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties instead.
                     */

                    /**
                     * Shape of a WordOffset.
                     * @typedef {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties} MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Shape
                     */

                    /**
                     * Constructs a new WordOffset.
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine
                     * @classdesc Represents a WordOffset.
                     * @constructor
                     * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties=} [properties] Properties to set
                     * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
                     */
                    var WordOffset = function (properties) {
                        if (properties)
                            for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                                if (properties[keys[i]] != null && keys[i] !== "__proto__")
                                    this[keys[i]] = properties[keys[i]];
                    };

                    /**
                     * WordOffset startIndex.
                     * @member {number|null|undefined} startIndex
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @instance
                     */
                    WordOffset.prototype.startIndex = null;

                    /**
                     * WordOffset endIndex.
                     * @member {number|null|undefined} endIndex
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @instance
                     */
                    WordOffset.prototype.endIndex = null;

                    /**
                     * WordOffset startOffsetMs.
                     * @member {number|null|undefined} startOffsetMs
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @instance
                     */
                    WordOffset.prototype.startOffsetMs = null;

                    /**
                     * WordOffset endOffsetMs.
                     * @member {number|null|undefined} endOffsetMs
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @instance
                     */
                    WordOffset.prototype.endOffsetMs = null;

                    // OneOf field names bound to virtual getters and setters
                    var $oneOfFields;

                    // Virtual OneOf for proto3 optional field
                    $Object.defineProperty(WordOffset.prototype, "_startIndex", {
                        get: $util.oneOfGetter($oneOfFields = ["startIndex"]),
                        set: $util.oneOfSetter($oneOfFields)
                    });

                    // Virtual OneOf for proto3 optional field
                    $Object.defineProperty(WordOffset.prototype, "_endIndex", {
                        get: $util.oneOfGetter($oneOfFields = ["endIndex"]),
                        set: $util.oneOfSetter($oneOfFields)
                    });

                    // Virtual OneOf for proto3 optional field
                    $Object.defineProperty(WordOffset.prototype, "_startOffsetMs", {
                        get: $util.oneOfGetter($oneOfFields = ["startOffsetMs"]),
                        set: $util.oneOfSetter($oneOfFields)
                    });

                    // Virtual OneOf for proto3 optional field
                    $Object.defineProperty(WordOffset.prototype, "_endOffsetMs", {
                        get: $util.oneOfGetter($oneOfFields = ["endOffsetMs"]),
                        set: $util.oneOfSetter($oneOfFields)
                    });

                    /**
                     * Creates a new WordOffset instance using the specified properties.
                     * @function create
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @static
                     * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties=} [properties] Properties to set
                     * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset} WordOffset instance
                     * @type {{
                     *   (properties: MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Shape): MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset & MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Shape;
                     *   (properties?: MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties): MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset;
                     * }}
                     */
                    WordOffset.create = function(properties) {
                        return new WordOffset(properties);
                    };

                    /**
                     * Encodes the specified WordOffset message. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.verify|verify} messages.
                     * @function encode
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @static
                     * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties} message WordOffset message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    WordOffset.encode = function (message, writer, _depth) {
                        if (!writer)
                            writer = $Writer.create();
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        if (message.startIndex != null && $Object.hasOwnProperty.call(message, "startIndex"))
                            writer.uint32(/* id 1, wireType 0 =*/8).int32(message.startIndex);
                        if (message.endIndex != null && $Object.hasOwnProperty.call(message, "endIndex"))
                            writer.uint32(/* id 2, wireType 0 =*/16).int32(message.endIndex);
                        if (message.startOffsetMs != null && $Object.hasOwnProperty.call(message, "startOffsetMs"))
                            writer.uint32(/* id 3, wireType 0 =*/24).int32(message.startOffsetMs);
                        if (message.endOffsetMs != null && $Object.hasOwnProperty.call(message, "endOffsetMs"))
                            writer.uint32(/* id 4, wireType 0 =*/32).int32(message.endOffsetMs);
                        if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                            for (var i = 0; i < message.$unknowns.length; ++i)
                                writer.raw(message.$unknowns[i]);
                        return writer;
                    };

                    /**
                     * Encodes the specified WordOffset message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.verify|verify} messages.
                     * @function encodeDelimited
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @static
                     * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Properties} message WordOffset message or plain object to encode
                     * @param {$protobuf.Writer} [writer] Writer to encode to
                     * @returns {$protobuf.Writer} Writer
                     */
                    WordOffset.encodeDelimited = function(message, writer) {
                        return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
                    };

                    /**
                     * Decodes a WordOffset message from the specified reader or buffer.
                     * @function decode
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @param {number} [length] Message length if known beforehand
                     * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset & MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Shape} WordOffset
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    WordOffset.decode = function (reader, length, _end, _depth, _target) {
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
                        message = _target || new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset();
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
                                    message.startIndex = reader.int32();
                                    message._startIndex = "startIndex";
                                    continue;
                                }
                            case 2: {
                                    if (wireType !== 0)
                                        break;
                                    message.endIndex = reader.int32();
                                    message._endIndex = "endIndex";
                                    continue;
                                }
                            case 3: {
                                    if (wireType !== 0)
                                        break;
                                    message.startOffsetMs = reader.int32();
                                    message._startOffsetMs = "startOffsetMs";
                                    continue;
                                }
                            case 4: {
                                    if (wireType !== 0)
                                        break;
                                    message.endOffsetMs = reader.int32();
                                    message._endOffsetMs = "endOffsetMs";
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
                     * Decodes a WordOffset message from the specified reader or buffer, length delimited.
                     * @function decodeDelimited
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @static
                     * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
                     * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset & MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset.$Shape} WordOffset
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    WordOffset.decodeDelimited = function(reader) {
                        if (!(reader instanceof $Reader))
                            reader = new $Reader(reader);
                        return this.decode(reader, reader.size());
                    };

                    /**
                     * Verifies a WordOffset message.
                     * @function verify
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @static
                     * @param {Object.<string,*>} message Plain object to verify
                     * @returns {string|null} `null` if valid, otherwise the reason why it is not
                     */
                    WordOffset.verify = function (message, _depth) {
                        if (typeof message !== "object" || message === null)
                            return "object expected";
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            return "max depth exceeded";
                        var properties = {};
                        if (message.startIndex != null && $Object.hasOwnProperty.call(message, "startIndex")) {
                            properties._startIndex = 1;
                            if (!$util.isInteger(message.startIndex))
                                return "startIndex: integer expected";
                        }
                        if (message.endIndex != null && $Object.hasOwnProperty.call(message, "endIndex")) {
                            properties._endIndex = 1;
                            if (!$util.isInteger(message.endIndex))
                                return "endIndex: integer expected";
                        }
                        if (message.startOffsetMs != null && $Object.hasOwnProperty.call(message, "startOffsetMs")) {
                            properties._startOffsetMs = 1;
                            if (!$util.isInteger(message.startOffsetMs))
                                return "startOffsetMs: integer expected";
                        }
                        if (message.endOffsetMs != null && $Object.hasOwnProperty.call(message, "endOffsetMs")) {
                            properties._endOffsetMs = 1;
                            if (!$util.isInteger(message.endOffsetMs))
                                return "endOffsetMs: integer expected";
                        }
                        return null;
                    };

                    /**
                     * Creates a WordOffset message from a plain object. Also converts values to their respective internal types.
                     * @function fromObject
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @static
                     * @param {Object.<string,*>} object Plain object
                     * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset} WordOffset
                     */
                    WordOffset.fromObject = function (object, _depth) {
                        if (object instanceof $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset)
                            return object;
                        if (!$util.isObject(object))
                            throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset: object expected");
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        var message = new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset();
                        if (object.startIndex != null)
                            message.startIndex = object.startIndex | 0;
                        if (object.endIndex != null)
                            message.endIndex = object.endIndex | 0;
                        if (object.startOffsetMs != null)
                            message.startOffsetMs = object.startOffsetMs | 0;
                        if (object.endOffsetMs != null)
                            message.endOffsetMs = object.endOffsetMs | 0;
                        return message;
                    };

                    /**
                     * Creates a plain object from a WordOffset message. Also converts values to other types if specified.
                     * @function toObject
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @static
                     * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset} message WordOffset
                     * @param {$protobuf.IConversionOptions} [options] Conversion options
                     * @returns {Object.<string,*>} Plain object
                     */
                    WordOffset.toObject = function (message, options, _depth) {
                        if (!options)
                            options = {};
                        if (_depth === $undefined)
                            _depth = 0;
                        if (_depth > $util.recursionLimit)
                            throw $Error("max depth exceeded");
                        var object = {};
                        if (message.startIndex != null && $Object.hasOwnProperty.call(message, "startIndex"))
                            object.startIndex = message.startIndex;
                        if (message.endIndex != null && $Object.hasOwnProperty.call(message, "endIndex"))
                            object.endIndex = message.endIndex;
                        if (message.startOffsetMs != null && $Object.hasOwnProperty.call(message, "startOffsetMs"))
                            object.startOffsetMs = message.startOffsetMs;
                        if (message.endOffsetMs != null && $Object.hasOwnProperty.call(message, "endOffsetMs"))
                            object.endOffsetMs = message.endOffsetMs;
                        return object;
                    };

                    /**
                     * Converts this WordOffset to JSON.
                     * @function toJSON
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @instance
                     * @returns {Object.<string,*>} JSON object
                     */
                    WordOffset.prototype.toJSON = function() {
                        return WordOffset.toObject(this, $protobuf.util.toJSONOptions);
                    };

                    /**
                     * Gets the type url for WordOffset
                     * @function getTypeUrl
                     * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset
                     * @static
                     * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
                     * @returns {string} The type url
                     */
                    WordOffset.getTypeUrl = function(prefix) {
                        if (prefix === $undefined)
                            prefix = "type.googleapis.com";
                        return prefix + "/MdStorageMsgRowOpaqueData.MsgOpaqueData.MusicData.LyricsLine.WordOffset";
                    };

                    return WordOffset;
                })();

                return LyricsLine;
            })();

            return MusicData;
        })();

        /**
         * OpeningEncryptionNoticeOrigin enum.
         * @name MdStorageMsgRowOpaqueData.MsgOpaqueData.OpeningEncryptionNoticeOrigin
         * @enum {number}
         * @property {number} UNKNOWN=0 UNKNOWN value
         * @property {number} WEB=1 WEB value
         * @property {number} OMITTED_HISTORY=2 OMITTED_HISTORY value
         */
        MsgOpaqueData.OpeningEncryptionNoticeOrigin = (function() {
            var valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "UNKNOWN"] = 0;
            values[valuesById[1] = "WEB"] = 1;
            values[valuesById[2] = "OMITTED_HISTORY"] = 2;
            return values;
        })();

        /**
         * PollContentType enum.
         * @name MdStorageMsgRowOpaqueData.MsgOpaqueData.PollContentType
         * @enum {number}
         * @property {number} UNKNOWN=0 UNKNOWN value
         * @property {number} TEXT=1 TEXT value
         * @property {number} IMAGE=2 IMAGE value
         */
        MsgOpaqueData.PollContentType = (function() {
            var valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "UNKNOWN"] = 0;
            values[valuesById[1] = "TEXT"] = 1;
            values[valuesById[2] = "IMAGE"] = 2;
            return values;
        })();

        MsgOpaqueData.PollOption = (function() {

            /**
             * Properties of a PollOption.
             * @typedef {Object} MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties
             * @property {string|null} [name] PollOption name
             * @property {string|null} [hash] PollOption hash
             * @property {string|null} [addOptionMsgKey] PollOption addOptionMsgKey
             * @property {number|null} [localId] PollOption localId
             * @property {number|null} [addOptionMsgT] PollOption addOptionMsgT
             * @property {number|null} [authoredIndex] PollOption authoredIndex
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a PollOption.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @interface IPollOption
             * @augments MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties
             * @deprecated Use MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties instead.
             */

            /**
             * Shape of a PollOption.
             * @typedef {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties} MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Shape
             */

            /**
             * Constructs a new PollOption.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @classdesc Represents a PollOption.
             * @constructor
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var PollOption = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * PollOption name.
             * @member {string|null|undefined} name
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @instance
             */
            PollOption.prototype.name = null;

            /**
             * PollOption hash.
             * @member {string|null|undefined} hash
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @instance
             */
            PollOption.prototype.hash = null;

            /**
             * PollOption addOptionMsgKey.
             * @member {string|null|undefined} addOptionMsgKey
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @instance
             */
            PollOption.prototype.addOptionMsgKey = null;

            /**
             * PollOption localId.
             * @member {number|null|undefined} localId
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @instance
             */
            PollOption.prototype.localId = null;

            /**
             * PollOption addOptionMsgT.
             * @member {number|null|undefined} addOptionMsgT
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @instance
             */
            PollOption.prototype.addOptionMsgT = null;

            /**
             * PollOption authoredIndex.
             * @member {number|null|undefined} authoredIndex
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @instance
             */
            PollOption.prototype.authoredIndex = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(PollOption.prototype, "_name", {
                get: $util.oneOfGetter($oneOfFields = ["name"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(PollOption.prototype, "_hash", {
                get: $util.oneOfGetter($oneOfFields = ["hash"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(PollOption.prototype, "_addOptionMsgKey", {
                get: $util.oneOfGetter($oneOfFields = ["addOptionMsgKey"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(PollOption.prototype, "_localId", {
                get: $util.oneOfGetter($oneOfFields = ["localId"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(PollOption.prototype, "_addOptionMsgT", {
                get: $util.oneOfGetter($oneOfFields = ["addOptionMsgT"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(PollOption.prototype, "_authoredIndex", {
                get: $util.oneOfGetter($oneOfFields = ["authoredIndex"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new PollOption instance using the specified properties.
             * @function create
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties=} [properties] Properties to set
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption} PollOption instance
             * @type {{
             *   (properties: MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Shape): MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption & MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Shape;
             *   (properties?: MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties): MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption;
             * }}
             */
            PollOption.create = function(properties) {
                return new PollOption(properties);
            };

            /**
             * Encodes the specified PollOption message. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.verify|verify} messages.
             * @function encode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties} message PollOption message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PollOption.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
                if (message.hash != null && $Object.hasOwnProperty.call(message, "hash"))
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.hash);
                if (message.addOptionMsgKey != null && $Object.hasOwnProperty.call(message, "addOptionMsgKey"))
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.addOptionMsgKey);
                if (message.localId != null && $Object.hasOwnProperty.call(message, "localId"))
                    writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.localId);
                if (message.addOptionMsgT != null && $Object.hasOwnProperty.call(message, "addOptionMsgT"))
                    writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.addOptionMsgT);
                if (message.authoredIndex != null && $Object.hasOwnProperty.call(message, "authoredIndex"))
                    writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.authoredIndex);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified PollOption message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.verify|verify} messages.
             * @function encodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties} message PollOption message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PollOption.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a PollOption message from the specified reader or buffer.
             * @function decode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption & MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Shape} PollOption
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PollOption.decode = function (reader, length, _end, _depth, _target) {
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
                message = _target || new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption();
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
                            message.name = reader.stringVerify();
                            message._name = "name";
                            continue;
                        }
                    case 2: {
                            if (wireType !== 2)
                                break;
                            message.hash = reader.stringVerify();
                            message._hash = "hash";
                            continue;
                        }
                    case 3: {
                            if (wireType !== 2)
                                break;
                            message.addOptionMsgKey = reader.stringVerify();
                            message._addOptionMsgKey = "addOptionMsgKey";
                            continue;
                        }
                    case 4: {
                            if (wireType !== 0)
                                break;
                            message.localId = reader.uint32();
                            message._localId = "localId";
                            continue;
                        }
                    case 5: {
                            if (wireType !== 0)
                                break;
                            message.addOptionMsgT = reader.uint32();
                            message._addOptionMsgT = "addOptionMsgT";
                            continue;
                        }
                    case 6: {
                            if (wireType !== 0)
                                break;
                            message.authoredIndex = reader.uint32();
                            message._authoredIndex = "authoredIndex";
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
             * Decodes a PollOption message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption & MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Shape} PollOption
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PollOption.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a PollOption message.
             * @function verify
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PollOption.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.name != null && $Object.hasOwnProperty.call(message, "name")) {
                    properties._name = 1;
                    if (!$util.isString(message.name))
                        return "name: string expected";
                }
                if (message.hash != null && $Object.hasOwnProperty.call(message, "hash")) {
                    properties._hash = 1;
                    if (!$util.isString(message.hash))
                        return "hash: string expected";
                }
                if (message.addOptionMsgKey != null && $Object.hasOwnProperty.call(message, "addOptionMsgKey")) {
                    properties._addOptionMsgKey = 1;
                    if (!$util.isString(message.addOptionMsgKey))
                        return "addOptionMsgKey: string expected";
                }
                if (message.localId != null && $Object.hasOwnProperty.call(message, "localId")) {
                    properties._localId = 1;
                    if (!$util.isInteger(message.localId))
                        return "localId: integer expected";
                }
                if (message.addOptionMsgT != null && $Object.hasOwnProperty.call(message, "addOptionMsgT")) {
                    properties._addOptionMsgT = 1;
                    if (!$util.isInteger(message.addOptionMsgT))
                        return "addOptionMsgT: integer expected";
                }
                if (message.authoredIndex != null && $Object.hasOwnProperty.call(message, "authoredIndex")) {
                    properties._authoredIndex = 1;
                    if (!$util.isInteger(message.authoredIndex))
                        return "authoredIndex: integer expected";
                }
                return null;
            };

            /**
             * Creates a PollOption message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption} PollOption
             */
            PollOption.fromObject = function (object, _depth) {
                if (object instanceof $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption();
                if (object.name != null)
                    message.name = $String(object.name);
                if (object.hash != null)
                    message.hash = $String(object.hash);
                if (object.addOptionMsgKey != null)
                    message.addOptionMsgKey = $String(object.addOptionMsgKey);
                if (object.localId != null)
                    message.localId = object.localId >>> 0;
                if (object.addOptionMsgT != null)
                    message.addOptionMsgT = object.addOptionMsgT >>> 0;
                if (object.authoredIndex != null)
                    message.authoredIndex = object.authoredIndex >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a PollOption message. Also converts values to other types if specified.
             * @function toObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption} message PollOption
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PollOption.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.hash != null && $Object.hasOwnProperty.call(message, "hash"))
                    object.hash = message.hash;
                if (message.addOptionMsgKey != null && $Object.hasOwnProperty.call(message, "addOptionMsgKey"))
                    object.addOptionMsgKey = message.addOptionMsgKey;
                if (message.localId != null && $Object.hasOwnProperty.call(message, "localId"))
                    object.localId = message.localId;
                if (message.addOptionMsgT != null && $Object.hasOwnProperty.call(message, "addOptionMsgT"))
                    object.addOptionMsgT = message.addOptionMsgT;
                if (message.authoredIndex != null && $Object.hasOwnProperty.call(message, "authoredIndex"))
                    object.authoredIndex = message.authoredIndex;
                return object;
            };

            /**
             * Converts this PollOption to JSON.
             * @function toJSON
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PollOption.prototype.toJSON = function() {
                return PollOption.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for PollOption
             * @function getTypeUrl
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            PollOption.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption";
            };

            return PollOption;
        })();

        /**
         * PollType enum.
         * @name MdStorageMsgRowOpaqueData.MsgOpaqueData.PollType
         * @enum {number}
         * @property {number} POLL=0 POLL value
         * @property {number} QUIZ=1 QUIZ value
         */
        MsgOpaqueData.PollType = (function() {
            var valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "POLL"] = 0;
            values[valuesById[1] = "QUIZ"] = 1;
            return values;
        })();

        MsgOpaqueData.PollVoteSnapshot = (function() {

            /**
             * Properties of a PollVoteSnapshot.
             * @typedef {Object} MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties
             * @property {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties|null} [option] PollVoteSnapshot option
             * @property {number|null} [optionVoteCount] PollVoteSnapshot optionVoteCount
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a PollVoteSnapshot.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @interface IPollVoteSnapshot
             * @augments MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties
             * @deprecated Use MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties instead.
             */

            /**
             * Shape of a PollVoteSnapshot.
             * @typedef {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties} MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Shape
             */

            /**
             * Constructs a new PollVoteSnapshot.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @classdesc Represents a PollVoteSnapshot.
             * @constructor
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var PollVoteSnapshot = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * PollVoteSnapshot option.
             * @member {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.$Properties|null|undefined} option
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @instance
             */
            PollVoteSnapshot.prototype.option = null;

            /**
             * PollVoteSnapshot optionVoteCount.
             * @member {number|null|undefined} optionVoteCount
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @instance
             */
            PollVoteSnapshot.prototype.optionVoteCount = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(PollVoteSnapshot.prototype, "_option", {
                get: $util.oneOfGetter($oneOfFields = ["option"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(PollVoteSnapshot.prototype, "_optionVoteCount", {
                get: $util.oneOfGetter($oneOfFields = ["optionVoteCount"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new PollVoteSnapshot instance using the specified properties.
             * @function create
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties=} [properties] Properties to set
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot} PollVoteSnapshot instance
             * @type {{
             *   (properties: MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Shape): MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot & MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Shape;
             *   (properties?: MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties): MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot;
             * }}
             */
            PollVoteSnapshot.create = function(properties) {
                return new PollVoteSnapshot(properties);
            };

            /**
             * Encodes the specified PollVoteSnapshot message. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.verify|verify} messages.
             * @function encode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties} message PollVoteSnapshot message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PollVoteSnapshot.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.option != null && $Object.hasOwnProperty.call(message, "option"))
                    $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.encode(message.option, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
                if (message.optionVoteCount != null && $Object.hasOwnProperty.call(message, "optionVoteCount"))
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.optionVoteCount);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified PollVoteSnapshot message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.verify|verify} messages.
             * @function encodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties} message PollVoteSnapshot message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PollVoteSnapshot.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a PollVoteSnapshot message from the specified reader or buffer.
             * @function decode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot & MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Shape} PollVoteSnapshot
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PollVoteSnapshot.decode = function (reader, length, _end, _depth, _target) {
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
                message = _target || new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot();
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
                            message.option = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.decode(reader, reader.size(), $undefined, _depth + 1, message.option);
                            message._option = "option";
                            continue;
                        }
                    case 2: {
                            if (wireType !== 0)
                                break;
                            message.optionVoteCount = reader.int32();
                            message._optionVoteCount = "optionVoteCount";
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
             * Decodes a PollVoteSnapshot message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot & MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Shape} PollVoteSnapshot
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PollVoteSnapshot.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a PollVoteSnapshot message.
             * @function verify
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PollVoteSnapshot.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.option != null && $Object.hasOwnProperty.call(message, "option")) {
                    properties._option = 1;
                    {
                        var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.verify(message.option, _depth + 1);
                        if (error)
                            return "option." + error;
                    }
                }
                if (message.optionVoteCount != null && $Object.hasOwnProperty.call(message, "optionVoteCount")) {
                    properties._optionVoteCount = 1;
                    if (!$util.isInteger(message.optionVoteCount))
                        return "optionVoteCount: integer expected";
                }
                return null;
            };

            /**
             * Creates a PollVoteSnapshot message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot} PollVoteSnapshot
             */
            PollVoteSnapshot.fromObject = function (object, _depth) {
                if (object instanceof $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot();
                if (object.option != null) {
                    if (!$util.isObject(object.option))
                        throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.option: object expected");
                    message.option = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.fromObject(object.option, _depth + 1);
                }
                if (object.optionVoteCount != null)
                    message.optionVoteCount = object.optionVoteCount | 0;
                return message;
            };

            /**
             * Creates a plain object from a PollVoteSnapshot message. Also converts values to other types if specified.
             * @function toObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot} message PollVoteSnapshot
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PollVoteSnapshot.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.option != null && $Object.hasOwnProperty.call(message, "option"))
                    object.option = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollOption.toObject(message.option, options, _depth + 1);
                if (message.optionVoteCount != null && $Object.hasOwnProperty.call(message, "optionVoteCount"))
                    object.optionVoteCount = message.optionVoteCount;
                return object;
            };

            /**
             * Converts this PollVoteSnapshot to JSON.
             * @function toJSON
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PollVoteSnapshot.prototype.toJSON = function() {
                return PollVoteSnapshot.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for PollVoteSnapshot
             * @function getTypeUrl
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            PollVoteSnapshot.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot";
            };

            return PollVoteSnapshot;
        })();

        MsgOpaqueData.PollVotesSnapshot = (function() {

            /**
             * Properties of a PollVotesSnapshot.
             * @typedef {Object} MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties
             * @property {Array.<MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties>|null} [pollVotes] PollVotesSnapshot pollVotes
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a PollVotesSnapshot.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @interface IPollVotesSnapshot
             * @augments MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties
             * @deprecated Use MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties instead.
             */

            /**
             * Shape of a PollVotesSnapshot.
             * @typedef {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties} MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Shape
             */

            /**
             * Constructs a new PollVotesSnapshot.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @classdesc Represents a PollVotesSnapshot.
             * @constructor
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var PollVotesSnapshot = function (properties) {
                this.pollVotes = [];
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * PollVotesSnapshot pollVotes.
             * @member {Array.<MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.$Properties>} pollVotes
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @instance
             */
            PollVotesSnapshot.prototype.pollVotes = $util.emptyArray;

            /**
             * Creates a new PollVotesSnapshot instance using the specified properties.
             * @function create
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties=} [properties] Properties to set
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot} PollVotesSnapshot instance
             * @type {{
             *   (properties: MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Shape): MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot & MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Shape;
             *   (properties?: MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties): MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot;
             * }}
             */
            PollVotesSnapshot.create = function(properties) {
                return new PollVotesSnapshot(properties);
            };

            /**
             * Encodes the specified PollVotesSnapshot message. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.verify|verify} messages.
             * @function encode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties} message PollVotesSnapshot message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PollVotesSnapshot.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.pollVotes != null && message.pollVotes.length)
                    for (var i = 0; i < message.pollVotes.length; ++i)
                        $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.encode(message.pollVotes[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified PollVotesSnapshot message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.verify|verify} messages.
             * @function encodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Properties} message PollVotesSnapshot message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PollVotesSnapshot.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a PollVotesSnapshot message from the specified reader or buffer.
             * @function decode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot & MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Shape} PollVotesSnapshot
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PollVotesSnapshot.decode = function (reader, length, _end, _depth, _target) {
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
                message = _target || new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot();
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
                            if (!(message.pollVotes && message.pollVotes.length))
                                message.pollVotes = [];
                            message.pollVotes.push($root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.decode(reader, reader.size(), $undefined, _depth + 1));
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
             * Decodes a PollVotesSnapshot message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot & MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.$Shape} PollVotesSnapshot
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PollVotesSnapshot.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a PollVotesSnapshot message.
             * @function verify
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PollVotesSnapshot.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                if (message.pollVotes != null && $Object.hasOwnProperty.call(message, "pollVotes")) {
                    if (!$Array.isArray(message.pollVotes))
                        return "pollVotes: array expected";
                    for (var i = 0; i < message.pollVotes.length; ++i) {
                        var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.verify(message.pollVotes[i], _depth + 1);
                        if (error)
                            return "pollVotes." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a PollVotesSnapshot message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot} PollVotesSnapshot
             */
            PollVotesSnapshot.fromObject = function (object, _depth) {
                if (object instanceof $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot();
                if (object.pollVotes) {
                    if (!$Array.isArray(object.pollVotes))
                        throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.pollVotes: array expected");
                    message.pollVotes = $Array(object.pollVotes.length);
                    for (var i = 0; i < object.pollVotes.length; ++i) {
                        if (!$util.isObject(object.pollVotes[i]))
                            throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot.pollVotes: object expected");
                        message.pollVotes[i] = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.fromObject(object.pollVotes[i], _depth + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a PollVotesSnapshot message. Also converts values to other types if specified.
             * @function toObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot} message PollVotesSnapshot
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PollVotesSnapshot.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (options.arrays || options.defaults)
                    object.pollVotes = [];
                if (message.pollVotes && message.pollVotes.length) {
                    object.pollVotes = $Array(message.pollVotes.length);
                    for (var j = 0; j < message.pollVotes.length; ++j)
                        object.pollVotes[j] = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVoteSnapshot.toObject(message.pollVotes[j], options, _depth + 1);
                }
                return object;
            };

            /**
             * Converts this PollVotesSnapshot to JSON.
             * @function toJSON
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PollVotesSnapshot.prototype.toJSON = function() {
                return PollVotesSnapshot.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for PollVotesSnapshot
             * @function getTypeUrl
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            PollVotesSnapshot.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/MdStorageMsgRowOpaqueData.MsgOpaqueData.PollVotesSnapshot";
            };

            return PollVotesSnapshot;
        })();

        MsgOpaqueData.ReportingTokenContentInfo = (function() {

            /**
             * Properties of a ReportingTokenContentInfo.
             * @typedef {Object} MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties
             * @property {Uint8Array|null} [content] ReportingTokenContentInfo content
             * @property {number|null} [version] ReportingTokenContentInfo version
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */

            /**
             * Properties of a ReportingTokenContentInfo.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @interface IReportingTokenContentInfo
             * @augments MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties
             * @deprecated Use MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties instead.
             */

            /**
             * Shape of a ReportingTokenContentInfo.
             * @typedef {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties} MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Shape
             */

            /**
             * Constructs a new ReportingTokenContentInfo.
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData
             * @classdesc Represents a ReportingTokenContentInfo.
             * @constructor
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties=} [properties] Properties to set
             * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
             */
            var ReportingTokenContentInfo = function (properties) {
                if (properties)
                    for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            };

            /**
             * ReportingTokenContentInfo content.
             * @member {Uint8Array|null|undefined} content
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @instance
             */
            ReportingTokenContentInfo.prototype.content = null;

            /**
             * ReportingTokenContentInfo version.
             * @member {number|null|undefined} version
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @instance
             */
            ReportingTokenContentInfo.prototype.version = null;

            // OneOf field names bound to virtual getters and setters
            var $oneOfFields;

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(ReportingTokenContentInfo.prototype, "_content", {
                get: $util.oneOfGetter($oneOfFields = ["content"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            // Virtual OneOf for proto3 optional field
            $Object.defineProperty(ReportingTokenContentInfo.prototype, "_version", {
                get: $util.oneOfGetter($oneOfFields = ["version"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new ReportingTokenContentInfo instance using the specified properties.
             * @function create
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties=} [properties] Properties to set
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo} ReportingTokenContentInfo instance
             * @type {{
             *   (properties: MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Shape): MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo & MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Shape;
             *   (properties?: MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties): MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo;
             * }}
             */
            ReportingTokenContentInfo.create = function(properties) {
                return new ReportingTokenContentInfo(properties);
            };

            /**
             * Encodes the specified ReportingTokenContentInfo message. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.verify|verify} messages.
             * @function encode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties} message ReportingTokenContentInfo message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ReportingTokenContentInfo.encode = function (message, writer, _depth) {
                if (!writer)
                    writer = $Writer.create();
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                if (message.content != null && $Object.hasOwnProperty.call(message, "content"))
                    writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.content);
                if (message.version != null && $Object.hasOwnProperty.call(message, "version"))
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.version);
                if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                    for (var i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified ReportingTokenContentInfo message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.verify|verify} messages.
             * @function encodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Properties} message ReportingTokenContentInfo message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ReportingTokenContentInfo.encodeDelimited = function(message, writer) {
                return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
            };

            /**
             * Decodes a ReportingTokenContentInfo message from the specified reader or buffer.
             * @function decode
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo & MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Shape} ReportingTokenContentInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ReportingTokenContentInfo.decode = function (reader, length, _end, _depth, _target) {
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
                message = _target || new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo();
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
                            message.content = reader.bytes();
                            message._content = "content";
                            continue;
                        }
                    case 2: {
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
             * Decodes a ReportingTokenContentInfo message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo & MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo.$Shape} ReportingTokenContentInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ReportingTokenContentInfo.decodeDelimited = function(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.size());
            };

            /**
             * Verifies a ReportingTokenContentInfo message.
             * @function verify
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ReportingTokenContentInfo.verify = function (message, _depth) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    return "max depth exceeded";
                var properties = {};
                if (message.content != null && $Object.hasOwnProperty.call(message, "content")) {
                    properties._content = 1;
                    if (!(message.content && typeof message.content.length === "number" || $util.isString(message.content)))
                        return "content: buffer expected";
                }
                if (message.version != null && $Object.hasOwnProperty.call(message, "version")) {
                    properties._version = 1;
                    if (!$util.isInteger(message.version))
                        return "version: integer expected";
                }
                return null;
            };

            /**
             * Creates a ReportingTokenContentInfo message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo} ReportingTokenContentInfo
             */
            ReportingTokenContentInfo.fromObject = function (object, _depth) {
                if (object instanceof $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo)
                    return object;
                if (!$util.isObject(object))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo: object expected");
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var message = new $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo();
                if (object.content != null)
                    if (typeof object.content === "string")
                        $util.base64.decode(object.content, message.content = $util.newBuffer($util.base64.length(object.content)), 0);
                    else if (object.content.length >= 0)
                        message.content = object.content;
                if (object.version != null)
                    message.version = object.version >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a ReportingTokenContentInfo message. Also converts values to other types if specified.
             * @function toObject
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @static
             * @param {MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo} message ReportingTokenContentInfo
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ReportingTokenContentInfo.toObject = function (message, options, _depth) {
                if (!options)
                    options = {};
                if (_depth === $undefined)
                    _depth = 0;
                if (_depth > $util.recursionLimit)
                    throw $Error("max depth exceeded");
                var object = {};
                if (message.content != null && $Object.hasOwnProperty.call(message, "content"))
                    object.content = options.bytes === $String ? $util.base64.encode(message.content, 0, message.content.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.content) : message.content;
                if (message.version != null && $Object.hasOwnProperty.call(message, "version"))
                    object.version = message.version;
                return object;
            };

            /**
             * Converts this ReportingTokenContentInfo to JSON.
             * @function toJSON
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ReportingTokenContentInfo.prototype.toJSON = function() {
                return ReportingTokenContentInfo.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the type url for ReportingTokenContentInfo
             * @function getTypeUrl
             * @memberof MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo
             * @static
             * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
             * @returns {string} The type url
             */
            ReportingTokenContentInfo.getTypeUrl = function(prefix) {
                if (prefix === $undefined)
                    prefix = "type.googleapis.com";
                return prefix + "/MdStorageMsgRowOpaqueData.MsgOpaqueData.ReportingTokenContentInfo";
            };

            return ReportingTokenContentInfo;
        })();

        return MsgOpaqueData;
    })();

    MdStorageMsgRowOpaqueData.PollEncValue = (function() {

        /**
         * Properties of a PollEncValue.
         * @typedef {Object} MdStorageMsgRowOpaqueData.PollEncValue.$Properties
         * @property {Uint8Array|null} [encPayload] PollEncValue encPayload
         * @property {Uint8Array|null} [encIv] PollEncValue encIv
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PollEncValue.
         * @memberof MdStorageMsgRowOpaqueData
         * @interface IPollEncValue
         * @augments MdStorageMsgRowOpaqueData.PollEncValue.$Properties
         * @deprecated Use MdStorageMsgRowOpaqueData.PollEncValue.$Properties instead.
         */

        /**
         * Shape of a PollEncValue.
         * @typedef {MdStorageMsgRowOpaqueData.PollEncValue.$Properties} MdStorageMsgRowOpaqueData.PollEncValue.$Shape
         */

        /**
         * Constructs a new PollEncValue.
         * @memberof MdStorageMsgRowOpaqueData
         * @classdesc Represents a PollEncValue.
         * @constructor
         * @param {MdStorageMsgRowOpaqueData.PollEncValue.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var PollEncValue = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PollEncValue encPayload.
         * @member {Uint8Array|null|undefined} encPayload
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @instance
         */
        PollEncValue.prototype.encPayload = null;

        /**
         * PollEncValue encIv.
         * @member {Uint8Array|null|undefined} encIv
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @instance
         */
        PollEncValue.prototype.encIv = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(PollEncValue.prototype, "_encPayload", {
            get: $util.oneOfGetter($oneOfFields = ["encPayload"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(PollEncValue.prototype, "_encIv", {
            get: $util.oneOfGetter($oneOfFields = ["encIv"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new PollEncValue instance using the specified properties.
         * @function create
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @static
         * @param {MdStorageMsgRowOpaqueData.PollEncValue.$Properties=} [properties] Properties to set
         * @returns {MdStorageMsgRowOpaqueData.PollEncValue} PollEncValue instance
         * @type {{
         *   (properties: MdStorageMsgRowOpaqueData.PollEncValue.$Shape): MdStorageMsgRowOpaqueData.PollEncValue & MdStorageMsgRowOpaqueData.PollEncValue.$Shape;
         *   (properties?: MdStorageMsgRowOpaqueData.PollEncValue.$Properties): MdStorageMsgRowOpaqueData.PollEncValue;
         * }}
         */
        PollEncValue.create = function(properties) {
            return new PollEncValue(properties);
        };

        /**
         * Encodes the specified PollEncValue message. Does not implicitly {@link MdStorageMsgRowOpaqueData.PollEncValue.verify|verify} messages.
         * @function encode
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @static
         * @param {MdStorageMsgRowOpaqueData.PollEncValue.$Properties} message PollEncValue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PollEncValue.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.encPayload != null && $Object.hasOwnProperty.call(message, "encPayload"))
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.encPayload);
            if (message.encIv != null && $Object.hasOwnProperty.call(message, "encIv"))
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.encIv);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PollEncValue message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.PollEncValue.verify|verify} messages.
         * @function encodeDelimited
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @static
         * @param {MdStorageMsgRowOpaqueData.PollEncValue.$Properties} message PollEncValue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PollEncValue.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PollEncValue message from the specified reader or buffer.
         * @function decode
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {MdStorageMsgRowOpaqueData.PollEncValue & MdStorageMsgRowOpaqueData.PollEncValue.$Shape} PollEncValue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PollEncValue.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.MdStorageMsgRowOpaqueData.PollEncValue();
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
                        message.encPayload = reader.bytes();
                        message._encPayload = "encPayload";
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        message.encIv = reader.bytes();
                        message._encIv = "encIv";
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
         * Decodes a PollEncValue message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {MdStorageMsgRowOpaqueData.PollEncValue & MdStorageMsgRowOpaqueData.PollEncValue.$Shape} PollEncValue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PollEncValue.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a PollEncValue message.
         * @function verify
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PollEncValue.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            var properties = {};
            if (message.encPayload != null && $Object.hasOwnProperty.call(message, "encPayload")) {
                properties._encPayload = 1;
                if (!(message.encPayload && typeof message.encPayload.length === "number" || $util.isString(message.encPayload)))
                    return "encPayload: buffer expected";
            }
            if (message.encIv != null && $Object.hasOwnProperty.call(message, "encIv")) {
                properties._encIv = 1;
                if (!(message.encIv && typeof message.encIv.length === "number" || $util.isString(message.encIv)))
                    return "encIv: buffer expected";
            }
            return null;
        };

        /**
         * Creates a PollEncValue message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {MdStorageMsgRowOpaqueData.PollEncValue} PollEncValue
         */
        PollEncValue.fromObject = function (object, _depth) {
            if (object instanceof $root.MdStorageMsgRowOpaqueData.PollEncValue)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".MdStorageMsgRowOpaqueData.PollEncValue: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.MdStorageMsgRowOpaqueData.PollEncValue();
            if (object.encPayload != null)
                if (typeof object.encPayload === "string")
                    $util.base64.decode(object.encPayload, message.encPayload = $util.newBuffer($util.base64.length(object.encPayload)), 0);
                else if (object.encPayload.length >= 0)
                    message.encPayload = object.encPayload;
            if (object.encIv != null)
                if (typeof object.encIv === "string")
                    $util.base64.decode(object.encIv, message.encIv = $util.newBuffer($util.base64.length(object.encIv)), 0);
                else if (object.encIv.length >= 0)
                    message.encIv = object.encIv;
            return message;
        };

        /**
         * Creates a plain object from a PollEncValue message. Also converts values to other types if specified.
         * @function toObject
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @static
         * @param {MdStorageMsgRowOpaqueData.PollEncValue} message PollEncValue
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PollEncValue.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (message.encPayload != null && $Object.hasOwnProperty.call(message, "encPayload"))
                object.encPayload = options.bytes === $String ? $util.base64.encode(message.encPayload, 0, message.encPayload.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.encPayload) : message.encPayload;
            if (message.encIv != null && $Object.hasOwnProperty.call(message, "encIv"))
                object.encIv = options.bytes === $String ? $util.base64.encode(message.encIv, 0, message.encIv.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.encIv) : message.encIv;
            return object;
        };

        /**
         * Converts this PollEncValue to JSON.
         * @function toJSON
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PollEncValue.prototype.toJSON = function() {
            return PollEncValue.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PollEncValue
         * @function getTypeUrl
         * @memberof MdStorageMsgRowOpaqueData.PollEncValue
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PollEncValue.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/MdStorageMsgRowOpaqueData.PollEncValue";
        };

        return PollEncValue;
    })();

    MdStorageMsgRowOpaqueData.MsgRowOpaqueData = (function() {

        /**
         * Properties of a MsgRowOpaqueData.
         * @typedef {Object} MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Properties
         * @property {MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties|null} [currentMsg] MsgRowOpaqueData currentMsg
         * @property {MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties|null} [quotedMsg] MsgRowOpaqueData quotedMsg
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a MsgRowOpaqueData.
         * @memberof MdStorageMsgRowOpaqueData
         * @interface IMsgRowOpaqueData
         * @augments MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Properties
         * @deprecated Use MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Properties instead.
         */

        /**
         * Shape of a MsgRowOpaqueData.
         * @typedef {MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Properties} MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Shape
         */

        /**
         * Constructs a new MsgRowOpaqueData.
         * @memberof MdStorageMsgRowOpaqueData
         * @classdesc Represents a MsgRowOpaqueData.
         * @constructor
         * @param {MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        var MsgRowOpaqueData = function (properties) {
            if (properties)
                for (var keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * MsgRowOpaqueData currentMsg.
         * @member {MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties|null|undefined} currentMsg
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @instance
         */
        MsgRowOpaqueData.prototype.currentMsg = null;

        /**
         * MsgRowOpaqueData quotedMsg.
         * @member {MdStorageMsgRowOpaqueData.MsgOpaqueData.$Properties|null|undefined} quotedMsg
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @instance
         */
        MsgRowOpaqueData.prototype.quotedMsg = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgRowOpaqueData.prototype, "_currentMsg", {
            get: $util.oneOfGetter($oneOfFields = ["currentMsg"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(MsgRowOpaqueData.prototype, "_quotedMsg", {
            get: $util.oneOfGetter($oneOfFields = ["quotedMsg"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new MsgRowOpaqueData instance using the specified properties.
         * @function create
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @static
         * @param {MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Properties=} [properties] Properties to set
         * @returns {MdStorageMsgRowOpaqueData.MsgRowOpaqueData} MsgRowOpaqueData instance
         * @type {{
         *   (properties: MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Shape): MdStorageMsgRowOpaqueData.MsgRowOpaqueData & MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Shape;
         *   (properties?: MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Properties): MdStorageMsgRowOpaqueData.MsgRowOpaqueData;
         * }}
         */
        MsgRowOpaqueData.create = function(properties) {
            return new MsgRowOpaqueData(properties);
        };

        /**
         * Encodes the specified MsgRowOpaqueData message. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgRowOpaqueData.verify|verify} messages.
         * @function encode
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @static
         * @param {MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Properties} message MsgRowOpaqueData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MsgRowOpaqueData.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.currentMsg != null && $Object.hasOwnProperty.call(message, "currentMsg"))
                $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.encode(message.currentMsg, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.quotedMsg != null && $Object.hasOwnProperty.call(message, "quotedMsg"))
                $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.encode(message.quotedMsg, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (var i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified MsgRowOpaqueData message, length delimited. Does not implicitly {@link MdStorageMsgRowOpaqueData.MsgRowOpaqueData.verify|verify} messages.
         * @function encodeDelimited
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @static
         * @param {MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Properties} message MsgRowOpaqueData message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MsgRowOpaqueData.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a MsgRowOpaqueData message from the specified reader or buffer.
         * @function decode
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {MdStorageMsgRowOpaqueData.MsgRowOpaqueData & MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Shape} MsgRowOpaqueData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MsgRowOpaqueData.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.MdStorageMsgRowOpaqueData.MsgRowOpaqueData();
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
                        message.currentMsg = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.decode(reader, reader.size(), $undefined, _depth + 1, message.currentMsg);
                        message._currentMsg = "currentMsg";
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        message.quotedMsg = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.decode(reader, reader.size(), $undefined, _depth + 1, message.quotedMsg);
                        message._quotedMsg = "quotedMsg";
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
         * Decodes a MsgRowOpaqueData message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {MdStorageMsgRowOpaqueData.MsgRowOpaqueData & MdStorageMsgRowOpaqueData.MsgRowOpaqueData.$Shape} MsgRowOpaqueData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MsgRowOpaqueData.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.size());
        };

        /**
         * Verifies a MsgRowOpaqueData message.
         * @function verify
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MsgRowOpaqueData.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            var properties = {};
            if (message.currentMsg != null && $Object.hasOwnProperty.call(message, "currentMsg")) {
                properties._currentMsg = 1;
                {
                    var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.verify(message.currentMsg, _depth + 1);
                    if (error)
                        return "currentMsg." + error;
                }
            }
            if (message.quotedMsg != null && $Object.hasOwnProperty.call(message, "quotedMsg")) {
                properties._quotedMsg = 1;
                {
                    var error = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.verify(message.quotedMsg, _depth + 1);
                    if (error)
                        return "quotedMsg." + error;
                }
            }
            return null;
        };

        /**
         * Creates a MsgRowOpaqueData message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {MdStorageMsgRowOpaqueData.MsgRowOpaqueData} MsgRowOpaqueData
         */
        MsgRowOpaqueData.fromObject = function (object, _depth) {
            if (object instanceof $root.MdStorageMsgRowOpaqueData.MsgRowOpaqueData)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".MdStorageMsgRowOpaqueData.MsgRowOpaqueData: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var message = new $root.MdStorageMsgRowOpaqueData.MsgRowOpaqueData();
            if (object.currentMsg != null) {
                if (!$util.isObject(object.currentMsg))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgRowOpaqueData.currentMsg: object expected");
                message.currentMsg = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.fromObject(object.currentMsg, _depth + 1);
            }
            if (object.quotedMsg != null) {
                if (!$util.isObject(object.quotedMsg))
                    throw $TypeError(".MdStorageMsgRowOpaqueData.MsgRowOpaqueData.quotedMsg: object expected");
                message.quotedMsg = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.fromObject(object.quotedMsg, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a MsgRowOpaqueData message. Also converts values to other types if specified.
         * @function toObject
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @static
         * @param {MdStorageMsgRowOpaqueData.MsgRowOpaqueData} message MsgRowOpaqueData
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MsgRowOpaqueData.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            var object = {};
            if (message.currentMsg != null && $Object.hasOwnProperty.call(message, "currentMsg"))
                object.currentMsg = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.toObject(message.currentMsg, options, _depth + 1);
            if (message.quotedMsg != null && $Object.hasOwnProperty.call(message, "quotedMsg"))
                object.quotedMsg = $root.MdStorageMsgRowOpaqueData.MsgOpaqueData.toObject(message.quotedMsg, options, _depth + 1);
            return object;
        };

        /**
         * Converts this MsgRowOpaqueData to JSON.
         * @function toJSON
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MsgRowOpaqueData.prototype.toJSON = function() {
            return MsgRowOpaqueData.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for MsgRowOpaqueData
         * @function getTypeUrl
         * @memberof MdStorageMsgRowOpaqueData.MsgRowOpaqueData
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        MsgRowOpaqueData.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/MdStorageMsgRowOpaqueData.MsgRowOpaqueData";
        };

        return MsgRowOpaqueData;
    })();

    return MdStorageMsgRowOpaqueData;
})();

module.exports = $root;
