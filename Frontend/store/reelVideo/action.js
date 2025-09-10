import {
  FETCH_REELS_REQUEST,
  FETCH_REELS_SUCCESS,
  FETCH_REELS_FAILURE,
  POST_LOCATION_REQUEST,
  GET_SINGLE_REEL
} from "./actionType";

export const fetchReelsRequest = (data) => {
  return {
    type: FETCH_REELS_REQUEST,
    payload: data,
  };
};

export const fetchReelsSuccess = (data) => ({
  type: FETCH_REELS_SUCCESS,
  payload: data,
});

export const fetchReelsFailure = (error) => ({
  type: FETCH_REELS_FAILURE,
  payload: error,
});

export const postLocationRequest = (payload, callback) => ({
  type: POST_LOCATION_REQUEST,
  payload,
  callback
})

export const getSingleReel = (data, callback) => ({
  type: GET_SINGLE_REEL,
  data,
  callback,
});
