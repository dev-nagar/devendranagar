import {
  ADD_CART,
  ADD_CART_SUCCESS,
  ADD_CART_FAILURE,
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

const addCartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_CART:
      return { ...state, loading: true, success: false, error: null };
    case ADD_CART_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        error: null,
        // message: action.payload.message,
      };
    case ADD_CART_FAILURE:
      return { ...state, loading: false, error: action.payload.message };

    default:
      return state;
  }
};

// export default loginReducer;
export { addCartReducer };
