import {
  GET_COMPANY_DETAIL,
  GET_COMPANY_DETAIL_SUCCESS,
  GET_COMPANY_DETAIL_FAILURE,
} from "./actionType";

const initialState = {
  comanyDetail: null,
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

const comanyDetailReducer = (state = initialState, action) => {
  switch (action.type) {
    // case GET_COMPANY_DETAIL:
    //   return { ...state, loading: true, error: null };
    // case GET_COMPANY_DETAIL_SUCCESS:
    //   return { ...state, comanyDetail: action.payload, loading: false };
    // case GET_COMPANY_DETAIL_FAILURE:
    //   return { ...state, error: action.payload, loading: false };
    case GET_COMPANY_DETAIL:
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
export { comanyDetailReducer };
