import { PRO_OTP_VERIFY_FAILURE } from "../otpVerification/actionType";
import {
  SEND_OTP_REQUEST,
  SEND_OTP_SUCCESS,
  SEND_OTP_FAILURE,
  PRO_SEND_OTP_REQUEST,
  PRO_SEND_OTP_SUCCESS,
} from "./actionType";

export const sendOtpRequest = (payload, callback) => ({
  type: SEND_OTP_REQUEST,
  payload,
  callback,
});

export const sendOtpSuccess = (data) => ({
  type: SEND_OTP_SUCCESS,
  payload: data,
});

export const sendOtpFailure = (error) => ({
  type: SEND_OTP_FAILURE,
  payload: error,
});

export const proSendOtpRequest = (payload, callback) => ({
  type: PRO_SEND_OTP_REQUEST,
  payload,
  callback,
});

export const proSendOtpSuccess = (data) => ({
  type: PRO_SEND_OTP_SUCCESS,
  payload: data,
});

export const proSendOtpFailure = (error) => ({
  type: PRO_OTP_VERIFY_FAILURE,
  payload: error,
});
