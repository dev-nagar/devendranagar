import { call, put, takeEvery } from "redux-saga/effects";
import { postReset, proPostReset } from "@/Services/api_Helper";
import {
  RESET_PASSWORD,
  RESET_PASSWORD_SUCCESS,
  RESET_PASSWORD_FAILURE,
  PRO_RESET_PASSWORD,
} from "./actionType";
import {
  resetPasswordSuccess,
  resetPasswordFailure,
  proResetPasswordSuccess,
  proResetPasswordFailure,
} from "./action";

function* resetPassword(action) {
 
  try {
    const response = yield call(postReset, action.payload);

    yield put(resetPasswordSuccess(response));

    if (typeof action.callback === "function") {
      action.callback(response, null); // Pass success response
    }
  } catch (error) {

    yield put(resetPasswordFailure(error.message));

    if (typeof action.callback === "function") {
      action.callback(null, error); // Pass error response
    }
  }
}

function* proResetPassword(action) {
  try {
    const response = yield call(proPostReset, action.payload);

    yield put(proResetPasswordSuccess(response));

    if (typeof action.callback === "function") {
      action.callback(response, null); // Pass success response
    }
  } catch (error) {

    yield put(proResetPasswordFailure(error.message));

    if (typeof action.callback === "function") {
      action.callback(null, error); // Pass error response
    }
  }
}

function* resetPasswordSaga() {
  yield takeEvery(RESET_PASSWORD, resetPassword);
}
function* proResetPasswordSaga() {
  yield takeEvery(PRO_RESET_PASSWORD, proResetPassword);
}

// Export both sagas correctly
export { resetPasswordSaga, proResetPasswordSaga };
