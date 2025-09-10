import {
  FETCH_CRUISE_DESTINATION,
  FETCH_DEPARTURE_PORT,
} from "./actionType";

export const fetcheCruiseDestination = (callback) => {
  return {
    type: FETCH_CRUISE_DESTINATION,
    callback,
  };
};

export const fetcheDeparturePorts = (callback) => {
  return {
    type: FETCH_DEPARTURE_PORT,
    callback,
  };
};
