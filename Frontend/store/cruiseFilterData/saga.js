import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_CRUISE_DESTINATION,
  FETCH_DEPARTURE_PORT,
} from "./actionType";

import { getCruiseDestination, getCruisePortData } from "@/Services/api_Helper";

function* cruiseFilterSaga(action) {
  try {
    const { callback } = action;
    const response = yield call(getCruiseDestination);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put({
      error: error.message
    });
    if (callback) {
      callback(null, error.message || "Something went wrong");
    }
  }
}

function* cruiseDeparturePortSaga(action) {
  try {
    const { callback } = action;
    const response = yield call(getCruisePortData);
    console.log("responseresponseresponse", response);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put({
      error: error.message
    });
    if (callback) {
      callback(null, error.message || "Something went wrong");
    }
  }
}

export function* watchCruiseFilterSaga() {
  yield takeLatest(FETCH_CRUISE_DESTINATION, cruiseFilterSaga);
  yield takeLatest(FETCH_DEPARTURE_PORT, cruiseDeparturePortSaga);
}