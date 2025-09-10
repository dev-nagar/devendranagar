import { call, put, takeEvery } from "redux-saga/effects";
import { postLogin, postProfessionalLogin } from "@/Services/api_Helper";
import {
  LOGIN_USER,
  LOGIN_USER_SUCCESS,
  LOGIN_USER_FAILURE,
  LOGIN_PROFESSIONAL_USER,
  LOGIN_PROFESSIONAL_USER_SUCCESS,
  LOGIN_PROFESSIONAL_USER_FAILURE,
} from "./actionType";
import { loginUser, loginUserSuccess, loginUserFailure } from "./action";
import { getUserProfileSuccess } from "../userProfile/action";
import { getUserProfile } from "@/Services/api_Helper";
/**
 * Worker saga to handle user login
 * @param {Object} action - Dispatched action with payload and callback.
 */
function* LoginUser(action) {
  const { payload, callback } = action;

  try {
    const response = yield call(postLogin, payload);

    if (response.statusCode === 200 && response.status  === true) {
      localStorage.setItem("Authuserdetails", JSON.stringify(response));
    }
   
    // Dispatch success action
    yield put(loginUserSuccess(response));

    // Call the callback with response data (success)
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put(
      loginUserFailure({
        message: error.message || "Something went wrong",
      })
    );

    // Call the callback with error (failure)
    if (callback) {
      callback(null, error.message || "Something went wrong");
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

function* LoginProfessionalUser(action) {
  const { payload, callback } = action;

  try {
    const response = yield call(postProfessionalLogin, payload);
    const { access_token, refresh_token, message } = response.data;

    localStorage.setItem("accessToken", access_token);
    localStorage.setItem("refreshToken", refresh_token);

    yield put({
      type: LOGIN_PROFESSIONAL_USER_SUCCESS,
      payload: {
        token: access_token,
        refreshToken: refresh_token,
        message: message,
      },
    });

    // Call the callback here instead of in the action
    if (callback) {
      callback(response.data, null);
    }
  } catch (error) {
    yield put({
      type: LOGIN_PROFESSIONAL_USER_FAILURE,
      payload: error.message || "Something went wrong",
    });

    if (callback) {
      action.callback(null, error.message || "Something went wrong");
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
//  */

/**
 * Watcher saga for user login
 */
function* LoginUserSaga() {
  yield takeEvery(LOGIN_USER, LoginUser);
}

/**
 * Watcher saga for professional user login
 */
function* LoginProfessionalUserSaga() {
  yield takeEvery(LOGIN_PROFESSIONAL_USER, LoginProfessionalUser); // Make sure the function name matches
}

// Export both sagas correctly
export { LoginUserSaga, LoginProfessionalUserSaga };
