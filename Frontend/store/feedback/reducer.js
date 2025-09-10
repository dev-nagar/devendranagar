import {
  FETCH_FEEDBACK,
  GET_FEEDBACK_SUCCESS,
  GET_FEEDBACK_FAILURE,
} from "./actionType";

const initialState = {
  feedback: null,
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

const feedbackReducer = (state = initialState, action) => {
  switch (action.type) {
    // case FETCH_FEEDBACK:
    //   return { ...state, loading: true, error: null };
    // case GET_FEEDBACK_SUCCESS:
    //   return { ...state, feedback: action.payload, loading: false };
    // case GET_FEEDBACK_FAILURE:
    //   return { ...state, error: action.payload, loading: false };
    case FETCH_FEEDBACK:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

// export default loginReducer;
export { feedbackReducer };
