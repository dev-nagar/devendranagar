import {
  ADD_CART,
  ADD_CART_SUCCESS,
  ADD_CART_FAILURE,
} from "./actionType";

export const addCart = (payload, callback) => ({
  type: ADD_CART,
  payload,
  callback,
});

export const addCartSuccess = (data) => ({
  type: ADD_CART_SUCCESS,
  payload: data,
});

export const addCartFailure = (error) => ({
  type: ADD_CART_FAILURE,
  payload: error,
});
