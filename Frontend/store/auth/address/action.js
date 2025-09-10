import {
  GET_ADDRESS_BY_COORDS_REQUEST,
  GET_ADDRESS_BY_COORDS_SUCCESS,
  GET_ADDRESS_BY_COORDS_FAILURE,
} from "./actionType";

export const getAddressByCoordsRequest = (latitude, longitude) => ({
  type: GET_ADDRESS_BY_COORDS_REQUEST,
  payload: { latitude, longitude },
});

export const getAddressByCoordsSuccess = (addresses) => ({
  type: GET_ADDRESS_BY_COORDS_SUCCESS,
  payload: addresses,
});

export const getAddressByCoordsFailure = (error) => ({
  type: GET_ADDRESS_BY_COORDS_FAILURE,
  payload: error,
});
