import {
  FETCH_EVENT,
  GET_EVENT_SUCCESS,
  GET_EVENT_FAILURE,
} from "./actionType";

// export const fetcheEvent = (companyId) => {
//   return {
//     type: FETCH_EVENT,
//     payload: { companyID: companyId },
//   };
// };

export const getEventSuccess = (data) => ({
  type: GET_EVENT_SUCCESS,
  payload: data,
});

export const getEventFailure = (error) => ({
  type: GET_EVENT_FAILURE,
  payload: error,
});

export const fetcheEvent = (data, callback) => ({
  type: FETCH_EVENT,
  payload: data,
  callback,
});