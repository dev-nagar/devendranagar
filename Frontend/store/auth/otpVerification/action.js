import {
  OTP_VERIFY,
  OTP_VERIFY_SUCCESS,
  OTP_VERIFY_FAILURE,
  PRO_OTP_VERIFY,
  PRO_OTP_VERIFY_SUCCESS,
  PRO_OTP_VERIFY_FAILURE,
} from "./actionType";

export const otpVerify = (payload, callback) => ({
  type: OTP_VERIFY,
  payload,
  callback,
});

export const otpVerifySuccess = (data) => ({
  type: OTP_VERIFY_SUCCESS,
  payload: data,
});

export const otpVerifyFailure = (error) => ({
  type: OTP_VERIFY_FAILURE,
  payload: error,
});


export const proOtpVerify = (payload, callback) => ({
  type: PRO_OTP_VERIFY,
  payload,
  callback,
});

export const proOtpVerifySuccess = (data) => ({
  type: PRO_OTP_VERIFY_SUCCESS,
  payload: data,
});

export const proOtpVerifyFailure = (error) => ({
  type: PRO_OTP_VERIFY_FAILURE,
  payload: error,
});
