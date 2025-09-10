import {
  GET_COUNTRY_LIST,
  SAVE_PROFESIONAL_USER,
  EDIT_PROFESIONAL_USER,
  DELETE_PROFASIONAL_USER,
  SAVE_ROLE_PERMISSION_REQUEST,
  ADD_SUBSCRIPTION,
  EDIT_SUBSCRIPTION,
  DELETE_SUBSCRIPTION,
  UPDATE_CATEGORY_ORDER,
  UPDATE_CATEGORY,
  FETCH_LANGUAGE_DATA,
  GET_SUBSCRIPTION_LIST,
  GET_SUBSCRIPTION_LIST_SUCCESS,
  GET_SUBSCRIPTION_LIST_FAILURE,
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
  GET_LANGUAGE_LIST,
  GET_NOTIFICATION_COUNT
} from "./actionTypes";

const initialState = {
  userCategory: null,
  userProCategory: null,
  userCountry: null,
  userLanguage: null,
  countryList: [],
  subscriptionList: [],
  languageList: [],
  currenciesList: [],
  categories: [],
  roles: [],
  Users: [],
  loading: false,
  subscriptions: [],
  userDetails: null,
  response: null,
  error: null,
  userProDetials: [],
  data: null
};

const subscriptionReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_SUBSCRIPTION_LIST:
      return {
        ...state,
        loading: true,
      };
    case GET_SUBSCRIPTION_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        subscriptionList: action.payload,
      };
    case GET_SUBSCRIPTION_LIST_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

const masterListReducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_LANGUAGE:
      return { ...state, loading: true, response: null, error: null };

    case UPDATE_LANGUAGE_SUCCESS:
      return {
        ...state,
        loading: false,
        response: action.payload, // This should be the message string now
        error: null,
      };
    case UPDATE_LANGUAGE_FAILURE:
      return {
        ...state,
        loading: false,
        response: null,
        error: action.payload,
      };

    case UPDATE_COUNTRY:
      return { ...state, userCountry: action.payload.country };

    case UPDATE_CATEGORY_ORDER:
      return {
        ...state,
        loading: true,
      };
    case GET_COUNTRY_LIST:
      return {
        ...state,
        loading: true,
      };
    case GET_SUBSCRIPTION_LIST:
      return {
        ...state,
        loading: true,
        subscriptionList: action.payload,
        error: null,
      };
    case SAVE_PROFESIONAL_USER:
      return {
        ...state,
      };
    case EDIT_PROFESIONAL_USER:
      return {
        ...state,
      };
    case DELETE_PROFASIONAL_USER:
      return {
        ...state,
        loading: true,
      };

    case SAVE_ROLE_PERMISSION_REQUEST:
      return {
        ...state,
        loading: true,
        success: null,
        error: null,
      };
    case ADD_SUBSCRIPTION:
      return {
        ...state,
      };
    case EDIT_SUBSCRIPTION:
      return {
        ...state,
      };
    case DELETE_SUBSCRIPTION:
      return {
        ...state,
        loading: true,
      };

    case UPDATE_CATEGORY:
      return { ...state, userCategory: action.payload.category };
    case UPDATE_PRO_CATEGORY:
      return { ...state, userProCategory: action.payload.category };
    case FETCH_LANGUAGE_DATA:
      return {
        ...state,
      };
    case GET_SUB_CATEGORY_BY_CATEGORY:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case ADD_CARD_USER:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

const proUserDetilasReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_PRO_USER_DETIALS:
      return {
        ...state,
        userProDetials: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

const addUserStripeCustomerReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_USER_STRIPE_CUSTOMER:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};
const addUserPaymentOrderReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_USER_PAYMENT_ORDER:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};
const createUserOrderReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ORDER:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};
const createUserOrderTravelCruisesReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ORDER_TRAVEL_CRUISES:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};
const createUserOrderTravelHotelReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ORDER_TRAVEL_HOTEL:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};
// Music
const createUserOrderMusicConcertReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ORDER_MUSIC_CONCERT:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

// Aesthetic
const createUserOrderAestheticReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ORDER_AESTHETIC:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

// Relaxation
const createUserOrderRelaxationReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ORDER_RELAXATION:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

// ArtandCulture
const createUserOrderArtCultureReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ORDER_ARTCULTURE:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

// Amusmentpark,ActivitiesForChildren
const createUserOrderAmusmentparkActivitiesForChildrenReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ORDER_AMUSMENTPARK_CHILDREN:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

// Event and Workshopbooking
const createUserOrderEventWorkshopReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ORDER_EVENT_WORKSHOP:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

// Sport, Tour and Nautical
const createUserOrderSportTourNauticalReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ORDER_SPORT_TOUR_NAUTICAL:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};
const getLanguagesList = (state = initialState, action) => {
  switch (action.type) {
    case GET_LANGUAGE_LIST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

const getNotificationCountReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_NOTIFICATION_COUNT:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};
// export default masterListReducer;
export {
  masterListReducer,
  subscriptionReducer,
  proUserDetilasReducer,
  addUserStripeCustomerReducer,
  addUserPaymentOrderReducer,
  createUserOrderReducer,
  createUserOrderTravelCruisesReducer,
  createUserOrderTravelHotelReducer,
  createUserOrderMusicConcertReducer,
  createUserOrderAestheticReducer,
  createUserOrderRelaxationReducer,
  createUserOrderArtCultureReducer,
  createUserOrderAmusmentparkActivitiesForChildrenReducer,
  createUserOrderEventWorkshopReducer,
  createUserOrderSportTourNauticalReducer,
  getLanguagesList,
  getNotificationCountReducer
};
