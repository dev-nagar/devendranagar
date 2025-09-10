import { call, put, takeLatest } from "redux-saga/effects";
import {
    FETCH_FEATURES,
} from "./actionType";

import {
    fetchfeatures,
    getFeatureSuccess,
    getFeatureFailure,
} from "./action";

import { getFeatures } from "@/Services/api_Helper"; // API call function

function* featureSaga(action) {
  try {
    const response = yield call(getFeatures);
    if (response.status) {
      yield put(getFeatureSuccess(response));
    } else {
      yield put(getFeatureFailure(response.message));
    }
  } catch (error) {
    yield put(
      getFeatureFailure(error.message || "Failed to fetch friend list")
    );
  }
}

export function* watchFeatureslist() {
  yield takeLatest(FETCH_FEATURES, featureSaga);
}