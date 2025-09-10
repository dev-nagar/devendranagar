import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_PRODUCT_SERVICES,
  GET_PRODUCT_SERVICES_SUCCESS,
  GET_PRODUCT_SERVICES_FAILURE,
  FETCH_PRODUCT_SERVICES_FOOD,
} from "./actionType";
import {
  fetchProductService,
  getProductServiceSuccess,
  getProductServiceFailure,
} from "./action";
import { getProductService, getProductServiceFood } from "@/Services/api_Helper"; // API call function

function* productServiceSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getProductService, payload);
    if (response.status) {
      // Execute callback if provided
      if (action.callback) {
        action.callback(response, null);
      }
    } else {
      if (action.callback) {
        action.callback(null, "country is not update");
      }
    }
  } catch (error) {
    if (action.callback) {
      action.callback(null, error.message);
    }
  }
}
function* productServiceFoodSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getProductServiceFood, payload);
    if (response.status) {
      // Execute callback if provided
      if (action.callback) {
        action.callback(response, null);
      }
    } else {
      if (action.callback) {
        action.callback(null, "country is not update");
      }
    }
  } catch (error) {
    if (action.callback) {
      action.callback(null, error.message);
    }
  }
}

// Watch for the FETCH_USER_PROFILE action
export function* watchProductService() {
  yield takeLatest(FETCH_PRODUCT_SERVICES, productServiceSaga);
  yield takeLatest(FETCH_PRODUCT_SERVICES_FOOD, productServiceFoodSaga);
}
