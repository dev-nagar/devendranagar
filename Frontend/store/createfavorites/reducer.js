import { CREATE_FOLDER_REQUEST, CREATE_FOLDER_SUCCESS, CREATE_FOLDER_FAILURE } from "./actionType";


const initialState = {
    createFolder: null,
    createFolderloading: false,
    createFoldererror: null,
  };


const createFavoriteFolderReducer = (state = initialState, action) => {

    switch (action.type) {

        case CREATE_FOLDER_REQUEST:
            return {
                ...state, createFolderloading: true,createFoldererror: null

            }
        case CREATE_FOLDER_SUCCESS:
            return {
                ...state , createFolderloading: false , createFolder: action.payload

            }
        case CREATE_FOLDER_FAILURE:
            return {
                ...state , createFolderloading: false , createFoldererror : action.payload

            }
        default:
            return state;



    }

}


export { createFavoriteFolderReducer }