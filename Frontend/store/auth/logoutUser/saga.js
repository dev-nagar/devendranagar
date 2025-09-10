import { put, takeLatest, call } from "redux-saga/effects";
import { logoutUserSuccess, logoutUserFailure, logoutProfeissionalFailure, logoutProfeissionalSuccess } from "./action";
import {
  LOGOUT_USER,
  LOGOUT_USER_SUCCESS,
  LOGOUT_USER_FAILURE,
  LOGOUT_PROFESSIONAL_USER,
  DELETE_USER
} from "./actionType";
import { logoutUserProfile, logoutProfessionalProfile, deleteUserProfile } from "@/Services/api_Helper"; // API call function
import { toast } from "react-toastify";

function* logoutUserSaga(action) {
  try {

    const { callback } = action; // Extract payload and callback
    const response = yield call(logoutUserProfile);
    if (response.status === true && response.statusCode === 200) {
      yield put(logoutUserSuccess(response.message));
      localStorage.removeItem("Authuserdetails"); // Remove token on logout
      toast.success(response.message);

      if (callback) callback(response, null);
    } else {
      yield put(logoutUserFailure(response.message));
      toast.error(response.message);
      localStorage.removeItem("Authuserdetails");
      if (callback) callback(null, response.message);
    }
  } catch (error) {
    yield put(logoutUserFailure(error?.message || "Logout failed"));
    //toast.error("Logout failed!");
    localStorage.removeItem("Authuserdetails"); // Remove token on logout
    if (action.callback) action.callback(null, error?.message);
  }
}

function* logoutProfessionalSaga(action) {
  try {

    const { callback } = action; // Extract payload and callback
    const response = yield call(logoutProfessionalProfile);
    if (response?.status === true && response?.statusCode === 200) {
      yield put(logoutProfeissionalSuccess(response.message));
      // Remove token on logout
      localStorage.removeItem("Authuserdetails");
      localStorage.removeItem("access_token");
      localStorage.removeItem("selectedParsedCategories");
      localStorage.removeItem("selectedSubcategories");
      localStorage.removeItem("subscriptionTypeId");
      localStorage.removeItem("subscriptionType");
      localStorage.removeItem("planId");
      localStorage.removeItem("planPrice");
      toast.success(response.message);

      if (callback) callback(response, null);
    } else {
      yield put(logoutProfeissionalFailure(response.message));
      toast.error(response.message);
      // Remove token on logout
      localStorage.removeItem("Authuserdetails");
      localStorage.removeItem("access_token");
      localStorage.removeItem("selectedParsedCategories");
      localStorage.removeItem("selectedSubcategories");
      localStorage.removeItem("subscriptionTypeId");
      localStorage.removeItem("subscriptionType");
      localStorage.removeItem("planId");
      localStorage.removeItem("planPrice");
      if (callback) callback(null, response.message);
    }
  } catch (error) {
    yield put(logoutProfeissionalFailure(error?.message || "Logout failed"));
    //toast.error("Logout failed!");
    // Remove token on logout
    localStorage.removeItem("Authuserdetails");
    localStorage.removeItem("access_token");
    localStorage.removeItem("selectedParsedCategories");
    localStorage.removeItem("selectedSubcategories");
    localStorage.removeItem("subscriptionTypeId");
    localStorage.removeItem("subscriptionType");
    localStorage.removeItem("planId");
    localStorage.removeItem("planPrice");
    if (action.callback) action.callback(null, error?.message);
  }
}


function* deleteUserSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(deleteUserProfile, payload);
    if (response.status === true && response.statusCode === 200) {
      localStorage.removeItem("Authuserdetails");
      toast.success(response.message);
      if (callback) callback(response, null);
    } else {
      toast.error(response.message);
      localStorage.removeItem("Authuserdetails");
      if (callback) callback(null, response);
    }
  } catch (error) {
    toast.error("Something went wrong while deleting user");
    callback?.(null, error?.message || error);
  }
}
export function* watchLogoutUser() {
  yield takeLatest(LOGOUT_USER, logoutUserSaga);
  yield takeLatest(DELETE_USER, deleteUserSaga);
}
export function* watchLogoutProfessionalUser() {
  yield takeLatest(LOGOUT_PROFESSIONAL_USER, logoutProfessionalSaga);
}
