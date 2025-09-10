import {
  LOGOUT_USER,
  LOGOUT_USER_SUCCESS,
  LOGOUT_USER_FAILURE,
  LOGOUT_PROFESSIONAL_USER,
  LOGOUT_PROFESSIONAL_SUCCESS,
  LOGOUT_PROFESSIONAL_FAILURE,
  DELETE_USER,
} from "./actionType";

const initialState = {
  loading: false,
  error: null,
  successMessage: null,
};

const logoutReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGOUT_USER:
      return { ...state, loading: true, error: null };
    case LOGOUT_USER_SUCCESS:
      return { ...state, loading: false, successMessage: action.payload };
    case LOGOUT_USER_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
const logoutProfessionalReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGOUT_PROFESSIONAL_USER:
      return { ...state, loading: true, error: null };
    case LOGOUT_PROFESSIONAL_SUCCESS:
      return { ...state, loading: false, successMessage: action.payload };
    case LOGOUT_PROFESSIONAL_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

const deleteUserReducer = (state = initialState, action) => {
  switch (action.type) {
    case DELETE_USER:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

export { logoutReducer, logoutProfessionalReducer, deleteUserReducer };