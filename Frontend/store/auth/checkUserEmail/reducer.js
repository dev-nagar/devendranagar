// reducer.js
import {
  CHECK_USEREMAIL_REQUEST,
  CHECK_USEREMAIL_SUCCESS,
  CHECK_USEREMAIL_FAILURE,
} from "./actionType";

const initialState = {
  isAvailable: null,
  response: null,
  loading: false,
  error: null,
};

const userEmailReducer = (state = initialState, action) => {
  switch (action.type) {
    case CHECK_USEREMAIL_REQUEST:
      return { ...state, loading: true, response: null, error: null };
    case CHECK_USEREMAIL_SUCCESS:
      return {
        ...state,
        loading: false,
        response: action.payload, // This should be the message string now
        error: null,
      };
    case CHECK_USEREMAIL_FAILURE:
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

export default userEmailReducer;
