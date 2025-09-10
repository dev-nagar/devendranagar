import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_TICKET_MANAGEMENT,
  GET_TICKET_MANAGEMENT_SUCCESS,
  GET_TICKET_MANAGEMENT_FAILURE,
} from "./actionType";
import {
  fetchTicket,
  fetchTicketSuccess,
  fetchTicketFailure,
} from "./action";
import { getTicketList } from "@/Services/api_Helper"; // API call function

function* ticketSaga(action) {
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    const response = yield call(getTicketList, token);

    if (response) {
      // ✅ Dispatch only the `user` object, not the entire response
      yield put(fetchTicketSuccess(response));
    } else {
      yield put(fetchTicketFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchTicketFailure(error.message || "Failed to fetch user profile")
    );
  }
}

// Watch for the FETCH_USER_PROFILE action
export function* watchTicketManagement() {
  yield takeLatest(GET_TICKET_MANAGEMENT, ticketSaga);
}
