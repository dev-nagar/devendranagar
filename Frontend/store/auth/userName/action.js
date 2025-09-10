// action.js
import {
  CHECK_USERNAME_REQUEST,
  CHECK_USERNAME_SUCCESS,
  CHECK_USERNAME_FAILURE,
} from "./actionType";

// Action to trigger checking username availability
export const checkUsernameRequest = (payload, callback) => ({
  type: CHECK_USERNAME_REQUEST,
  payload,
  callback,
});

export const checkUsernameSuccess = (payload) => ({
  type: CHECK_USERNAME_SUCCESS,
  payload,
});

export const checkUsernameFailure = (payload) => ({
  type: CHECK_USERNAME_FAILURE,
  payload,
});
