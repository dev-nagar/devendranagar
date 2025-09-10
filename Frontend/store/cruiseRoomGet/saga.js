import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_CRUISE_ROOM,
  GET_CRUISE_ROOM_SUCCESS,
  GET_CRUISE_ROOM_FAILURE,
} from "./actionType";
import {
  fetcCruiseRoom,
  fetcCruiseRoomSuccess,
  fetcCruiseRoomFailure,
} from "./action";
import { getCruiseRoomData } from "@/Services/api_Helper";

function* cruiseRoomGetSaga(action) {
  try {
    // const { payload } = action;
    const response = yield call(getCruiseRoomData);

    if (response) {
      yield put(fetcCruiseRoomSuccess(response));
    } else {
      yield put(fetcCruiseRoomFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetcCruiseRoomFailure(error.message || "Failed to fetch user profile")
    );
  }
}
export function* watchCruiseRoomGet() {
  yield takeLatest(GET_CRUISE_ROOM, cruiseRoomGetSaga);
}