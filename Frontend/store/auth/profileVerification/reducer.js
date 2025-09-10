import {
  PROFILE_VERIFICATION_REQUEST,
  PROFILE_VERIFICATION_SUCCESS,
  PROFILE_VERIFICATION_FAILURE,
  GET_VERIFY_STATUS_REQUEST,
  GET_VERIFY_STATUS_SUCCESS,
  GET_VERIFY_STATUS_FAILURE,
  UPLOAD_DOCUMENT_REQUEST,
  UPLOAD_DOCUMENT_SUCCESS,
  UPLOAD_DOCUMENT_FAILURE
} from "./actionType";

const initialState = {
  isLoading: false,
  successMessage: null,
  error: null,
};

const profileReducer = (state = initialState, action) => {
  switch (action.type) {
    case PROFILE_VERIFICATION_REQUEST:
    case GET_VERIFY_STATUS_REQUEST: 
    case UPLOAD_DOCUMENT_REQUEST: 
      return { ...state, isLoading: true, error: null };

    case PROFILE_VERIFICATION_SUCCESS:
    case GET_VERIFY_STATUS_SUCCESS:
    case UPLOAD_DOCUMENT_SUCCESS:    
      return { ...state, isLoading: false, successMessage: action.payload };

    case PROFILE_VERIFICATION_FAILURE:
    case GET_VERIFY_STATUS_FAILURE:  
    case UPLOAD_DOCUMENT_FAILURE:
      return { ...state, isLoading: false, error: action.payload };

    default:
      return state;
  }
};

export default profileReducer;
