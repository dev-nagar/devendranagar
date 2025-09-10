import {
  SHOPPING_ORDER,
  SHOPPING_ORDER_SUCCESS,
  SHOPPING_ORDER_FAILURE,
} from "./actionType";

const initialState = {
  myorder: null,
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

const shoppingOrderReducer = (state = initialState, action) => {
  switch (action.type) {
    case SHOPPING_ORDER:
      return { ...state, loading: true, error: null };
    case SHOPPING_ORDER_SUCCESS:
      return { ...state, myorder: action.payload, loading: false };
    case SHOPPING_ORDER_FAILURE:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

export { shoppingOrderReducer };

