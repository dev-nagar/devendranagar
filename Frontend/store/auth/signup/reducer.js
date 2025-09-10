import {
  REGISTER_USER,
  REGISTER_USER_SUCCESS,
  REGISTER_USER_FAILURE,
  REGISTER_PROFESSIONAL_USER,
  REGISTER_PROFESSIONAL_USER_SUCCESS,
  REGISTER_PROFESSIONAL_USER_FAILURE,
} from "./actionType";

const initialState = {
  loading: false,
  success: false,
  data: null,
  error: null,
};

/**
 * User registration reducer to manage registration state.
 *
 * @param {Object} state - The current state of registration.
 * @param {Object} action - The dispatched action.
 * @param {string} action.type - The type of the dispatched action.
 * @param {Object} [action.payload] - The payload of the action, if applicable.
 * @returns {Object} - The updated state for the registration process.
 */
const registerUserReducer = (state = initialState, action = {}) => {
  switch (action.type) {
    // When registration starts
    case REGISTER_USER:
      return {
        ...state,
        loading: true,
        success: false,
        error: null,
      };

    // When registration is successful
    case REGISTER_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload, // Save the server response
        error: null,
      };

    // When registration fails
    case REGISTER_USER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

const signupProfeissionalUserReducer = (state = initialState, action) => {
  switch (action.type) {
    case REGISTER_PROFESSIONAL_USER:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case REGISTER_PROFESSIONAL_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload, // Save the server response
        error: null,
      };

    // When registration fails
    case REGISTER_PROFESSIONAL_USER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

// export default registerUserReducer;
export { registerUserReducer, signupProfeissionalUserReducer };
