import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_LOYALTY_CARD,
  GET_LOYALTY_CARD_SUCCESS,
  GET_LOYALTY_CARD_FAILURE,
} from "./actionType";
import {
  fetchLoyaltyCard,
  fetchLoyaltyCardSuccess,
  fetchLoyaltyCardFailure,
} from "./action";
import { getLoyalty } from "@/Services/api_Helper"; // API call function

function* loyaltyCardSaga(action) {
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    const response = yield call(getLoyalty, token);

    if (response) {
      // ✅ Dispatch only the `user` object, not the entire response
      yield put(fetchLoyaltyCardSuccess(response));
    } else {
      yield put(fetchLoyaltyCardFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchLoyaltyCardFailure(error.message || "Failed to fetch user profile")
    );
  }
}

// Watch for the FETCH_USER_PROFILE action
export function* watchLoyaltyCard() {
  yield takeLatest(GET_LOYALTY_CARD, loyaltyCardSaga);
}

