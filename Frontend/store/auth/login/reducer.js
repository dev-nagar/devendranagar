import {
  LOGIN_USER,
  LOGIN_USER_SUCCESS,
  LOGIN_USER_FAILURE,
  LOGIN_PROFESSIONAL_USER,
  LOGIN_PROFESSIONAL_USER_SUCCESS,
  LOGIN_PROFESSIONAL_USER_FAILURE,
} from "./actionType";

const initialState = {
  token: null,
  refreshToken: null,
  loading: false,
  user: null,
  error: null,
  userType: null,
  success: false,
  data: null,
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

const loginReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_USER:
      return { ...state, loading: true, success: false, error: null };
    case LOGIN_USER_SUCCESS:
      return {
        ...state,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken,
        loading: false,

        success: true,
        message: action.payload.message,
      };
    case LOGIN_USER_FAILURE:
      return { ...state, loading: false, error: action.payload.message };

    default:
      return state;
  }
};

const loginProfessionalReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_PROFESSIONAL_USER:
      return { ...state, loading: true, error: null };

    case LOGIN_PROFESSIONAL_USER_SUCCESS:
      return {
        ...state,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken,
        loading: false,
        user: action.payload,
        userType:
          action.payload.usertype === LOGIN_PROFESSIONAL_USER
            ? "regular"
            : "professional",
      };

    case LOGIN_PROFESSIONAL_USER_FAILURE:

    case LOGIN_PROFESSIONAL_USER_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

// export default loginReducer;
export { loginReducer, loginProfessionalReducer };
