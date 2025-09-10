import {
  COMPANY_FOLLOW,
  COMPANY_FOLLOW_SUCCESS,
  COMPANY_FOLLOW_FAILURE,
} from "./actionType";

const initialState = {
  loading: false,
  error: null,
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

const companyFollowReducer = (state = initialState, action) => {
  switch (action.type) {
    case COMPANY_FOLLOW:
      return { ...state, loading: true, success: false, error: null };
    case COMPANY_FOLLOW_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        error: null,
        // message: action.payload.message,
      };
    case COMPANY_FOLLOW_FAILURE:
      return { ...state, loading: false, error: action.payload.message };

    default:
      return state;
  }
};

// export default loginReducer;
export { companyFollowReducer };
