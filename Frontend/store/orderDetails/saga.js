import { call, put, takeLatest } from "redux-saga/effects";
import {
  USER_ORDER_DETAILS,
  USER_ORDER_DETAILS_SUCCESS,
  USER_ORDER_DETAILS_FAILURE,
  SINGLE_USER_ORDER_DETAILS,
  CREATE_USER_TICKET_MANAGEMENT,
  TRACK_ORDER_DETAILS,
  ORDER_CANCEL_REQUEST,
  GET_CANCEL_REASON_REQUEST,
  PRODUCT_RATING_REQUEST,
  COMPANY_RATING_REQUEST,
  REASON_REFUND_REQUEST,
  RETURN_REQUEST,
  MEDIA_URL_REQUEST
} from "./actionType";
import {
  getUserOrderDetails,
  getUserOrderDetailsSuccess,
  getUserOrderDetailsFailure,
  getUserSingleOrderDetailsSuccess,
  getUserSingleOrderDetailsFailure,
} from "./action";
import {
  getUserOrdersDetail, getSingleOrderDetailsData,
  createUserTicketManagement, trackOrderDetailsGet,
  orderCancelApi, getCancelReasonApi, productRatingApi,
  companyRatingApi,reasonRefundApi,returnRequestApi,
  mediaUrlApi
} from "@/Services/api_Helper";

function* userOrderDetailsSaga(action) {
  const { payload, callback } = action;
  try {
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = registerUser?.access_token;
    if (!token) {
      throw new Error("Authentication details missing.");
    }
    const response = yield call(getUserOrdersDetail, payload, token);
    yield put(getUserOrderDetailsSuccess(response));
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put(
      getUserOrderDetailsFailure({
        message: error.message || "Something went wrong",
      })
    );
    if (callback) {
      callback(null, error.message || "Something went wrong");
    }
  }
}

// function* getSingleOrderDetailsSaga(action) {
//   const { payload, callback } = action;
//   try {
//     const response = yield call(getSingleOrderDetailsData, payload);
//     if (callback) {
//       callback(response);
//     }
//   } catch (error) {
//     if (callback) {
//       callback(null, error);
//     }
//   }
// }

function* getSingleOrderDetailsSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getSingleOrderDetailsData, payload);
    yield put(getUserSingleOrderDetailsSuccess(response));
    if (callback) {
      callback(response);
    }
  } catch (error) {
    yield put(getUserSingleOrderDetailsFailure(error));
    if (callback) {
      callback(null, error);
    }
  }
}

function* createUserTicketManagementSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserTicketManagement, payload);
    console.log("response in saga", response);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* getOrderTrackSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(trackOrderDetailsGet, payload);
    console.log("response inffffffff saga", response);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* orderCancelSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(orderCancelApi, action.order_id, action.payload);

    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* getCancelReasonSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(getCancelReasonApi, action.order_id);

    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* productRatingSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(productRatingApi, payload);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* companyRatingSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(companyRatingApi, payload);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }

}
function* reasonRefundSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(reasonRefundApi);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* returnRequestSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(returnRequestApi,action.formData);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* mediaUrlSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(mediaUrlApi,action.formData);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
export function* watchUserOrderDetail() {
  yield takeLatest(USER_ORDER_DETAILS, userOrderDetailsSaga);
  yield takeLatest(SINGLE_USER_ORDER_DETAILS, getSingleOrderDetailsSaga);
  yield takeLatest(CREATE_USER_TICKET_MANAGEMENT, createUserTicketManagementSaga);
  yield takeLatest(TRACK_ORDER_DETAILS, getOrderTrackSaga);
  yield takeLatest(ORDER_CANCEL_REQUEST, orderCancelSaga);
  yield takeLatest(GET_CANCEL_REASON_REQUEST, getCancelReasonSaga);
  yield takeLatest(PRODUCT_RATING_REQUEST, productRatingSaga);
  yield takeLatest(COMPANY_RATING_REQUEST, companyRatingSaga);
  yield takeLatest(REASON_REFUND_REQUEST, reasonRefundSaga);
  yield takeLatest(RETURN_REQUEST,returnRequestSaga);
  yield takeLatest(MEDIA_URL_REQUEST,mediaUrlSaga);
}