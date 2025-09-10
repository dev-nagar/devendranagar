import {
  EDIT_USER_PROFILE,
  EDIT_PROFILE_SUCCESS,
  EDIT_PROFILE_FAILURE,
} from "./actionType";

export const editUserProfile = (FormData, callback) => ({
  type: EDIT_USER_PROFILE,
  payload: FormData,
  callback,
});

export const editUserProfileSuccess = (data) => ({
  type: EDIT_PROFILE_SUCCESS,
  payload: data,
});

export const editUserProfileFailure = (error) => ({
  type: EDIT_PROFILE_FAILURE,
  payload: error,
});
