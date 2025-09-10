import {
  FETCH_PRODUCT_MEDIA,
  GET_PRODUCT_MEDIA_SUCCESS,
  GET_PRODUCT_MEDIA_FAILURE,
} from "./actionType";

const initialState = {
  productMedia: null,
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

const productMediaReducer = (state = initialState, action) => {
  switch (action.type) {
    // case FETCH_PRODUCT_MEDIA:
    //   return { ...state, loading: true, error: null };
    // case GET_PRODUCT_MEDIA_SUCCESS:
    //   return { ...state, productMedia: action.payload, loading: false };
    // case GET_PRODUCT_MEDIA_FAILURE:
    //   return { ...state, error: action.payload, loading: false };
    case FETCH_PRODUCT_MEDIA:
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
export { productMediaReducer };
