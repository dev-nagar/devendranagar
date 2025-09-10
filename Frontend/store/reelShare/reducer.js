import {
  REEL_SHARE,
  REEL_SHARE_SUCCESS,
  REEL_SHARE_FAILURE,
  SHARE_PRODUCT_STORE_IMAGE
} from "./actionType";

const initialState = {
  loading: false,
  success: false,
  sharedReels: [],
  error: null,
};

/**
 * User registration reducer to manage registration state.
 *
 * @param {Object} state - The current state of registration.
 * @param {Object} action - The dispatched action.
 * @param {string} action.type - The type of the dispatched action.
 * @param {Object} [action.payload] - The payload of the action, if applicable.
 * @returns {Object} - The updated state for the registration process.
 */
const reelShareReducer = (state = initialState, action) => {
  switch (action.type) {
    // When registration starts
    case REEL_SHARE:
      return {
        ...state, loading: true, error: null
      };

    // When registration is successful
    case REEL_SHARE_SUCCESS:
      return {
        ...state,
        sharedReels: action.payload, // Save the server response
        loading: false,
        error: null,
      };

    // When registration fails
    case REEL_SHARE_FAILURE:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};

const shareProductStoreImageSagaReducer = (state = initialState, action) => {
  switch (action.type) {
    case SHARE_PRODUCT_STORE_IMAGE:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

// export default registerUserReducer;
export { reelShareReducer, shareProductStoreImageSagaReducer };
