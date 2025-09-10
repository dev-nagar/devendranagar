
import {
  PROFILE_VERIFICATION_REQUEST,
  PROFILE_VERIFICATION_SUCCESS,
  PROFILE_VERIFICATION_FAILURE,
  GET_VERIFY_STATUS_REQUEST,
  UPLOAD_DOCUMENT_REQUEST
} from "./actionType";

export const profileVerificationRequest = (payload, callback) => {
  return {
    type: PROFILE_VERIFICATION_REQUEST,
    payload,
    callback,
  };
};

export const profileVerificationSuccess = (message) => ({
  type: PROFILE_VERIFICATION_SUCCESS,
  payload: message,
});

export const profileVerificationFailure = (error) => ({
  type: PROFILE_VERIFICATION_FAILURE,
  payload: error,
});

export const getVerifyStatus=(callback)=>({
  type: GET_VERIFY_STATUS_REQUEST,
  callback

})
export const uploadDocumentRequest=(id,formData,callback)=>({
  type:UPLOAD_DOCUMENT_REQUEST,
  id,
  formData,
  callback

})
