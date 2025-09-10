import {
  FOLDER_SELECT_REQUEST,
  FOLDER_SELECT_SUCCESS,
  FOLDER_SELECT_FAILURE,
} from "./actionType";

export const folderSelectRequest = (payload, callback) => ({
  type: FOLDER_SELECT_REQUEST,
  payload,
  callback,
});

export const folderSelectSuccess = (response) => ({
  type: FOLDER_SELECT_SUCCESS,
  payload: response,
});

export const folderSelectFailed = (error) => ({
  type: FOLDER_SELECT_FAILURE,
  payload: error,
});
