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

const initialState = {
  favoriteloading: false,
  loading: false,
  error: null,
  favoritesList: [],
  favoriteFolderList: {},
  favoriteSubFolderList: {},
  updateLoading: false,
  deleteLoading: false,
};

const favoritesLikeReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_FAVORITES_REQUEST:
      return {
        ...state,
        loading: true,
        error: false,
      };
    case GET_FAVORITES_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        favoritesList: action.payload,
      };

    case GET_FAVORITES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case GET_FAVORITE_FOLDER_REQUEST:
      return {
        ...state,
        favoriteloading: true,
        error: false,
      };

    case GET_FAVORITE_FOLDER_SUCCESS:
      return {
        ...state,
        favoriteloading: false,
        error: null,
        favoriteFolderList: action.payload,
      };

    case GET_FAVORITE_FOLDER_FAILURE:
      return {
        ...state,
        favoriteloading: false,
        error: action.payload,
      };

    case GET_SUB_FAVORITE_FOLDER_REQUEST:
      return {
        ...state,
        favoriteloading: true,
        error: false,
      };

    case GET_SUB_FAVORITE_FOLDER_SUCCESS:
      return {
        ...state,
        favoriteloading: false,
        error: null,
        favoriteSubFolderList: action.payload,
      };

    case GET_SUB_FAVORITE_FOLDER_FAILURE:
      return {
        ...state,
        favoriteloading: false,
        error: action.payload,
      };

    case UPDATE_FAVORITE_FOLDER:
      return {
        ...state,
        updateLoading: true,
        error: null,
      };

    case UPDATE_FAVORITE_FOLDER_SUCCESS:
      return {
        ...state,
        updateLoading: false,
        error: null,
        favoriteFolderList: {
          ...state.favoriteFolderList,
          ...action.payload,
        },
      };

    case UPDATE_FAVORITE_FOLDER_FAILURE:
      return {
        ...state,
        updateLoading: false,
        error: action.payload,
      };

    case DELETE_FAVORITE_FOLDER:
      return {
        ...state,
        deleteLoading: true,
        error: null,
      };

    case DELETE_FAVORITE_FOLDER_SUCCESS:
      return {
        ...state,
        deleteLoading: false,
        error: null,
        favoriteFolderList: {
          ...state.favoriteFolderList,
          ...action.payload,
        },
      };

    case DELETE_FAVORITE_FOLDER_FAILURE:
      return {
        ...state,
        deleteLoading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export { favoritesLikeReducer };
