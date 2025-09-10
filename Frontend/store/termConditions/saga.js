import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_TERMS_REQUEST,
} from "./actionType";
import { getTermsSuccess, getTermsFailure } from "./action";
import { getTermsAPI } from "../../Services/api_Helper";

function* fetchTermsSaga() {
  try {
    // const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    // const token = registerUser?.access_token;
    // if (!token) throw new Error("Authentication details missing.");

    const response = yield call(getTermsAPI);
    // Dispatch only the `data` array part:
    yield put(getTermsSuccess(response.data));
  } catch (error) {
    yield put(getTermsFailure(error.message || "Something went wrong"));
  }
}


export function* watchGetTerms() {
  yield takeLatest(GET_TERMS_REQUEST, fetchTermsSaga);
}