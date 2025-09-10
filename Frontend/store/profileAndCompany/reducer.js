import { ADD_REPORT_PRO_USER, ADD_CHATAPP_UPLOAD_MEDIA_PRO_USER, ADD_BLOCK_PRO_USER, ADD_CLEARALL_PRO_USER
} from "./actionType";

const initialState = {
  loading: false,
  error: null,
  data: [],
  categoryPreview: null,
};



// Report/Block/Clear
const addProUserReportReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_REPORT_PRO_USER:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

const addProUserBlockReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_BLOCK_PRO_USER:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

const addProUserClearallReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_CLEARALL_PRO_USER:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

// upload image
const addProUserImageUploadReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_CHATAPP_UPLOAD_MEDIA_PRO_USER:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

export {
  addProUserReportReducer,
  addProUserBlockReducer,
  addProUserClearallReducer,
  addProUserImageUploadReducer
};
