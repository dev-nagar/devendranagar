import { call, put, takeLatest } from "redux-saga/effects";
import {
    GET_PROMOCODE,
    GET_PROMOCODE_SUCCESS,
    GET_PROMOCODE_FAILURE,
    ADD_NOTE,
    ADD_NOTE_SUCCESS,
    ADD_NOTE_FAILURE,
} from "./actionType";

import {
    fetchPromoCode,
    getPromoCodeSuccess,
    getPromoCodeFailure,
    addNote,
    addNoteSuccess,
    addNoteFailure,
} from "./action";
import { getCartPromoCode, postNote } from "@/Services/api_Helper"; // API call function

function* promoCodeSaga(action) {
    try {
        const { payload, callback } = action; // Extract payload and callback
        const response = yield call(getCartPromoCode, payload);
        yield put(getPromoCodeSuccess(response));
        if (callback) {
            callback(response, null);
        }
    } catch (error) {
        yield put(
            getPromoCodeFailure({
                message: error.message || "Something went wrong",
            })
        );
        if (callback) {
            callback(null, error.message || "Something went wrong");
        }
    }
}

function* addNoteSaga(action) {
    try {
        const { payload, callback } = action; // Extract payload and callback
     
        const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
        const token = registerUser?.access_token;
        if (!token) {
            throw new Error("Authentication details missing.");
        }
        const response = yield call(postNote, payload, token);
        yield put(addNoteSuccess(response));
        if (callback) {
            callback(response, null);
        }
    } catch (error) {
        yield put(
            addNoteFailure({
                message: error.message || "Something went wrong",
            })
        );
        if (callback) {
            callback(null, error.message || "Something went wrong");
        }
    }
}
// Watch for the FETCH_USER_PROFILE action
export function* watchPromoCode() {
    yield takeLatest(GET_PROMOCODE, promoCodeSaga);
    yield takeLatest(ADD_NOTE, addNoteSaga);
}