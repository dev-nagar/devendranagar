import { takeEvery, fork, put, all, call } from "redux-saga/effects";
import {
  UPDATE_CATEGORY,
  GET_SUBSCRIPTION_LIST,
  GET_LANGUAGE_LIST,
  UPDATE_LANGUAGE,
  UPDATE_COUNTRY,
  UPDATE_PRO_CATEGORY,
  GET_SUB_CATEGORY_BY_CATEGORY,
  ADD_CARD_USER,
  GET_PRO_USER_DETIALS,
  ADD_USER_STRIPE_CUSTOMER,
  ADD_USER_PAYMENT_ORDER,
  CREATE_USER_ORDER,
  CREATE_USER_ORDER_TRAVEL_CRUISES,
  CREATE_USER_ORDER_TRAVEL_HOTEL,
  CREATE_USER_ORDER_MUSIC_CONCERT,
  CREATE_USER_ORDER_AESTHETIC,
  CREATE_USER_ORDER_RELAXATION,
  CREATE_USER_ORDER_ARTCULTURE,
  CREATE_USER_ORDER_AMUSMENTPARK_CHILDREN,
  CREATE_USER_ORDER_EVENT_WORKSHOP,
  CREATE_USER_ORDER_SPORT_TOUR_NAUTICAL,
  GET_NOTIFICATION_COUNT
} from "./actionTypes";

import {
  getSubscriptionPlanListData,
  updateUserDetailsApi,
  getSubCategoryListByCategoryData,
  addCardUserData,
  getProUserDetailsApi,
  addUserStripeCustomerAPI,
  addUserPaymentOrderAPI,
  createUserOrderAPI,
  createUserOrderTravelCruisesAPI,
  createUserOrderTravelHotelAPI,
  createUserOrderMusicConcertAPI,
  createUserOrderAestheticAPI,
  createUserOrderRelaxationAPI,
  createUserOrderArtCultureAPI,
  createUserOrderAmusmentparkActivitiesForChildrenAPI,
  createUserOrderEventWorkshopAPI,
  createUserOrderSportTourNauticalAPI,
  getLanguagesAPI,
  getNotificationCountAPI
} from "@/Services/api_Helper";
import {
  getSubscriptionListFailure,
  getSubscriptionListSuccess,
  updateLanguageSuccess,
  updateLanguageFailure,
} from "./action";

// Worker saga: makes the API call when watcher saga sees the action
function* fetchSubscriptionSaga(action) {
  try {
    const response = yield call(getSubscriptionPlanListData, action.payload); // Calling the API service

    if (response.status) {
      yield put(getSubscriptionListSuccess(response.data)); // On success, dispatch success action
    } else {
      yield put(getSubscriptionListFailure("Failed to fetch plans")); // Dispatch failure action
      yield put(fetchPlansFailure("Failed to fetch plans")); // Dispatch failure action
    }
  } catch (error) {
    yield put(fetchPlansFailure(error.message)); // Dispatch failure action in case of error
  }
}

function* updateLanguage(action) {
  // const token = localStorage.getItem("userToken"); // Retrieve token
  const { userID, payload, callback } = action;  // ✅ Destructure properly

  const registerUser = JSON.parse(localStorage.getItem("registeruser"));
  var token = registerUser?.access_token;

  try {
    const response = yield call(updateUserDetailsApi, userID, action.payload, token);

    if (response.status) {
      yield put(updateLanguageSuccess(response.message));

      // Execute callback if provided
      if (action.callback) {
        action.callback(response, null);
      }
    } else {
      yield put(updateLanguageFailure("language is not update"));

      if (action.callback) {
        action.callback(null, "language is not update");
      }
    }
  } catch (error) {
    yield put(updateLanguageFailure(error.message));

    if (action.callback) {
      action.callback(null, error.message);
    }
  }
}

