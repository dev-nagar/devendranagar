import {
  GET_TERMS_REQUEST,
  GET_TERMS_SUCCESS,
  GET_TERMS_FAILURE,
} from "./actionType";

const initialState = {
  loading: false,
  data: [],    // <-- default as empty array
  error: null,
};


const termsReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_TERMS_REQUEST:
      return { ...state, loading: true, error: null };
    case GET_TERMS_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case GET_TERMS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default termsReducer;