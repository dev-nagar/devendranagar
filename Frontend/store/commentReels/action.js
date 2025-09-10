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

export const getCommentReelRequest = (reelId) => ({
  type: GET_COMMENT_REEL_REQUEST,
  reelId,
});

export const getCommentReelSuccess = (data) => ({
  type: GET_COMMENT_REEL_SUCCESS,
  data,
});

export const getCommentReelFailed = (error) => ({
  type: GET_COMMENT_REEL_FAILURE,
  error,
});

export const reelsCommentLike = (payload, callback) => ({
  type: REELS_COMMENT_LIKE,
  payload,
  callback,
});

export const getReportReasonRequest = (reelId) => ({
  type: GET_REPORT_REASON_REQUEST,
  reelId,
});

export const getReportReasonSuccess = (data) => ({
  type: GET_REPORT_REASON_SUCCESS,
  data,
});

export const getReportReasonFailed = (error) => ({
  type: GET_REPORT_REASON_FAILURE,
  error,
});

export const addReelReport = (data, callback) => ({
  type: CREATE_REEL_REPORT,
  payload: data,
  callback,
});