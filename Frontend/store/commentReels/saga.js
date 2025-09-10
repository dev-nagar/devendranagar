import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_COMMENT_REEL_REQUEST,
  REELS_COMMENT_LIKE,
  GET_REPORT_REASON_REQUEST,
  CREATE_REEL_REPORT
} from "./actionType";

import {
  getCommentReelSuccess,
  getCommentReelFailed,
  getReportReasonSuccess,
  getReportReasonFailed,
} from "./action";
import {
  getCommentReels,
  reelsCommentLikeCommentAPI,
  getReelReportApi,
  createReelReportApi
} from "../../Services/api_Helper";

function* handleGetCommentReels(action) {
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;

    if (!token) {
      throw new Error("Authentication details missing.");
    }

    const response = yield call(getCommentReels, action.reelId, token);

    yield put(getCommentReelSuccess(response.data));
  } catch (error) {
    yield put(getCommentReelFailed(error.message));
  }
}

function* reelsCommentLikeSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(reelsCommentLikeCommentAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* getReportReelSaga() {
  try {
    const response = yield call(getReelReportApi);

    if (response) {
      yield put(getReportReasonSuccess(response.data));
    } else {
      yield put(getReportReasonFailed(response.message));
    }
  } catch (error) {
    yield put(
      getReportReasonFailed(error.message || "Failed to fetch Reports")
    );
  }
}

function* addReelReportSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createReelReportApi, payload);
    console.log("response in saga", response);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

export function* watchGetCommentReel() {
  yield takeLatest(GET_COMMENT_REEL_REQUEST, handleGetCommentReels);
  yield takeLatest(REELS_COMMENT_LIKE, reelsCommentLikeSaga);
  yield takeLatest(GET_REPORT_REASON_REQUEST, getReportReelSaga);
  yield takeLatest(CREATE_REEL_REPORT, addReelReportSaga);
}
