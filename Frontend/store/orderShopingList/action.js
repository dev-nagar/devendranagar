import {
  SHOPPING_ORDER,
  SHOPPING_ORDER_SUCCESS,
  SHOPPING_ORDER_FAILURE,
} from "./actionType";

export const shoppingOrder = (data = null, callback) => {
  return {
    type: SHOPPING_ORDER,
    payload: data,
    callback,
  };
};

export const shoppingOrderSuccess = (data) => ({
  type: SHOPPING_ORDER_SUCCESS,
  payload: data,
});

export const shoppingOrderFailure = (error) => ({
  type: SHOPPING_ORDER_FAILURE,
  payload: error,
});