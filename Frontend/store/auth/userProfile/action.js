import {
  FETCH_USER_PROFILE,
  GET_USER_PROFILE_SUCCESS,
  GET_USER_PROFILE_FAILURE,
  FOLLOW_FRIENDS_REQUEST,
  SHARE_PROFILE_LINK_REQUEST,
  GENERATE_SHARE_LINK_REQUEST,
  GET_USER_FOLLOWER,
  GET_USER_SUGGESTED_FRIEND,
  GET_USER_PROFILE_BY_BARCOD
} from "./actionType";

export const fetchUserProfile = () => {
  return {
    type: FETCH_USER_PROFILE,
    // payload:,
  };
};

export const getUserProfileSuccess = (data) => ({
  type: GET_USER_PROFILE_SUCCESS,
  payload: data,
});

export const getUserProfileFailure = (error) => ({
  type: GET_USER_PROFILE_FAILURE,
  payload: error,
});

export const getfollowFriendsRequest = (data, callback) => ({
  type: FOLLOW_FRIENDS_REQUEST,
  data,
  callback
})
export const shareProfileLinkRequest = (userId, callback) => ({
  type: SHARE_PROFILE_LINK_REQUEST,
  userId,
  callback
})

export const generateShareLinkRequest = (userId, payload, callback) => ({
  type: GENERATE_SHARE_LINK_REQUEST,
  userId,
  payload,
  callback
})

export const getUserFollower = (data, callback) => ({
  type: GET_USER_FOLLOWER,
  payload: data,
  callback,
});

export const getSuggestedFriend = (data, callback) => ({
  type: GET_USER_SUGGESTED_FRIEND,
  payload: data,
  callback,
});

export const getprofileByBarcode = (payload, callback) => ({
  type: GET_USER_PROFILE_BY_BARCOD,
  payload,
  callback,
});
