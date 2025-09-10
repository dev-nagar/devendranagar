import {
  FETCH_FRIENDLIST,
  GET_FRIENDLIST_SUCCESS,
  GET_FRIENDLIST_FAILURE,
} from "./actionType";

const initialState = {
  friendlist: [],
  loading: false,
  error: null,
};

/**
 * Reducer to manage the friend list state.
 *
 * @param {Object} state - The current state of the friend list.
 * @param {Object} action - The dispatched action.
 * @returns {Object} - The updated state of the friend list.
 */
const friendlistReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_FRIENDLIST:
      return { ...state, loading: true, error: null };
    case GET_FRIENDLIST_SUCCESS:
      return { ...state, friendlist: action.payload, loading: false };
    case GET_FRIENDLIST_FAILURE:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

export default friendlistReducer;