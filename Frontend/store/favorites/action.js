import {
  GET_FAVORITES_REQUEST,
  GET_FAVORITES_SUCCESS,
  GET_FAVORITES_FAILURE,
  GET_FAVORITE_FOLDER_REQUEST,
  GET_FAVORITE_FOLDER_SUCCESS,
  GET_FAVORITE_FOLDER_FAILURE,
  GET_SUB_FAVORITE_FOLDER_REQUEST,
  GET_SUB_FAVORITE_FOLDER_SUCCESS,
  GET_SUB_FAVORITE_FOLDER_FAILURE,
  UPDATE_FAVORITE_FOLDER,
  UPDATE_FAVORITE_FOLDER_SUCCESS,
  UPDATE_FAVORITE_FOLDER_FAILURE,
  DELETE_FAVORITE_FOLDER,
  DELETE_FAVORITE_FOLDER_SUCCESS,
  DELETE_FAVORITE_FOLDER_FAILURE
} from "./actionType";

export const getFavoritesRequest = () => ({
  type: GET_FAVORITES_REQUEST,
});

export const getFavoritesSuccess = (data) => ({
  type: GET_FAVORITES_SUCCESS,
  payload: data,
});

export const getFavoritesFailed = (error) => ({
  type: GET_FAVORITES_FAILURE,
  payload: error,
});

export const getFavoriteFolderRequest = (folderId) => {
  return {
    type: GET_FAVORITE_FOLDER_REQUEST,
    folderId
  };
};

export const getFavoriteFolderSuccess = (data) => ({
  type: GET_FAVORITE_FOLDER_SUCCESS,
  payload: data,
});

export const getFavoriteFolderFailed = (error) => ({
  type: GET_FAVORITE_FOLDER_FAILURE,
  payload: error,
});

export const getSubFavoriteFolderRequest = (folderId, contentType) => {
  return {
    type: GET_SUB_FAVORITE_FOLDER_REQUEST,
    folderId,
    contentType
  };
};

export const getSubFavoriteFolderSuccess = (data) => ({
  type: GET_SUB_FAVORITE_FOLDER_SUCCESS,
  payload: data,
});

export const getSubFavoriteFolderFailed = (error) => ({
  type: GET_SUB_FAVORITE_FOLDER_FAILURE,
  payload: error,
});

export const updateFavoriteFolder = (payload, callback) => ({
  type: UPDATE_FAVORITE_FOLDER,
  payload,
  callback,
});

export const updateFavoriteFolderSuccess = (data) => ({
  type: UPDATE_FAVORITE_FOLDER_SUCCESS,
  payload: data,
});

export const updateFavoriteFolderFailure = (error) => ({
  type: UPDATE_FAVORITE_FOLDER_FAILURE,
  payload: error,
});

export const deleteFavoriteFolder = (folderId, callback) => ({
  type: DELETE_FAVORITE_FOLDER,
  folderId,
  callback,
});

export const deleteFavoriteFolderSuccess = (data) => ({
  type: DELETE_FAVORITE_FOLDER_SUCCESS,
  payload: data,
});

export const deleteFavoriteFolderFailure = (error) => ({
  type: DELETE_FAVORITE_FOLDER_FAILURE,
  payload: error,
});