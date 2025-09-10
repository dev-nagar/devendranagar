import {
  GET_COMMENT_REEL_REQUEST,
  GET_COMMENT_REEL_SUCCESS,
  GET_COMMENT_REEL_FAILURE,
  REELS_COMMENT_LIKE,
  GET_REPORT_REASON_REQUEST,
  GET_REPORT_REASON_SUCCESS,
  GET_REPORT_REASON_FAILURE,
  CREATE_REEL_REPORT
} from "./actionType";

const initialState = {
  loading: false,
  error: null,
  comments: [],
  data: null,
  reportList: [],
  reportReasonsLoading: false
};

const commentsReelsReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_COMMENT_REEL_REQUEST:
      return {
        ...state,
        loading: true,
        error: false,
      };
    case GET_COMMENT_REEL_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        comments: action.data,
      };
    case GET_COMMENT_REEL_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    case GET_REPORT_REASON_REQUEST:
      return {
        ...state,
        reportReasonsLoading: true,
        error: false,
      };
    case GET_REPORT_REASON_SUCCESS:
      return {
        ...state,
        reportReasonsLoading: false,
        error: null,
        reportList: action.data,
      };
    case GET_REPORT_REASON_FAILURE:
      return {
        ...state,
        reportReasonsLoading: false,
        error: action.error,
      };

    default:
      return state;
  }
};
const reelsCommentLikeReducer = (state = initialState, action) => {
  switch (action.type) {
    case REELS_COMMENT_LIKE:
      return {
        ...state,
        data: action.payload,
        loading: true,
        error: null,
      };

    default:
      return state;
  }
};

const addReelReportReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_REEL_REPORT:
      return {
        ...state,
        loading: true,
        error: null,
      };
    default:
      return state;
  }
};

export { commentsReelsReducer, reelsCommentLikeReducer, addReelReportReducer };
