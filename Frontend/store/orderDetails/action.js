import {
  USER_ORDER_DETAILS,
  USER_ORDER_DETAILS_SUCCESS,
  USER_ORDER_DETAILS_FAILURE,
  SINGLE_USER_ORDER_DETAILS,
  SINGLE_USER_ORDER_DETAILS_SUCCESS,
  SINGLE_USER_ORDER_DETAILS_FAILURE,
  CREATE_USER_TICKET_MANAGEMENT,
  TRACK_ORDER_DETAILS,
  ORDER_CANCEL_REQUEST,
  GET_CANCEL_REASON_REQUEST,
  PRODUCT_RATING_REQUEST,
  COMPANY_RATING_REQUEST,
  REASON_REFUND_REQUEST,
  RETURN_REQUEST,
  MEDIA_URL_REQUEST,
} from "./actionType";

export const getUserOrderDetails = (data, callback) => {

  return {
    type: USER_ORDER_DETAILS,
    payload: data,
    callback,
  };
};

export const getUserOrderDetailsSuccess = (data) => ({
  type: USER_ORDER_DETAILS_SUCCESS,
  payload: data,
});

export const getUserOrderDetailsFailure = (error) => ({
  type: USER_ORDER_DETAILS_FAILURE,
  payload: error,
});

// Single Order Details
export const getUserSingleOrderDetails = (data, callback) => {
  return {
    type: SINGLE_USER_ORDER_DETAILS,
    payload: data,
    callback,
  };
};

export const getUserSingleOrderDetailsSuccess = (data) => {
  return {
    type: SINGLE_USER_ORDER_DETAILS_SUCCESS,
    payload: data,
  };
};

export const getUserSingleOrderDetailsFailure = (error) => {
  return {
    type: SINGLE_USER_ORDER_DETAILS_FAILURE,
    payload: error,
  };
};

export const addUserTicketManagement = (data, callback) => ({
  type: CREATE_USER_TICKET_MANAGEMENT,
  payload: data,
  callback,
});



//trak order
export const getTrackOrderDetails = (order_id, callback) => {
  return {
    type: TRACK_ORDER_DETAILS,
    payload: order_id,
    callback,
  };
};

//Order Cancel
export const orderCancelRequest = (order_id, payload, callback) => ({
  type: ORDER_CANCEL_REQUEST,
  order_id,
  payload,
  callback

})
export const getCancellationReason = (order_id, callback) => ({
  type: GET_CANCEL_REASON_REQUEST,
  order_id,
  callback,

})
export const productRatingRequest = (payload, callback) => ({
  type: PRODUCT_RATING_REQUEST,
  payload,
  callback
})
export const companyRatingRequest = (payload, callback) => ({
  type: COMPANY_RATING_REQUEST,
  payload,
  callback
})
export const reasonRefundRequest = (callback) => ({
  type: REASON_REFUND_REQUEST,
  callback
})
export const submitReturnRequest = (formData,callback)=>({
  type : RETURN_REQUEST,
  formData,
  callback
})
export const mediaUrlRequest=(formData,callback)=>({
  type : MEDIA_URL_REQUEST,
  formData,
  callback
})
