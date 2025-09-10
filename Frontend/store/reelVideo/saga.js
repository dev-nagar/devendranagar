// reels/reelsSaga.js
import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_REELS_REQUEST,
  FETCH_REELS_SUCCESS,
  FETCH_REELS_FAILURE,
  POST_LOCATION_REQUEST,
  GET_SINGLE_REEL
} from "./actionType";
import {
  fetchReelsSuccess,
  fetchReelsFailure,
} from "./action";
import { getReelsVideo, postLocationApi, getSingleReelAPI } from "@/Services/api_Helper"; // API call function

function* fetchReelsSaga(action) {
  try {
    // const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    // const token = registerUser?.access_token;
    // if (!token) {
    //   throw new Error("Authentication details missing.");
    // }
    const { payload } = action;
    const response = yield call(getReelsVideo, payload);

    if (response.status) {
      yield put(fetchReelsSuccess(response)); // Dispatch success action
      if (typeof callback === "function") callback(response, null); // Execute callback on success
    } else {
      yield put(fetchReelsFailure(response.message)); // Dispatch failure action
      if (typeof callback === "function") callback(null, response.message); // Execute callback on failure
    }
  } catch (error) {
    yield put(fetchReelsFailure(error.message || "Failed to fetch reels")); // Dispatch failure action
    const { callback } = action.payload; // Extract callback from payload
    if (typeof callback === "function") callback(null, error); // Execute callback on error
  }
}
function* postLocationSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(postLocationApi, action.payload);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* getSingleReelSaga(action) {
  const { data, callback } = action;
  try {
    const response = yield call(getSingleReelAPI, data);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

export function* watchReelsSaga() {
  yield takeLatest(FETCH_REELS_REQUEST, fetchReelsSaga);
  yield takeLatest(POST_LOCATION_REQUEST, postLocationSaga);
  yield takeLatest(GET_SINGLE_REEL, getSingleReelSaga);
}