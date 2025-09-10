import {
  FETCH_PRODUCT_SERVICES,
  GET_PRODUCT_SERVICES_SUCCESS,
  GET_PRODUCT_SERVICES_FAILURE,
  FETCH_PRODUCT_SERVICES_FOOD,
} from "./actionType";

const initialState = {
  productService: null,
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

const productServiceReducer = (state = initialState, action) => {
  switch (action.type) {
    // case FETCH_PRODUCT_SERVICES:
    //   return { ...state, loading: true, error: null };
    // case GET_PRODUCT_SERVICES_SUCCESS:
    //   return {
    //     ...state,
    //     productService: action.payload.data || action.payload,
    //     loading: false,
    //     error: null,
    //   };
    // case GET_PRODUCT_SERVICES_FAILURE:
    //   return { ...state, error: action.payload, loading: false };
    case FETCH_PRODUCT_SERVICES:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_PRODUCT_SERVICES_FOOD:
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
export { productServiceReducer };
