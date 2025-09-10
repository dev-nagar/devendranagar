import {
  SEND_OTP_REQUEST,
  SEND_OTP_SUCCESS,
  SEND_OTP_FAILURE,
  PRO_SEND_OTP_REQUEST,
  PRO_SEND_OTP_SUCCESS,
  PRO_SEND_OTP_FAILURE,
} from "./actionType";

const initialState = {
  loading: false,
  error: null,
  otpSent: false,
  success: false,
  data: null,
};

const forgotPasswordReducer = (state = initialState, action) => {
  switch (action.type) {
    case SEND_OTP_REQUEST:
      return { ...state, loading: true };
    case SEND_OTP_SUCCESS:
      return { ...state, loading: false, data: action.payload, otpSent: true };
    case SEND_OTP_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
const proForgotPasswordReducer = (state = initialState, action) => {
  switch (action.type) {
    case PRO_SEND_OTP_REQUEST:
      return { ...state, loading: true };
    case PRO_SEND_OTP_SUCCESS:
      return { ...state, loading: false, data: action.payload, otpSent: true };
    case PRO_SEND_OTP_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

// export default forgotPasswordReducer;
export { forgotPasswordReducer, proForgotPasswordReducer };
