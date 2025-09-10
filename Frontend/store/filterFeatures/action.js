import {
  FETCH_FEATURES,
  GET_FEATURES_SUCCESS,
  GET_FEATURES_FAILURE,
} from "./actionType";

export const fetchfeatures = () => {
  return {
    type: FETCH_FEATURES,
  };
};

export const getFeatureSuccess = (data) => ({
  type: GET_FEATURES_SUCCESS,
  payload: data,
});

export const getFeatureFailure = (error) => ({
  type: GET_FEATURES_FAILURE,
  payload: error,
});
