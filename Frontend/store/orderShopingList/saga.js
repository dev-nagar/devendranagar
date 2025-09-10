import { call, put, takeLatest } from "redux-saga/effects";
import {
  SHOPPING_ORDER,
  SHOPPING_ORDER_SUCCESS,
  SHOPPING_ORDER_FAILURE,
} from "./actionType";
import {
  shoppingOrder,
  shoppingOrderSuccess,
  shoppingOrderFailure,
} from "./action";
import { getShoppingOrder } from "@/Services/api_Helper"; // API call function


function* shoppingOrderSaga(action) {

  try {
    const { payload, callback } = action; // Extract payload and callback
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    const response = yield call(getShoppingOrder, token);
  
    yield put(shoppingOrderSuccess(response));

    if (callback) callback(response, null);
  } catch (error) {
    yield put(shoppingOrderFailure(error.message));
    if (callback) callback(null, error.message);
  }
}

// Watch for the FETCH_USER_PROFILE action
export function* watchShoppingOrder() {
  yield takeLatest(SHOPPING_ORDER, shoppingOrderSaga);
}