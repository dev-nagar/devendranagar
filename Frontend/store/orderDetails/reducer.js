import {
  USER_ORDER_DETAILS,
  USER_ORDER_DETAILS_SUCCESS,
  USER_ORDER_DETAILS_FAILURE,
  SINGLE_USER_ORDER_DETAILS,
  SINGLE_USER_ORDER_DETAILS_SUCCESS,
  SINGLE_USER_ORDER_DETAILS_FAILURE,
  CREATE_USER_TICKET_MANAGEMENT,
  TRACK_ORDER_DETAILS,
  ORDER_CANCEL_REQUEST,
  ORDER_CANCEL_SUCCESS,
  ORDER_CANCEL_FAILURE,
  GET_CANCEL_REASON_REQUEST,
  GET_CANCEL_REASON_SUCCESS,
  GET_CANCEL_REASON_FAILURE,
  PRODUCT_RATING_REQUEST,
  PRODUCT_RATING_SUCCESS,
  PRODUCT_RATING_FAILURE,
  COMPANY_RATING_REQUEST,
  COMPANY_RATING_SUCCESS,
  COMPANY_RATING_FAILURE,
  REASON_REFUND_REQUEST,
  REASON_REFUND_SUCCESS,
  REASON_REFUND_FAILURE,
  RETURN_REQUEST,
  RETURN_SUCCESS,
  RETURN_FAILURE,
  MEDIA_URL_REQUEST,
  MEDIA_URL_SUCCESS,
  MEDIA_URL_FAILURE,
} from "./actionType";

const initialState = {
  userOrders: null,
  userSingleOrder: null,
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

const UserGetOrderDetailsReducer = (state = initialState, action) => {
  switch (action.type) {
    case USER_ORDER_DETAILS:
    case ORDER_CANCEL_REQUEST:
    case GET_CANCEL_REASON_REQUEST:
    case PRODUCT_RATING_REQUEST:
    case COMPANY_RATING_REQUEST:
    case REASON_REFUND_REQUEST:
    case RETURN_REQUEST: 
    case MEDIA_URL_REQUEST: 
      return { ...state, loading: true, error: null };
    case USER_ORDER_DETAILS_SUCCESS:
    case ORDER_CANCEL_SUCCESS:
    case GET_CANCEL_REASON_SUCCESS:
    case PRODUCT_RATING_SUCCESS:
    case COMPANY_RATING_SUCCESS:
    case REASON_REFUND_SUCCESS:
    case RETURN_SUCCESS:  
    case MEDIA_URL_SUCCESS:
      return { ...state, userOrders: action.payload, loading: false };
    case USER_ORDER_DETAILS_FAILURE:
    case ORDER_CANCEL_FAILURE:
    case GET_CANCEL_REASON_FAILURE:
    case PRODUCT_RATING_FAILURE:
    case COMPANY_RATING_FAILURE:
    case REASON_REFUND_FAILURE:
    case RETURN_FAILURE:  
    case MEDIA_URL_FAILURE:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

// const getSingleOrderDetailsReducer = (state = initialState, action) => {
//   switch (action.type) {
//     case SINGLE_USER_ORDER_DETAILS:
//       return { ...state, loading: true, error: null };
//     default:
//       return state;
//   }
// };


const getSingleOrderDetailsReducer = (state = initialState, action) => {
  switch (action.type) {
    case SINGLE_USER_ORDER_DETAILS:
      return { ...state, loading: true, error: null };
    case SINGLE_USER_ORDER_DETAILS_SUCCESS:
      return { ...state, loading: false, userSingleOrder: action.payload, error: null };
    case SINGLE_USER_ORDER_DETAILS_FAILURE:
      return { ...state, loading: false, userSingleOrder: null, error: action.payload };
    default:
      return state;
  }
};

const addUserTicketManagementReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_TICKET_MANAGEMENT:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

const getTrackOrderReducer = (state = initialState, action) => {
  switch (action.type) {
    case TRACK_ORDER_DETAILS:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

export { UserGetOrderDetailsReducer, getSingleOrderDetailsReducer, addUserTicketManagementReducer, getTrackOrderReducer };