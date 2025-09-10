import {
  GET_HOTEL_DATA,
  GET_HOTEL_DATA_SUCCESS,
  GET_HOTEL_DATA_FAILURE,
  GET_CRUISE_DATA,
  GET_CRUISE_DATA_SUCCESS,
  GET_CRUISE_DATA_FAILURE,
  GET_AESTHETICS_DATA,
  GET_AESTHETICS_DATA_SUCCESS,
  GET_AESTHETICS_DATA_FAILURE,
  FETCH_FOOD_DRINK_DATA_REQUEST,
  FETCH_FOOD_DRINK_DATA_SUCCESS,
  FETCH_FOOD_DRINK_DATA_FAILURE,
  GET_RELAXATION_DATA,
  GET_RELAXATION_DATA_SUCCESS,
  GET_RELAXATION_DATA_FAILURE,
  GET_ARTCULTURE_DATA,
  GET_ARTCULTURE_DATA_SUCCESS,
  GET_ARTCULTURE_DATA_FAILURE,
  GET_MUSIC_DATA,
  GET_MUSIC_DATA_SUCCESS,
  GET_MUSIC_DATA_FAILURE,
  GET_SPORTS_DATA,
  GET_AMUSEMENTPARK_DATA,
  GET_AMUSEMENTPARK_DATA_SUCCESS,
  GET_AMUSEMENTPARK_DATA_FAILURE,
  GET_SPORTS_DATA_SUCCESS,
  GET_SPORTS_DATA_FAILURE,
  GET_GUIDED_TOURES_REQUEST,
  GET_GUIDED_TOURES_SUCCESS,
  GET_GUIDED_TOURES_FAILURE,
  GET_EVENTS_REQUEST,
  GET_EVENTS_SUCCESS,
  GET_EVENTS_FAILURE,
  GET_AVAILABLE_AESTHETICS_SLOTS,
  GET_AVAILABLE_RELAXATION_SLOTS,
  GET_AVAILABLE_ART_AND_CULTURE_SLOTS,
  GET_AVAILABLE_NIGHI_CLUBES_SLOTS,
  GET_AVAILABLE_EXPERIENCE_SLOTS,
  GET_AVAILABLE_AMUSMENT_CHILD_ANIMAL_EXP_SLOTS
} from "./actionType";

export const fetcheHotelData = (companyID,productID,headerFilter) => {
  return {
    type: GET_HOTEL_DATA,
    payload: {companyID, productID,headerFilter },
  };
};

export const fetcheHotelDataSuccess = (data) => ({
  type: GET_HOTEL_DATA_SUCCESS,
  payload: data,
});

export const fetcheHotelDataFailure = (error) => ({
  type: GET_HOTEL_DATA_FAILURE,
  payload: error,
});

export const fetcheCruiseData = (companyID,productID,headerFilter ) => {
  return {
    type: GET_CRUISE_DATA,
    payload: { companyID, productID, headerFilter },
  };
};
export const fetcheCruiseDataSuccess = (data) => ({
  type: GET_CRUISE_DATA_SUCCESS,
  payload: data,
});

export const fetcheCruiseDataFailure = (error) => ({
  type: GET_CRUISE_DATA_FAILURE,
  payload: error,
});

// Aesthetics
export const fetchAestheticsData = (productID) => {
  return {
    type: GET_AESTHETICS_DATA,
    payload: { productID },
  };
};

export const fetchAestheticsDataSuccess = (data) => ({
  type: GET_AESTHETICS_DATA_SUCCESS,
  payload: data,
});

export const fetchAestheticsDataFailure = (error) => ({
  type: GET_AESTHETICS_DATA_FAILURE,
  payload: error,
});

export const fetchFoodDrinkRequest = (payload) => ({
  type: FETCH_FOOD_DRINK_DATA_REQUEST,
  payload,

})
export const fetchFoodDrinkSuccess = (data) => ({
  type: FETCH_FOOD_DRINK_DATA_SUCCESS,
  payload: data,

})
export const fetchFoodDrinkFailure = (error) => ({
  type: FETCH_FOOD_DRINK_DATA_FAILURE,
  payload: error,
})
// Relaxation
export const fetchRelaxationData = (productID) => {
  return {
    type: GET_RELAXATION_DATA,
    payload: { productID },
  };
};

