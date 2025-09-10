import { call, put, takeLatest } from "redux-saga/effects";
import {
  SEARCH_PRODUCTS_REQUEST,
} from "./actionType";

import {
  searchProductSuccess,
  searchProductFailed,
} from "./action";

import { postSearchProducts } from "@/Services/api_Helper";

function* handleSearchProducts(action) {
  try {
    const response = yield call(postSearchProducts, action.payload);
    
    yield put(searchProductSuccess(response));
  } catch (error) {
    yield put(searchProductFailed(error.message || "Something went wrong"));
  }
}

// Watcher Saga
export function* watchSearchProducts() {
  yield takeLatest(SEARCH_PRODUCTS_REQUEST, handleSearchProducts);
}
