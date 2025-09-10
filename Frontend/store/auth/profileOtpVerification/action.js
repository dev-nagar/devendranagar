import {
  PROFILE_OTP_REQUEST,
  PROFILE_OTP_SUCCESS,
  PROFILE_OTP_FAILURE,
} from "./actionType";

export const profileOtpVerify = (payload, callback) => {
  return {
    type: PROFILE_OTP_REQUEST,
    payload,
    callback,
  };
};

export const profileOtpVerifySuccess = (data) => ({
  type: PROFILE_OTP_SUCCESS,
  payload: data,
});

export const profileOtpVerifyFailure = (error) => ({
  type: PROFILE_OTP_FAILURE,
  payload: error,
});
