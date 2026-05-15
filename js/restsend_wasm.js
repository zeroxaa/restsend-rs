/* @ts-self-types="./restsend_wasm.d.ts" */

export class Client {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ClientFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_client_free(ptr, 0);
    }
    /**
     * Accept topic join
     * #Arguments
     * * `topicId` - topic id
     * * `userId` - user id
     * * `memo` - accept memo
     * @param {string} topicId
     * @param {string} userId
     * @param {string | null} [memo]
     * @returns {Promise<void>}
     */
    acceptTopicJoin(topicId, userId, memo) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        var ptr2 = isLikeNone(memo) ? 0 : passStringToWasm0(memo, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len2 = WASM_VECTOR_LEN;
        const ret = wasm.client_acceptTopicJoin(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2);
        return ret;
    }
    /**
     * Add user into topic
     * #Arguments
     * * `topicId` - topic id
     * * `userId` - user id
     * #Return
     * * `TopicMember` || `undefined`
     * @param {string} topicId
     * @param {string} userId
     * @returns {Promise<any>}
     */
    addMember(topicId, userId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_addMember(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Add topic admin
     * #Arguments
     * * `topicId` - topic id
     * * `userId` - user id
     * @param {string} topicId
     * @param {string} userId
     * @returns {Promise<void>}
     */
    addTopicAdmin(topicId, userId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_addTopicAdmin(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * connect immediately if the connection is broken
     */
    app_active() {
        wasm.client_app_active(this.__wbg_ptr);
    }
    /**
     * Clean history of a conversation
     * @param {string} topicId
     * @returns {Promise<void>}
     */
    cleanMessages(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_cleanMessages(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Clear conversation on local storage
     * #Arguments
     * * `topicId` - topic id
     * @param {string} topicId
     * @returns {Promise<void>}
     */
    clearConversation(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_clearConversation(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * @returns {Promise<void>}
     */
    connect() {
        const ret = wasm.client_connect(this.__wbg_ptr);
        return ret;
    }
    /**
     * get the current connection status
     * return: connecting, connected, broken, shutdown
     * @returns {string}
     */
    get connectionStatus() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.client_connectionStatus(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Create a new chat with userId
     * return: Conversation
     * @param {string} userId
     * @returns {Promise<any>}
     */
    createChat(userId) {
        const ptr0 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_createChat(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Create a new topic
     * #Arguments
     *   name: String,
     *  icon: String,
     * #Return
     * * `Topic` || `undefined`
     * @param {string[]} members
     * @param {string | null} [name]
     * @param {string | null} [icon]
     * @param {string | null} [kind]
     * @returns {Promise<any>}
     */
    createTopic(members, name, icon, kind) {
        const ptr0 = passArrayJsValueToWasm0(members, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(name) ? 0 : passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        var ptr2 = isLikeNone(icon) ? 0 : passStringToWasm0(icon, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len2 = WASM_VECTOR_LEN;
        var ptr3 = isLikeNone(kind) ? 0 : passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len3 = WASM_VECTOR_LEN;
        const ret = wasm.client_createTopic(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
        return ret;
    }
    /**
     * Decline topic join
     * #Arguments
     * * `topicId` - topic id
     * * `userId` - user id
     * * `message` - decline message
     * @param {string} topicId
     * @param {string} userId
     * @param {string | null} [message]
     * @returns {Promise<void>}
     */
    declineTopicJoin(topicId, userId, message) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        var ptr2 = isLikeNone(message) ? 0 : passStringToWasm0(message, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len2 = WASM_VECTOR_LEN;
        const ret = wasm.client_declineTopicJoin(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2);
        return ret;
    }
    /**
     * Dismiss topic
     * #Arguments
     * * `topicId` - topic id
     * @param {string} topicId
     * @returns {Promise<void>}
     */
    dismissTopic(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_dismissTopic(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Send ping message
     * # Arguments
     * * `content` - The content string
     * * `option` - The send option
     * # Return
     * The message id
     * @param {string} content
     * @param {any} option
     * @returns {Promise<string>}
     */
    doPing(content, option) {
        const ptr0 = passStringToWasm0(content, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_doPing(this.__wbg_ptr, ptr0, len0, option);
        return ret;
    }
    /**
     * Recall message
     * # Arguments
     * * `topicId` - The topic id
     * * `messageId` - The message id
     * @param {string} topicId
     * @param {string} messageId
     * @param {any} option
     * @returns {Promise<string>}
     */
    doRecall(topicId, messageId, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(messageId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_doRecall(this.__wbg_ptr, ptr0, len0, ptr1, len1, option);
        return ret;
    }
    /**
     *
     * Send message with content
     * # Arguments
     * * `topicId` - The topic id
     * * `content` - The content Object
     *     * `type` String - The content type, must be [text, image, video, audio, file, YOUR_CUSTOM_TYPE]
     *     * `text` String - The text message
     *     * `attachment` Object - The attachment object
     *     * `duration` String - The duration of the content, only for video and audio, optional, format is hh:mm:ss
     *     * `thumbnail` Object - The thumbnail object, only for video and image, optional
     *     * `size` Number - The size of the content, only for file, optional
     *     * `placeholder` String - The placeholder of the content, optional
     *     * `width` Number - The width of the content, only for image/video, optional
     *     * `height` Number - The height of the content, only for image/video, optional
     *     * `reply` String - The reply message id, optional
     *     * `mentions` Array - Mention to users, optional
     *     * `mentionsAll` Boolean - Mention to all users, optional
     * * `option` - The send option
     * # Return
     * The message id
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * await client.doSend(topicId, {
     *     type: 'wx.text',
     *     text: 'hello',
     * }, {
     *     mentions: undefined, // The mention user id list, optional
     *     mentionAll:  false, // Mention all users, optional
     *     reply:  undefined, // The reply message id, optional
     *     onsent:  () => {}, // The callback when message sent
     *     onprogress:  (progress:Number, total:Number)  =>{}, // The callback when message sending progress
     *     onattachmentupload:  (result:Upload) => { }, // The callback when attachment uploaded, return the Content object to replace the original content
     *     onack:  (req:ChatRequest)  => {}, // The callback when message acked
     *     onfail:  (reason:String)  => {} // The callback when message failed
     * });
     * ```
     * @param {string} topicId
     * @param {any} content
     * @param {any} option
     * @returns {Promise<string>}
     */
    doSend(topicId, content, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_doSend(this.__wbg_ptr, ptr0, len0, content, option);
        return ret;
    }
    /**
     * Send file message
     * # Arguments
     * * `topicId` - The topic id
     * * `attachment` - The attachment object
     * * `option` - The send option
     *    * `size` Number - The size of the content, only for file, optional
     *    * `mentions` Array - The mention user id list, optional
     *    * `mentionAll` boolean, // Mention all users, optional
     *    * `reply` String - The reply message id, optional
     * # Return
     * The message id
     * @param {string} topicId
     * @param {any} attachment
     * @param {any} option
     * @returns {Promise<string>}
     */
    doSendFile(topicId, attachment, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_doSendFile(this.__wbg_ptr, ptr0, len0, attachment, option);
        return ret;
    }
    /**
     *
     * Send image message
     * # Arguments
     * * `topicId` - The topic id
     * * `attachment` - The attachment object
     *     * `file` File - The file object
     *     * `url` String  - The file name
     * * `option` - The send option
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * await client.sendImage(topicId, {file:new File(['(⌐□_□)'], 'hello_restsend.png', { type: 'image/png' })}, {});
     * ```
     * @param {string} topicId
     * @param {any} attachment
     * @param {any} option
     * @returns {Promise<string>}
     */
    doSendImage(topicId, attachment, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_doSendImage(this.__wbg_ptr, ptr0, len0, attachment, option);
        return ret;
    }
    /**
     * Send link message
     * # Arguments
     * * `topicId` - The topic id
     * * `url` - The url
     * * `option` - The send option
     *  * `placeholder` String - The placeholder of the content, optional
     *  * `mentions` Array - The mention user id list, optional
     *  * `mentionAll` boolean, // Mention all users, optional
     *  * `reply` String - The reply message id, optional
     * # Return
     * The message id
     * @param {string} topicId
     * @param {string} url
     * @param {any} option
     * @returns {Promise<string>}
     */
    doSendLink(topicId, url, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_doSendLink(this.__wbg_ptr, ptr0, len0, ptr1, len1, option);
        return ret;
    }
    /**
     * Send location message
     * # Arguments
     * * `topicId` - The topic id
     * * `latitude` - The latitude
     * * `longitude` - The longitude
     * * `address` - The address
     * * `option` - The send option
     *   * `mentions` Array - The mention user id list, optional
     *   * `mentionAll` boolean, // Mention all users, optional
     *   * `reply` String - The reply message id, optional
     * # Return
     * The message id
     * @param {string} topicId
     * @param {string} latitude
     * @param {string} longitude
     * @param {string} address
     * @param {any} option
     * @returns {Promise<string>}
     */
    doSendLocation(topicId, latitude, longitude, address, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(latitude, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(longitude, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ptr3 = passStringToWasm0(address, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len3 = WASM_VECTOR_LEN;
        const ret = wasm.client_doSendLocation(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, option);
        return ret;
    }
    /**
     * Send invite message
     * # Arguments
     * * `topicId` - The topic id
     * * `logIds` Array - The log id list
     * * `option` - The send option
     * # Return
     * The message id
     * @param {string} topicId
     * @param {string} sourceTopicId
     * @param {string[]} logIds
     * @param {any} option
     * @returns {Promise<string>}
     */
    doSendLogs(topicId, sourceTopicId, logIds, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(sourceTopicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passArrayJsValueToWasm0(logIds, wasm.__wbindgen_malloc);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.client_doSendLogs(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, option);
        return ret;
    }
    /**
     * Send text message
     * # Arguments
     * * `topicId` - The topic id
     * * `text` - The text message
     * * `option` - The send option
     * # Return
     * The message id
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * await client.sendText(topicId, text, {
     *     mentions: [] || undefined, // The mention user id list, optional
     *     reply: String || undefined, - The reply message id, optional
     *     onsent:  () => {},
     *     onprogress:  (progress:Number, total:Number)  =>{},
     *     onack:  (req:ChatRequest)  => {},
     *     onfail:  (reason:String)  => {}
     * });
     * ```
     * @param {string} topicId
     * @param {string} text
     * @param {any} option
     * @returns {Promise<string>}
     */
    doSendText(topicId, text, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_doSendText(this.__wbg_ptr, ptr0, len0, ptr1, len1, option);
        return ret;
    }
    /**
     * Send video message
     * # Arguments
     * * `topicId` - The topic id
     * * `attachment` - The attachment object
     * * `option` - The send option
     *    * `duration` String - The duration of the content, only for video and audio, optional, format is hh:mm:ss
     *    * `mentions` Array - The mention user id list, optional
     *    * `mentionAll` boolean, // Mention all users, optional
     *    * `reply` String - The reply message id, optional
     * # Return
     * The message id
     * @param {string} topicId
     * @param {any} attachment
     * @param {any} option
     * @returns {Promise<string>}
     */
    doSendVideo(topicId, attachment, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_doSendVideo(this.__wbg_ptr, ptr0, len0, attachment, option);
        return ret;
    }
    /**
     * Send voice message
     * # Arguments
     * * `topicId` - The topic id
     * * `attachment` - The attachment object
     * * `option` - The send option
     *     * `duration` String - The duration of the content, only for video and audio, optional, format is hh:mm:ss
     *     * `mentions` Array - The mention user id list, optional
     *     * `mentionAll` boolean, // Mention all users, optional
     *     * `reply` String - The reply message id, optional
     * # Return
     * The message id
     * @param {string} topicId
     * @param {any} attachment
     * @param {any} option
     * @returns {Promise<string>}
     */
    doSendVoice(topicId, attachment, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_doSendVoice(this.__wbg_ptr, ptr0, len0, attachment, option);
        return ret;
    }
    /**
     * Send typing status
     * # Arguments
     * * `topicId` - The topic id
     * @param {string} topicId
     * @returns {Promise<void>}
     */
    doTyping(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_doTyping(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Update sent chat message's extra
     * # Arguments
     * * `topicId` - The topic id
     * * `chatId` - The chat id
     * * `extra` - The extra, optional
     * * `option` - The send option
     * # Return
     * The message id
     * @param {string} topicId
     * @param {string} chatId
     * @param {any} extra
     * @param {any} option
     * @returns {Promise<string>}
     */
    doUpdateExtra(topicId, chatId, extra, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(chatId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_doUpdateExtra(this.__wbg_ptr, ptr0, len0, ptr1, len1, extra, option);
        return ret;
    }
    /**
     * Filter conversation with options
     * #Arguments
     * * `predicate` - filter predicate
     *     -> return true to keep the conversation
     * * `lastUpdatedAt` - last updated_at
     * * `limit` - limit
     * #Return Array of Conversation
     * #Example
     * ```js
     * const conversations = client.filterConversation((c) => {
     *    return c.remark === 'hello'
     * })
     * ```
     * #Example
     * ```js
     * const conversations = await client.filterConversation((c) => {
     *   return c.remark === 'hello' && c.tags && c.tags.some(t => t.label === 'hello')
     * })
     * @param {any} predicate
     * @param {any} lastUpdatedAt
     * @param {any} limit
     * @returns {Promise<any>}
     */
    filterConversation(predicate, lastUpdatedAt, limit) {
        const ret = wasm.client_filterConversation(this.__wbg_ptr, predicate, lastUpdatedAt, limit);
        return ret;
    }
    /**
     * Get conversation by topicId
     * #Arguments
     * * `topicId` - topic id
     * * `blocking` - blocking optional
     * return: Conversation or null
     * @param {string} topicId
     * @param {boolean | null} [blocking]
     * @returns {Promise<any>}
     */
    getConversation(topicId, blocking) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_getConversation(this.__wbg_ptr, ptr0, len0, isLikeNone(blocking) ? 0xFFFFFF : blocking ? 1 : 0);
        return ret;
    }
    /**
     * Get topic info
     * #Arguments
     * * `topicId` - topic id
     * #Return
     * * `Topic` || `undefined`
     * @param {string} topicId
     * @returns {Promise<any>}
     */
    getTopic(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_getTopic(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Get topic admins
     * #Arguments
     * * `topicId` - topic id
     * #Return
     * * `Vec<User>` || `undefined`
     * @param {string} topicId
     * @returns {Promise<any>}
     */
    getTopicAdmins(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_getTopicAdmins(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Get topic knocks
     * #Arguments
     * * `topicId` - topic id
     * #Return
     * * `Vec<TopicKnock>`
     * @param {string} topicId
     * @returns {Promise<any>}
     */
    getTopicKnocks(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_getTopicKnocks(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Get topic members
     * #Arguments
     * * `topicId` - topic id
     * * `updatedAt` - updated_at
     * * `limit` - limit
     * #Return
     * * `ListUserResult` || `undefined`
     * @param {string} topicId
     * @param {string} updatedAt
     * @param {number} limit
     * @returns {Promise<any>}
     */
    getTopicMembers(topicId, updatedAt, limit) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(updatedAt, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_getTopicMembers(this.__wbg_ptr, ptr0, len0, ptr1, len1, limit);
        return ret;
    }
    /**
     * Get topic owner
     * #Arguments
     * * `topicId` - topic id
     * #Return
     * * `User` || `undefined`
     * @param {string} topicId
     * @returns {Promise<any>}
     */
    getTopicOwner(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_getTopicOwner(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Get user info
     * #Arguments
     * * `userId` - user id
     * * `blocking` - blocking fetch from server
     * #Return
     * User info
     * @param {string} userId
     * @param {boolean | null} [blocking]
     * @returns {Promise<any>}
     */
    getUser(userId, blocking) {
        const ptr0 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_getUser(this.__wbg_ptr, ptr0, len0, isLikeNone(blocking) ? 0xFFFFFF : blocking ? 1 : 0);
        return ret;
    }
    /**
     * Get multiple users info
     * #Arguments
     * * `userIds` - Array of user id
     * #Return
     * Array of user info
     * @param {string[]} userIds
     * @returns {Promise<any>}
     */
    getUsers(userIds) {
        const ptr0 = passArrayJsValueToWasm0(userIds, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_getUsers(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Join a topic
     * #Arguments
     * * `topicId` - topic id
     * * `message` - message
     * * `source` - source
     * @param {string} topicId
     * @param {string | null} [message]
     * @param {string | null} [source]
     * @returns {Promise<void>}
     */
    joinTopic(topicId, message, source) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(message) ? 0 : passStringToWasm0(message, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        var ptr2 = isLikeNone(source) ? 0 : passStringToWasm0(source, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len2 = WASM_VECTOR_LEN;
        const ret = wasm.client_joinTopic(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2);
        return ret;
    }
    /**
     * get the last alive at
     * @returns {bigint}
     */
    get lastAliveAt() {
        const ret = wasm.client_lastAliveAt(this.__wbg_ptr);
        return ret;
    }
    /**
     * Mark conversation as unread
     * #Arguments
     * * `topicId` - topic id
     * @param {string} topicId
     * @returns {Promise<void>}
     */
    markConversationUnread(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_markConversationUnread(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Create a new client
     * # Arguments
     * * `info` - AuthInfo
     * * `db_name` - database name (optional), create an indexeddb when set it
     * @param {any} info
     * @param {string | null} [db_name]
     */
    constructor(info, db_name) {
        var ptr0 = isLikeNone(db_name) ? 0 : passStringToWasm0(db_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_new(info, ptr0, len0);
        this.__wbg_ptr = ret;
        ClientFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Quit topic
     * #Arguments
     * * `topicId` - topic id
     * @param {string} topicId
     * @returns {Promise<void>}
     */
    quitTopic(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_quitTopic(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Remove conversation by topicId
     * #Arguments
     * * `topicId` - topic id
     * @param {string} topicId
     * @returns {Promise<void>}
     */
    removeConversation(topicId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_removeConversation(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Remove messages from a conversation
     * @param {string} topicId
     * @param {string[]} chatIds
     * @returns {Promise<void>}
     */
    removeMessages(topicId, chatIds) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArrayJsValueToWasm0(chatIds, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_removeMessages(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Remove topic admin
     * #Arguments
     * * `topicId` - topic id
     * * `userId` - user id
     * @param {string} topicId
     * @param {string} userId
     * @returns {Promise<void>}
     */
    removeTopicAdmin(topicId, userId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_removeTopicAdmin(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Remove topic member
     * #Arguments
     * * `topicId` - topic id
     * * `userId` - user id
     * @param {string} topicId
     * @param {string} userId
     * @returns {Promise<void>}
     */
    removeTopicMember(topicId, userId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_removeTopicMember(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * @param {any} logs
     * @returns {Promise<void>}
     */
    saveChatLogs(logs) {
        const ret = wasm.client_saveChatLogs(this.__wbg_ptr, logs);
        return ret;
    }
    /**
     * Set conversation read by topicId
     * #Arguments
     * * `topicId` - topic id
     * * `heavy` - heavy optional
     * @returns {Promise<void>}
     */
    setAllConversationsRead() {
        const ret = wasm.client_setAllConversationsRead(this.__wbg_ptr);
        return ret;
    }
    /**
     * Set allow guest chat
     * #Arguments
     * * `allow` - allow
     * @param {boolean} allow
     * @returns {Promise<void>}
     */
    setAllowGuestChat(allow) {
        const ret = wasm.client_setAllowGuestChat(this.__wbg_ptr, allow);
        return ret;
    }
    /**
     * Set conversation extra
     * #Arguments
     * * `topicId` - topic id
     * # `extra` - extra
     * # Return: Conversation
     * @param {string} topicId
     * @param {any} extra
     * @returns {Promise<any>}
     */
    setConversationExtra(topicId, extra) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_setConversationExtra(this.__wbg_ptr, ptr0, len0, extra);
        return ret;
    }
    /**
     * Set conversation mute by topicId
     * #Arguments
     * * `topicId` - topic id
     * * `mute` - mute
     * @param {string} topicId
     * @param {boolean} mute
     * @returns {Promise<any>}
     */
    setConversationMute(topicId, mute) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_setConversationMute(this.__wbg_ptr, ptr0, len0, mute);
        return ret;
    }
    /**
     * Set conversation read by topicId
     * #Arguments
     * * `topicId` - topic id
     * * `heavy` - heavy optional
     * @param {string} topicId
     * @param {boolean | null} [heavy]
     * @returns {Promise<void>}
     */
    setConversationRead(topicId, heavy) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_setConversationRead(this.__wbg_ptr, ptr0, len0, isLikeNone(heavy) ? 0xFFFFFF : heavy ? 1 : 0);
        return ret;
    }
    /**
     * Set conversation remark
     * #Arguments
     * * `topicId` - topic id
     * * `remark` - remark
     * @param {string} topicId
     * @param {string | null} [remark]
     * @returns {Promise<any>}
     */
    setConversationRemark(topicId, remark) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(remark) ? 0 : passStringToWasm0(remark, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_setConversationRemark(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Set conversation sticky by topicId
     * #Arguments
     * * `topicId` - topic id
     * * `sticky` - sticky
     * @param {string} topicId
     * @param {boolean} sticky
     * @returns {Promise<any>}
     */
    setConversationSticky(topicId, sticky) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_setConversationSticky(this.__wbg_ptr, ptr0, len0, sticky);
        return ret;
    }
    /**
     * Set conversation tags
     * #Arguments
     * * `topicId` - topic id
     * * `tags` - tags is array of Tag:
     *     - id - string
     *     - type - string
     *     - label - string
     * @param {string} topicId
     * @param {any} tags
     * @returns {Promise<any>}
     */
    setConversationTags(topicId, tags) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_setConversationTags(this.__wbg_ptr, ptr0, len0, tags);
        return ret;
    }
    /**
     * Set user block
     * #Arguments
     * * `userId` - user id
     * * `block` - block
     * @param {string} userId
     * @param {boolean} block
     * @returns {Promise<void>}
     */
    setUserBlock(userId, block) {
        const ptr0 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_setUserBlock(this.__wbg_ptr, ptr0, len0, block);
        return ret;
    }
    /**
     * Set user remark name
     * #Arguments
     * * `userId` - user id
     * * `remark` - remark name
     * @param {string} userId
     * @param {string} remark
     * @returns {Promise<void>}
     */
    setUserRemark(userId, remark) {
        const ptr0 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(remark, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_setUserRemark(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Set user star
     * #Arguments
     * * `userId` - user id
     * * `star` - star
     * @param {string} userId
     * @param {boolean} star
     * @returns {Promise<void>}
     */
    setUserStar(userId, star) {
        const ptr0 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_setUserStar(this.__wbg_ptr, ptr0, len0, star);
        return ret;
    }
    /**
     * @param {boolean} value
     */
    set build_local_unreadable(value) {
        wasm.client_set_build_local_unreadable(this.__wbg_ptr, value);
    }
    /**
     * set the conversation cache expire seconds
     * default is 60 seconds
     * @param {number} secs
     */
    set conversationCacheExpireSecs(secs) {
        wasm.client_set_conversationCacheExpireSecs(this.__wbg_ptr, secs);
    }
    /**
     * set the keepalive interval with seconds
     * @param {number} secs
     */
    set keepalive(secs) {
        wasm.client_set_keepalive(this.__wbg_ptr, secs);
    }
    /**
     * set the max connect interval seconds
     * default is 5 seconds
     * @param {number} secs
     */
    set maxConnectIntervalSecs(secs) {
        wasm.client_set_maxConnectIntervalSecs(this.__wbg_ptr, secs);
    }
    /**
     * set the max conversation limit
     * default is 1000
     * note: this limit is for local storage only
     * @param {number} limit
     */
    set maxConversationLimit(limit) {
        wasm.client_set_maxConversationLimit(this.__wbg_ptr, limit);
    }
    /**
     * set the max logs limit per request
     * default is 100
     * note: this limit is for each request to fetch logs from server
     * @param {number} limit
     */
    set maxLogsLimit(limit) {
        wasm.client_set_maxLogsLimit(this.__wbg_ptr, limit);
    }
    /**
     * set the max recall seconds
     * default is 120 seconds
     * note: server may have a limit as well
     * for example, restsend server limit is 2 minutes
     * @param {number} secs
     */
    set maxRecallSecs(secs) {
        wasm.client_set_maxRecallSecs(this.__wbg_ptr, secs);
    }
    /**
     * set the max retry count
     * default is 2
     * @param {number} count
     */
    set maxRetry(count) {
        wasm.client_set_maxRetry(this.__wbg_ptr, count);
    }
    /**
     * set the max send idle seconds
     * default is 20 seconds
     * @param {number} secs
     */
    set maxSendIdleSecs(secs) {
        wasm.client_set_maxSendIdleSecs(this.__wbg_ptr, secs);
    }
    /**
     * set the max sync logs limit
     * default is 500
     * @param {number} limit
     */
    set maxSyncLogsLimit(limit) {
        wasm.client_set_maxSyncLogsLimit(this.__wbg_ptr, limit);
    }
    /**
     * set the max sync logs max count
     * default is 200
     * note: this limit is for each sync logs operation
     * @param {number} count
     */
    set maxSyncLogsMaxCount(count) {
        wasm.client_set_maxSyncLogsMaxCount(this.__wbg_ptr, count);
    }
    /**
     * Set the callback when connection broken
     * # Arguments
     * * `reason` String - The reason of the connection broken
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * client.onnetbroken = (reason) => {
     * console.log(reason);
     * }
     * ```
     * @param {any} cb
     */
    set onbroken(cb) {
        wasm.client_set_onbroken(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when connection connected
     * @param {any} cb
     */
    set onconnected(cb) {
        wasm.client_set_onconnected(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when connection connecting
     * @param {any} cb
     */
    set onconnecting(cb) {
        wasm.client_set_onconnecting(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when conversations removed
     * # Arguments
     * * `conversationId` - The conversation id
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * client.onconversationsremoved = (conversationId) => {
     * console.log(conversationId);
     * }
     * ```
     * @param {any} cb
     */
    set onconversationsremoved(cb) {
        wasm.client_set_onconversationsremoved(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when conversations updated
     * # Arguments
     * * `conversations` - The conversation list
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * client.onconversationsupdated = (conversations) => {
     * console.log(conversations);
     * }
     * ```
     * @param {any} cb
     */
    set onconversationsupdated(cb) {
        wasm.client_set_onconversationsupdated(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when kickoff by other client
     * # Arguments
     * * `reason` String - The reason of the kickoff
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * client.onkickoff = (reason) => {
     * console.log(reason);
     * }
     * ```
     * @param {any} cb
     */
    set onkickoff(cb) {
        wasm.client_set_onkickoff(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when receive message update
     * # Arguments
     * * `topicId` String - The topic id
     * * `message` ChatRequest - The updated message snapshot
     * @param {any} cb
     */
    set onmessageupdated(cb) {
        wasm.client_set_onmessageupdated(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when ping failed
     * # Arguments
     *  * `reason` - The reason why ping failed
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * client.onpingfailed = (reason) => {
     * console.log("ping failed:", reason);
     * }
     * ```
     * @param {any} cb
     */
    set onpingfailed(cb) {
        wasm.client_set_onpingfailed(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when receive system request
     * # Arguments
     *  * `req` - The request object, the return value is the response object
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * client.onsystemrequest = (req) => {
     *    if (req.type === 'get') {
     *       return {type:'resp', code: 200}
     *   }
     * }
     * ```
     * @param {any} cb
     */
    set onsystemrequest(cb) {
        wasm.client_set_onsystemrequest(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when connection token expired
     * @param {any} cb
     */
    set ontokenexpired(cb) {
        wasm.client_set_ontokenexpired(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when receive new message
     * # Arguments
     * * `topicId` String - The topic id
     * * `message` ChatRequest - The message
     * # Return
     * * `hasRead` Boolean - If return true, will send `has read` to server
     * * `unreadCountable` Boolean - If return true, will increase unread count
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * client.ontopicmessage = (topicId, message) => {
     * console.log(topicId, message);
     * let hasRead = true;
     * let unreadCountable = message.content?.unreadable !== true
     * return {hasRead, unreadCountable};
     * }
     * ```
     * @param {any} cb
     */
    set ontopicmessage(cb) {
        wasm.client_set_ontopicmessage(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when receive read event
     * # Arguments
     * * `topicId` String - The topic id
     * * `message` ChatRequest - The message
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * client.ontopicread = (topicId, message) => {
     * console.log(topicId, message);
     * }
     * ```
     * @param {any} cb
     */
    set ontopicread(cb) {
        wasm.client_set_ontopicread(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when receive typing event
     * # Arguments
     * * `topicId` String - The topic id
     * * `message` ChatRequest - The message
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * client.ontyping = (topicId, message) => {
     *  console.log(topicId, message);
     * }
     * ```
     * @param {any} cb
     */
    set ontopictyping(cb) {
        wasm.client_set_ontopictyping(this.__wbg_ptr, cb);
    }
    /**
     * Set the callback when receive unknown request
     * # Arguments
     *  * `req` - The request object, the return value is the response object
     * # Example
     * ```javascript
     * const client = new Client(info);
     * await client.connect();
     * client.onunknownrequest = (req) => {
     *   if (req.type === 'get') {
     *      return {type:'resp', code: 200}
     *  }
     * }
     * @param {any} cb
     */
    set onunknownrequest(cb) {
        wasm.client_set_onunknownrequest(this.__wbg_ptr, cb);
    }
    /**
     * set the ping timeout seconds
     * default is 5 seconds
     * @param {number} secs
     */
    set pingTimeoutSecs(secs) {
        wasm.client_set_pingTimeoutSecs(this.__wbg_ptr, secs);
    }
    /**
     * set the ping interval with seconds (for health check with error logs)
     * default is 30 seconds
     * @param {number} secs
     */
    set ping_interval(secs) {
        wasm.client_set_ping_interval(this.__wbg_ptr, secs);
    }
    /**
     * set the removed conversation cache expire seconds
     * default is 10 seconds
     * @param {number} secs
     */
    set removedConversationCacheExpireSecs(secs) {
        wasm.client_set_removedConversationCacheExpireSecs(this.__wbg_ptr, secs);
    }
    /**
     * set the user cache expire seconds
     * default is 60 seconds
     * @param {number} secs
     */
    set userCacheExpireSecs(secs) {
        wasm.client_set_userCacheExpireSecs(this.__wbg_ptr, secs);
    }
    /**
     * @returns {Promise<void>}
     */
    shutdown() {
        const ret = wasm.client_shutdown(this.__wbg_ptr);
        return ret;
    }
    /**
     * Silence topic
     * #Arguments
     * * `topicId` - topic id
     * * `duration` - duration, format: 1d, 1h, 1m, cancel with empty string
     * @param {string} topicId
     * @param {string | null} [duration]
     * @returns {Promise<void>}
     */
    silentTopic(topicId, duration) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(duration) ? 0 : passStringToWasm0(duration, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_silentTopic(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Silent topic member
     * #Arguments
     * * `topicId` - topic id
     * * `userId` - user id
     * * `duration` - duration, format: 1d, 1h, 1m, cancel with empty string
     * @param {string} topicId
     * @param {string} userId
     * @param {string | null} [duration]
     * @returns {Promise<void>}
     */
    silentTopicMember(topicId, userId, duration) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        var ptr2 = isLikeNone(duration) ? 0 : passStringToWasm0(duration, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len2 = WASM_VECTOR_LEN;
        const ret = wasm.client_silentTopicMember(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2);
        return ret;
    }
    /**
     * Sync chat logs from server
     * #Arguments
     * * `topicId` - topic id
     * * `lastSeq` - Number, last seq
     * * `option` - option
     *     * `limit` - limit
     *     * `ensureConversationVersion` - ensure conversation version, default false
     *     * `onsuccess` - onsuccess callback -> function (result: GetChatLogsResult)
     *     * `onerror` - onerror callback -> function (error: String)
     * @param {string} topicId
     * @param {number | null | undefined} lastSeq
     * @param {any} option
     * @returns {Promise<void>}
     */
    syncChatLogs(topicId, lastSeq, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_syncChatLogs(this.__wbg_ptr, ptr0, len0, !isLikeNone(lastSeq), isLikeNone(lastSeq) ? 0 : lastSeq, option);
        return ret;
    }
    /**
     * Sync conversations from server
     * #Arguments
     * * `option` - option
     *    * `syncMaxCount` - max sync count, default is unlimit
     *    * `syncLogs` - syncs logs, default false
     *    * `syncLogsLimit` - sync logs limit, per conversation, default 100
     *    * `syncLogsMaxCount` - sync logs max count, default 200
     *    * `limit` - limit
     *    * `category` - category optional
     *    * `updatedAt` String - updated_at optional
     *    * `beforeUpdatedAt` String - before_updated_at optional
     *    * `lastRemovedAt` String - last_removed_at optional
     *    * `onsuccess` - onsuccess callback -> function (updated_at:String, count: u32)
     *         - updated_at: last updated_at
     *         - count: count of conversations, if count == limit, there may be more conversations, you can call syncConversations again with updated_at, stop when count < limit
     *    * `onerror` - onerror callback -> function (error: String)
     * @param {any} option
     * @returns {Promise<void>}
     */
    syncConversations(option) {
        const ret = wasm.client_syncConversations(this.__wbg_ptr, option);
        return ret;
    }
    /**
     * @param {any} option
     * @returns {Promise<void>}
     */
    syncFirstPageConversations(option) {
        const ret = wasm.client_syncFirstPageConversations(this.__wbg_ptr, option);
        return ret;
    }
    /**
     * Transfer topic
     * #Arguments
     * * `topicId` - topic id
     * * `userId` - user id to transfer, the user must be a topic member
     * @param {string} topicId
     * @param {string} userId
     * @returns {Promise<void>}
     */
    transferTopic(topicId, userId) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_transferTopic(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * @returns {Promise<number>}
     */
    get unreadCount() {
        const ret = wasm.client_unreadCount(this.__wbg_ptr);
        return ret;
    }
    /**
     * Update topic info
     * #Arguments
     * * `topicId` - topic id
     * * `option` - option
     *     * `name` - String
     *     * `icon` - String (url) or base64
     *     * `kind` - String
     * @param {string} topicId
     * @param {any} option
     * @returns {Promise<void>}
     */
    updateTopic(topicId, option) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.client_updateTopic(this.__wbg_ptr, ptr0, len0, option);
        return ret;
    }
    /**
     * Update topic notice
     * #Arguments
     * * `topicId` - topic id
     * * `text` - notice text
     * @param {string} topicId
     * @param {string} text
     * @returns {Promise<void>}
     */
    updateTopicNotice(topicId, text) {
        const ptr0 = passStringToWasm0(topicId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.client_updateTopicNotice(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
}
if (Symbol.dispose) Client.prototype[Symbol.dispose] = Client.prototype.free;

export class IntoUnderlyingByteSource {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        IntoUnderlyingByteSourceFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_intounderlyingbytesource_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get autoAllocateChunkSize() {
        const ret = wasm.intounderlyingbytesource_autoAllocateChunkSize(this.__wbg_ptr);
        return ret >>> 0;
    }
    cancel() {
        const ptr = this.__destroy_into_raw();
        wasm.intounderlyingbytesource_cancel(ptr);
    }
    /**
     * @param {ReadableByteStreamController} controller
     * @returns {Promise<any>}
     */
    pull(controller) {
        const ret = wasm.intounderlyingbytesource_pull(this.__wbg_ptr, controller);
        return ret;
    }
    /**
     * @param {ReadableByteStreamController} controller
     */
    start(controller) {
        wasm.intounderlyingbytesource_start(this.__wbg_ptr, controller);
    }
    /**
     * @returns {ReadableStreamType}
     */
    get type() {
        const ret = wasm.intounderlyingbytesource_type(this.__wbg_ptr);
        return __wbindgen_enum_ReadableStreamType[ret];
    }
}
if (Symbol.dispose) IntoUnderlyingByteSource.prototype[Symbol.dispose] = IntoUnderlyingByteSource.prototype.free;

export class IntoUnderlyingSink {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        IntoUnderlyingSinkFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_intounderlyingsink_free(ptr, 0);
    }
    /**
     * @param {any} reason
     * @returns {Promise<any>}
     */
    abort(reason) {
        const ptr = this.__destroy_into_raw();
        const ret = wasm.intounderlyingsink_abort(ptr, reason);
        return ret;
    }
    /**
     * @returns {Promise<any>}
     */
    close() {
        const ptr = this.__destroy_into_raw();
        const ret = wasm.intounderlyingsink_close(ptr);
        return ret;
    }
    /**
     * @param {any} chunk
     * @returns {Promise<any>}
     */
    write(chunk) {
        const ret = wasm.intounderlyingsink_write(this.__wbg_ptr, chunk);
        return ret;
    }
}
if (Symbol.dispose) IntoUnderlyingSink.prototype[Symbol.dispose] = IntoUnderlyingSink.prototype.free;

export class IntoUnderlyingSource {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        IntoUnderlyingSourceFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_intounderlyingsource_free(ptr, 0);
    }
    cancel() {
        const ptr = this.__destroy_into_raw();
        wasm.intounderlyingsource_cancel(ptr);
    }
    /**
     * @param {ReadableStreamDefaultController} controller
     * @returns {Promise<any>}
     */
    pull(controller) {
        const ret = wasm.intounderlyingsource_pull(this.__wbg_ptr, controller);
        return ret;
    }
}
if (Symbol.dispose) IntoUnderlyingSource.prototype[Symbol.dispose] = IntoUnderlyingSource.prototype.free;

/**
 * Signup with userId and password
 * @param {string} endpoint
 * @param {string} userId
 * @param {any} extra
 * @returns {Promise<any>}
 */
export function guestLogin(endpoint, userId, extra) {
    const ptr0 = passStringToWasm0(endpoint, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.guestLogin(ptr0, len0, ptr1, len1, extra);
    return ret;
}

/**
 * Logout with token
 * @param {string} endpoint
 * @param {string} token
 * @returns {Promise<void>}
 */
export function logout(endpoint, token) {
    const ptr0 = passStringToWasm0(endpoint, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(token, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm.logout(ptr0, len0, ptr1, len1);
    return ret;
}

/**
 * @param {string | null} [level]
 */
export function setLogging(level) {
    var ptr0 = isLikeNone(level) ? 0 : passStringToWasm0(level, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.setLogging(ptr0, len0);
}

/**
 * Signin with userId and password or token
 * @param {string} endpoint
 * @param {string} userId
 * @param {string | null} [password]
 * @param {string | null} [token]
 * @returns {Promise<any>}
 */
export function signin(endpoint, userId, password, token) {
    const ptr0 = passStringToWasm0(endpoint, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    var ptr2 = isLikeNone(password) ? 0 : passStringToWasm0(password, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    var len2 = WASM_VECTOR_LEN;
    var ptr3 = isLikeNone(token) ? 0 : passStringToWasm0(token, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    var len3 = WASM_VECTOR_LEN;
    const ret = wasm.signin(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
    return ret;
}

/**
 * Signup with userId and password
 * @param {string} endpoint
 * @param {string} userId
 * @param {string} password
 * @returns {Promise<any>}
 */
export function signup(endpoint, userId, password) {
    const ptr0 = passStringToWasm0(endpoint, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(userId, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(password, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len2 = WASM_VECTOR_LEN;
    const ret = wasm.signup(ptr0, len0, ptr1, len1, ptr2, len2);
    return ret;
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg_Error_bce6d499ff0a4aff: function(arg0, arg1) {
            const ret = Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_Number_b7972a139bfbfdf0: function(arg0) {
            const ret = Number(arg0);
            return ret;
        },
        __wbg_String_8564e559799eccda: function(arg0, arg1) {
            const ret = String(arg1);
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_bigint_get_as_i64_410e28c7b761ad83: function(arg0, arg1) {
            const v = arg1;
            const ret = typeof(v) === 'bigint' ? v : undefined;
            getDataViewMemory0().setBigInt64(arg0 + 8 * 1, isLikeNone(ret) ? BigInt(0) : ret, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
        },
        __wbg___wbindgen_boolean_get_2304fb8c853028c8: function(arg0) {
            const v = arg0;
            const ret = typeof(v) === 'boolean' ? v : undefined;
            return isLikeNone(ret) ? 0xFFFFFF : ret ? 1 : 0;
        },
        __wbg___wbindgen_debug_string_edece8177ad01481: function(arg0, arg1) {
            const ret = debugString(arg1);
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_in_07056af4f902c445: function(arg0, arg1) {
            const ret = arg0 in arg1;
            return ret;
        },
        __wbg___wbindgen_is_bigint_aeae3893f30ed54e: function(arg0) {
            const ret = typeof(arg0) === 'bigint';
            return ret;
        },
        __wbg___wbindgen_is_function_5cd60d5cf78b4eef: function(arg0) {
            const ret = typeof(arg0) === 'function';
            return ret;
        },
        __wbg___wbindgen_is_null_2042690d351e14f0: function(arg0) {
            const ret = arg0 === null;
            return ret;
        },
        __wbg___wbindgen_is_object_b4593df85baada48: function(arg0) {
            const val = arg0;
            const ret = typeof(val) === 'object' && val !== null;
            return ret;
        },
        __wbg___wbindgen_is_string_dde0fd9020db4434: function(arg0) {
            const ret = typeof(arg0) === 'string';
            return ret;
        },
        __wbg___wbindgen_is_undefined_35bb9f4c7fd651d5: function(arg0) {
            const ret = arg0 === undefined;
            return ret;
        },
        __wbg___wbindgen_jsval_eq_c0ed08b3e0f393b9: function(arg0, arg1) {
            const ret = arg0 === arg1;
            return ret;
        },
        __wbg___wbindgen_jsval_loose_eq_0ad77b7717db155c: function(arg0, arg1) {
            const ret = arg0 == arg1;
            return ret;
        },
        __wbg___wbindgen_number_get_f73a1244370fcc2c: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'number' ? obj : undefined;
            getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
        },
        __wbg___wbindgen_string_get_d109740c0d18f4d7: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_9c31b086c2b26051: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg__wbg_cb_unref_3fa391f3fcdb55f8: function(arg0) {
            arg0._wbg_cb_unref();
        },
        __wbg_abort_89f7368e16055f5f: function(arg0, arg1) {
            arg0.abort(arg1);
        },
        __wbg_abort_b363e6285472a358: function(arg0) {
            arg0.abort();
        },
        __wbg_append_0e26ed7c7eda70cd: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            arg0.append(getStringFromWasm0(arg1, arg2), arg3);
        }, arguments); },
        __wbg_append_263958599fd198c1: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            arg0.append(getStringFromWasm0(arg1, arg2), getStringFromWasm0(arg3, arg4));
        }, arguments); },
        __wbg_append_8d394943e7f6aa74: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.append(getStringFromWasm0(arg1, arg2), arg3, getStringFromWasm0(arg4, arg5));
        }, arguments); },
        __wbg_append_904640d02e13d1ff: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            arg0.append(getStringFromWasm0(arg1, arg2), getStringFromWasm0(arg3, arg4));
        }, arguments); },
        __wbg_apply_b593fcd87094fd23: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.apply(arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_arrayBuffer_cb5d4748b5f3cad5: function() { return handleError(function (arg0) {
            const ret = arg0.arrayBuffer();
            return ret;
        }, arguments); },
        __wbg_bound_5870c1ee1e99b719: function() { return handleError(function (arg0, arg1) {
            const ret = IDBKeyRange.bound(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_buffer_8d6798e32d1afd34: function(arg0) {
            const ret = arg0.buffer;
            return ret;
        },
        __wbg_byobRequest_9d8c3b7b2f692560: function(arg0) {
            const ret = arg0.byobRequest;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_byteLength_c0cecdd68fab1693: function(arg0) {
            const ret = arg0.byteLength;
            return ret;
        },
        __wbg_byteOffset_3791b0030cc3b490: function(arg0) {
            const ret = arg0.byteOffset;
            return ret;
        },
        __wbg_call_13665d9f14390edc: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.call(arg1);
            return ret;
        }, arguments); },
        __wbg_call_dfde26266607c996: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.call(arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_call_faa0a261f288f846: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.call(arg1, arg2, arg3);
            return ret;
        }, arguments); },
        __wbg_clearTimeout_6b8d9a38b9263d65: function(arg0) {
            const ret = clearTimeout(arg0);
            return ret;
        },
        __wbg_close_53179a3d37ed525d: function() { return handleError(function (arg0) {
            arg0.close();
        }, arguments); },
        __wbg_close_807d553ef8405788: function() { return handleError(function (arg0) {
            arg0.close();
        }, arguments); },
        __wbg_close_b66c780bfc7dd92c: function(arg0) {
            arg0.close();
        },
        __wbg_close_e323e9eee669c291: function() { return handleError(function (arg0) {
            arg0.close();
        }, arguments); },
        __wbg_continue_6f5a7d3d3bc4a125: function() { return handleError(function (arg0) {
            arg0.continue();
        }, arguments); },
        __wbg_createIndex_4dedb55a60318332: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            const ret = arg0.createIndex(getStringFromWasm0(arg1, arg2), arg3, arg4);
            return ret;
        }, arguments); },
        __wbg_createObjectStore_7aa4cf3fcb65c75a: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.createObjectStore(getStringFromWasm0(arg1, arg2), arg3);
            return ret;
        }, arguments); },
        __wbg_data_5fc79a19e47d1531: function(arg0) {
            const ret = arg0.data;
            return ret;
        },
        __wbg_debug_83758bc0b77ada71: function(arg0) {
            console.debug(arg0);
        },
        __wbg_deleteProperty_598e2c418b0266c8: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.deleteProperty(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_delete_9c4e8b22a8b0ff3c: function() { return handleError(function (arg0) {
            const ret = arg0.delete();
            return ret;
        }, arguments); },
        __wbg_delete_bc03f88e7f14db56: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.delete(arg1);
            return ret;
        }, arguments); },
        __wbg_done_54b8da57023b7ed2: function(arg0) {
            const ret = arg0.done;
            return ret;
        },
        __wbg_enqueue_c3ce0a986a355a8c: function() { return handleError(function (arg0, arg1) {
            arg0.enqueue(arg1);
        }, arguments); },
        __wbg_entries_564a7e8b1e54ede5: function(arg0) {
            const ret = Object.entries(arg0);
            return ret;
        },
        __wbg_error_f085d7e62279b703: function(arg0) {
            console.error(arg0);
        },
        __wbg_fetch_2998af8c54e0997c: function(arg0, arg1) {
            const ret = arg0.fetch(arg1);
            return ret;
        },
        __wbg_fetch_9dad4fe911207b37: function(arg0) {
            const ret = fetch(arg0);
            return ret;
        },
        __wbg_getTime_09f1dd40a44edb30: function(arg0) {
            const ret = arg0.getTime();
            return ret;
        },
        __wbg_getTimezoneOffset_96cfb6ddebc9e5ca: function(arg0) {
            const ret = arg0.getTimezoneOffset();
            return ret;
        },
        __wbg_get_3e9a707ab7d352eb: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.get(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_get_98fdf51d029a75eb: function(arg0, arg1) {
            const ret = arg0[arg1 >>> 0];
            return ret;
        },
        __wbg_get_b6f278d067d9edad: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.get(arg1);
            return ret;
        }, arguments); },
        __wbg_get_dcf82ab8aad1a593: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.get(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_get_unchecked_1dfe6d05ad91d9b7: function(arg0, arg1) {
            const ret = arg0[arg1 >>> 0];
            return ret;
        },
        __wbg_get_with_ref_key_6412cf3094599694: function(arg0, arg1) {
            const ret = arg0[arg1];
            return ret;
        },
        __wbg_has_ef192b1f278770eb: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.has(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_headers_18f39f24d3837dc1: function(arg0) {
            const ret = arg0.headers;
            return ret;
        },
        __wbg_host_5f46311095578870: function() { return handleError(function (arg0, arg1) {
            const ret = arg1.host;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        }, arguments); },
        __wbg_index_1eb6fae6472ecb14: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.index(getStringFromWasm0(arg1, arg2));
            return ret;
        }, arguments); },
        __wbg_indexedDB_cbfeacc981615a77: function() { return handleError(function (arg0) {
            const ret = arg0.indexedDB;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        }, arguments); },
        __wbg_info_d2226ca1698bd09c: function(arg0) {
            console.info(arg0);
        },
        __wbg_instanceof_ArrayBuffer_53db37b06f6b9afe: function(arg0) {
            let result;
            try {
                result = arg0 instanceof ArrayBuffer;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Blob_ef93d187bbde5360: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Blob;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_DomException_bc16ce893e8c7439: function(arg0) {
            let result;
            try {
                result = arg0 instanceof DOMException;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_ErrorEvent_16af2470c7887cd2: function(arg0) {
            let result;
            try {
                result = arg0 instanceof ErrorEvent;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Error_b3f7e146d654031a: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Error;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_File_ff44f58d73b35ec5: function(arg0) {
            let result;
            try {
                result = arg0 instanceof File;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_IdbCursorWithValue_7ce17efb3defd74f: function(arg0) {
            let result;
            try {
                result = arg0 instanceof IDBCursorWithValue;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_IdbCursor_9dd6ddde8160efcf: function(arg0) {
            let result;
            try {
                result = arg0 instanceof IDBCursor;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_IdbDatabase_102b0fe5255eee9c: function(arg0) {
            let result;
            try {
                result = arg0 instanceof IDBDatabase;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_IdbOpenDbRequest_2cce7fd687448f0f: function(arg0) {
            let result;
            try {
                result = arg0 instanceof IDBOpenDBRequest;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_IdbRequest_eef501cff5d0b7c1: function(arg0) {
            let result;
            try {
                result = arg0 instanceof IDBRequest;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Map_16f217b9a2a08d8c: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Map;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Object_03924e0dbda74bd8: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Object;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Response_ecfc823e8fb354e2: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Response;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Uint8Array_abd07d4bd221d50b: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Uint8Array;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Window_faa5cf994f49cca7: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Window;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_XmlHttpRequest_035270cb2764d2f2: function(arg0) {
            let result;
            try {
                result = arg0 instanceof XMLHttpRequest;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_isArray_94898ed3aad6947b: function(arg0) {
            const ret = Array.isArray(arg0);
            return ret;
        },
        __wbg_isSafeInteger_01e964d144ad3a55: function(arg0) {
            const ret = Number.isSafeInteger(arg0);
            return ret;
        },
        __wbg_iterator_1441b47f341dc34f: function() {
            const ret = Symbol.iterator;
            return ret;
        },
        __wbg_key_387cdde352276f3a: function() { return handleError(function (arg0) {
            const ret = arg0.key;
            return ret;
        }, arguments); },
        __wbg_length_2591a0f4f659a55c: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_length_56fcd3e2b7e0299d: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_loaded_a9b456b09d1587b1: function(arg0) {
            const ret = arg0.loaded;
            return ret;
        },
        __wbg_location_64bcc53b4356fa39: function(arg0) {
            const ret = arg0.location;
            return ret;
        },
        __wbg_log_eb752234eec406d1: function(arg0) {
            console.log(arg0);
        },
        __wbg_message_324ac511aeaf710e: function(arg0) {
            const ret = arg0.message;
            return ret;
        },
        __wbg_message_404cacc2af498ae9: function(arg0, arg1) {
            const ret = arg1.message;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_message_e88a8d3ba2b91c2a: function(arg0, arg1) {
            const ret = arg1.message;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_name_ee4d5c37abab5283: function(arg0, arg1) {
            const ret = arg1.name;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_new_02d162bc6cf02f60: function() {
            const ret = new Object();
            return ret;
        },
        __wbg_new_070df68d66325372: function() {
            const ret = new Map();
            return ret;
        },
        __wbg_new_0_2722fcdb71a888a6: function() {
            const ret = new Date();
            return ret;
        },
        __wbg_new_0cd9ce0c9b90444b: function() { return handleError(function () {
            const ret = new XMLHttpRequest();
            return ret;
        }, arguments); },
        __wbg_new_1f236d63ba0c4784: function(arg0, arg1) {
            const ret = new Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_310879b66b6e95e1: function() {
            const ret = new Array();
            return ret;
        },
        __wbg_new_7ddec6de44ff8f5d: function(arg0) {
            const ret = new Uint8Array(arg0);
            return ret;
        },
        __wbg_new_859b9002e2668e82: function(arg0) {
            const ret = new Date(arg0);
            return ret;
        },
        __wbg_new_af86d8f14640f1f3: function() { return handleError(function () {
            const ret = new AbortController();
            return ret;
        }, arguments); },
        __wbg_new_b1280f836646084c: function() { return handleError(function (arg0, arg1) {
            const ret = new WebSocket(getStringFromWasm0(arg0, arg1));
            return ret;
        }, arguments); },
        __wbg_new_bd10dafabb481390: function() { return handleError(function () {
            const ret = new FormData();
            return ret;
        }, arguments); },
        __wbg_new_d8dfd33fa007511d: function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return wasm_bindgen__convert__closures_____invoke__h20b81b2f70cfcdc4(a, state0.b, arg0, arg1);
                    } finally {
                        state0.a = a;
                    }
                };
                const ret = new Promise(cb0);
                return ret;
            } finally {
                state0.a = 0;
            }
        },
        __wbg_new_ee0be486d8f01282: function() { return handleError(function () {
            const ret = new Headers();
            return ret;
        }, arguments); },
        __wbg_new_from_slice_269e35316ed2d061: function(arg0, arg1) {
            const ret = new Uint8Array(getArrayU8FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_typed_c072c4ce9a2a0cdf: function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return wasm_bindgen__convert__closures_____invoke__h20b81b2f70cfcdc4(a, state0.b, arg0, arg1);
                    } finally {
                        state0.a = a;
                    }
                };
                const ret = new Promise(cb0);
                return ret;
            } finally {
                state0.a = 0;
            }
        },
        __wbg_new_with_byte_offset_and_length_a87e79143162d67f: function(arg0, arg1, arg2) {
            const ret = new Uint8Array(arg0, arg1 >>> 0, arg2 >>> 0);
            return ret;
        },
        __wbg_new_with_str_and_init_ffe9977c986ea039: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = new Request(getStringFromWasm0(arg0, arg1), arg2);
            return ret;
        }, arguments); },
        __wbg_new_with_str_sequence_and_options_8c316e7d5e3b82d3: function() { return handleError(function (arg0, arg1) {
            const ret = new Blob(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_new_with_u8_array_sequence_and_options_552192481a6e2d33: function() { return handleError(function (arg0, arg1) {
            const ret = new Blob(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_next_2a4e19f4f5083b0f: function(arg0) {
            const ret = arg0.next;
            return ret;
        },
        __wbg_next_6429a146bf756f93: function() { return handleError(function (arg0) {
            const ret = arg0.next();
            return ret;
        }, arguments); },
        __wbg_objectStore_b28adb984a77902e: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.objectStore(getStringFromWasm0(arg1, arg2));
            return ret;
        }, arguments); },
        __wbg_of_5ac20b48264ca018: function(arg0, arg1) {
            const ret = Array.of(arg0, arg1);
            return ret;
        },
        __wbg_openCursor_e8fa2a82992b9c17: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.openCursor(arg1, __wbindgen_enum_IdbCursorDirection[arg2]);
            return ret;
        }, arguments); },
        __wbg_openKeyCursor_195ed0a9ee188505: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.openKeyCursor(arg1);
            return ret;
        }, arguments); },
        __wbg_open_40ab11cdd8f5ac5a: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.open(getStringFromWasm0(arg1, arg2), arg3 >>> 0);
            return ret;
        }, arguments); },
        __wbg_open_e1581c9cfb37cb8d: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.open(getStringFromWasm0(arg1, arg2), getStringFromWasm0(arg3, arg4), arg5 !== 0);
        }, arguments); },
        __wbg_origin_a67bab7750614aaa: function() { return handleError(function (arg0, arg1) {
            const ret = arg1.origin;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        }, arguments); },
        __wbg_prototypesetcall_5f9bdc8d75e07276: function(arg0, arg1, arg2) {
            Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
        },
        __wbg_push_b77c476b01548d0a: function(arg0, arg1) {
            const ret = arg0.push(arg1);
            return ret;
        },
        __wbg_put_848906967513a84d: function() { return handleError(function (arg0, arg1) {
            const ret = arg0.put(arg1);
            return ret;
        }, arguments); },
        __wbg_queueMicrotask_78d584b53af520f5: function(arg0) {
            const ret = arg0.queueMicrotask;
            return ret;
        },
        __wbg_queueMicrotask_b39ea83c7f01971a: function(arg0) {
            queueMicrotask(arg0);
        },
        __wbg_random_a8dfe52b70cb65a5: function() {
            const ret = Math.random();
            return ret;
        },
        __wbg_resolve_d17db9352f5a220e: function(arg0) {
            const ret = Promise.resolve(arg0);
            return ret;
        },
        __wbg_respond_0196e052b003e1db: function() { return handleError(function (arg0, arg1) {
            arg0.respond(arg1 >>> 0);
        }, arguments); },
        __wbg_responseText_0f8ced9637338cb8: function() { return handleError(function (arg0, arg1) {
            const ret = arg1.responseText;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        }, arguments); },
        __wbg_result_c4cb33cd39c97cac: function() { return handleError(function (arg0) {
            const ret = arg0.result;
            return ret;
        }, arguments); },
        __wbg_send_2cc2ebe156f91bf2: function() { return handleError(function (arg0, arg1) {
            arg0.send(arg1);
        }, arguments); },
        __wbg_send_e1d2f71ce4473d1e: function() { return handleError(function (arg0, arg1, arg2) {
            arg0.send(getStringFromWasm0(arg1, arg2));
        }, arguments); },
        __wbg_setRequestHeader_1a6692de784304a8: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            arg0.setRequestHeader(getStringFromWasm0(arg1, arg2), getStringFromWasm0(arg3, arg4));
        }, arguments); },
        __wbg_setTimeout_f4c63a86ecda7955: function(arg0, arg1) {
            setTimeout(arg0, arg1 >>> 0);
        },
        __wbg_setTimeout_f757f00851f76c42: function(arg0, arg1) {
            const ret = setTimeout(arg0, arg1);
            return ret;
        },
        __wbg_set_24d0fa9e104112f9: function(arg0, arg1, arg2) {
            arg0.set(getArrayU8FromWasm0(arg1, arg2));
        },
        __wbg_set_58c5b1dd3a0e781a: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5) {
            arg0.set(getStringFromWasm0(arg1, arg2), arg3, getStringFromWasm0(arg4, arg5));
        }, arguments); },
        __wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {
            arg0[arg1] = arg2;
        },
        __wbg_set_78ea6a19f4818587: function(arg0, arg1, arg2) {
            arg0[arg1 >>> 0] = arg2;
        },
        __wbg_set_binaryType_5c0002dfcf194934: function(arg0, arg1) {
            arg0.binaryType = __wbindgen_enum_BinaryType[arg1];
        },
        __wbg_set_body_7f56457720e81672: function(arg0, arg1) {
            arg0.body = arg1;
        },
        __wbg_set_cache_9ed01a3813d96de2: function(arg0, arg1) {
            arg0.cache = __wbindgen_enum_RequestCache[arg1];
        },
        __wbg_set_credentials_55b92faec8dcc6a4: function(arg0, arg1) {
            arg0.credentials = __wbindgen_enum_RequestCredentials[arg1];
        },
        __wbg_set_facb7a5914e0fa39: function(arg0, arg1, arg2) {
            const ret = arg0.set(arg1, arg2);
            return ret;
        },
        __wbg_set_headers_97ed66619adb1e3e: function(arg0, arg1) {
            arg0.headers = arg1;
        },
        __wbg_set_key_path_8f8e19a098d0851c: function(arg0, arg1) {
            arg0.keyPath = arg1;
        },
        __wbg_set_method_4d69a1a7e34c0aca: function(arg0, arg1, arg2) {
            arg0.method = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_mode_dfc59bbbe25b1d14: function(arg0, arg1) {
            arg0.mode = __wbindgen_enum_RequestMode[arg1];
        },
        __wbg_set_onclose_3121e15055418a37: function(arg0, arg1) {
            arg0.onclose = arg1;
        },
        __wbg_set_onerror_1dd52df6279c8dd2: function(arg0, arg1) {
            arg0.onerror = arg1;
        },
        __wbg_set_onerror_38740b892815eedc: function(arg0, arg1) {
            arg0.onerror = arg1;
        },
        __wbg_set_onerror_46ec1b42c02aa0d0: function(arg0, arg1) {
            arg0.onerror = arg1;
        },
        __wbg_set_onloadend_a400ada54c3679eb: function(arg0, arg1) {
            arg0.onloadend = arg1;
        },
        __wbg_set_onmessage_9eb2cf76e70783ad: function(arg0, arg1) {
            arg0.onmessage = arg1;
        },
        __wbg_set_onopen_6f3fc5e2ad3144f1: function(arg0, arg1) {
            arg0.onopen = arg1;
        },
        __wbg_set_onprogress_6b7b944dc975c404: function(arg0, arg1) {
            arg0.onprogress = arg1;
        },
        __wbg_set_onsuccess_b556141053d02ea7: function(arg0, arg1) {
            arg0.onsuccess = arg1;
        },
        __wbg_set_ontimeout_1510790c62fa68ff: function(arg0, arg1) {
            arg0.ontimeout = arg1;
        },
        __wbg_set_onupgradeneeded_f885fa17614acd2b: function(arg0, arg1) {
            arg0.onupgradeneeded = arg1;
        },
        __wbg_set_signal_2a5bd3615938edbc: function(arg0, arg1) {
            arg0.signal = arg1;
        },
        __wbg_set_timeout_f9c3857e1ccf8ebf: function(arg0, arg1) {
            arg0.timeout = arg1 >>> 0;
        },
        __wbg_set_type_ae6cc1dd3447fed5: function(arg0, arg1, arg2) {
            arg0.type = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_unique_c307b08264e831b2: function(arg0, arg1) {
            arg0.unique = arg1 !== 0;
        },
        __wbg_signal_304beac95c8c5ea0: function(arg0) {
            const ret = arg0.signal;
            return ret;
        },
        __wbg_size_479dc0966d87acd5: function(arg0) {
            const ret = arg0.size;
            return ret;
        },
        __wbg_static_accessor_GLOBAL_THIS_02344c9b09eb08a9: function() {
            const ret = typeof globalThis === 'undefined' ? null : globalThis;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_GLOBAL_ac6d4ac874d5cd54: function() {
            const ret = typeof global === 'undefined' ? null : global;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_SELF_9b2406c23aeb2023: function() {
            const ret = typeof self === 'undefined' ? null : self;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_WINDOW_b34d2126934e16ba: function() {
            const ret = typeof window === 'undefined' ? null : window;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_status_0853c9f5752c7ee2: function(arg0) {
            const ret = arg0.status;
            return ret;
        },
        __wbg_stringify_ef0c105b1ccc3849: function() { return handleError(function (arg0) {
            const ret = JSON.stringify(arg0);
            return ret;
        }, arguments); },
        __wbg_target_84e05e84ffc12989: function(arg0) {
            const ret = arg0.target;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_text_99930d92d5f1b540: function() { return handleError(function (arg0) {
            const ret = arg0.text();
            return ret;
        }, arguments); },
        __wbg_then_837494e384b37459: function(arg0, arg1) {
            const ret = arg0.then(arg1);
            return ret;
        },
        __wbg_then_bd927500e8905df2: function(arg0, arg1, arg2) {
            const ret = arg0.then(arg1, arg2);
            return ret;
        },
        __wbg_toString_1dda136fd8f30a5f: function(arg0) {
            const ret = arg0.toString();
            return ret;
        },
        __wbg_toString_ecc26519aee195d9: function(arg0) {
            const ret = arg0.toString();
            return ret;
        },
        __wbg_transaction_b7261fed68fa4264: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = arg0.transaction(getStringFromWasm0(arg1, arg2), __wbindgen_enum_IdbTransactionMode[arg3]);
            return ret;
        }, arguments); },
        __wbg_upload_75f5d8e12c4b999a: function() { return handleError(function (arg0) {
            const ret = arg0.upload;
            return ret;
        }, arguments); },
        __wbg_url_1a5ea6a8a7f22ff8: function(arg0, arg1) {
            const ret = arg1.url;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_value_308a5bab6b4eb311: function() { return handleError(function (arg0) {
            const ret = arg0.value;
            return ret;
        }, arguments); },
        __wbg_value_9cc0518af87a489c: function(arg0) {
            const ret = arg0.value;
            return ret;
        },
        __wbg_view_1b637c097280508c: function(arg0) {
            const ret = arg0.view;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_warn_c4e0780980765a86: function(arg0) {
            console.warn(arg0);
        },
        __wbindgen_cast_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 94, ret: Result(Unit), inner_ret: Some(Result(Unit)) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen__convert__closures_____invoke__h153542a3505e68e6);
            return ret;
        },
        __wbindgen_cast_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("DOMException")], shim_idx: 19, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a);
            return ret;
        },
        __wbindgen_cast_0000000000000003: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("Event")], shim_idx: 19, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a_2);
            return ret;
        },
        __wbindgen_cast_0000000000000004: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("MessageEvent")], shim_idx: 19, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a_3);
            return ret;
        },
        __wbindgen_cast_0000000000000005: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("ProgressEvent")], shim_idx: 19, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a_4);
            return ret;
        },
        __wbindgen_cast_0000000000000006: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [], shim_idx: 33, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen__convert__closures_____invoke__h0db5495bdaea1228);
            return ret;
        },
        __wbindgen_cast_0000000000000007: function(arg0) {
            // Cast intrinsic for `F64 -> Externref`.
            const ret = arg0;
            return ret;
        },
        __wbindgen_cast_0000000000000008: function(arg0) {
            // Cast intrinsic for `I64 -> Externref`.
            const ret = arg0;
            return ret;
        },
        __wbindgen_cast_0000000000000009: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_cast_000000000000000a: function(arg0) {
            // Cast intrinsic for `U64 -> Externref`.
            const ret = BigInt.asUintN(64, arg0);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            const offset = table.grow(4);
            table.set(0, undefined);
            table.set(offset + 0, undefined);
            table.set(offset + 1, null);
            table.set(offset + 2, true);
            table.set(offset + 3, false);
        },
    };
    return {
        __proto__: null,
        "./restsend_wasm_bg.js": import0,
    };
}

function wasm_bindgen__convert__closures_____invoke__h0db5495bdaea1228(arg0, arg1) {
    wasm.wasm_bindgen__convert__closures_____invoke__h0db5495bdaea1228(arg0, arg1);
}

function wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a(arg0, arg1, arg2) {
    wasm.wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a(arg0, arg1, arg2);
}

function wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a_2(arg0, arg1, arg2) {
    wasm.wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a_2(arg0, arg1, arg2);
}

function wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a_3(arg0, arg1, arg2) {
    wasm.wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a_3(arg0, arg1, arg2);
}

function wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a_4(arg0, arg1, arg2) {
    wasm.wasm_bindgen__convert__closures_____invoke__h5cca067ae811258a_4(arg0, arg1, arg2);
}

function wasm_bindgen__convert__closures_____invoke__h153542a3505e68e6(arg0, arg1, arg2) {
    const ret = wasm.wasm_bindgen__convert__closures_____invoke__h153542a3505e68e6(arg0, arg1, arg2);
    if (ret[1]) {
        throw takeFromExternrefTable0(ret[0]);
    }
}

function wasm_bindgen__convert__closures_____invoke__h20b81b2f70cfcdc4(arg0, arg1, arg2, arg3) {
    wasm.wasm_bindgen__convert__closures_____invoke__h20b81b2f70cfcdc4(arg0, arg1, arg2, arg3);
}


const __wbindgen_enum_BinaryType = ["blob", "arraybuffer"];


const __wbindgen_enum_IdbCursorDirection = ["next", "nextunique", "prev", "prevunique"];


const __wbindgen_enum_IdbTransactionMode = ["readonly", "readwrite", "versionchange", "readwriteflush", "cleanup"];


const __wbindgen_enum_ReadableStreamType = ["bytes"];


const __wbindgen_enum_RequestCache = ["default", "no-store", "reload", "no-cache", "force-cache", "only-if-cached"];


const __wbindgen_enum_RequestCredentials = ["omit", "same-origin", "include"];


const __wbindgen_enum_RequestMode = ["same-origin", "no-cors", "cors", "navigate"];
const ClientFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_client_free(ptr, 1));
const IntoUnderlyingByteSourceFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_intounderlyingbytesource_free(ptr, 1));
const IntoUnderlyingSinkFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_intounderlyingsink_free(ptr, 1));
const IntoUnderlyingSourceFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_intounderlyingsource_free(ptr, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(state => wasm.__wbindgen_destroy_closure(state.a, state.b));

function debugString(val) {
    // primitive types
    const type = typeof val;
    if (type == 'number' || type == 'boolean' || val == null) {
        return  `${val}`;
    }
    if (type == 'string') {
        return `"${val}"`;
    }
    if (type == 'symbol') {
        const description = val.description;
        if (description == null) {
            return 'Symbol';
        } else {
            return `Symbol(${description})`;
        }
    }
    if (type == 'function') {
        const name = val.name;
        if (typeof name == 'string' && name.length > 0) {
            return `Function(${name})`;
        } else {
            return 'Function';
        }
    }
    // objects
    if (Array.isArray(val)) {
        const length = val.length;
        let debug = '[';
        if (length > 0) {
            debug += debugString(val[0]);
        }
        for(let i = 1; i < length; i++) {
            debug += ', ' + debugString(val[i]);
        }
        debug += ']';
        return debug;
    }
    // Test for built-in
    const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
    let className;
    if (builtInMatches && builtInMatches.length > 1) {
        className = builtInMatches[1];
    } else {
        // Failed to match the standard '[object ClassName]'
        return toString.call(val);
    }
    if (className == 'Object') {
        // we're a user defined class or Object
        // JSON.stringify avoids problems with cycles, and is generally much
        // easier than looping through ownProperties of `val`.
        try {
            return 'Object(' + JSON.stringify(val) + ')';
        } catch (_) {
            return 'Object';
        }
    }
    // errors
    if (val instanceof Error) {
        return `${val.name}: ${val.message}\n${val.stack}`;
    }
    // TODO we could test for more things here, like `Set`s and `Map`s.
    return className;
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

function getStringFromWasm0(ptr, len) {
    return decodeText(ptr >>> 0, len);
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store(idx);
    }
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function makeMutClosure(arg0, arg1, f) {
    const state = { a: arg0, b: arg1, cnt: 1 };
    const real = (...args) => {

        // First up with a closure we increment the internal reference
        // count. This ensures that the Rust closure environment won't
        // be deallocated while we're invoking it.
        state.cnt++;
        const a = state.a;
        state.a = 0;
        try {
            return f(a, state.b, ...args);
        } finally {
            state.a = a;
            real._wbg_cb_unref();
        }
    };
    real._wbg_cb_unref = () => {
        if (--state.cnt === 0) {
            wasm.__wbindgen_destroy_closure(state.a, state.b);
            state.a = 0;
            CLOSURE_DTORS.unregister(state);
        }
    };
    CLOSURE_DTORS.register(real, state, state);
    return real;
}

function passArrayJsValueToWasm0(array, malloc) {
    const ptr = malloc(array.length * 4, 4) >>> 0;
    for (let i = 0; i < array.length; i++) {
        const add = addToExternrefTable0(array[i]);
        getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
    }
    WASM_VECTOR_LEN = array.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
    numBytesDecoded += len;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
        cachedTextDecoder.decode();
        numBytesDecoded = len;
    }
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = module.ok && expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('restsend_wasm_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
