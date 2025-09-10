import {
  GET_COMPANY_DETAIL,
  GET_COMPANY_DETAIL_SUCCESS,
  GET_COMPANY_DETAIL_FAILURE,
} from "./actionType";

// export const fetchCompanyDetail = (companyId) => {
//   return {
//     type: GET_COMPANY_DETAIL,
//     payload: { companyID: companyId },
//   };
// };

export const getCompanyDetailSuccess = (data) => ({
  type: GET_COMPANY_DETAIL_SUCCESS,
  payload: data,
});

export const getCompanyDetailFailure = (error) => ({
  type: GET_COMPANY_DETAIL_FAILURE,
  payload: error,
});


export const fetchCompanyDetail = (data, callback) => ({
  type: GET_COMPANY_DETAIL,
  payload: data,
  callback,
});