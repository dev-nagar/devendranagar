import { call, put, takeEvery } from "redux-saga/effects";
import {
  postProfessionalUserSignup,
  postRegister,
} from "@/Services/api_Helper";
import {
  REGISTER_USER,
  REGISTER_USER_SUCCESS,
  REGISTER_USER_FAILURE,
  REGISTER_PROFESSIONAL_USER,
} from "./actionType";
import {
  registerUserFailure,
  registerUserSuccess,
  signupFailure,
  registerProfessionalUserSuccess,
  registerProfessionalUserFailure,
} from "./action";

function* RegisterUser(action) {
  const { payload, callback } = action;

  try {
    // Ensure FormData is sent properly
    const response = yield call(postRegister, payload);
    localStorage.setItem("registeruser", JSON.stringify(response));
    localStorage.setItem("Authuserdetails", JSON.stringify(response));
    // Dispatch success action
    yield put(registerUserSuccess(response));

    // Invoke callback with the success response
    if (typeof callback === "function") callback(response, null);
  } catch (error) {

    // Dispatch failure action
    yield put(registerUserFailure(error));

    // Invoke callback with the error
    if (typeof callback === "function") callback(null, error);
  }
}

function* signupProfeissionalUser(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(postProfessionalUserSignup, payload?.data);

    yield put(registerProfessionalUserSuccess(response.data));

    // Invoke callback if provided
    if (callback) callback(response, null);
  } catch (error) {
    // Dispatch failure action
    yield put(registerProfessionalUserFailure(error));

    // Invoke callback if provided
    if (callback) callback(null, error);
  }
}

/**
 * Watcher saga for user registration
 */
function* RegisterUserSaga() {
  yield takeEvery(REGISTER_USER, RegisterUser);
}

function* watchSignupProfeissionalUser() {
  yield takeEvery(REGISTER_PROFESSIONAL_USER, signupProfeissionalUser);
}

// export default RegisterUserSaga;
export { RegisterUserSaga, watchSignupProfeissionalUser };
