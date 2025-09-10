import { call, put, takeEvery ,takeLatest} from "redux-saga/effects";
import { postContactSupport,getContactSupport,getContactSupportTicket } from "@/Services/api_Helper";
import {
  CONTACT_SUPPORT,
  CONTACT_SUPPORT_SUCCESS,
  CONTACT_SUPPORT_FAILURE,
  FETCH_CONTACT_SUPPORT_REQUEST,
  FETCH_CONTACT_SUPPORT_TICKET_REQUEST
} from "./actionType";
import { addContactSupport, addContactSupportSuccess, addContactSupportFailure } from "./action";
/**
 * Worker saga to handle user login
 * @param {Object} action - Dispatched action with payload and callback.
 */
function* AddContact(action) {
 
  const { payload, callback } = action;
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    const response = yield call(postContactSupport, payload, token);

    yield put(addContactSupportSuccess(response));
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put(
      addContactSupportFailure({
        message: error.message || "Something went wrong",
      })
    );

    if (callback) {
      callback(null, error.message || "Something went wrong");
    }
  }
}


function* fetchContactSupportSaga(action){

  const callback= action.callback;
  try{

     const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    
    const response = yield call(getContactSupport,token);
    if(callback){
      callback(response,null);
    }



  }catch(error){
    if(callback){
      callback(null,error)
    }
  }

}


function* fetchContactSupportTicketSaga(action){
  const callback= action.callback;
  try{

     const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    
    const response = yield call(getContactSupportTicket,token);
    if(callback){
      callback(response,null);
    }



  }catch(error){
    if(callback){
      callback(null,error)
    }
  }

}

function* addContactSupportSaga() {
  yield takeLatest(CONTACT_SUPPORT, AddContact);
  yield takeLatest(FETCH_CONTACT_SUPPORT_REQUEST,fetchContactSupportSaga);
  yield takeLatest(FETCH_CONTACT_SUPPORT_TICKET_REQUEST,fetchContactSupportTicketSaga);
}

export { addContactSupportSaga };
