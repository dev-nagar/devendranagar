import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_COMPANY_DETAIL,
  GET_COMPANY_DETAIL_SUCCESS,
  GET_COMPANY_DETAIL_FAILURE,
} from "./actionType";
import {
  fetchCompanyDetail,
  getCompanyDetailSuccess,
  getCompanyDetailFailure,
} from "./action";
import { getCompanyDetails } from "@/Services/api_Helper"; // API call function

function* companyDetailSaga(action) {
  // try {
  //     const { payload } = action;

  //     const response = yield call(getCompanyDetails,  payload);
  //     if (response) {
  //         yield put(getCompanyDetailSuccess(response));
  //     } else {
  //         yield put(getCompanyDetailFailure(response.message));
  //     }
  // } catch (error) {
  //     yield put(
  //         getCompanyDetailFailure(error.message || "Failed to fetch user profile")
  //     );
  // }

  const { payload } = action;
  try {
    const response = yield call(getCompanyDetails, payload);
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
export function* watchCompanyDetailSaga() {
  yield takeLatest(GET_COMPANY_DETAIL, companyDetailSaga);
}

// try {
//     const response = yield call(updateUserDetailsApi, userID, action.payload, token);

//     if (response.status) {
//       // Execute callback if provided
//       if (action.callback) {
//         action.callback(response, null);
//       }
//     } else {
//       if (action.callback) {
//         action.callback(null, "country is not update");
//       }
//     }
//   } catch (error) {
//     if (action.callback) {
//       action.callback(null, error.message);
//     }
//   }
