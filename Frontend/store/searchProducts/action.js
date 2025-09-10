import { SEARCH_PRODUCTS_REQUEST, SEARCH_PRODUCTS_SUCCESS,SEARCH_PRODUCTS_FAILURE } from "./actionType";



export const searchProductRequest=(payload)=>({
    type:SEARCH_PRODUCTS_REQUEST,
    payload,
})


export const searchProductSuccess=(data)=>({
    
    type:SEARCH_PRODUCTS_SUCCESS,
    payload:data,

})


export const searchProductFailed=(error)=>({
    type:SEARCH_PRODUCTS_FAILURE,
    payload:error,

})

