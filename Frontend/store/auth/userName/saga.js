// saga.js
import { takeEvery, call, put } from "redux-saga/effects";
import {
  CHECK_USERNAME_REQUEST,
  CHECK_USERNAME_SUCCESS,
  CHECK_USERNAME_FAILURE,
} from "./actionType";
import { checkUsernameSuccess, checkUsernameFailure } from "./action";
import { getUsernameAvailability } from "@/Services/api_Helper";

function* checkUsernameSaga(action) {
  try {
    const response = yield call(getUsernameAvailability, action.payload); // Call the API
    if (response.status) {
      yield put(checkUsernameSuccess(response.message)); // Dispatch only the message
    } else {
      yield put(checkUsernameFailure("Username is not available"));
    }
  } catch (error) {
    yield put(checkUsernameFailure(error.message));
  }
}

// Watch for the CHECK_USERNAME_REQUEST action and trigger the saga
export function* watchUsernameAvailability() {
  yield takeEvery(CHECK_USERNAME_REQUEST, checkUsernameSaga);
}
