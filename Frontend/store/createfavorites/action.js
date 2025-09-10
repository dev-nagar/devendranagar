import { CREATE_FOLDER_REQUEST, CREATE_FOLDER_SUCCESS, CREATE_FOLDER_FAILURE } from "./actionType";

export const createFolderRequest = (folderName, callback) => ({
    type: CREATE_FOLDER_REQUEST,
    payload: { folderName },
    callback
})

export const createFolderSuccess = (data) => ({
    type: CREATE_FOLDER_SUCCESS,
    payload: data,
})

export const createFolderFailed = (error) => ({
    type: CREATE_FOLDER_FAILURE,
    payload: error,
})