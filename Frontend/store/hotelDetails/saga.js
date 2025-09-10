import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_HOTEL_DATA,
  GET_CRUISE_DATA,
  FETCH_FOOD_DRINK_DATA_REQUEST,
  GET_AESTHETICS_DATA,
  GET_RELAXATION_DATA,
  GET_ARTCULTURE_DATA,
  GET_MUSIC_DATA,
  GET_AMUSEMENTPARK_DATA,
  GET_SPORTS_DATA,
  GET_GUIDED_TOURES_REQUEST,
  GET_EVENTS_REQUEST,
  GET_AVAILABLE_AESTHETICS_SLOTS,
  GET_AVAILABLE_RELAXATION_SLOTS,
  GET_AVAILABLE_ART_AND_CULTURE_SLOTS,
  GET_AVAILABLE_NIGHI_CLUBES_SLOTS,
  GET_AVAILABLE_EXPERIENCE_SLOTS,
  GET_AVAILABLE_AMUSMENT_CHILD_ANIMAL_EXP_SLOTS
} from "./actionType";
import {
  fetcheHotelDataSuccess,
  fetcheHotelDataFailure,
  fetchAestheticsDataSuccess,
  fetchAestheticsDataFailure,
  fetchFoodDrinkSuccess,
  fetchFoodDrinkFailure,
  fetchRelaxationDataSuccess,
  fetchRelaxationDataFailure,
  fetchArtCultureDataSuccess,
  fetchArtCultureDataFailure,
  fetchMusicDataSuccess,
  fetchMusicDataFailure,
  fetchAmusementDataSuccess,
  fetchAmusementDataFailure,
  fetchSportsDataSuccess,
  fetchSportsDataFailure,
  fetcheCruiseDataSuccess,
  fetcheCruiseDataFailure,
  fetchGuidedTouresSuccess,
  fetchGuidedTouresFailure,
  fetchEventsDataSuccess,
  fetchEventsDataFailure
} from "./action";
import {
  getHotelAvailability, getAestheticsData, getCruiseAvailability, getRelaxationData,
  getArtCultureData, getMusicData, getAmusementData, getSportsData, getfoodDrinkApi,
  getGuidedTouresApi, getExperienceEventsApi, getAvailableAestheticsSlots, getAvailableRelaxationSlots,
  getAvailableArtAndCultureSlots, getAvailableAmusmentChildAnimalExpSlots,
  getAvailableNightClubesSlots, getAvailableExperienceSlots
} from "@/Services/api_Helper";

function* hotelDetailsSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getHotelAvailability, payload);
    if (response) {
      yield put(fetcheHotelDataSuccess(response));
    } else {
      yield put(fetcheHotelDataFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetcheHotelDataFailure(error.message || "Failed to fetch hotel details")
    );
  }
}

function* cruiseDetailsSaga(action) {
  try {
    const { payload } = action;
    console.log("CruiseSagaPayload:", payload);
    const response = yield call(getCruiseAvailability, payload);
    console.log("CruiseSagaapiResponse:", response);
    if (response) {
      yield put(fetcheCruiseDataSuccess(response));
    } else {
      yield put(fetcheCruiseDataFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetcheCruiseDataFailure(error.message || "Failed to fetch hotel details")
    );
  }
}

// Aesthetics
function* getAestheticsDataSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getAestheticsData, payload);
    if (response) {
      yield put(fetchAestheticsDataSuccess(response));
    } else {
      yield put(fetchAestheticsDataFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchAestheticsDataFailure(error.message || "Failed to fetch Aesthetic details")
    );
  }
}

// Relaxation
function* getRelaxationDataSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getRelaxationData, payload);
    if (response) {
      yield put(fetchRelaxationDataSuccess(response));
    } else {
      yield put(fetchRelaxationDataFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchRelaxationDataFailure(error.message || "Failed to fetch Aesthetic details")
    );
  }
}

// Art & Culture
function* getArtCultureDataSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getArtCultureData, payload);
    if (response) {
      yield put(fetchArtCultureDataSuccess(response));
    } else {
      yield put(fetchArtCultureDataFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchArtCultureDataFailure(error.message || "Failed to fetch Art&Culture details")
    );
  }
}

// Music
function* getMusicDataSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getMusicData, payload);
    if (response) {
      yield put(fetchMusicDataSuccess(response));
    } else {
      yield put(fetchMusicDataFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchMusicDataFailure(error.message || "Failed to fetch Music&Culture details")
    );
  }
}

