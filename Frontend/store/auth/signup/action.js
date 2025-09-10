import {
  REGISTER_USER,
  REGISTER_USER_SUCCESS,
  REGISTER_USER_FAILURE,
  REGISTER_PROFESSIONAL_USER,
  REGISTER_PROFESSIONAL_USER_SUCCESS,
  REGISTER_PROFESSIONAL_USER_FAILURE,
} from "./actionType";

/**
 * Creates an action to initiate the user registration process.
 *
 * This action triggers the `REGISTER_USER` type and provides the registration
 * payload along with a callback function to handle post-registration logic.
 *
 * @param {Object} payload - The registration data (e.g., name, email, password).
 * @param {Function} callback - A function to execute after registration is successful or fails.
 * @returns {Object} - An action with type `REGISTER_USER`, payload, and callback.
 */
export const registerUser = (formDataPayload, callback) => ({
  type: REGISTER_USER,
  payload: formDataPayload,
  callback,
});

/**
 * Creates an action to indicate successful registration of a user.
 *
 * @param {Object} response - The server's response containing user registration info.
 * @returns {Object} - An action with type `REGISTER_USER_SUCCESS` and the response as a payload.
 */
export const registerUserSuccess = (response) => {
  return { type: REGISTER_USER_SUCCESS, payload: response };
};

/**
 * Creates an action to handle registration failures.
 *
 * @param {Object|string} error - The error message or object received from the server/API.
 * @returns {Object} - An action with type `REGISTER_USER_FAILURE` and the error as a payload.
 */
export const registerUserFailure = (error) => ({
  type: REGISTER_USER_FAILURE,
  // payload: error,
  payload: error.response ? error.response.data : error.message, // Safer error handling
});

/**
 * Creates an action to initiate the professional user registration process.
 *
 * @param {Object} payload - The professional user registration data (e.g., business name, email, credentials).
 * @param {Function} callback - A function to execute after registration is successful or fails.
 * @returns {Object} - An action with type `REGISTER_PROFESSIONAL_USER`, payload, and callback.
 */

/**
 * Creates an action to initiate the professional user registration process.
 *
 * @param {Object} payload - The professional user registration data (e.g., business name, email, credentials).
 * @param {Function} callback - A function to execute after registration is successful or fails.
 * @returns {Object} - An action with type `REGISTER_PROFESSIONAL_USER`, payload, and callback.
 */
export const registerProfessionalUser = (data, callback) => ({
  type: REGISTER_PROFESSIONAL_USER,
  payload: { data },
  callback,
  // };
});

export const setUserDetails = (data, callback) => ({
  type: SET_PROFEISSIONALUSER_DETAILS,
  payload: { data },
  callback,
});

/**
 * Creates an action to indicate successful registration of a professional user.
 *
 * @param {Object} response - The server's response containing professional user registration info.
 * @returns {Object} - An action with type `REGISTER_PROFESSIONAL_USER_SUCCESS` and the response as a payload.
 */
export const registerProfessionalUserSuccess = (response) => ({
  type: REGISTER_PROFESSIONAL_USER_SUCCESS,
  payload: response,
});

/**
 * Creates an action to handle registration failures for professional users.
 *
 * @param {Object|string} error - The error message or object received from the server/API.
 * @returns {Object} - An action with type `REGISTER_PROFESSIONAL_USER_FAILURE` and the error as a payload.
 */
export const registerProfessionalUserFailure = (error) => ({
  type: REGISTER_PROFESSIONAL_USER_FAILURE,
  payload: error,
});
