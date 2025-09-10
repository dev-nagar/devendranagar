import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_PRODUCT_MEDIA,
  GET_PRODUCT_MEDIA_SUCCESS,
  GET_PRODUCT_MEDIA_FAILURE,
} from "./actionType";
import {
  fetchProductMedia,
  getProductMediaSuccess,
  getProductMediaFailure,
} from "./action";
import { getProductMedia } from "@/Services/api_Helper"; // API call function

function* productMediaSaga(action) {
    try {
      const { payload } = action;
      const response = yield call(getProductMedia,payload);
  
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
export function* watchProductMedia() {
  yield takeLatest(FETCH_PRODUCT_MEDIA, productMediaSaga);
}


