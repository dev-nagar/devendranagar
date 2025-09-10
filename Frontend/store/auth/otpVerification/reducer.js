import {
  OTP_VERIFY,
  OTP_VERIFY_SUCCESS,
  OTP_VERIFY_FAILURE,
  PRO_OTP_VERIFY,
  PRO_OTP_VERIFY_SUCCESS,
  PRO_OTP_VERIFY_FAILURE,
} from "./actionType";

const initialState = {
  loading: false,
  error: null,
  otpVerify: null,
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

const otpVerifyReducer = (state = initialState, action) => {
  switch (action.type) {
    case OTP_VERIFY:
      return { ...state, loading: true, success: false, error: "" };
    case OTP_VERIFY_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        message: action.payload,
      };

    case OTP_VERIFY_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
const proOtpVerifyReducer = (state = initialState, action) => {
  switch (action.type) {
    case PRO_OTP_VERIFY:
      return { ...state, loading: true, success: false, error: "" };
    case PRO_OTP_VERIFY_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        message: action.payload,
      };

    case PRO_OTP_VERIFY_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
// export default loginReducer;
export { otpVerifyReducer, proOtpVerifyReducer };
