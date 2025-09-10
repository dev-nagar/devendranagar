import {
  EDIT_USER_PROFILE,
  EDIT_PROFILE_SUCCESS,
  EDIT_PROFILE_FAILURE,
} from "./actionType";

const initialState = {
  userProfile: null,
  loading: false,
  error: null,
};

const editUserProfileReducer = (state = initialState, action) => {
  switch (action.type) {
    case EDIT_USER_PROFILE:
      return { ...state, loading: true };
    case EDIT_PROFILE_SUCCESS:
      return { ...state, userProfile: action.payload, loading: false };
    case EDIT_PROFILE_FAILURE:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

export { editUserProfileReducer };
