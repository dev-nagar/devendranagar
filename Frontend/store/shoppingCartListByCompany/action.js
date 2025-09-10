import {
  USER_SHOPPING_CART_BY_COMPANY,
  SHOPPING_CART_BY_COMPANY_SUCCESS,
  SHOPPING_CART_BY_COMPANY_FAILURE,ONSITE_BOOKING_OPTION
} from "./actionType";

export const getUserCartDataByCompany = (data, callback) => {
  
  return {
    type: USER_SHOPPING_CART_BY_COMPANY,
    payload: data,
    callback,
  };
};

export const getUserCartDataByCompanySuccess = (data) => ({
  type: SHOPPING_CART_BY_COMPANY_SUCCESS,
  payload: data,
});

export const getUserCartDataByCompanyFailure = (error) => ({
  type: SHOPPING_CART_BY_COMPANY_FAILURE,
  payload: error,
});

export const onsiteBookingOptions = (data,callback) => {
  return {
    type: ONSITE_BOOKING_OPTION,
    payload: data,
    callback
  };
};