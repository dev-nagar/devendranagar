import {
  GET_CRUISE_ROOM,
  GET_CRUISE_ROOM_SUCCESS,
  GET_CRUISE_ROOM_FAILURE,
} from "./actionType";

export const fetcCruiseRoom = (payload) => {
  return {
    type: GET_CRUISE_ROOM,
    payload,
  };
};

export const fetcCruiseRoomSuccess = (data) => ({
  type: GET_CRUISE_ROOM_SUCCESS,
  payload: data,
});

export const fetcCruiseRoomFailure = (error) => ({
  type: GET_CRUISE_ROOM_FAILURE,
  payload: error,
});
