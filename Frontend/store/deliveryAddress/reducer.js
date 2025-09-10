import {
  GET_DELIVERY_ADDRESS,
  GET_DELIVERY_ADDRESS_SUCCESS,
  GET_DELIVERY_ADDRESS_FAILURE,
  POST_DELIVERY_ADDRESS,
  POST_DELIVERY_ADDRESS_SUCCESS,
  POST_DELIVERY_ADDRESS_FAILURE,
  UPDATE_DELIVERY_ADDRESS_REQUEST,
  UPDATE_DELIVERY_ADDRESS_SUCCESS,
  UPDATE_DELIVERY_ADDRESS_FAILURE,
  DELETE_DELIVERY_ADDRESS_REQUEST,
  DELETE_DELIVERY_ADDRESS_SUCCESS,
  DELETE_DELIVERY_ADDRESS_FAILURE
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

const deliveryAddressReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_DELIVERY_ADDRESS:
      return { ...state, loading: true, error: null };
    case GET_DELIVERY_ADDRESS_SUCCESS:
      return { ...state, deliveryAddress: action.payload, loading: false };
    case GET_DELIVERY_ADDRESS_FAILURE:
      return { ...state, error: action.payload, loading: false };

    case POST_DELIVERY_ADDRESS:
    case UPDATE_DELIVERY_ADDRESS_REQUEST:
    case DELETE_DELIVERY_ADDRESS_REQUEST:  
      return { ...state, loading: true, error: null };

    case POST_DELIVERY_ADDRESS_SUCCESS:
    case UPDATE_DELIVERY_ADDRESS_SUCCESS:
    case DELETE_DELIVERY_ADDRESS_SUCCESS:  
      return { ...state, loading: false };

    case POST_DELIVERY_ADDRESS_FAILURE:
    case UPDATE_DELIVERY_ADDRESS_FAILURE:
    case DELETE_DELIVERY_ADDRESS_FAILURE:  
      return { ...state, error: action.payload, loading: false };

    default:
      return state;
  }
};

// export default loginReducer;
export { deliveryAddressReducer };
