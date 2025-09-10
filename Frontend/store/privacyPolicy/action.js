
import { FETCH_PRIVACY_POLICY_REQUEST,POST_PRIVACY_POLICY_REQUEST } from "./actionType";



export const fetchPrivacyPolicyRequest=( callback)=>({
    type:FETCH_PRIVACY_POLICY_REQUEST,
    callback


})


export const postPrivacyPolicy=(payload,callback)=>({
    type:POST_PRIVACY_POLICY_REQUEST,
    payload,
    callback


})