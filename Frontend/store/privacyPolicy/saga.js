import { FETCH_PRIVACY_POLICY_REQUEST, POST_PRIVACY_POLICY_REQUEST, FETCH_PRIVACY_POLICY_SUCCESS, FETCH_PRIVACY_POLICY_FAILURE } from "./actionType";

import { call, takeLatest, put } from "redux-saga/effects";

import { getPrivacyPolicyApi, postPrivacyPolicayApi } from "../../Services/api_Helper";



function* fetchPrivacyPolicySaga(action) {
    const callback = action.callback;

    // console.log("action",action);
    try {

        const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
        const token = registerUser?.access_token;
        if (!token) {
            throw new Error("Authentication details missing.");
        }


        const response = yield call(getPrivacyPolicyApi, token);

        console.log(" API success:", response);


        if (callback) {
            callback(response, null);
        }
    } catch (error) {



        if (callback) {
            callback(null, error);
        }
    }



}

function* postPrivacyPolicySaga(action) {
    const callback = action.callback;
    try {

        const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
        const token = registerUser?.access_token;
        if (!token) {
            throw new Error("Authentication details missing.");
        }

        const response = yield call(postPrivacyPolicayApi, action.payload,token);
        if (callback) {
            callback(response, null);
        }

    } catch (error) {
        if (callback) {
            callback(null, error);
        }
    }

}


export function* watchPrivacyPolicy() {
    yield takeLatest(FETCH_PRIVACY_POLICY_REQUEST, fetchPrivacyPolicySaga);
    yield takeLatest(POST_PRIVACY_POLICY_REQUEST, postPrivacyPolicySaga);
}

