import {
  GET_TICKET_MANAGEMENT,
  GET_TICKET_MANAGEMENT_SUCCESS,
  GET_TICKET_MANAGEMENT_FAILURE,
} from "./actionType";


const initialState = {
  ticketManagement: null,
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

const ticketManagementReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_TICKET_MANAGEMENT:
      return { ...state, loading: true, error: null };
    case GET_TICKET_MANAGEMENT_SUCCESS:
      return { ...state, ticketManagement: action.payload, loading: false };
    case GET_TICKET_MANAGEMENT_FAILURE:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

// export default loginReducer;
export { ticketManagementReducer };
