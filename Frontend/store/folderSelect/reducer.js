import {FOLDER_SELECT_REQUEST,FOLDER_SELECT_SUCCESS,FOLDER_SELECT_FAILURE} from "./actionType";

  
  const initialState = {
    loading: false,
    error: null,
    selectedFolder: null,
  };
  
  const selectFolderReducer = (state = initialState, action) => {
    switch (action.type) {
      case FOLDER_SELECT_REQUEST:
        return {
          ...state,
          loading: true,
          error: null,
        };
      case FOLDER_SELECT_SUCCESS:
        return {
          ...state,
          loading: false,
          selectedFolder: action.payload,
        };
      case FOLDER_SELECT_FAILURE:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      default:
        return state;
    }
  };
  
  export { selectFolderReducer };
  