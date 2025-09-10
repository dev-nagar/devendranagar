import { takeEvery, put, call } from "redux-saga/effects";
import { sendOtpSuccess, sendOtpFailure } from "./action";
import { PRO_SEND_OTP_REQUEST, SEND_OTP_REQUEST } from "./actionType";
import { SendOtp, SendProOtp } from "@/Services/api_Helper";

function* sendOtpSaga(action) {
  try {
    const response = yield call(SendOtp, action.payload);

    // Dispatch success action
    yield put(sendOtpSuccess(response));

    if (action.callback) {
      action.callback(response, null); // Pass success response
    }
  } catch (error) {
    // Dispatch failure action
    yield put(sendOtpFailure(error.message));

    // Call callback function if provided
    if (action.callback) {
      action.callback(null, error); // Pass error response
    }
  }
}
function* sendProOtpSaga(action) {
  try {
    const response = yield call(SendProOtp, action.payload);

    yield put(sendOtpSuccess(response));

    if (action.callback) {
      action.callback(response, null);
    }
  } catch (error) {
    yield put(sendOtpFailure(error.message));

    if (action.callback) {
      action.callback(null, error);
    }
  }
}

export default function* forgotPasswordSaga() {
  yield takeEvery(SEND_OTP_REQUEST, sendOtpSaga);
}
// function* forgotProPasswordSaga() {
//   yield takeEvery(PRO_SEND_OTP_REQUEST, sendProOtpSaga);
// }

export function* watchForgotPasswordSaga() {
  yield takeEvery(PRO_SEND_OTP_REQUEST, sendProOtpSaga);
}
