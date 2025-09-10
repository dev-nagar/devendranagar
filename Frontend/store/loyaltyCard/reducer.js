import {
  GET_LOYALTY_CARD,
  GET_LOYALTY_CARD_SUCCESS,
  GET_LOYALTY_CARD_FAILURE,
} from "./actionType";


const initialState = {
  loyalty: null,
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

const loyaltyCardReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_LOYALTY_CARD:
      return { ...state, loading: true, error: null };
    case GET_LOYALTY_CARD_SUCCESS:
      return { ...state, loyalty: action.payload, loading: false };
    case GET_LOYALTY_CARD_FAILURE:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

// export default loginReducer;
export { loyaltyCardReducer };