// Experience ( Amusement Park )
function* getAmusemenDataSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getAmusementData, payload);
    if (response) {
      yield put(fetchAmusementDataSuccess(response));
    } else {
      yield put(fetchAmusementDataFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchAmusementDataFailure(error.message || "Failed to fetch Amusement details")
    );
  }
}

// Experience ( Sports & Nauticalactivity )
function* getSportsDataSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getSportsData, payload);
    if (response) {
      yield put(fetchSportsDataSuccess(response));
    } else {
      yield put(fetchSportsDataFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchSportsDataFailure(error.message || "Failed to fetch sports details")
    );
  }
}

function* fetchFoodDringSaga(action) {

  try {
    const { payload } = action;
    const response = yield call(getfoodDrinkApi, payload);
    //  console.log("API response:", response);
    if (response?.statusCode === 200) {
      yield put(fetchFoodDrinkSuccess(response?.data));
    } else {
      yield put(fetchFoodDrinkFailure(response?.message));
    }
  } catch (error) {
    yield put(
      fetchFoodDrinkFailure(error.message || "Failed to fetch Food Drink Details")
    );

  }

}

function* getGuidedTouresSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getGuidedTouresApi, payload);
    if (response) {
      yield put(fetchGuidedTouresSuccess(response));
    } else {
      yield put(fetchGuidedTouresFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchGuidedTouresFailure(error.message || "Failed to fetch sports details")
    );
  }
}

function* getEventsSaga(action) {
  try {
    const { payload } = action;
    const response = yield call(getExperienceEventsApi, payload);
    if (response) {
      yield put(fetchEventsDataSuccess(response));
    } else {
      yield put(fetchEventsDataFailure(response.message));
    }
  } catch (error) {
    yield put(
      fetchEventsDataFailure(error.message || "Failed to fetch sports details")
    );
  }
}

// Available Aesthetics
function* getAvailableAestheticsDataSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getAvailableAestheticsSlots, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Available Relaxation Slots
function* getAvailableRelaxationDataSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getAvailableRelaxationSlots, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Available Art&Culture Slots
function* getAvailableArtAndCultureDataSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getAvailableArtAndCultureSlots, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
// Available NightClubes Slots
function* getAvailableNightClubesDataSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getAvailableNightClubesSlots, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Available Experience
function* getAvailableExperienceDataSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getAvailableExperienceSlots, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Available Experience ( amusment/children/animal/exp. )
function* getAvailableAmusmentChildAnimalExpDataSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getAvailableAmusmentChildAnimalExpSlots, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

// Watch for the FETCH_USER_PROFILE action
export function* watchHotelData() {
  yield takeLatest(GET_HOTEL_DATA, hotelDetailsSaga);
  yield takeLatest(GET_CRUISE_DATA, cruiseDetailsSaga);
  yield takeLatest(GET_AESTHETICS_DATA, getAestheticsDataSaga);
  yield takeLatest(FETCH_FOOD_DRINK_DATA_REQUEST, fetchFoodDringSaga);
  yield takeLatest(GET_RELAXATION_DATA, getRelaxationDataSaga);
  yield takeLatest(GET_ARTCULTURE_DATA, getArtCultureDataSaga);
  yield takeLatest(GET_MUSIC_DATA, getMusicDataSaga);
  yield takeLatest(GET_AMUSEMENTPARK_DATA, getAmusemenDataSaga);
  yield takeLatest(GET_SPORTS_DATA, getSportsDataSaga);
  yield takeLatest(GET_GUIDED_TOURES_REQUEST, getGuidedTouresSaga);
  yield takeLatest(GET_EVENTS_REQUEST, getEventsSaga);
  yield takeLatest(GET_AVAILABLE_AESTHETICS_SLOTS, getAvailableAestheticsDataSaga);
  yield takeLatest(GET_AVAILABLE_RELAXATION_SLOTS, getAvailableRelaxationDataSaga);
  yield takeLatest(GET_AVAILABLE_ART_AND_CULTURE_SLOTS, getAvailableArtAndCultureDataSaga);
  yield takeLatest(GET_AVAILABLE_NIGHI_CLUBES_SLOTS, getAvailableNightClubesDataSaga);
  yield takeLatest(GET_AVAILABLE_EXPERIENCE_SLOTS, getAvailableExperienceDataSaga);
  yield takeLatest(GET_AVAILABLE_AMUSMENT_CHILD_ANIMAL_EXP_SLOTS, getAvailableAmusmentChildAnimalExpDataSaga);
}
