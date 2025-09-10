import {
    FETCH_PRIVACY_POLICY_REQUEST,
    FETCH_PRIVACY_POLICY_SUCCESS,
    FETCH_PRIVACY_POLICY_FAILURE,
    POST_PRIVACY_POLICY_REQUEST,
    POST_PRIVACY_POLICY_SUCCESS,
    POST_PRIVACY_POLICY_FAILURE
} from "./actionType";

const initialState = {
    loading: false,
    data: [],
    error: null,
};
const privacyPolicyReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_PRIVACY_POLICY_REQUEST:
        case POST_PRIVACY_POLICY_REQUEST:
            return {
                ...state, loading: true
            }
        case FETCH_PRIVACY_POLICY_SUCCESS:
        case POST_PRIVACY_POLICY_SUCCESS:    

            return {
                ...state,
                loading: false,
                data: action.payload,
                error: null

            }


        case FETCH_PRIVACY_POLICY_FAILURE:
        case POST_PRIVACY_POLICY_FAILURE:    
            return {
                ...state, loading: false, error: action.payload
            }

        default:
            return state;
    }


};

export {privacyPolicyReducer};