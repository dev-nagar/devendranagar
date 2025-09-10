import {
  FETCH_FEATURES,
  GET_FEATURES_SUCCESS,
  GET_FEATURES_FAILURE,
} from "./actionType";

const initialState = {
  features: [],
  loading: false,
  error: null,
};

/**
 * Reducer to manage the friend list state.
 *
 * @param {Object} state - The current state of the friend list.
 * @param {Object} action - The dispatched action.
 * @returns {Object} - The updated state of the friend list.
 */
const featureReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_FEATURES:
      return { ...state, loading: true, error: null };
    case GET_FEATURES_SUCCESS:
      return {
        ...state,
        loading: false,
        features: action.payload,
      };
    case GET_FEATURES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default featureReducer;