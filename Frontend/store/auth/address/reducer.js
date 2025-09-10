import {
  GET_ADDRESS_BY_COORDS_REQUEST,
  GET_ADDRESS_BY_COORDS_SUCCESS,
  GET_ADDRESS_BY_COORDS_FAILURE,
} from "./actionType";

const initialState = {
  loading: false,
  addresses: [],
  error: null,
};

export const addressReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ADDRESS_BY_COORDS_REQUEST:
      return { ...state, loading: true };
    case GET_ADDRESS_BY_COORDS_SUCCESS:
      return { ...state, loading: false, addresses: action.payload };
    case GET_ADDRESS_BY_COORDS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
