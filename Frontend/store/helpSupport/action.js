import {
  GET_HELP_SUPPORT,
  GET_HELP_SUPPORT_SUCCESS,
  GET_HELP_SUPPORT_FAILURE,
} from "./actionType";

export const getHelpSupport = (payload, callback) => ({
  type: GET_HELP_SUPPORT,
  payload,
  callback,
});

export const getHelpSupportSuccess = (data) => ({
  type: GET_HELP_SUPPORT_SUCCESS,
  payload: data,
});

export const getHelpSupportFailure = (error) => ({
  type: GET_HELP_SUPPORT_FAILURE,
  payload: error,
});
