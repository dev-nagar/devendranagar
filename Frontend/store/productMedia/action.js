import {
  FETCH_PRODUCT_MEDIA,
  GET_PRODUCT_MEDIA_SUCCESS,
  GET_PRODUCT_MEDIA_FAILURE,
} from "./actionType";

// export const fetchProductMedia = (companyId) => {
//   return {
//     type: FETCH_PRODUCT_MEDIA,
//     payload: { companyID: companyId },
//   };
// };

export const getProductMediaSuccess = (data) => ({
  type: GET_PRODUCT_MEDIA_SUCCESS,
  payload: data,
});

export const getProductMediaFailure = (error) => ({
  type: GET_PRODUCT_MEDIA_FAILURE,
  payload: error,
});


export const fetchProductMedia = (data, callback) => ({
  type: FETCH_PRODUCT_MEDIA,
  payload: data,
  callback,
});