import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_FAVORITES_REQUEST,
  GET_FAVORITE_FOLDER_REQUEST,
  GET_SUB_FAVORITE_FOLDER_REQUEST,
  UPDATE_FAVORITE_FOLDER,
  DELETE_FAVORITE_FOLDER,
} from "./actionType";

import {
  getFavoritesSuccess,
  getFavoritesFailed,
  getFavoriteFolderSuccess,
  getFavoriteFolderFailed,
  getSubFavoriteFolderSuccess,
  getSubFavoriteFolderFailed,
  updateFavoriteFolderSuccess,
  updateFavoriteFolderFailure,
  deleteFavoriteFolderSuccess,
  deleteFavoriteFolderFailure,
} from "./action";
import {
  getFavorites,
  getFavoriteFolderApi,
  getSubFavoriteFolderApi,
  updateFavoriteFolder,
  deleteFvoriteFolder,
} from "../../Services/api_Helper";

function* handleGetFavorites() {
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;

    if (!token) {
      throw new Error("Authentication details missing.");
    }

    const response = yield call(getFavorites, token);

    yield put(getFavoritesSuccess(response.data));
  } catch (error) {
    // yield put(getFavoritesFailed(error.message))
    yield put(
      getFavoritesFailed(
        error.response?.data?.message || error.message || "Something went wrong"
      )
    );
  }
}

// saga.js
function* handleGetFavoriteFolder(action) {
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;

    if (!token) {
      throw new Error("Authentication details missing.");
    }

    // Pass folderId from action
    const response = yield call(getFavoriteFolderApi, token, action.folderId);

    yield put(getFavoriteFolderSuccess(response.data));
  } catch (error) {
    yield put(
      getFavoriteFolderFailed(
        error.response?.data?.message || error.message || "Something went wrong"
      )
    );
  }
}

function* handleGetSubFavoriteFolder(action) {
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;

    if (!token) {
      throw new Error("Authentication details missing.");
    }

    // Validate that folderId exists and is not undefined
    if (!action.folderId || action.folderId === "undefined") {
      throw new Error("Folder ID is missing or invalid.");
    }

    const contentType =
      action.contentType === "product"
        ? "Product/Service"
        : action.contentType || "reel";

    console.log(
      "Saga: Making API call with folderId:",
      action.folderId,
      "contentType:",
      contentType
    );

    const response = yield call(
      getSubFavoriteFolderApi,
      token,
      action.folderId,
      contentType
    );

    yield put(getSubFavoriteFolderSuccess(response.data));
  } catch (error) {
    console.error("Saga error:", error);
    yield put(
      getSubFavoriteFolderFailed(
        error.response?.data?.message || error.message || "Something went wrong"
      )
    );
  }
}

function* handleUpdateFavoriteFolder(action) {
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;

    if (!token) {
      throw new Error("Authentication details missing.");
    }

    const response = yield call(
      updateFavoriteFolder,
      action.payload.folder_id,
      { name: action.payload.name },
      token
    );

    yield put(updateFavoriteFolderSuccess(response.data));

    if (action.callback) {
      action.callback(null, response.data);
    }
  } catch (error) {
    const errMsg =
      error.response?.data?.message || error.message || "Something went wrong";

    yield put(updateFavoriteFolderFailure(errMsg));

    if (action.callback) {
      action.callback(errMsg, null);
    }
  }
}

function* handleDeleteFavoriteFolder(action) {
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;

    if (!token) {
      throw new Error("Authentication details missing.");
    }

    if (!action.folderId) {
      throw new Error("Folder ID is required for deletion.");
    }

    console.log("Saga: Deleting folder with ID:", action.folderId);

    const response = yield call(deleteFvoriteFolder, action.folderId);

    yield put(deleteFavoriteFolderSuccess(response.data));

    // Call the callback function if provided
    if (action.callback) {
      action.callback(null, response.data);
    }
  } catch (error) {
    console.error("Delete Saga error:", error);
    const errMsg =
      error.response?.data?.message || error.message || "Something went wrong";

    yield put(deleteFavoriteFolderFailure(errMsg));

    // Call the callback function with error if provided
    if (action.callback) {
      action.callback(errMsg, null);
    }
  }
}

export function* watchGetFavorites() {
  yield takeLatest(GET_FAVORITES_REQUEST, handleGetFavorites);
  yield takeLatest(GET_FAVORITE_FOLDER_REQUEST, handleGetFavoriteFolder);
  yield takeLatest(GET_SUB_FAVORITE_FOLDER_REQUEST, handleGetSubFavoriteFolder);
  yield takeLatest(UPDATE_FAVORITE_FOLDER, handleUpdateFavoriteFolder);
  yield takeLatest(DELETE_FAVORITE_FOLDER, handleDeleteFavoriteFolder);
}
