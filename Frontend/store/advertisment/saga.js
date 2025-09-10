import { call, put, takeLatest } from "redux-saga/effects";
import {
    GET_ADVERTISMENT_REQUEST,
    ADVERTISMENT_ID_REQUEST,
} from "./actionType";

import { getAdvertismentApi,getAdvertismentIdApi } from "@/Services/api_Helper";
function* getAdvertismentSaga(action) {
    const callback = action.callback;
    try {
        const response = yield call(getAdvertismentApi);
        if (callback) {
            callback(response, null);
        }
    } catch (error) {
        if (callback) {
            callback(null, error);
        }
    }
}
function* getAdvertismentIdSaga(action) {
    const callback = action.callback;
    try {
        const response = yield call(getAdvertismentIdApi,action.id);
        if (callback) {
            callback(response, null);
        }
    } catch (error) {
        if (callback) {
            callback(null, error);
        }
    }
}
export function* watchAdvertisment() {
    yield takeLatest(GET_ADVERTISMENT_REQUEST, getAdvertismentSaga);
    yield takeLatest(ADVERTISMENT_ID_REQUEST,getAdvertismentIdSaga);

}