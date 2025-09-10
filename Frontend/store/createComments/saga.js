import { call, put, takeLatest } from "redux-saga/effects";
import { POST_COMMENT_REQUEST } from "./actionType";
import { postCommentAPI } from "../../Services/api_Helper";
import { postCommentSuccess, postCommentFailure } from "./action";

// saga.js
function* handlePostComment(action) {
  const { payload, meta } = action;
  const { callback } = meta || {};
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) throw new Error("Token missing");
    const response = yield call(postCommentAPI, payload.data, token);
    yield put(postCommentSuccess(response));
    if (callback) callback(response, null);
  } catch (error) {
    yield put(postCommentFailure(error.message));
    if (callback) callback(null, error.message);
  }
}

export function* watchPostComment() {
  yield takeLatest(POST_COMMENT_REQUEST, handlePostComment);
}
