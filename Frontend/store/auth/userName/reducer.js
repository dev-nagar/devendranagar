// reducer.js
import {
  CHECK_USERNAME_REQUEST,
  CHECK_USERNAME_SUCCESS,
  CHECK_USERNAME_FAILURE,
} from "./actionType";

const initialState = {
  isAvailable: null,
  response: null,
  loading: false,
  error: null,
};

const userNameReducer = (state = initialState, action) => {
  switch (action.type) {
    case CHECK_USERNAME_REQUEST:
      return { ...state, loading: true, response: null, error: null };
    case CHECK_USERNAME_SUCCESS:
      return {
        ...state,
        loading: false,
        response: action.payload, // This should be the message string now
        error: null,
      };
    case CHECK_USERNAME_FAILURE:
      return {
        ...state,
        loading: false,
        response: null,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default userNameReducer;
