
import { POST_FEEDBACK_FORM_REQUEST } from "./actionType";


export const postfeedbackform=(formData,callback)=>({
    type:POST_FEEDBACK_FORM_REQUEST,
    payload : formData,
    callback


})