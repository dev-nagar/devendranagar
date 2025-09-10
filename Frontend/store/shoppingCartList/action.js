import {
  USER_SHOPPING_CART,
  SHOPPING_CART_SUCCESS,
  SHOPPING_CART_FAILURE,
} from "./actionType";

export const getUserShoppingCartData = (data, callback) => {
  return {
    type: USER_SHOPPING_CART,
    payload: data,
    callback,
  };
};

export const shoppingCartSuccess = (data) => ({
  type: SHOPPING_CART_SUCCESS,
  payload: data,
});

export const shoppingCartFailure = (error) => ({
  type: SHOPPING_CART_FAILURE,
  payload: error,
});