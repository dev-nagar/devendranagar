import {
  REEL_SHARE,
  REEL_SHARE_SUCCESS,
  REEL_SHARE_FAILURE,
  SHARE_PRODUCT_STORE_IMAGE
} from "./actionType";

/**
 * Action to initiate the reel share process.
 *
 * @param {Object} payload - The data for sharing the reel (e.g., selected user IDs, reel IDs).
 * @param {Function} callback - A function to execute after the action is processed.
 * @returns {Object} - An action with type `REEL_SHARE`, payload, and callback.
 */
export const reelShare = (payload, callback) => {

  return {
    type: REEL_SHARE,
    payload,
    callback,
  };
};

/**
 * Action to indicate successful reel sharing.
 *
 * @param {Object} response - The server's response after successfully sharing the reel.
 * @returns {Object} - An action with type `REEL_SHARE_SUCCESS` and the response as a payload.
 */
export const reelShareSuccess = (response) => ({
  type: REEL_SHARE_SUCCESS,
  payload: response,
});

/**
 * Action to handle reel sharing failures.
 *
 * @param {Object|string} error - The error message or object received from the server/API.
 * @returns {Object} - An action with type `REEL_SHARE_FAILURE` and the error as a payload.
 */
export const reelShareFailure = (error) => ({
  type: REEL_SHARE_FAILURE,
  payload: error.response ? error.response.data : error.message, // Safer error handling
});


export const shareProductStoreImage = (payload, callback) => ({
  type: SHARE_PRODUCT_STORE_IMAGE,
  payload,
  callback,
});