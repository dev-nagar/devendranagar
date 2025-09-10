import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_EVENT,
  GET_EVENT_SUCCESS,
  GET_EVENT_FAILURE,
} from "./actionType";
import { fetcheEvent, getEventSuccess, getEventFailure } from "./action";
import { getEvent } from "@/Services/api_Helper"; // API call function

function* eventSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getEvent, payload);

    if (response.status) {
      // Execute callback if provided
      if (action.callback) {
        action.callback(response, null);
      }
    } else {
      if (action.callback) {
        action.callback(null, "country is not update");
      }
    }
  } catch (error) {
    if (action.callback) {
      action.callback(null, error.message);
    }
  }
}

// Watch for the FETCH_USER_PROFILE action
export function* watchEvent() {
  yield takeLatest(FETCH_EVENT, eventSaga);
}
