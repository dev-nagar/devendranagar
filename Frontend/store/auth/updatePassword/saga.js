import { call, put, takeLatest } from "redux-saga/effects";
import {
  UPDATE_PASSWORD_REQUEST,
  UPDATE_PASSWORD_SUCCESS,
  UPDATE_PASSWORD_FAILURE,
} from "./actionType";
import { changePassword } from "@/Services/api_Helper";
import { updatePasswordSuccess, updatePasswordFailure } from "./action";

function* updatePasswordSaga(action) {
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;

    if (!token) {
      throw new Error("Authentication details missing.");
    }

    const response = yield call(changePassword, action.payload, token);

    // yield put(updatePasswordSuccess(response.message));
    if (response.status === true) {
      yield put(updatePasswordSuccess(response.message));

      // ✅ Execute the callback with the response (if it exists)
      if (action.callback) {
        action.callback(response, null);
      }
    } else {
      yield put(updatePasswordFailure(response.message));

      // ✅ Execute the callback with the error
      if (action.callback) {
        action.callback(null, response);
      }
    }
  } catch (error) {
    yield put(
      updatePasswordFailure(error.message || "Failed to fetch user profile")
    );
    if (action.callback) {
      action.callback(null, error);
    }
    // yield put(updatePasswordFailure(response.message));
  }
}

export function* watchUpdatePasswordSaga() {
  yield takeLatest(UPDATE_PASSWORD_REQUEST, updatePasswordSaga);
}
