import {
  GET_ADVERTISMENT_REQUEST,
  GET_ADVERTISMENT_SUCCESS,
  GET_ADVERTISMENT_FAILURE,
  ADVERTISMENT_ID_REQUEST,
  ADVERTISMENT_ID_SUCCESS,
  ADVERTISMENT_ID_FAILURE,

} from "./actionType";

const initialState = {
  loading: false,
  success: false,
  error: null,
  advertisingData: [],
};

const getAdvertismentReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ADVERTISMENT_REQUEST: 
    case ADVERTISMENT_ID_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case GET_ADVERTISMENT_SUCCESS:
    case ADVERTISMENT_ID_SUCCESS:    
      return {
        ...state,
        advertisingData: action.payload,
        loading: false,
      };
    case GET_ADVERTISMENT_FAILURE:
    case ADVERTISMENT_ID_FAILURE:    
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    default:
      return state;
  }
};


export { getAdvertismentReducer};