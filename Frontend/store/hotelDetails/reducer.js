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
  GET_AMUSEMENTPARK_DATA,
  GET_AMUSEMENTPARK_DATA_SUCCESS,
  GET_AMUSEMENTPARK_DATA_FAILURE,
  GET_SPORTS_DATA,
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

const initialState = {
  hotelDetails: null,
  loading: false,
  error: null,
};
/**
 * Authentication reducer to manage authentication state.
 *
 * @param {Object} state - The current state of authentication.
 * @param {Object} action - The dispatched action.
 * @param {string} action.type - The type of the dispatched action.
 * @param {Object} [action.payload] - The payload of the action, if applicable.
 * @returns {Object} - The updated state of the authentication.
 */

const hotelDetailsReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_HOTEL_DATA:
    case FETCH_FOOD_DRINK_DATA_REQUEST:
      return { ...state, loading: true, error: null };

    case GET_HOTEL_DATA_SUCCESS:
    case FETCH_FOOD_DRINK_DATA_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };

    case GET_HOTEL_DATA_FAILURE:
    case FETCH_FOOD_DRINK_DATA_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case GET_AESTHETICS_DATA:
      return { ...state, loading: true, error: null };
    case GET_AESTHETICS_DATA_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };
    case GET_AESTHETICS_DATA_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case FETCH_FOOD_DRINK_DATA_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_FOOD_DRINK_DATA_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };
    case FETCH_FOOD_DRINK_DATA_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case GET_RELAXATION_DATA:
      return { ...state, loading: true, error: null };
    case GET_RELAXATION_DATA_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };
    case GET_RELAXATION_DATA_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case GET_ARTCULTURE_DATA:
      return { ...state, loading: true, error: null };
    case GET_ARTCULTURE_DATA_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };
    case GET_ARTCULTURE_DATA_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case GET_MUSIC_DATA:
      return { ...state, loading: true, error: null };
    case GET_MUSIC_DATA_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };
    case GET_MUSIC_DATA_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case GET_AMUSEMENTPARK_DATA:
      return { ...state, loading: true, error: null };
    case GET_AMUSEMENTPARK_DATA_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };
    case GET_AMUSEMENTPARK_DATA_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case GET_SPORTS_DATA:
      return { ...state, loading: true, error: null };
    case GET_SPORTS_DATA_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };
    case GET_SPORTS_DATA_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case GET_CRUISE_DATA:
      return { ...state, loading: true, error: null };
    case GET_CRUISE_DATA_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };
    case GET_CRUISE_DATA_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case GET_GUIDED_TOURES_REQUEST:
      return { ...state, loading: true, error: null };
    case GET_GUIDED_TOURES_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };
    case GET_GUIDED_TOURES_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case GET_EVENTS_REQUEST:
      return { ...state, loading: true, error: null };
    case GET_EVENTS_SUCCESS:
      return { ...state, hotelDetails: action.payload, loading: false };
    case GET_EVENTS_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case GET_AVAILABLE_AESTHETICS_SLOTS:
      return { ...state, loading: true, error: null };
    case GET_AVAILABLE_RELAXATION_SLOTS:
      return { ...state, loading: true, error: null };
    case GET_AVAILABLE_ART_AND_CULTURE_SLOTS:
      return { ...state, loading: true, error: null };
    case GET_AVAILABLE_NIGHI_CLUBES_SLOTS:
      return { ...state, loading: true, error: null };
    case GET_AVAILABLE_EXPERIENCE_SLOTS:
      return { ...state, loading: true, error: null };
    case GET_AVAILABLE_AMUSMENT_CHILD_ANIMAL_EXP_SLOTS:
      return { ...state, loading: true, error: null };
    default:
      return state;
  }
};


// export default loginReducer;
export { hotelDetailsReducer };