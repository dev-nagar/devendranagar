import {
  GET_LOYALTY_CARD,
  GET_LOYALTY_CARD_SUCCESS,
  GET_LOYALTY_CARD_FAILURE,
} from "./actionType";

export const fetchLoyaltyCard = (payload) => {
  return {
    type: GET_LOYALTY_CARD,
    payload,
  };
};

export const fetchLoyaltyCardSuccess = (data) => ({
  type: GET_LOYALTY_CARD_SUCCESS,
  payload: data,
});

export const fetchLoyaltyCardFailure = (error) => ({
  type: GET_LOYALTY_CARD_FAILURE,
  payload: error,
});
