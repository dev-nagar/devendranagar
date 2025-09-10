import {
  CONTACT_SUPPORT,
  CONTACT_SUPPORT_SUCCESS,
  CONTACT_SUPPORT_FAILURE,
  FETCH_CONTACT_SUPPORT_REQUEST,
  FETCH_CONTACT_SUPPORT_TICKET_REQUEST
} from "./actionType";

export const addContactSupport = (payload, callback) => {
  console.log("Contact support payload:", payload); 
  return {
    type: CONTACT_SUPPORT,
    payload,
    callback,
  }
};

export const addContactSupportSuccess = (data) => ({
  type: CONTACT_SUPPORT_SUCCESS,
  payload: data,
});

export const addContactSupportFailure = (error) => ({
  type: CONTACT_SUPPORT_FAILURE,
  payload: error,
});


export const fetchContactSupport=(callback)=>({
  type:FETCH_CONTACT_SUPPORT_REQUEST,
  callback

})


export const fetchContactSupportTicket=(callback)=>({
  type:FETCH_CONTACT_SUPPORT_TICKET_REQUEST,
  callback

})

