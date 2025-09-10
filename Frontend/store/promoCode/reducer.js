import {
  GET_PROMOCODE,
  GET_PROMOCODE_SUCCESS,
  GET_PROMOCODE_FAILURE,
  ADD_NOTE,
  ADD_NOTE_SUCCESS,
  ADD_NOTE_FAILURE,
} from "./actionType";

const initialState = {
  promocode: null,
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

const promoCodeReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_PROMOCODE:
      return { ...state, loading: true, error: null };
    case GET_PROMOCODE_SUCCESS:
      return { ...state, promocode: action.payload, loading: false };
    case GET_PROMOCODE_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case ADD_NOTE:
      return { ...state, loading: true, error: null };
    case ADD_NOTE_SUCCESS:
      return { ...state, loading: false };
    case ADD_NOTE_FAILURE:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

// export default loginReducer;
export { promoCodeReducer };
