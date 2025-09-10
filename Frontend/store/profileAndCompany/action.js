import {

  ADD_REPORT_PRO_USER,
  ADD_BLOCK_PRO_USER,
  ADD_CLEARALL_PRO_USER,
  ADD_CHATAPP_UPLOAD_MEDIA_PRO_USER
} from "./actionType";


// Report/Block/Clear
export const addProUserReport = (payload, callback) => ({
  type: ADD_REPORT_PRO_USER,
  payload,
  callback,
});

export const addProUserBlock = (payload, callback) => ({
  type: ADD_BLOCK_PRO_USER,
  payload,
  callback,
});

export const addProUserClearall = (payload, callback) => ({
  type: ADD_CLEARALL_PRO_USER,
  payload,
  callback,
});

// upload image
export const addProUserUploadImage = (data, callback) => ({
  type: ADD_CHATAPP_UPLOAD_MEDIA_PRO_USER,
  payload: data,
  callback,
});