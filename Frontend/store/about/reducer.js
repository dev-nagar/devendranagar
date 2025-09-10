import {
  FETCH_ABOUT,
  GET_ABOUT_SUCCESS,
  GET_ABOUT_FAILURE,
} from "./actionType";

const initialState = {
  about: null,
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

const aboutReducer = (state = initialState, action) => {
  switch (action.type) {
    // case FETCH_ABOUT:
    //   return { ...state, loading: true, error: null };
    // case GET_ABOUT_SUCCESS:
    //   return { ...state, about: action.payload, loading: false };
    // case GET_ABOUT_FAILURE:
    //   return { ...state, error: action.payload, loading: false };
    case FETCH_ABOUT:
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
export { aboutReducer };
