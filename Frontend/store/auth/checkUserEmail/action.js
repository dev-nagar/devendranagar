import {
  CHECK_USEREMAIL_REQUEST,
  CHECK_USEREMAIL_SUCCESS,
  CHECK_USEREMAIL_FAILURE,
} from "./actionType";

export const checkUseremailRequest = (payload, callback) => ({
  type: CHECK_USEREMAIL_REQUEST,
  payload,
  callback,
});

export const checkUseremailSuccess = (payload) => ({
  type: CHECK_USEREMAIL_SUCCESS,
  payload,
});

export const checkUseremailFailure = (payload) => ({
  type: CHECK_USEREMAIL_FAILURE,
  payload,
});
