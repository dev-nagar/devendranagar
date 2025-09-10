import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_FEEDBACK,
  GET_FEEDBACK_SUCCESS,
  GET_FEEDBACK_FAILURE,
} from "./actionType";
import {
  fetchFeedback,
  getFeedbackSuccess,
  getFeedbackFailure,
} from "./action";
import { getFeedback } from "@/Services/api_Helper"; // API call function

// function* feedbackSaga(action) {
//   try {
//     const { payload } = action; // Extract payload and callback

//     const response = yield call(getFeedback,payload);

//     if (response.status) {
//       // ✅ Dispatch only the `user` object, not the entire response
//       yield put(getFeedbackSuccess(response));
//     } else {
//       yield put(getFeedbackFailure(response.message));
//     }
//   } catch (error) {
//     yield put(
//         getFeedbackFailure(error.message || "Failed to fetch user profile")
//     );
//   }
// }

function* feedbackSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getFeedback, payload);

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
export function* watchFeedback() {
  yield takeLatest(FETCH_FEEDBACK, feedbackSaga);
}
