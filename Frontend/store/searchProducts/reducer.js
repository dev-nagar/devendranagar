import { SEARCH_PRODUCTS_REQUEST, SEARCH_PRODUCTS_SUCCESS, SEARCH_PRODUCTS_FAILURE } from "./actionType";



const initialState = {

    
    loading: false,
    success: false,
    error: null,
     data:[]
};


const searchProductReducer = (state = initialState, action) => {

    switch (action.type) {

        case SEARCH_PRODUCTS_REQUEST:
            return {
                ...state ,
                loading:true,
                error :null,

            };
        case SEARCH_PRODUCTS_SUCCESS:
          
            return {
                ...state,
                loading:false,
                data:action.payload


            };
        case SEARCH_PRODUCTS_FAILURE:
            return {
                ...state,
                loading:false,
                error: action.payload

            }
        default:
            return state;

    }

}

export {searchProductReducer}