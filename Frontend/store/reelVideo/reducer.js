// reels/reelsReducer.js
import {
  FETCH_REELS_REQUEST,
  FETCH_REELS_SUCCESS,
  FETCH_REELS_FAILURE,
  POST_LOCATION_REQUEST,
  POST_LOCATION_SUCCESS,
  POST_LOCATION_FAILURE,
  GET_SINGLE_REEL
} from "./actionType";

const initialState = {
  reels: [],
  loading: false,
  error: null,
  locationData: []
};

const reelsReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_REELS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_REELS_SUCCESS:
      return { ...state, reels: action.payload, loading: false };
    case FETCH_REELS_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case POST_LOCATION_REQUEST:
      return { ...state, loading: true, error: null };
    case POST_LOCATION_SUCCESS:
      return { ...state, locationData: action.payload, loading: false };
    case POST_LOCATION_FAILURE:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

const getSingleReelReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_SINGLE_REEL:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

export { reelsReducer, getSingleReelReducer };
