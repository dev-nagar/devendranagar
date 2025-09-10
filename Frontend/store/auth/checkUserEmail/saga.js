// saga.js
import { takeEvery, call, put } from "redux-saga/effects";
import {
  CHECK_USEREMAIL_REQUEST,
  CHECK_USEREMAIL_SUCCESS,
  CHECK_USEREMAIL_FAILURE,
} from "./actionType";
import {
  checkUseremailRequest,
  checkUseremailSuccess,
  checkUseremailFailure,
} from "./action";
import { getUseremailAvailability } from "@/Services/api_Helper";

function* checkUseremailSaga(action) {
  try {
    const response = yield call(getUseremailAvailability, action.payload); // Call the API
    if (response.status) {
      yield put(checkUseremailSuccess(response.message)); // Dispatch only the message
    } else {
      yield put(checkUseremailFailure(response.message));
    }
  } catch (error) {
    yield put(checkUseremailFailure(error.message));
  }
}

export function* watchUseremailAvailability() {
  yield takeEvery(CHECK_USEREMAIL_REQUEST, checkUseremailSaga);
}
