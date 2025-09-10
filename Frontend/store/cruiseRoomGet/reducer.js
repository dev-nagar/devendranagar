import {
  GET_CRUISE_ROOM,
  GET_CRUISE_ROOM_SUCCESS,
  GET_CRUISE_ROOM_FAILURE,
} from "./actionType";

const initialState = {
  cruiseRoomDetails: null,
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

const cruiseRoomReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_CRUISE_ROOM:
      return { ...state, loading: true, error: null };
    case GET_CRUISE_ROOM_SUCCESS:
      return { ...state, cruiseRoomDetails: action.payload, loading: false };
    case GET_CRUISE_ROOM_FAILURE:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

// export default loginReducer;
export { cruiseRoomReducer };
