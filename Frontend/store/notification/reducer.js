import {
  GET_NOTIFICATION,
  GET_NOTIFICATION_SUCCESS,
  GET_NOTIFICATION_FAILURE,
  DELETE_NOTIFICATION_ID_REQUEST,
  DELETE_NOTIFICATION_ID_SUCCESS,
  DELETE_NOTIFICATION_ID_FAILURE,
  DELETE_NOTIFICATION_REQUEST,
  DELETE_NOTIFICATION_SUCCESS,
  DELETE_NOTIFICATION_FAILURE
} from "./actionType";

const initialState = {
  loading: false,
  error: null,
  notifications:[],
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

const getNotificationReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_NOTIFICATION:
    case DELETE_NOTIFICATION_ID_REQUEST:  
    case DELETE_NOTIFICATION_REQUEST:
      return { ...state, loading: true,success: false, error: null };
    case GET_NOTIFICATION_SUCCESS:
    case DELETE_NOTIFICATION_ID_SUCCESS:  
    case DELETE_NOTIFICATION_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        error: null,
        notifications: action.payload,
        // message: action.payload.message,
      };
    case GET_NOTIFICATION_FAILURE:
    case DELETE_NOTIFICATION_ID_FAILURE:  
    case DELETE_NOTIFICATION_FAILURE:
      return { ...state, loading: false, error: action.payload.message };

    default:
      return state;
  }
};

// export default loginReducer;
export { getNotificationReducer };
