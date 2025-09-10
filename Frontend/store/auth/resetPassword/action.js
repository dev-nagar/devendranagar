import {
  RESET_PASSWORD,
  RESET_PASSWORD_SUCCESS,
  RESET_PASSWORD_FAILURE,
  PRO_RESET_PASSWORD,
  PRO_RESET_PASSWORD_SUCCESS,
  PRO_RESET_PASSWORD_FAILURE,
} from "./actionType";

export const resetPassword = (payload, callback) => ({
  type: RESET_PASSWORD,
  payload,
  callback,
});

export const resetPasswordSuccess = (data) => ({
  type: RESET_PASSWORD_SUCCESS,
  payload: data,
});

export const resetPasswordFailure = (error) => ({
  type: RESET_PASSWORD_FAILURE,
  payload: error,
});

export const proResetPassword = (payload, callback) => ({
  type: PRO_RESET_PASSWORD,
  payload,
  callback,
});

export const proResetPasswordSuccess = (data) => ({
  type: PRO_RESET_PASSWORD_SUCCESS,
  payload: data,
});

export const proResetPasswordFailure = (error) => ({
  type: PRO_RESET_PASSWORD_FAILURE,
  payload: error,
});
