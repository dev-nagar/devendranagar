import {
  GET_TERMS_REQUEST,
  GET_TERMS_SUCCESS,
  GET_TERMS_FAILURE,
} from "./actionType";

export const getTermsRequest = () => ({ type: GET_TERMS_REQUEST });
export const getTermsSuccess = (payload) => ({ type: GET_TERMS_SUCCESS, payload });
export const getTermsFailure = (error) => ({ type: GET_TERMS_FAILURE, payload: error });