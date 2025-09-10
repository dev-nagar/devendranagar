import { call, put, takeEvery } from "redux-saga/effects";
import { postCompanyFollow } from "@/Services/api_Helper";
import {
  COMPANY_FOLLOW,
  COMPANY_FOLLOW_SUCCESS,
  COMPANY_FOLLOW_FAILURE,
} from "./actionType";
import { companyFollow, companyFollowSuccess, companyFollowFailure } from "./action";
/**
 * Worker saga to handle user login
 * @param {Object} action - Dispatched action with payload and callback.
 */
function* companyFollowSaga(action) {
  const { payload, callback } = action;

  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    // const userID = registerUser?.user?.id;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    const response = yield call(postCompanyFollow, payload, token);
   
    yield put(companyFollowSuccess(response));
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put(
      companyFollowFailure({
        message: error.message || "Something went wrong",
      })
    );

    if (callback) {
      callback(null, error.message || "Something went wrong");
    }
  }
}

function* followSaga() {
  yield takeEvery(COMPANY_FOLLOW, companyFollowSaga);
}

export { followSaga };