function* updateCountry(action) {
  const { userID, payload, callback } = action;  // ✅ Destructure properly
  const registerUser = JSON.parse(localStorage.getItem("registeruser"));
  var token = registerUser?.user?.access_token;
  try {
    const response = yield call(updateUserDetailsApi, userID, action.payload, token);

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

function* updateCategory(action) {
  const { userID, payload, callback } = action;  // ✅ Destructure properly
  const registerUser = JSON.parse(localStorage.getItem("registeruser"));
  var token = registerUser?.access_token;
  try {
    const response = yield call(updateUserDetailsApi, userID, action.payload, token);

    if (action.callback) {
      action.callback(response, null);
    }
  } catch (error) {
    if (action.callback) {
      action.callback(null, error.message);
    }
  }
}

function* updateProCategory(action) {
  var token = localStorage.getItem("access_token");
  try {
    const response = yield call(updateUserDetailsApi, action.payload, token);

    if (action.callback) {
      action.callback(response, null);
    }
  } catch (error) {
    if (action.callback) {
      action.callback(null, error.message);
    }
  }
}

function* getSubCategoryListByCategorySaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getSubCategoryListByCategoryData, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* addCardUserSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(addCardUserData, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* getProUserDetilasSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getProUserDetailsApi, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* createUserOrderSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserOrderAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* createUserOrderTravelCruisesSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserOrderTravelCruisesAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* createUserOrderTravelHotelSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserOrderTravelHotelAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Music
function* createUserOrderMusicConcertSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserOrderMusicConcertAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Aesthetic
function* createUserOrderAestheticSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserOrderAestheticAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Relaxation
function* createUserOrderRelaxationSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserOrderRelaxationAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// ArtandCulture
function* createUserOrderArtCultureSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserOrderArtCultureAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Amusmentpark,ActivitiesForChildren
function* createUserOrderAmusmentparkActivitiesForChildrenSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserOrderAmusmentparkActivitiesForChildrenAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Event and Workshopbooking
function* createUserOrderEventWorkshopSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserOrderEventWorkshopAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Sport, Tour and Nautical
function* createUserOrderSportTourNautical(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(createUserOrderSportTourNauticalAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* addUserStripeCustomerSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(addUserStripeCustomerAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* addUserPaymentOrderSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(addUserPaymentOrderAPI, payload,
      {

      }
    );
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* getLanguagesSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getLanguagesAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
function* getNotificationCountSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getNotificationCountAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}


function* masterSaga() {
  yield takeEvery(UPDATE_CATEGORY, updateCategory);
  yield takeEvery(UPDATE_LANGUAGE, updateLanguage);
  yield takeEvery(UPDATE_COUNTRY, updateCountry);
  yield takeEvery(UPDATE_PRO_CATEGORY, updateProCategory);
  yield takeEvery(GET_SUB_CATEGORY_BY_CATEGORY, getSubCategoryListByCategorySaga);
  yield takeEvery(ADD_CARD_USER, addCardUserSaga);
  yield takeEvery(GET_PRO_USER_DETIALS, getProUserDetilasSaga);
  yield takeEvery(ADD_USER_STRIPE_CUSTOMER, addUserStripeCustomerSaga);
  yield takeEvery(ADD_USER_PAYMENT_ORDER, addUserPaymentOrderSaga);
  yield takeEvery(CREATE_USER_ORDER, createUserOrderSaga);
  yield takeEvery(CREATE_USER_ORDER_TRAVEL_CRUISES, createUserOrderTravelCruisesSaga);
  yield takeEvery(CREATE_USER_ORDER_TRAVEL_HOTEL, createUserOrderTravelHotelSaga);
  yield takeEvery(CREATE_USER_ORDER_MUSIC_CONCERT, createUserOrderMusicConcertSaga);
  yield takeEvery(CREATE_USER_ORDER_AESTHETIC, createUserOrderAestheticSaga);
  yield takeEvery(CREATE_USER_ORDER_RELAXATION, createUserOrderRelaxationSaga);
  yield takeEvery(CREATE_USER_ORDER_ARTCULTURE, createUserOrderArtCultureSaga);
  yield takeEvery(CREATE_USER_ORDER_AMUSMENTPARK_CHILDREN, createUserOrderAmusmentparkActivitiesForChildrenSaga);
  yield takeEvery(CREATE_USER_ORDER_EVENT_WORKSHOP, createUserOrderEventWorkshopSaga);
  yield takeEvery(CREATE_USER_ORDER_SPORT_TOUR_NAUTICAL, createUserOrderSportTourNautical);
  yield takeEvery(GET_LANGUAGE_LIST, getLanguagesSaga);
  yield takeEvery(GET_NOTIFICATION_COUNT, getNotificationCountSaga);
}

function* watchSubscriptionList() {
  yield takeEvery(GET_SUBSCRIPTION_LIST, fetchSubscriptionSaga);
}
export { masterSaga, watchSubscriptionList };
