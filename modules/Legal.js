/*
 * Copyright (C) 2026 iTutoring s.r.o.
 * All rights reserved.
 *
 *
 */

import APIController from "../apiController";

class Legal
{
    static #MODULE = "Legal";

    static #GET_CONSENT_SNAPSHOT = "GetConsentSnapshot";
    static #GET_DOCUMENT = "GetDocument";

    static async getConsentSnapshot(consentId)
    {
        var res = await APIController.Get(this.#MODULE, this.#GET_CONSENT_SNAPSHOT, {
            "consentId": consentId
        });
        return res;
    }

    static async getDocument(name)
    {
        var res = await APIController.Get(this.#MODULE, this.#GET_DOCUMENT, {
            "name": name
        });
        return res;
    }
}

export default Legal;