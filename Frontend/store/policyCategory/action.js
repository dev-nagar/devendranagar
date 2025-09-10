import {
    FETCH_PRIVACY_POLICY_CATEGORY_REQUEST,
    ADD_PRIVACY_POLICY_CATEGORY_REQUEST,
    GET_PRIVACY_POLICY_CATEGORY_REQUEST,
    UPDATE_PRIVACY_POLICY_CATEGORY_REQUEST,
    DELETE_PRIVACY_POLICY_CATEGORY_REQUEST,
    ADD_PRIVACY_POLICY_RULE_REQUEST,
    UPDATE_PRIVACY_POLICY_RULE_REQUEST,
    GET_PRIVACY_POLICY_RULE_REQUEST,
    DELETE_PRIVACY_POLICY_RULE_REQUEST,
    ADD_PRIVACY_POLICY_REQUEST,
    UPDATE_PRIVACY_POLICY_REQUEST,
    GET_PRIVACY_POLICY_REQUEST,
    DELETE_PRIVACY_POLICY_REQUEST,
    ADD_REFUND_RULE_REQUEST,
    UPDATE_REFUND_RULE_REQUEST,
    GET_REFUND_RULE_REQUEST,
    DELETE_REFUND_RULE_REQUEST,
    GET_FACILITIES_REQUEST,
    ADD_FACILITY_REQUEST,
    UPDATE_FACILITY_REQUEST,
    GET_COMPANY_FACILITIES_REQUEST,
    ADD_COMPANY_REQUEST,
    GET_COMPANY_REQUEST,
    UPDATE_COMPANY_REQUEST,
    DELETE_COMPANY_REQUEST
} from "./actionType";

export const fetchPrivacyCategoryRequest = (user_id, callback) => ({
    type: FETCH_PRIVACY_POLICY_CATEGORY_REQUEST,
    user_id,
    callback

})
export const addPrivacyCategoryRequest = (payload, callback) => ({
    type: ADD_PRIVACY_POLICY_CATEGORY_REQUEST,
    payload,
    callback

})
export const getPrivacyCategoryRequest = (categoryType, callback) => ({
    type: GET_PRIVACY_POLICY_CATEGORY_REQUEST,
    categoryType,
    callback

})

export const updatePrivacyCategoryRequest = (id, payload, callback) => ({
    type: UPDATE_PRIVACY_POLICY_CATEGORY_REQUEST,
    id,
    payload,
    callback

})

export const deletePrivacyCategoryRequest = (id, callback) => ({
    type: DELETE_PRIVACY_POLICY_CATEGORY_REQUEST,
    id,
    callback

})

export const addPrivacyRulesRequest = (payload, callback) => ({
    type: ADD_PRIVACY_POLICY_RULE_REQUEST,
    payload,
    callback

})
export const updatePrivacyRulesRequest = (id, payload, callback) => ({
    type: UPDATE_PRIVACY_POLICY_RULE_REQUEST,
    id,
    payload,
    callback

})
export const getPrivacyRulesRequest = (categoryType, callback) => ({
    type: GET_PRIVACY_POLICY_RULE_REQUEST,
    categoryType,
    callback

})
export const deletePrivacyRulesRequest = (id, callback) => ({
    type: DELETE_PRIVACY_POLICY_RULE_REQUEST,
    id,
    callback

})

export const addPrivacyPolicyRequest = (payload, callback) => ({
    type: ADD_PRIVACY_POLICY_REQUEST,
    payload,
    callback
});

export const updatePrivacyPolicyRequest = (id, payload, callback) => ({
    type: UPDATE_PRIVACY_POLICY_REQUEST,
    id,
    payload,
    callback
});

export const getPrivacyPolicyRequest = (categoryType, callback) => ({
    type: GET_PRIVACY_POLICY_REQUEST,
    categoryType,
    callback
});

export const deletePrivacyPolicyRequest = (id, callback) => ({
    type: DELETE_PRIVACY_POLICY_REQUEST,
    id,
    callback
});
export const addRefundRulesRequest = (payload, callback) => ({
    type: ADD_REFUND_RULE_REQUEST,
    payload,
    callback
});
export const updateRefundRulesRequest = (id, payload, callback) => ({
    type: UPDATE_REFUND_RULE_REQUEST,
    id,
    payload,
    callback
});

export const getRefundRulesRequest = (categoryType, callback) => ({
    type: GET_REFUND_RULE_REQUEST,
    categoryType,
    callback
});

export const deleteRefundRulesRequest = (id, callback) => ({
    type: DELETE_REFUND_RULE_REQUEST,
    id,
    callback
});
export const getFacilitiesRequest = (callback) => ({
    type: GET_FACILITIES_REQUEST,
    callback

})
export const addFacilitiesRequest = (payload, callback) => ({
    type: ADD_FACILITY_REQUEST,
    payload,
    callback
});
export const updateFacilitiesRequest = (id, payload, callback) => ({
    type: UPDATE_FACILITY_REQUEST,
    id,
    payload,
    callback
});

export const getCompanyFacilitiesRequest = (categoryType, callback) => ({
    type: GET_COMPANY_FACILITIES_REQUEST,
    categoryType,
    callback
});

export const addCompanyRequest = (payload, callback) => ({
    type: ADD_COMPANY_REQUEST,
    payload,
    callback

})
export const getCompanyRequest = (categoryType, callback) => ({
    type: GET_COMPANY_REQUEST,
    categoryType,
    callback

})
export const updateCompanyRequest = (id, payload, callback) => ({
    type: UPDATE_COMPANY_REQUEST,
    id,
    payload,
    callback
})
export const deleteCompantRequest = (id, callback) => ({
    type: DELETE_COMPANY_REQUEST,
    id,
    callback

})


