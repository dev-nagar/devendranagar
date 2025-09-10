import {
  
    POST_FEEDBACK_FORM_REQUEST,
    POST_FEEDBACK_FORM_SUCCESS,
    POST_FEEDBACK_FORM_FAILURE
} from "./actionType";

const initialState = {
    loading: false,
    data: [],
    error: null,
};
const feedBackFormReducer = (state = initialState, action) => {
    switch (action.type) {
        
        case POST_FEEDBACK_FORM_REQUEST:
            return {
                ...state, loading: true
            }
        
        case POST_FEEDBACK_FORM_SUCCESS:    

            return {
                ...state,
                loading: false,
                data: action.payload,
                error: null

            }


      
        case POST_FEEDBACK_FORM_FAILURE:    
            return {
                ...state, loading: false, error: action.payload
            }

        default:
            return state;
    }


};

export {feedBackFormReducer};