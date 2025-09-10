import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_USER_PROFILE,
  GET_USER_PROFILE_SUCCESS,
  GET_USER_PROFILE_FAILURE,
  SHARE_PROFILE_LINK_REQUEST,
  FOLLOW_FRIENDS_REQUEST,
  GENERATE_SHARE_LINK_REQUEST,
  GET_USER_FOLLOWER,
  GET_USER_SUGGESTED_FRIEND,
  GET_USER_PROFILE_BY_BARCOD
} from "./actionType";
import {
  fetchUserProfile,
  getUserProfileSuccess,
  getUserProfileFailure,
} from "./action";
import { getUserProfile, getFollowFriendsApi, getShareProfileLinkApi, generateShareLinkApi, getUserFollowerAPI, getFriendSuggesionAPI, getProfileByBarcodeAPI } from "@/Services/api_Helper";

function* fetchUserProfileSaga(action) {
  try {

    const response = yield call(getUserProfile);

    if (response.status) {
      // ✅ Dispatch only the `user` object, not the entire response
      yield put(getUserProfileSuccess(response));
    } else {
      yield put(getUserProfileFailure(response.message));
    }
  } catch (error) {
    yield put(
      getUserProfileFailure(error.message || "Failed to fetch user profile")
    );
  }
}
function* getfollowFriendsSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(getFollowFriendsApi, action.data);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error)
    }
  }
}
function* getShareProfileLinkSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(getShareProfileLinkApi, action.userId);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }

}
function* generateShareLinkSaga(action) {
  const callback = action.callback;
  try {
    const response = yield call(generateShareLinkApi, action.userId, action.payload);
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* getUserFollowerSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getUserFollowerAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* getSuggestedFriendSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getFriendSuggesionAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}

function* getprofileByBarcodeSaga(action) {
  const { payload, callback } = action;
  try {
    const response = yield call(getProfileByBarcodeAPI, payload);
    if (callback) {
      callback(response);
    }
  } catch (error) {
    if (callback) {
      callback(null, error);
    }
  }
}
// Watch for the FETCH_USER_PROFILE action
export function* watchFetchUserProfile() {
  yield takeLatest(FETCH_USER_PROFILE, fetchUserProfileSaga);
  yield takeLatest(FOLLOW_FRIENDS_REQUEST, getfollowFriendsSaga);
  yield takeLatest(SHARE_PROFILE_LINK_REQUEST, getShareProfileLinkSaga);
  yield takeLatest(GENERATE_SHARE_LINK_REQUEST, generateShareLinkSaga);
  yield takeLatest(GET_USER_FOLLOWER, getUserFollowerSaga);
  yield takeLatest(GET_USER_SUGGESTED_FRIEND, getSuggestedFriendSaga);
  yield takeLatest(GET_USER_PROFILE_BY_BARCOD, getprofileByBarcodeSaga);
}

