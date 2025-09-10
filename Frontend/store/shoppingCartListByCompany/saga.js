import { call, put, takeLatest } from "redux-saga/effects";
import {
  USER_SHOPPING_CART_BY_COMPANY,
  SHOPPING_CART_BY_COMPANY_SUCCESS,
  SHOPPING_CART_BY_COMPANY_FAILURE,ONSITE_BOOKING_OPTION
} from "./actionType";
import {
  getUserCartDataByCompany,
  getUserCartDataByCompanySuccess,
  getUserCartDataByCompanyFailure,
} from "./action";
import { getUserShoppingCartCompany ,onsiteBookingOptionsAPI} from "@/Services/api_Helper"; // API call function

function* userShoppingCartCompanySaga(action) {
  const { payload, callback } = action;
  try {
    // const { payload, callback } = action; // Extract payload and callback
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
   
    const response = yield call(getUserShoppingCartCompany, payload, token);
    //   if (callback) {
    //     callback(response);
    //   }
    // } catch (error) {
    //   if (callback) {
    //     callback(null, error);
    //   }
    // }

    yield put(getUserCartDataByCompanySuccess(response));
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put(
      getUserCartDataByCompanyFailure({
        message: error.message || "Something went wrong",
      })
    );

    if (callback) {
      callback(null, error.message || "Something went wrong");
    }
  }
}

function* onsiteBookingOptionsSaga(action){
  const callback = action.callback;
  try{
    const response = yield call(onsiteBookingOptionsAPI,action.payload);
    if(callback){
      callback(response,null);
    }
  }catch(error){
     if(callback){
      callback(null,error);
    }
  }
}


// Watch for the FETCH_USER_PROFILE action
export function* watchUserCopanyCart() {
  yield takeLatest(USER_SHOPPING_CART_BY_COMPANY, userShoppingCartCompanySaga);
  yield takeLatest(ONSITE_BOOKING_OPTION, onsiteBookingOptionsSaga);
}