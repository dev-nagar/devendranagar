import { call, put, takeEvery } from "redux-saga/effects";
import { RetriveHelpSupport } from "@/Services/api_Helper";
import {
  GET_HELP_SUPPORT,
  GET_HELP_SUPPORT_SUCCESS,
  GET_HELP_SUPPORT_FAILURE,
} from "./actionType";
import { getHelpSupport, getHelpSupportSuccess, getHelpSupportFailure } from "./action";

function* getHelpSaga(action) {
  console.log("sagahhhhhhhhhhhhhhhhh");
  const { callback } = action;
  try {
    const response = yield call(RetriveHelpSupport);
    console.log("saga response ", response);
    yield put(getHelpSupportSuccess(response));
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put(
      getHelpSupportFailure({
        message: error.message || "Something went wrongsssss",
       })
    );
    if (callback) {
      callback(null, error.message || "Something went wrong");
    }
  }
}

function* getHelpSupportSaga() {
  yield takeEvery(GET_HELP_SUPPORT, getHelpSaga);
}

export { getHelpSupportSaga };
