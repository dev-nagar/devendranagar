import {
  FETCH_FEEDBACK,
  GET_FEEDBACK_SUCCESS,
  GET_FEEDBACK_FAILURE,
} from "./actionType";

// export const fetchFeedback = (companyId) => {
//   return {
//     type: FETCH_FEEDBACK,
//     payload: { companyID: companyId },
//   };
// };

export const getFeedbackSuccess = (data) => ({
  type: GET_FEEDBACK_SUCCESS,
  payload: data,
});

export const getFeedbackFailure = (error) => ({
  type: GET_FEEDBACK_FAILURE,
  payload: error,
});

export const fetchFeedback = (data, callback) => ({
  type: FETCH_FEEDBACK,
  payload: data,
  callback,
});