import { call, put, takeLatest } from "redux-saga/effects";
import {
  PROFILE_VERIFICATION_REQUEST,
  PROFILE_VERIFICATION_SUCCESS,
  PROFILE_VERIFICATION_FAILURE,
  GET_VERIFY_STATUS_REQUEST,
  UPLOAD_DOCUMENT_REQUEST
} from "./actionType";
import {
  profileVerificationRequest,
  profileVerificationSuccess,
  profileVerificationFailure,
} from "./action";
import { profileVerify ,getverifyStatusApi,uploadDocumentApi} from "@/Services/api_Helper";

function* profileVerificationSaga(action) {
  try {
    const response = yield call(profileVerify, action.payload);
    yield put(profileVerificationSuccess(response));

    if (action.callback) {
      action.callback(response, null);
    }
  } catch (error) {
    yield put(
      profileVerificationFailure(error.message || "Failed to update profile")
    );
    if (action.callback) {
      action.callback(null, error);
    }
  }
}
function* fetchverifyStatus(action){
  const callback = action.callback;
  try{
    const response = yield call(getverifyStatusApi);
    if(callback){
      callback(response,null);
    }
  }catch(error){
    if(callback){
      callback(null,error);
    }
  }
}
function* uploadDocumentSaga(action){
  const callback = action.callback;
  try{
    const response = yield call(uploadDocumentApi,action.id,action.formData);
    if(callback){
      callback(response,null);
    }
  }catch(error){
    if(callback){
      callback(null,error);
    }
  }
}

export function* watchProfileSaga() {
  yield takeLatest(PROFILE_VERIFICATION_REQUEST, profileVerificationSaga);
  yield takeLatest(GET_VERIFY_STATUS_REQUEST,fetchverifyStatus);
  yield takeLatest(UPLOAD_DOCUMENT_REQUEST,uploadDocumentSaga);
}
