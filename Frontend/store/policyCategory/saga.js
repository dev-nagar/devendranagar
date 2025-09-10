import { call, put, takeEvery, takeLatest } from "redux-saga/effects";
import {
  getPolicyCategoryApi, addPolicyCategoryApi, fetchPolicyCategoryApi,
  updatePolicyCategoryApi, deletePolicyCategoryApi, addPolicyRulesApi,
  updatePolicyRulesApi, getPolicyRulesApi, deletePolicyRulesApi,
  addPrivacyPolicyApi, updatePrivacyPolicyApi, getPrivacyPolicyurlApi,
  deletePrivacyPolicyApi, addRefundRulesApi, updateRefundRulesApi,
  getRefundRulesApi, deleteRefundRulesApi, getFacilityApi,
  addFacilityApi, updateFacilityApi, getCompanyFacilityApi,
  addCompanyApi,getCompanyApi,updateCompanyApi,deleteCompanyApi

} from "@/Services/api_Helper";
import {
  FETCH_PRIVACY_POLICY_CATEGORY_REQUEST,
  ADD_PRIVACY_POLICY_CATEGORY_REQUEST,
  GET_PRIVACY_POLICY_CATEGORY_REQUEST,
  UPDATE_PRIVACY_POLICY_CATEGORY_REQUEST,
  DELETE_PRIVACY_POLICY_CATEGORY_REQUEST,
  ADD_PRIVACY_POLICY_RULE_REQUEST,
  UPDATE_PRIVACY_POLICY_RULE_REQUEST,
  GET_PRIVACY_POLICY_RULE_REQUEST,
  DELETE_PRIVACY_POLICY_RULE_REQUEST,
  ADD_PRIVACY_POLICY_REQUEST,
  UPDATE_PRIVACY_POLICY_REQUEST,
  GET_PRIVACY_POLICY_REQUEST,
  DELETE_PRIVACY_POLICY_REQUEST,
  ADD_REFUND_RULE_REQUEST,
  UPDATE_REFUND_RULE_REQUEST,
  GET_REFUND_RULE_REQUEST,
  DELETE_REFUND_RULE_REQUEST,
  GET_FACILITIES_REQUEST,
  ADD_FACILITY_REQUEST,
  UPDATE_FACILITY_REQUEST,
  GET_COMPANY_FACILITIES_REQUEST,
  ADD_COMPANY_REQUEST,
  GET_COMPANY_REQUEST,
  UPDATE_COMPANY_REQUEST,
  DELETE_COMPANY_REQUEST

} from "./actionType";

function* getPolicyCategorySaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(getPolicyCategoryApi, action.user_id);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
   }
}
function* addPolicyCategorySaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(addPolicyCategoryApi, action.payload);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
 }
}
function* fetchPolicyCategorySaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(fetchPolicyCategoryApi, action.categoryType);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
 }
}
function* updatePolicyCategorySaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(updatePolicyCategoryApi, action.id, action.payload);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }}
}
function* deletePolicyCategorySaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(deletePolicyCategoryApi, action.id);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }}
}
function* addPolicyRulesSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(addPolicyRulesApi, action.payload);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }}
}
function* updatePolicyRulesSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(updatePolicyRulesApi, action.id, action.payload);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }

  }
}
function* getPolicyRulesSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(getPolicyRulesApi, action.categoryType);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
 }

}
function* deletePolicyRulesSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(deletePolicyRulesApi, action.id);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
 }

}
function* addPrivacyPolicySaga(action) {
  const { callback, payload } = action;
  try {
    const response = yield call(addPrivacyPolicyApi, payload);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}

function* updatePrivacyPolicySaga(action) {
  const { callback, id, payload } = action;
  try {
    const response = yield call(updatePrivacyPolicyApi, id, payload);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}

function* getPrivacyPolicySaga(action) {
  const { callback } = action;
  try {
    const response = yield call(getPrivacyPolicyurlApi, action.categoryType);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}

function* deletePrivacyPolicySaga(action) {
  const { callback, id } = action;
  try {
    const response = yield call(deletePrivacyPolicyApi, id);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}

function* addRefundRulesSaga(action) {
  const { callback, payload } = action;
  try {
    const response = yield call(addRefundRulesApi, payload);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}
function* updateRefundRulesSaga(action) {
  const { callback, id, payload } = action;
  try {
    const response = yield call(updateRefundRulesApi, id, payload);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}

function* getRefundRulesSaga(action) {
  const { callback } = action;
  try {
    const response = yield call(getRefundRulesApi, action.categoryType);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}

function* deleteRefundRulesSaga(action) {
  const { callback, id } = action;
  try {
    const response = yield call(deleteRefundRulesApi, id);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}

function* getFacilitySaga(action) {
  const { callback } = action;
  try {
    const response = yield call(getFacilityApi);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}

function* addFacilitySaga(action) {
  const { callback, payload } = action;
  try {
    const response = yield call(addFacilityApi, payload);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}
function* updateFacilitySaga(action) {
  const { callback, id, payload } = action;
  try {
    const response = yield call(updateFacilityApi, id, payload);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}

function* getCompanyFacilitySaga(action) {
  const { callback } = action;
  try {
    const response = yield call(getCompanyFacilityApi, action.categoryType);
    if (callback) callback(response, null);
  } catch (error) {
    if (callback) callback(null, error);
  }
}
function* addCompanySaga(action) {
  const callback = action.callback;
  try{
    const response = yield call(addCompanyApi,action.payload);
    if(callback){
      callback(response,null);
    }
  }catch(error){
    if(callback){
      callback(null,error);
    }
  }
}
function* getCompanySaga(action) {
  const callback = action.callback;
  try{
    // console.log("action.categoryType",action.categoryType);
     const response = yield call(getCompanyApi, action.categoryType);
     if(callback){
      callback(response,null);
     }
  }catch(error){
    if(callback){
      callback(null,error);
    }
  }
}
function* updateCompanySaga(action){
  const callback = action.callback;
  try{
    const response = yield call(updateCompanyApi,action.id, action.payload);
     if(callback){
      callback(response,null);
     }
  }catch(error){
    if(callback){
      callback(null,error);
    }
  }
}
function* deleteCompanySaga(action){
  const callback = action.callback;
  try{
    const response = yield call(deleteCompanyApi,action.id);
     if(callback){
      callback(response,null);
     }
  }catch(error){
    if(callback){
      callback(null,error);
    }
  }
}


function* watchpolicyCategory() {
  yield takeLatest(FETCH_PRIVACY_POLICY_CATEGORY_REQUEST, getPolicyCategorySaga);
  yield takeLatest(ADD_PRIVACY_POLICY_CATEGORY_REQUEST, addPolicyCategorySaga);
  yield takeLatest(GET_PRIVACY_POLICY_CATEGORY_REQUEST, fetchPolicyCategorySaga);
  yield takeLatest(UPDATE_PRIVACY_POLICY_CATEGORY_REQUEST, updatePolicyCategorySaga);
  yield takeLatest(DELETE_PRIVACY_POLICY_CATEGORY_REQUEST, deletePolicyCategorySaga);
  yield takeLatest(ADD_PRIVACY_POLICY_RULE_REQUEST, addPolicyRulesSaga);
  yield takeLatest(UPDATE_PRIVACY_POLICY_RULE_REQUEST, updatePolicyRulesSaga);
  yield takeLatest(GET_PRIVACY_POLICY_RULE_REQUEST, getPolicyRulesSaga);
  yield takeLatest(DELETE_PRIVACY_POLICY_RULE_REQUEST, deletePolicyRulesSaga);
  yield takeLatest(ADD_PRIVACY_POLICY_REQUEST, addPrivacyPolicySaga);
  yield takeLatest(UPDATE_PRIVACY_POLICY_REQUEST, updatePrivacyPolicySaga);
  yield takeLatest(GET_PRIVACY_POLICY_REQUEST, getPrivacyPolicySaga);
  yield takeLatest(DELETE_PRIVACY_POLICY_REQUEST, deletePrivacyPolicySaga);
  yield takeLatest(ADD_REFUND_RULE_REQUEST, addRefundRulesSaga);
  yield takeLatest(UPDATE_REFUND_RULE_REQUEST, updateRefundRulesSaga);
  yield takeLatest(GET_REFUND_RULE_REQUEST, getRefundRulesSaga);
  yield takeLatest(DELETE_REFUND_RULE_REQUEST, deleteRefundRulesSaga);
  yield takeLatest(GET_FACILITIES_REQUEST, getFacilitySaga);
  yield takeLatest(ADD_FACILITY_REQUEST, addFacilitySaga);
  yield takeLatest(UPDATE_FACILITY_REQUEST, updateFacilitySaga);
  yield takeLatest(GET_COMPANY_FACILITIES_REQUEST, getCompanyFacilitySaga);
  yield takeLatest(ADD_COMPANY_REQUEST,addCompanySaga);
  yield takeLatest(GET_COMPANY_REQUEST,getCompanySaga);
  yield takeLatest(UPDATE_COMPANY_REQUEST,updateCompanySaga);
  yield takeLatest(DELETE_COMPANY_REQUEST,deleteCompanySaga);


}

export { watchpolicyCategory };