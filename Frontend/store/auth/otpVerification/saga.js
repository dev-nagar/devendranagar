import { call, put, takeEvery } from "redux-saga/effects";
import { postVerify, proPostVerify } from "@/Services/api_Helper";
import {
  OTP_VERIFY,
  OTP_VERIFY_SUCCESS,
  OTP_VERIFY_FAILURE,
  PRO_OTP_VERIFY,
} from "./actionType";
import { otpVerifyFailure, otpVerifySuccess, otpVerify } from "./action";

/**
 * Worker saga to handle user login
 * @param {Object} action - Dispatched action with payload and callback.
 */

function* OtpVerify(action) {
  try {
    const response = yield call(postVerify, action.payload);

    // Dispatch success action
    yield put(otpVerifySuccess(response));

    // Call callback function if provided
    if (typeof action.callback === "function") {
      action.callback(response, null); // Pass success response
    }
  } catch (error) {
    // Dispatch failure action
    yield put(otpVerifyFailure(error.message));

    // Call callback function if provided
    if (typeof action.callback === "function") {
      action.callback(null, error); // Pass error response
    }
  }
}
function* ProOtpVerify(action) {
  try {
    const response = yield call(proPostVerify, action.payload);

    // Dispatch success action
    yield put(otpVerifySuccess(response));

    // Call callback function if provided
    if (typeof action.callback === "function") {
      action.callback(response, null); // Pass success response
    }
  } catch (error) {
    // Dispatch failure action
    yield put(otpVerifyFailure(error.message));

    // Call callback function if provided
    if (typeof action.callback === "function") {
      action.callback(null, error); // Pass error response
    }
  }
}

/**
 * Saga to handle user login.
 *
 * This generator function handles the `LOGIN_USER` action by calling the `postLogin` API
 * with the provided user credentials. On successful login, it stores the authenticated
 * user data in local storage and redirects the user to the home page.
 *
 * @param {Object} action - The dispatched `LOGIN_USER` action.
 * @param {Object} action.payload - The payload of the action.
 * @param {Object} action.payload.user - The user credentials for login.
 * @param {Function} action.payload.history - The function to navigate between routes.
 * @generator
 * @yields {void} - Performs side effects like API calls and state updates.
 * 
 * 
// /**
//  * Worker saga to handle professional user login
//  * @param {Object} action - Dispatched action with payload and callback.
//  */

/**
 * Saga to handle user login.
 *
 * This generator function handles the `LOGIN_USER` action by calling the `postLogin` API
 * with the provided user credentials. On successful login, it stores the authenticated
 * user data in local storage and redirects the user to the home page.
 *
 * @param {Object} action - The dispatched `LOGIN_USER` action.
 * @param {Object} action.payload - The payload of the action.
 * @param {Object} action.payload.user - The user credentials for login.
 * @param {Function} action.payload.history - The function to navigate between routes.
 * @generator
 * @yields {void} - Performs side effects like API calls and state updates.
//  */
/**
 * Watcher saga for user login
 */
function* OtpVerifySaga() {
  yield takeEvery(OTP_VERIFY, OtpVerify);
}
export default function* ProOtpVerifySaga() {
  yield takeEvery(PRO_OTP_VERIFY, ProOtpVerify);
}

// Export both sagas correctly
export { OtpVerifySaga };
