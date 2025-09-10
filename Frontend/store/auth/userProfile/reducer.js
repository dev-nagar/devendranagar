import {
  FETCH_USER_PROFILE,
  GET_USER_PROFILE_SUCCESS,
  GET_USER_PROFILE_FAILURE,
  FOLLOW_FRIENDS_REQUEST,
  FOLLOW_FRIENDS_SUCCESS,
  FOLLOW_FRIENDS_FAILURE,
  SHARE_PROFILE_LINK_REQUEST,
  SHARE_PROFILE_LINK_SUCCESS,
  SHARE_PROFILE_LINK_FAILURE,
  GENERATE_SHARE_LINK_REQUEST,
  GENERATE_SHARE_LINK_SUCCESS,
  GENERATE_SHARE_LINK_FAILURE,
  GET_USER_FOLLOWER,
  GET_USER_SUGGESTED_FRIEND,
  GET_USER_PROFILE_BY_BARCOD
} from "./actionType";

const initialState = {
  userProfile: null,
  loading: false,
  error: null,
  followFriends: null,
  shareProfileLink: null,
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

const userProfileReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_USER_PROFILE:
      return { ...state, loading: true, error: null };
    case GET_USER_PROFILE_SUCCESS:
      return { ...state, userProfile: action.payload, loading: false };
    case GET_USER_PROFILE_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case FOLLOW_FRIENDS_REQUEST:
      return { ...state, loading: true, error: null };
    case FOLLOW_FRIENDS_SUCCESS:
      return { ...state, followFriends: action.payload, loading: false };
    case FOLLOW_FRIENDS_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case SHARE_PROFILE_LINK_REQUEST:
    case GENERATE_SHARE_LINK_REQUEST:
      return { ...state, loading: true, error: null };
    case SHARE_PROFILE_LINK_SUCCESS:
    case GENERATE_SHARE_LINK_SUCCESS:
      return { ...state, shareProfileLink: action.payload, loading: false };
    case SHARE_PROFILE_LINK_FAILURE:
    case GENERATE_SHARE_LINK_FAILURE:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

const getUserFollowerReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_USER_FOLLOWER:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

const getSuggestedFriendReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_USER_SUGGESTED_FRIEND:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

const getprofileByBarcodeReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_USER_PROFILE_BY_BARCOD:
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
export { userProfileReducer, getUserFollowerReducer, getSuggestedFriendReducer, getprofileByBarcodeReducer };

