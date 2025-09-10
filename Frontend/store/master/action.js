import {
  GET_CONTINENT_LIST,
  GET_COUNTRY_LIST,
  GET_LANGUAGE_LIST,
  POST_GENERAL_INFORMATION,
  SAVE_PROFESIONAL_USER,
  EDIT_PROFESIONAL_USER,
  DELETE_PROFASIONAL_USER,
  SAVE_ROLE_PERMISSION_REQUEST,
  ADD_SUBSCRIPTION,
  EDIT_SUBSCRIPTION,
  DELETE_SUBSCRIPTION,
  UPDATE_CATEGORY_ORDER,
  UPDATE_CATEGORY,
  FETCH_SUB_CATEGORY,
  FETCH_LANGUAGE_DATA,
  GET_SUBSCRIPTION_LIST,
  GET_SUBSCRIPTION_LIST_FAILURE,
  GET_SUBSCRIPTION_LIST_SUCCESS,
  UPDATE_LANGUAGE,
  UPDATE_LANGUAGE_SUCCESS,
  UPDATE_LANGUAGE_FAILURE,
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

export const updateCategoryOrderRequest = (categories) => ({
  type: UPDATE_CATEGORY_ORDER,
  payload: categories,
});
export const getContinentListData = ({ }, callback) => ({
  type: GET_CONTINENT_LIST,
  payload: {},
  callback,
});

export const getCountryListData = (payload, callback) => ({
  type: GET_COUNTRY_LIST,
  payload, // This will be empty
  callback,
});
export const getSubscriptionListData = (payload, callback) => {
  return {
    type: GET_SUBSCRIPTION_LIST,
    payload, // Pass id as part of the payload
    callback, // Callback to be triggered after action completes
  };
};

export const getSubscriptionListSuccess = (data) => ({
  type: GET_SUBSCRIPTION_LIST_SUCCESS,
  payload: data,
});

export const getSubscriptionListFailure = (error) => ({
  type: GET_SUBSCRIPTION_LIST_FAILURE,
  payload: error,
});

export const registerProfessionalUser = (data, callback) => ({
  type: REGISTER_PROFESSIONAL_USER,
  payload: { data },
  callback,
});
export const getLanguageListData = ({ }, callback) => ({
  type: GET_LANGUAGE_LIST,
  payload: {},
  callback,
});

export const postGeneralInformation = (data, callback) => ({
  type: POST_GENERAL_INFORMATION,
  payload: { data },
  callback,
});

export const saveProfesionalUser = (payload, callback) => ({
  type: SAVE_PROFESIONAL_USER,
  payload,
  callback,
});

export const editProfesionalUser = (categoryData) => ({
  type: EDIT_PROFESIONAL_USER,
  payload: categoryData,
});
export const DeleteProfasionalUser = (proId) => ({
  type: DELETE_PROFASIONAL_USER,
  payload: proId,
});

export const saveRolePermissionRequest = (payload) => ({
  type: SAVE_ROLE_PERMISSION_REQUEST,
  payload,
});

export const addSubscription = (data) => ({
  type: ADD_SUBSCRIPTION,
  payload: data,
});

export const editSubscription = (data) => ({
  type: EDIT_SUBSCRIPTION,
  payload: data,
});

export const deleteSubscription = (id) => ({
  type: DELETE_SUBSCRIPTION,
  payload: id,
});
export const deleteCategoryRequest = (id) => ({
  type: DELETE_SUBSCRIPTION,
  payload: id,
});
export const getSubCategoryData = (callback) => ({
  type: FETCH_SUB_CATEGORY,
  // payload: {},
  callback,
});
export const getLanguageData = (callback) => ({
  type: FETCH_LANGUAGE_DATA,
  // payload: {},
  callback,
});

export const updateLanguage = (userID, payload, callback) => {
  return { type: UPDATE_LANGUAGE, userID, payload, callback };
};

export const updateLanguageSuccess = (payload) => ({
  type: UPDATE_LANGUAGE_SUCCESS,
  payload,
});

export const updateLanguageFailure = (payload) => ({
  type: UPDATE_LANGUAGE_FAILURE,
  payload,
});

export const updateCountry = (userID, payload, callback) => ({
  type: UPDATE_COUNTRY,
  payload,
  callback,
  userID,
});
export const updateCategory = (userID, payload, callback) => ({
  type: UPDATE_CATEGORY,
  payload,
  callback,
  userID,
});
export const updateProCategory = (payload, callback) => ({
  type: UPDATE_PRO_CATEGORY,
  payload,
  callback,
});
export const getSubCategoryListByCategory = (data, callback) => ({
  type: GET_SUB_CATEGORY_BY_CATEGORY,
  payload: data,
  callback
});
export const addCardUser = (payload, callback) => ({
  type: ADD_CARD_USER,
  payload,
  callback,
});
export const getProUserDetails = (payload, callback) => ({
  type: GET_PRO_USER_DETIALS,
  payload,
  callback,
});

// use payment API For User
export const addUserStripeCustomer = (payload, callback) => ({
  type: ADD_USER_STRIPE_CUSTOMER,
  payload,
  callback,
});
// use payment API For User
export const addUserPaymentOrder = (payload, callback) => ({
  type: ADD_USER_PAYMENT_ORDER,
  payload,
  callback,
});
export const createUserOrder = (payload, callback) => ({
  type: CREATE_USER_ORDER,
  payload,
  callback,
});

export const createUserOrderTravelCruises = (payload, callback) => ({
  type: CREATE_USER_ORDER_TRAVEL_CRUISES,
  payload,
  callback,
});
export const createUserOrderTravelHotel = (payload, callback) => ({
  type: CREATE_USER_ORDER_TRAVEL_HOTEL,
  payload,
  callback,
});

// Music
export const createUserOrderMusicConcert = (payload, callback) => ({
  type: CREATE_USER_ORDER_MUSIC_CONCERT,
  payload,
  callback,
});

// Aesthetic
export const createUserOrderAesthetic = (payload, callback) => ({
  type: CREATE_USER_ORDER_AESTHETIC,
  payload,
  callback,
});

// Relaxation
export const createUserOrderRelaxation = (payload, callback) => ({
  type: CREATE_USER_ORDER_RELAXATION,
  payload,
  callback,
});

// ArtandCulture
export const createUserOrderArtCulture = (payload, callback) => ({
  type: CREATE_USER_ORDER_ARTCULTURE,
  payload,
  callback,
});

// Amusmentpark,ActivitiesForChildren
export const createUserOrderAmusmentparkActivitiesForChildren = (payload, callback) => ({
  type: CREATE_USER_ORDER_AMUSMENTPARK_CHILDREN,
  payload,
  callback,
});

// Event and Workshopbooking
export const createUserOrderEventAndWorkshop = (payload, callback) => ({
  type: CREATE_USER_ORDER_EVENT_WORKSHOP,
  payload,
  callback,
});

// Sport, Tour and Nautical
export const createUserOrderSportTourNautical = (payload, callback) => ({
  type: CREATE_USER_ORDER_SPORT_TOUR_NAUTICAL,
  payload,
  callback,
});

export const getLanguagesList = (data, callback) => ({
  type: GET_LANGUAGE_LIST,
  payload: data,
  callback,
});
export const getNotificationCount = (data, callback) => ({
  type: GET_NOTIFICATION_COUNT,
  payload: data,
  callback,
});