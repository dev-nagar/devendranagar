import {
  GET_NOTIFICATION,
  GET_NOTIFICATION_SUCCESS,
  GET_NOTIFICATION_FAILURE,
  DELETE_NOTIFICATION_ID_REQUEST,
  DELETE_NOTIFICATION_REQUEST
} from "./actionType";

export const getNotification = (payload, callback) => ({
  type: GET_NOTIFICATION,
  payload,
  callback,
});

export const getNotificationSuccess = (data) => ({
  type: GET_NOTIFICATION_SUCCESS,
  payload: data,
});

export const getNotificationFailure = (error) => ({
  type: GET_NOTIFICATION_FAILURE,
  payload: error,
});

export const deleteNotificationIdRequest=(id, callback)=>({
  type:DELETE_NOTIFICATION_ID_REQUEST,
  id,
  callback

})
export const deleteNotificationRequest=(callback)=>({
  type:DELETE_NOTIFICATION_REQUEST,
  callback
})
