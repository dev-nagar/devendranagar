import { call, put, takeEvery } from "redux-saga/effects";
import {
  postreelShare, postShareProductStoreAPI
} from "@/Services/api_Helper";
import {
  REEL_SHARE,
  REEL_SHARE_SUCCESS,
  REEL_SHARE_FAILURE,
  SHARE_PRODUCT_STORE_IMAGE
} from "./actionType";

import {
  reelShareSuccess,
  reelShareFailure,
}
  from "./action";


function* ReelShare(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(postreelShare, payload);

    yield put(reelShareSuccess(response));

    if (typeof callback === "function") {

      callback(response, null);
    } else {

    }
  } catch (error) {
    //console.error("Error in saga:", error);
    yield put(reelShareFailure(error));

    if (typeof callback === "function") {

      callback(null, error);
    }
  }
}

function* shareProductStoreImageSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(postShareProductStoreAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

/**
 * Watcher saga for user registration
 */
export function* watchreelShareSaga() {
  yield takeEvery(REEL_SHARE, ReelShare);
  yield takeEvery(SHARE_PRODUCT_STORE_IMAGE, shareProductStoreImageSaga);
}
