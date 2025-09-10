import { FETCH_CRUISE_DESTINATION, FETCH_DEPARTURE_PORT } from "./actionType";

const initialState = {
  cruiseDestination: null,
  CruiseDeparturePorts: null,
  loading: false,
  error: null,
};

const CruiseFilterReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_CRUISE_DESTINATION:
      return {
        ...state,
        cruiseDestination: action.payload,
        loading: true,
        error: null,
      };
    case FETCH_DEPARTURE_PORT:
      return {
        ...state,
        CruiseDeparturePorts: action.payload,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

export default CruiseFilterReducer;