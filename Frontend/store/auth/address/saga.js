import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_ADDRESS_BY_COORDS_REQUEST,
  GET_ADDRESS_BY_COORDS_SUCCESS,
  GET_ADDRESS_BY_COORDS_FAILURE,
} from "./actionType";
import { getAddressByCoordsSuccess, getAddressByCoordsFailure } from "./action";
import { getAddressByCoords } from "@/Services/api_Helper";

function* fetchAddressByCoords(action) {
  try {
    const { latitude, longitude } = action.payload;
    const response = yield call(getAddressByCoords, latitude, longitude);
    yield put(getAddressByCoordsSuccess(response)); // Dispatch success action
  } catch (error) {
    yield put(getAddressByCoordsFailure(error.message)); // Dispatch failure action
  }
}

export function* watchGetAddressByCoords() {
  yield takeLatest(GET_ADDRESS_BY_COORDS_REQUEST, fetchAddressByCoords);
}
