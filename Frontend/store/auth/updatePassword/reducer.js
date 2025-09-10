import {
  UPDATE_PASSWORD_REQUEST,
  UPDATE_PASSWORD_SUCCESS,
  UPDATE_PASSWORD_FAILURE,
} from "./actionType";

const initialState = {
  isLoading: false,
  successMessage: null,
  error: null,
  data: null,
  passwordChange: false,
};

const passwordReducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_PASSWORD_REQUEST:
      return { ...state, isLoading: true, error: null };

    case UPDATE_PASSWORD_SUCCESS:
      return {
        ...state,
        isLoading: false,
        data: action.payload,
        passwordChange: true,
      };

    case UPDATE_PASSWORD_FAILURE:
      return { ...state, isLoading: false, error: action.payload };

    default:
      return state;
  }
};

export default passwordReducer;
