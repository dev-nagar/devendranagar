import {
  GET_TICKET_MANAGEMENT,
  GET_TICKET_MANAGEMENT_SUCCESS,
  GET_TICKET_MANAGEMENT_FAILURE,
} from "./actionType";

export const fetchTicket = (payload) => {
  return {
    type: GET_TICKET_MANAGEMENT,
    payload,
  };
};

export const fetchTicketSuccess = (data) => ({
  type: GET_TICKET_MANAGEMENT_SUCCESS,
  payload: data,
});

export const fetchTicketFailure = (error) => ({
  type: GET_TICKET_MANAGEMENT_FAILURE,
  payload: error,
});
