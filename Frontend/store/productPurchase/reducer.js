import {
  GET_PRODUCT_PURCHASE_REQUEST,
  GET_PRODUCT_PURCHASE_SUCCESS,
  GET_PRODUCT_PURCHASE_FAILURE,
  ADD_CARD_PRODUCT_REQUEST,
  ADD_CARD_PRODUCT_SUCCESS,
  ADD_CARD_PRODUCT_FAILURE
} from "./actionType";


const initialState = {
  productDetails: null,
  loading: false,
  error: null,
  addCard:null,
};


const productPurchaseReducer = (state = initialState, action) => {
  switch (action.type) {

    case GET_PRODUCT_PURCHASE_REQUEST:
      return { ...state, loading: true, error: null };
    case GET_PRODUCT_PURCHASE_SUCCESS:
      return { ...state, productDetails: action.payload, loading: false };
    case GET_PRODUCT_PURCHASE_FAILURE:
      return { ...state, error: action.payload, loading: false };
    case ADD_CARD_PRODUCT_REQUEST:
      return { ...state, loading: true, error: null };
    case ADD_CARD_PRODUCT_SUCCESS:
      return { ...state, addCard: action.payload, loading: false };
    case ADD_CARD_PRODUCT_FAILURE:
      return { ...state, error: action.payload, loading: false };

    default:
      return state;
  }
};

export { productPurchaseReducer };
