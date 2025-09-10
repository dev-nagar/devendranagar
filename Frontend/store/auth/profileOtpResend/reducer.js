import {
  PROFILE_OTP_RESEND,
  PROFILE_OTP_RESEND_SUCCESS,
  PROFILE_OTP_RESEND_FAILURE,
} from "./actionType";

const initialState = {
  loading: false,
  error: null,
  resendOtp: null,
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

const otpResendReducer = (state = initialState, action) => {
  switch (action.type) {
    case PROFILE_OTP_RESEND:
      return { ...state, loading: true, success: false, error: "" };
    case PROFILE_OTP_RESEND_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        message: action.payload,
      };

    case PROFILE_OTP_RESEND_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
// export default loginReducer;
export { otpResendReducer };
