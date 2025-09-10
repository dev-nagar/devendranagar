const initialState = {
    data: null,
  };
  
  export const sidebarDataReducer = (state = initialState, action) => {
    switch (action.type) {
      case "SET_SIDEBAR_DATA":
        return { ...state, data: action.payload };
      default:
        return state;
    }
  };
  
  // Action
  export const setSidebarData = (payload) => ({
    type: "SET_SIDEBAR_DATA",
    payload,
  });