import {  POST_FEEDBACK_FORM_REQUEST } from "./actionType";

import { call, takeLatest} from "redux-saga/effects";

import {  postFeedBackFormApi } from "../../Services/api_Helper";





function* postFeedBackFormSaga(action) {
    const callback = action.callback;
    try {

        const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
        const token = registerUser?.access_token;
        if (!token) {
            throw new Error("Authentication details missing.");
        }

        const formData = action.payload;

        const response = yield call(postFeedBackFormApi, formData,token);
        if (callback) {
            callback(response, null);
        }

    } catch (error) {
        if (callback) {
            callback(null, error);
        }
    }

}


export function* watchFeedBackForm() {
  
    yield takeLatest(POST_FEEDBACK_FORM_REQUEST, postFeedBackFormSaga);
}

