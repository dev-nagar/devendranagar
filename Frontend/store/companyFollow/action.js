import {
  COMPANY_FOLLOW,
  COMPANY_FOLLOW_SUCCESS,
  COMPANY_FOLLOW_FAILURE,
} from "./actionType";

export const companyFollow = (payload, callback) => ({
  type: COMPANY_FOLLOW,
  payload,
  callback,
});

export const companyFollowSuccess = (data) => ({
  type: COMPANY_FOLLOW_SUCCESS,
  payload: data,
});

export const companyFollowFailure = (error) => ({
  type: COMPANY_FOLLOW_FAILURE,
  payload: error,
});
