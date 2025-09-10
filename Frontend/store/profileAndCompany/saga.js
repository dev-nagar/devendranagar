import { takeEvery, call, put } from "redux-saga/effects";
import {
  ADD_CHATAPP_UPLOAD_MEDIA_PRO_USER,
  ADD_REPORT_PRO_USER,
  ADD_BLOCK_PRO_USER,
  ADD_CLEARALL_PRO_USER,
} from "./actionType";
import {
  addProUserImageUploadData,
  addProUserReportData,
  addProUserBlockData,
  addProUserClearallData,
} from "@/Services/api_Helper";

// Report/Block/Clear
function* addProUserReportSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(addProUserReportData, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* addProUserBlockSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(addProUserBlockData, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* addProUserClearallSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(addProUserClearallData, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// upload image
function* addProUserImageUploadSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(addProUserImageUploadData, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

export function* watchUpdateProUserProfileSaga() {
  yield takeEvery(ADD_REPORT_PRO_USER, addProUserReportSaga);
  yield takeEvery(ADD_BLOCK_PRO_USER, addProUserBlockSaga);
  yield takeEvery(ADD_CLEARALL_PRO_USER, addProUserClearallSaga);
  yield takeEvery(ADD_CHATAPP_UPLOAD_MEDIA_PRO_USER, addProUserImageUploadSaga);
}