export const fetchRelaxationDataSuccess = (data) => ({
  type: GET_RELAXATION_DATA_SUCCESS,
  payload: data,
});

export const fetchRelaxationDataFailure = (error) => ({
  type: GET_RELAXATION_DATA_FAILURE,
  payload: error,
});

// Art & Culture
export const fetchArtCultureData = (productID) => {
  return {
    type: GET_ARTCULTURE_DATA,
    payload: { productID },
  };
};

export const fetchArtCultureDataSuccess = (data) => ({
  type: GET_ARTCULTURE_DATA_SUCCESS,
  payload: data,
});

export const fetchArtCultureDataFailure = (error) => ({
  type: GET_ARTCULTURE_DATA_FAILURE,
  payload: error,
});

// Music
export const fetchMusicData = (productID) => {
  return {
    type: GET_MUSIC_DATA,
    payload: { productID },
  };
};

export const fetchMusicDataSuccess = (data) => ({
  type: GET_MUSIC_DATA_SUCCESS,
  payload: data,
});

export const fetchMusicDataFailure = (error) => ({
  type: GET_MUSIC_DATA_FAILURE,
  payload: error,
});

// Experience ( Amusement Park )
export const fetchAmusementData = (productID) => {
  return {
    type: GET_AMUSEMENTPARK_DATA,
    payload: { productID },
  };
};

export const fetchAmusementDataSuccess = (data) => ({
  type: GET_AMUSEMENTPARK_DATA_SUCCESS,
  payload: data,
});

export const fetchAmusementDataFailure = (error) => ({
  type: GET_AMUSEMENTPARK_DATA_FAILURE,
  payload: error,
});

// Experience ( Sports & Nauticalactivity )
export const fetchSportsData = (productID) => {
  return {
    type: GET_SPORTS_DATA,
    payload: { productID },
  };
};

export const fetchSportsDataSuccess = (data) => ({
  type: GET_SPORTS_DATA_SUCCESS,
  payload: data,
});

export const fetchSportsDataFailure = (error) => ({
  type: GET_SPORTS_DATA_FAILURE,
  payload: error,
});

export const fetchGuidedTouresData = (productID) => {
  return {
    type: GET_GUIDED_TOURES_REQUEST,
    payload: { productID },
  };
};

export const fetchGuidedTouresSuccess = (data) => ({
  type: GET_GUIDED_TOURES_SUCCESS,
  payload: data,
});

export const fetchGuidedTouresFailure = (error) => ({
  type: GET_GUIDED_TOURES_FAILURE,
  payload: error,
});


export const fetchEventsData = (productID) => {
  return {
    type: GET_EVENTS_REQUEST,
    payload: { productID },
  };
};

export const fetchEventsDataSuccess = (data) => ({
  type: GET_EVENTS_SUCCESS,
  payload: data,
});

export const fetchEventsDataFailure = (error) => ({
  type: GET_EVENTS_FAILURE,
  payload: error,
});

// Available Aesthetic
export const fetchAvailableAestheticSlots = (payload,callback) => {
  return {
    type: GET_AVAILABLE_AESTHETICS_SLOTS,
    payload: payload,
    callback
  };
};

// Available Relaxations
export const fetchAvailableRelaxationSlots = (payload,callback) => {
  return {
    type: GET_AVAILABLE_RELAXATION_SLOTS,
    payload: payload,
    callback
  };
};

// Available Art&Culture
export const fetchAvailableArtAndCultureSlots = (payload,callback) => {
  return {
    type: GET_AVAILABLE_ART_AND_CULTURE_SLOTS,
    payload: payload,
    callback
  };
};

// Available Aesthetic
export const fetchAvailableNightClubesSlots = (payload,callback) => {
  return {
    type: GET_AVAILABLE_NIGHI_CLUBES_SLOTS,
    payload: payload,
    callback
  };
};

// Available Experience
export const fetchAvailableExperienceSlots = (payload,callback) => {
  return {
    type: GET_AVAILABLE_EXPERIENCE_SLOTS,
    payload: payload,
    callback
  };
};

// Available Experience ( amusment/children/animal/exp. )
export const fetchAvailableAmusmentChildAnimalExpSlots = (payload,callback) => {
  return {
    type: GET_AVAILABLE_AMUSMENT_CHILD_ANIMAL_EXP_SLOTS,
    payload: payload,
    callback
  };
};