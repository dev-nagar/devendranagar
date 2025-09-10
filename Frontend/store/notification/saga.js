import { call, put, takeEvery, takeLatest } from "redux-saga/effects";
import { RetriveNotification, deleteNotificationIdApi,deleteNotificationApi } from "@/Services/api_Helper";
import {
  GET_NOTIFICATION,
  GET_NOTIFICATION_SUCCESS,
  GET_NOTIFICATION_FAILURE,
  DELETE_NOTIFICATION_ID_REQUEST,
  DELETE_NOTIFICATION_REQUEST
} from "./actionType";
import { getNotification, getNotificationSuccess, getNotificationFailure } from "./action";
/**
 * Worker saga to handle user login
 * @param {Object} action - Dispatched action with payload and callback.
 */
function* getNotifySaga(action) {
  const { callback } = action;
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    const response = yield call(RetriveNotification, token);
    console.log("saga response ", response);
    yield put(getNotificationSuccess(response));
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put(
      getNotificationFailure({
        message: error.message || "Something went wrongsssss",
      })
    );

    if (callback) {
      callback(null, error.message || "Something went wrong");
    }
  }
}
function* deleteNotificationIdSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(deleteNotificationIdApi, action.id);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }

}
function* deleteNotificationSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(deleteNotificationApi, action.id);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }

  }

}

function* getNotificationSaga() {
  yield takeEvery(GET_NOTIFICATION, getNotifySaga);
  yield takeLatest(DELETE_NOTIFICATION_ID_REQUEST, deleteNotificationIdSaga);
  yield takeLatest(DELETE_NOTIFICATION_REQUEST, deleteNotificationSaga);
}

export { getNotificationSaga };