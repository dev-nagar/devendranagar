import {
    POST_COMMENT_REQUEST,
    POST_COMMENT_SUCCESS,
    POST_COMMENT_FAILURE
  } from "./actionType";
  
  export const postCommentRequest = (data,callback) => ({
    type: POST_COMMENT_REQUEST,
    payload: {data},
    meta: { callback }  // Better to put callback in meta
  });
  
  export const postCommentSuccess = (response) => ({
    type: POST_COMMENT_SUCCESS,
    payload: response,
  });
  
  export const postCommentFailure = (error) => ({
    type: POST_COMMENT_FAILURE,
    payload: error,
  });

  
  