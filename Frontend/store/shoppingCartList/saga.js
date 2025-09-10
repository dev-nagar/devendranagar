import { call, put, takeLatest } from "redux-saga/effects";
import {
  USER_SHOPPING_CART,
  SHOPPING_CART_SUCCESS,
  SHOPPING_CART_FAILURE,
} from "./actionType";
import {
  shoppingCart,
  shoppingCartSuccess,
  shoppingCartFailure,
} from "./action";
import { getUserShoppingCartApi } from "@/Services/api_Helper"; // API call function

function* userShoppingCartSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getUserShoppingCartApi, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Watch for the FETCH_USER_PROFILE action
export function* watchShoppingCart() {
  yield takeLatest(USER_SHOPPING_CART, userShoppingCartSaga);
}