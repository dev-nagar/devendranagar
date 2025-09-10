import {
  FETCH_PRODUCT_SERVICES,
  GET_PRODUCT_SERVICES_SUCCESS,
  GET_PRODUCT_SERVICES_FAILURE,
  FETCH_PRODUCT_SERVICES_FOOD,
} from "./actionType";

// export const fetchProductService = (companyId, servicePayload) => {
//   return {
//     type: FETCH_PRODUCT_SERVICES,
//     payload: { companyID: companyId, servicePayload },
//   };
// };

export const getProductServiceSuccess = (data) => ({
  type: GET_PRODUCT_SERVICES_SUCCESS,
  payload: data,
});

export const getProductServiceFailure = (error) => ({
  type: GET_PRODUCT_SERVICES_FAILURE,
  payload: error,
});

export const fetchProductService = (data, callback) => ({
  type: FETCH_PRODUCT_SERVICES,
  payload: data,
  callback,
});
export const fetchProductServiceFood = (data, callback) => ({
  type: FETCH_PRODUCT_SERVICES_FOOD,
  payload: data,
  callback,
});