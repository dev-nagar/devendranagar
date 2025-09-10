import { GET_ADVERTISMENT_REQUEST, ADVERTISMENT_ID_REQUEST } from "./actionType";


export const getAdvertismentRequest = (callback) => ({
    type: GET_ADVERTISMENT_REQUEST,
    callback
})
export const getAdvertismentIdRequest = (id, callback) => ({
    type: ADVERTISMENT_ID_REQUEST,
    id,
    callback
})

