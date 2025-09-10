import { call, put, takeEvery } from "redux-saga/effects";
import { postProfileResend } from "@/Services/api_Helper";
import {
  PROFILE_OTP_RESEND,
  PROFILE_OTP_RESEND_SUCCESS,
  PROFILE_OTP_RESEND_FAILURE,
} from "./actionType";
import { resendOtpSuccess, resendOtpFailure } from "./action";

/**
 * Worker saga to handle user login
 * @param {Object} action - Dispatched action with payload and callback.
 */

function* resendProfileOtp(action) {
  try {
    const response = yield call(postProfileResend, action.payload);

    // Dispatch success action
    yield put(resendOtpSuccess(response));

    // Call callback function if provided
    if (typeof action.callback === "function") {
      action.callback(response, null); // Pass success response
    }
  } catch (error) {
    // Dispatch failure action
    yield put(resendOtpFailure(error.message));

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
function* resendOtpVerifySaga() {
  yield takeEvery(PROFILE_OTP_RESEND, resendProfileOtp);
}

// Export both sagas correctly
export { resendOtpVerifySaga };
