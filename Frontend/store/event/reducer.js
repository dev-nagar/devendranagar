import {
  FETCH_EVENT,
  GET_EVENT_SUCCESS,
  GET_EVENT_FAILURE,
} from "./actionType";

const initialState = {
  event: null,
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

const eventReducer = (state = initialState, action) => {
  switch (action.type) {
    // case FETCH_EVENT:
    //   return { ...state, loading: true, error: null };
    // case GET_EVENT_SUCCESS:
    //   return { ...state, event: action.payload, loading: false };
    // case GET_EVENT_FAILURE:
    //   return { ...state, error: action.payload, loading: false };
    case FETCH_EVENT:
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
export { eventReducer };
