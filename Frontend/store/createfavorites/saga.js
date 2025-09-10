import { call, put, takeLatest } from "redux-saga/effects";
import { CREATE_FOLDER_REQUEST } from "./actionType";

import { createFolderSuccess,createFolderFailed } from "./action";
import {createFolder} from "../../Services/api_Helper";


function* handleCreateFolder(action){
    const {payload,callback} = action
    try{
        const response = yield call(createFolder,payload?.folderName);
        yield put(createFolderSuccess(response))
   if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put(createFolderFailed(error.message || "Something went wrong"));

    // Call the callback with error if it exists
    if (callback) {
      callback(null, error);
    }
  }

    // }catch(error){
    //     yield put(createFolderFailed(error.message || "Something went wrong"))

    // }
}

export function* watchCreateFolder(){
    yield takeLatest(CREATE_FOLDER_REQUEST,handleCreateFolder);

}



