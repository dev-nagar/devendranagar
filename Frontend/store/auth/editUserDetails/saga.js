import { call, put, takeLatest } from "redux-saga/effects";
import {
  EDIT_USER_PROFILE,
  EDIT_PROFILE_SUCCESS,
  EDIT_PROFILE_FAILURE,
} from "./actionType";
import { editUserProfileSuccess, editUserProfileFailure } from "./action";
import { updateUserProfile } from "@/Services/api_Helper"; // API call function

function* editUserProfileSaga(action) {
  try {
    const { payload, callback } = action; // Extract payload and callback
    const response = yield call(updateUserProfile, payload);

    yield put(editUserProfileSuccess(response));

    if (callback) callback(response, null);
  } catch (error) {
    yield put(editUserProfileFailure(error || "Failed to update profile"));

    if (action.callback) action.callback(null, error);
  }
}

export function* watchEditUserProfile() {
  yield takeLatest(EDIT_USER_PROFILE, editUserProfileSaga);
}
