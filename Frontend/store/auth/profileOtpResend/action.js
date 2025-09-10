import {
  PROFILE_OTP_RESEND,
  PROFILE_OTP_RESEND_SUCCESS,
  PROFILE_OTP_RESEND_FAILURE,
} from "./actionType";

export const resendOtp = (payload, callback) => ({
  type: PROFILE_OTP_RESEND,
  payload,
  callback,
});

export const resendOtpSuccess = (data) => ({
  type: PROFILE_OTP_RESEND_SUCCESS,
  payload: data,
});

export const resendOtpFailure = (error) => ({
  type: PROFILE_OTP_RESEND_FAILURE,
  payload: error,
});
