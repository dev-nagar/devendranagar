import {
  USER_SHOPPING_CART_BY_COMPANY,
  SHOPPING_CART_BY_COMPANY_SUCCESS,
  SHOPPING_CART_BY_COMPANY_FAILURE,
  ONSITE_BOOKING_OPTION
} from "./actionType";

const initialState = {
  mycart: null,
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

const UserGetShoppingCartByCompanyReducer = (state = initialState, action) => {
  switch (action.type) {
    case USER_SHOPPING_CART_BY_COMPANY:
      return { ...state, loading: true, error: null };
    case SHOPPING_CART_BY_COMPANY_SUCCESS:
      return { ...state, mycart: action.payload, loading: false };
    case SHOPPING_CART_BY_COMPANY_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case ONSITE_BOOKING_OPTION:
          return { ...state, loading: true, error: null };  
    default:
      return state;
  }
};
export { UserGetShoppingCartByCompanyReducer };

