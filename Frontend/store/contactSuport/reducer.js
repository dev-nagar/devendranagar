import {
  CONTACT_SUPPORT,
  CONTACT_SUPPORT_SUCCESS,
  CONTACT_SUPPORT_FAILURE,
  FETCH_CONTACT_SUPPORT_REQUEST,
  FETCH_CONTACT_SUPPORT_SUCCESS,
  FETCH_CONTACT_SUPPORT_FAILURE,
  FETCH_CONTACT_SUPPORT_TICKET_REQUEST,
  FETCH_CONTACT_SUPPORT_TICKET_SUCCESS,
  FETCH_CONTACT_SUPPORT_TICKET_FAILURE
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

const addContactSupportReducer = (state = initialState, action) => {
  switch (action.type) {
    case CONTACT_SUPPORT:
    case FETCH_CONTACT_SUPPORT_REQUEST:  
    case FETCH_CONTACT_SUPPORT_TICKET_REQUEST:
      return { ...state, loading: true, success: false, error: null };

    case CONTACT_SUPPORT_SUCCESS:
    case FETCH_CONTACT_SUPPORT_SUCCESS:  
    case FETCH_CONTACT_SUPPORT_TICKET_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        error: null,
        // message: action.payload.message,
      };
    case CONTACT_SUPPORT_FAILURE:
    case FETCH_CONTACT_SUPPORT_FAILURE: 
    case FETCH_CONTACT_SUPPORT_TICKET_FAILURE: 
      return { ...state, loading: false, error: action.payload.message };

    default:
      return state;
  }
};

// export default loginReducer;
export { addContactSupportReducer };
