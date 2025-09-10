import {
  GET_PROMOCODE,
  GET_PROMOCODE_SUCCESS,
  GET_PROMOCODE_FAILURE,
  ADD_NOTE,
  ADD_NOTE_SUCCESS,
  ADD_NOTE_FAILURE,
} from "./actionType";

export const fetchPromoCode = (payload, callback) => {
  return {
    type: GET_PROMOCODE,
    payload,
    callback,
  };
};

export const getPromoCodeSuccess = (data) => ({
  type: GET_PROMOCODE_SUCCESS,
  payload: data,
});

export const getPromoCodeFailure = (error) => ({
  type: GET_PROMOCODE_FAILURE,
  payload: error,
});

export const addNote = (payload, callback) => {
  return {
    type: ADD_NOTE,
    payload,
    callback,
  };
};

export const addNoteSuccess = (data) => ({
  type: ADD_NOTE_SUCCESS,
  payload: data,
});

export const addNoteFailure = (error) => ({
  type: ADD_NOTE_FAILURE,
  payload: error,
});
