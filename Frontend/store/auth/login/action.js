import {
  LOGIN_USER,
  LOGIN_USER_SUCCESS,
  LOGIN_USER_FAILURE,
  LOGIN_PROFESSIONAL_USER,
  LOGIN_PROFESSIONAL_USER_SUCCESS,
  LOGIN_PROFESSIONAL_USER_FAILURE,
} from "./actionType";

export const loginUser = (payload, callback) => ({
  type: LOGIN_USER,
  payload,
  callback,
});

export const loginUserSuccess = (data) => ({
  type: LOGIN_USER_SUCCESS,
  payload: data,
});

export const loginUserFailure = (error) => ({
  type: LOGIN_USER_FAILURE,
  payload: error,
});

export const loginProfessionalUser = (payload, callback) => {
  return {
    type: LOGIN_PROFESSIONAL_USER,
    payload,
    callback,
  };
};

export const loginProfessionalUserSuccess = (data) => ({
  type: LOGIN_PROFESSIONAL_USER_SUCCESS,
  payload: data,
});

export const loginProfessionalUserFailure = (error) => ({
  type: LOGIN_PROFESSIONAL_USER_FAILURE,
  payload: error,
});
