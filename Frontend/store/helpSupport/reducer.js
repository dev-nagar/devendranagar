import {
  GET_HELP_SUPPORT,
  GET_HELP_SUPPORT_SUCCESS,
  GET_HELP_SUPPORT_FAILURE,
} from "./actionType";

const initialState = {
  loading: false,
  error: null,
  helpSupport: [],
};

const helpSupportReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_HELP_SUPPORT:
      return { ...state, loading: true, success: false, error: null };
    case GET_HELP_SUPPORT_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        error: null,
        helpSupport: action.payload,
        // message: action.payload.message,
      };
    case GET_HELP_SUPPORT_FAILURE:
      return { ...state, loading: false, error: action.payload.message };

    default:
      return state;
  }
};

// export default loginReducer;
export { helpSupportReducer };
