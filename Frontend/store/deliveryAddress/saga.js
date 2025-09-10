import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_DELIVERY_ADDRESS,
  GET_DELIVERY_ADDRESS_SUCCESS,
  GET_DELIVERY_ADDRESS_FAILURE,
  POST_DELIVERY_ADDRESS,
  POST_DELIVERY_ADDRESS_SUCCESS,
  POST_DELIVERY_ADDRESS_FAILURE,
  UPDATE_DELIVERY_ADDRESS_REQUEST,
  DELETE_DELIVERY_ADDRESS_REQUEST
} from "./actionType";

import {
  fetchDeliveryAddress,
  fetchDeliveryAddressSuccess,
  fetchDeliveryAddressFailure,
  postDeliveryAddress,
  postDeliveryAddressSuccess,
  postDeliveryAddressFailure,

} from "./action";
import { getDeliveryAddList, postUserDeliveryAddress, deleteDeleveryAddressApi ,updateDeleverAddressApi} from "@/Services/api_Helper"; // API call function

function* deliveryAddressSaga(action) {
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    const response = yield call(getDeliveryAddList, token);

    if (response) {
      // ✅ Dispatch only the `user` object, not the entire response
      yield put(fetchDeliveryAddressSuccess(response));
    } else {
      yield put(fetchDeliveryAddressFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchDeliveryAddressFailure(error.message || "Failed to fetch user profile")
    );
  }
}

function* postDeliveryAddressSaga(action) {
  const { payload, callback } = action;

  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    // const userID = registerUser?.user?.id;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    const response = yield call(postUserDeliveryAddress, payload, token);
    console.log("aaaaaaaaaaaaaaaresponse", response);
    yield put(postDeliveryAddressSuccess(response));
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put(
      postDeliveryAddressFailure({
        message: error.message || "Something went wrong",
      })
    );

    if (callback) {
      callback(null, error.message || "Something went wrong");
    }
  }
}


function* updateDeleveryAddressSaga(action) {
  const callback = action.callback;
  try {

    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }


    const response = yield call(updateDeleverAddressApi, action.currentId,action.payload, token);
    if (callback) {
      callback(response, null);
    }



  } catch (error) {
    if (callback) {
      callback(null, error);
    }

  }

}

function* deleteDeleveryAddressSaga(action) {
  const callback = action.callback;
  try {

    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }



    const response = yield call(deleteDeleveryAddressApi, action.id, token);
    //  console.log("response in the delete saga",response);
    if (callback) {
      callback(response, null);
    }


  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }





}

// Watch for the FETCH_USER_PROFILE action
export function* watchDeliveryAdress() {
  yield takeLatest(GET_DELIVERY_ADDRESS, deliveryAddressSaga);
  yield takeLatest(POST_DELIVERY_ADDRESS, postDeliveryAddressSaga);
  yield takeLatest(DELETE_DELIVERY_ADDRESS_REQUEST, deleteDeleveryAddressSaga);
  yield takeLatest(UPDATE_DELIVERY_ADDRESS_REQUEST, updateDeleveryAddressSaga);
}

