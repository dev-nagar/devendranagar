import { call, put, takeLatest } from "redux-saga/effects";
import {
    FETCH_ABOUT,
    GET_ABOUT_SUCCESS,
    GET_ABOUT_FAILURE,
} from "./actionType";
import {
    fetchAbout,
    getAboutSuccess,
    getAboutFailure,
} from "./action";
import { getAbout } from "@/Services/api_Helper"; // API call function

function* aboutSaga(action) {
    try {
        const { payload } = action; 
        const response = yield call(getAbout, payload);
       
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
export function* watchAbout() {
    yield takeLatest(FETCH_ABOUT, aboutSaga);
}