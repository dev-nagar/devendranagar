import {
  GET_PRODUCT_PURCHASE_REQUEST,
  GET_PRODUCT_PURCHASE_SUCCESS,
  GET_PRODUCT_PURCHASE_FAILURE,
  ADD_CARD_PRODUCT_REQUEST,
  ADD_CARD_PRODUCT_SUCCESS,
  ADD_CARD_PRODUCT_FAILURE
} from "./actionType";

export const fetchProductPurchaseData = (payload) => {
  return {
    type: GET_PRODUCT_PURCHASE_REQUEST,
    payload,
  };
};

export const fetchProductPurchaseSuccess = (data) => ({
  type: GET_PRODUCT_PURCHASE_SUCCESS,
  payload: data,
});

export const fetchProductPurchaseFailure = (error) => ({
  type: GET_PRODUCT_PURCHASE_FAILURE,
  payload: error,
});
export const addCardData = (payload,callback) => {
  return {
    type: ADD_CARD_PRODUCT_REQUEST,
    payload,
    callback
  };
};



