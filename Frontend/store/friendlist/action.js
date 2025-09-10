import {
  FETCH_FRIENDLIST,
  GET_FRIENDLIST_SUCCESS,
  GET_FRIENDLIST_FAILURE,
} from "./actionType";

export const fetchfriendlist = () => {
  return {
    type: FETCH_FRIENDLIST,
  };
};

export const getFriendlistSuccess = (data) => ({
  type: GET_FRIENDLIST_SUCCESS,
  payload: data,
});

export const getFriendlistFailure = (error) => ({
  type: GET_FRIENDLIST_FAILURE,
  payload: error,
});
