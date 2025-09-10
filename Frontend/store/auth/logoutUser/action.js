import {
  LOGOUT_USER,
  LOGOUT_USER_SUCCESS,
  LOGOUT_USER_FAILURE,
  LOGOUT_PROFESSIONAL_USER,
  LOGOUT_PROFESSIONAL_SUCCESS,
  LOGOUT_PROFESSIONAL_FAILURE,
  DELETE_USER,
} from "./actionType";

export const logoutUser = (callback) => ({
  type: LOGOUT_USER,
  callback,
});

export const logoutUserSuccess = (message) => ({
  type: LOGOUT_USER_SUCCESS,
  payload: message,
});

export const logoutUserFailure = (error) => ({
  type: LOGOUT_USER_FAILURE,
  payload: error,
});
export const logoutProfeissionalUser = (callback) => ({
  type: LOGOUT_PROFESSIONAL_USER,
  callback,
});
export const logoutProfeissionalSuccess = (message) => ({
  type: LOGOUT_PROFESSIONAL_SUCCESS,
  payload: message,
});

export const logoutProfeissionalFailure = (error) => ({
  type: LOGOUT_PROFESSIONAL_FAILURE,
  payload: error,
});

export const deleteUser = (data, callback) => ({
  type: DELETE_USER,
  payload: data,
  callback,
});