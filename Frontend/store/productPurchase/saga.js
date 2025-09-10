import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_PRODUCT_PURCHASE_REQUEST,
  GET_PRODUCT_PURCHASE_SUCCESS,
  GET_PRODUCT_PURCHASE_FAILURE,
  ADD_CARD_PRODUCT_REQUEST
} from "./actionType";

import {
  fetchProductPurchaseSuccess,
  fetchProductPurchaseFailure,
  addCardSuccess,
  addCardFailure
} from "./action";
import { getProductPurchaseApi ,addCardApi} from "../../Services/api_Helper";

function* productPurchaseSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getProductPurchaseApi, payload);
    if (response) {
      yield put(fetchProductPurchaseSuccess(response));
    } else {
      yield put(fetcheHotelDataFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchProductPurchaseFailure(error.message || "Failed to fetch Product details")
    );
  }
}
function* addCardSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(addCardApi, action.payload);
     if(callback){
      callback(response,null);
     }
  } catch (error) {
     if(callback){
      callback(null,error);
     }
    
  }
}

export function* watchProductPurchase() {
  yield takeLatest(GET_PRODUCT_PURCHASE_REQUEST, productPurchaseSaga);
  yield takeLatest(ADD_CARD_PRODUCT_REQUEST,addCardSaga);

}
