import { call, put, takeLatest } from "redux-saga/effects";
import { FOLDER_SELECT_REQUEST } from "./actionType";
import { folderSelectSuccess, folderSelectFailed } from "./action";
import { selectFolderAPI } from "../../Services/api_Helper";
function* handleSelectFolder(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(selectFolderAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

export function* watchSelectFolder() {
  yield takeLatest(FOLDER_SELECT_REQUEST, handleSelectFolder);
}
