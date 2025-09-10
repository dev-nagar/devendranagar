import {
  RESET_PASSWORD,
  RESET_PASSWORD_SUCCESS,
  RESET_PASSWORD_FAILURE,
  PRO_RESET_PASSWORD,
  PRO_RESET_PASSWORD_SUCCESS,
  PRO_RESET_PASSWORD_FAILURE,
} from "./actionType";

const initialState = {
  loading: false,
  error: null,
  resetPassword: null,
  success: false,
  data: null,
};

/**
 * Authentication reducer to manage authentication state.
 *
 * @param {Object} state - The current state of authentication.
 * @param {Object} action - The dispatched action.
 * @param {string} action.type - The type of the dispatched action.
 * @param {Object} [action.payload] - The payload of the action, if applicable.
 * @returns {Object} - The updated state of the authentication.
 */

const resetPasswordReducer = (state = initialState, action) => {
  switch (action.type) {
    case RESET_PASSWORD:
      return { ...state, loading: true, success: false, error: "" };
    case RESET_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        message: action.payload,
      };

    case RESET_PASSWORD_FAILURE:
      return { ...state, loading: false, error: action.payload };
    
    default:
      return state;
  }
};
const proResetPasswordReducer = (state = initialState, action) => {
  switch (action.type) {
    case PRO_RESET_PASSWORD:
      return { ...state, loading: true, success: false, error: "" };
    case PRO_RESET_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        message: action.payload,
      };

    case PRO_RESET_PASSWORD_FAILURE:
      return { ...state, loading: false, error: action.payload };
    
    default:
      return state;
  }
};

export { resetPasswordReducer, proResetPasswordReducer };
