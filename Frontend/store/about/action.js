import {
  FETCH_ABOUT,
  GET_ABOUT_SUCCESS,
  GET_ABOUT_FAILURE,
} from "./actionType";

// export const fetchAbout = (companyId) => {
//   return {
//     type: FETCH_ABOUT,
//     payload: { companyID: companyId },
//   };
// };

export const getAboutSuccess = (data) => ({
  type: GET_ABOUT_SUCCESS,
  payload: data,
});

export const getAboutFailure = (error) => ({
  type: GET_ABOUT_FAILURE,
  payload: error,
});

export const fetchAbout = (data, callback) => ({
  type: FETCH_ABOUT,
  payload: data,
  callback,
});