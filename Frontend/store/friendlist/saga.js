import { call, put, takeLatest } from "redux-saga/effects";
import {
    FETCH_FRIENDLIST,
} from "./actionType";

import {
    fetchfriendlist,
    getFriendlistSuccess,
    getFriendlistFailure,
} from "./action";

import { getFriendlist } from "@/Services/api_Helper"; // API call function

function* friendlistSaga(action) {
  try {
    const response = yield call(getFriendlist);
    if (response.status) {
      yield put(getFriendlistSuccess(response));
    } else {
      yield put(getFriendlistFailure(response.message));
    }
  } catch (error) {
    yield put(
      getFriendlistFailure(error.message || "Failed to fetch friend list")
    );
  }
}

export function* watchFriendlist() {
  yield takeLatest(FETCH_FRIENDLIST, friendlistSaga);
}