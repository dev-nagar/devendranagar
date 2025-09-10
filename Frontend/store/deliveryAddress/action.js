import { DataArraySharp } from "@mui/icons-material";
import {
  GET_DELIVERY_ADDRESS,
  GET_DELIVERY_ADDRESS_SUCCESS,
  GET_DELIVERY_ADDRESS_FAILURE,
  POST_DELIVERY_ADDRESS,
  POST_DELIVERY_ADDRESS_SUCCESS,
  POST_DELIVERY_ADDRESS_FAILURE,
  UPDATE_DELIVERY_ADDRESS_REQUEST,
  DELETE_DELIVERY_ADDRESS_REQUEST
} from "./actionType";

export const fetchDeliveryAddress = (payload, callback) => {
  return {
    type: GET_DELIVERY_ADDRESS,
    payload,
    callback,
  };
};

export const fetchDeliveryAddressSuccess = (data) => ({
  type: GET_DELIVERY_ADDRESS_SUCCESS,
  payload: data,
});

export const fetchDeliveryAddressFailure = (error) => ({
  type: GET_DELIVERY_ADDRESS_FAILURE,
  payload: error,
});

export const postDeliveryAddress = (payload, callback) => {
  return {
    type: POST_DELIVERY_ADDRESS,
    payload,
    callback,
  };
};

export const postDeliveryAddressSuccess = (data) => ({
  type: POST_DELIVERY_ADDRESS_SUCCESS,
  payload: data,
});

export const postDeliveryAddressFailure = (error) => ({
  type: POST_DELIVERY_ADDRESS_FAILURE,
  payload: error,
});



export const updateDeleveryAddress=(currentId,payload,callback)=>({
  type:UPDATE_DELIVERY_ADDRESS_REQUEST,
   currentId,
   payload,
  callback

})

export const deleteDeliveryAddressRequest=(id,callback)=>({
  type:DELETE_DELIVERY_ADDRESS_REQUEST,
  id,
  callback,

})