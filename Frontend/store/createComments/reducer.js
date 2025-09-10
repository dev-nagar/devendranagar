import {
    POST_COMMENT_REQUEST,
    POST_COMMENT_SUCCESS,
    POST_COMMENT_FAILURE
  } from "./actionType";
  
  const initialState = {
    loading: false,
    commentData: null,
    error: null,
  };
  
  const commentReducer = (state = initialState, action) => {
    switch (action.type) {
      case POST_COMMENT_REQUEST:
        return {
          ...state,
          loading: true,
          error: null,
        };
      case POST_COMMENT_SUCCESS:
       
        return {
          ...state,
          loading: false,
          commentData: action.payload,
        };
      case POST_COMMENT_FAILURE:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      default:
        return state;
    }
  };
  
  export { commentReducer };
  