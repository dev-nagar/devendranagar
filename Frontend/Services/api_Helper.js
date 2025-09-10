import {
  POST_LOGIN,
  GET_USER_PROFILE,
  EDIT_USER_PROFILE,
  GET_USER_EMAIL,
  GET_RESEND_URL,
  CHECK_ADDRESS,
  GET_USER_OTP,
  GET_PROFILE_OTP,
  CHECK_USEREMAIL,
  GET_REST_PASS,
  GET_USERESET_PASSWORD,
  LOGOUT_USER_PROFILE,
  LOGOUT_PROFESSIONAL_USER,
  CHANGE_PASSWORD_URL,
  GET_REELS_VIDEO,
  GET_PROFILE_URL,
  POST_REGISTER_USER,
  CHECK_USERNAME,
  FETCH_COUNTRY_LIST_URL,
  FETCH_COUNTRY_UPDATE_URL,
  POST_PROFESSIONALUSER_SIGNUP,
  FETCH_LANGUAGE_DATA,
  GET_SUBSCRIPTION_PLAN,
  POST_PROFESSIONAL_LOGIN,
  GET_PRO_USER_EMAIL,
  GET_PRO_USER_OTP,
  GET_PRO_REST_PASS,
  UPDATE_PRO_USER_PROFILE_CATEGORY,
  GET_PRO_USER_PROFILE,
  CREATE_PRO_PRODUCT,
  GET_PRO_PRODUCT_CATEGORY,
  UPDATE_PRO_STORE,
  GET_PRO_FACILITY_LIST,
  SELECT_PRO_FACILITY,
  GET_PRODUCT_SERVICES,
  GET_PRODUCT_MEDIA,
  GET_PRODUCT_EVENT,
  GET_PRODUCT_FEEDBACK,
  GET_ABOUT_US,
  UPLOAD_PRO_STORE_IMAGE,
  UPLOAD_PRO_STORE_REEL_VIDEO,
  GET_PRO_MEDIA_LIST,
  POST_SEARCH_PRODUCTS,
  GET_PRO_EVENTS_LIST_URL,
  GET_PRO_PROMOTION_LIST_URL,
  DELETE_PRO_PROMOTION_URL,
  DELETE_PRO_PROMOCODE_URL,
  GET_PRO_PROMOCODE_LIST_URL,
  GET_PRO_OFFERS_LIST_URL,
  GET_PRO_CAMPAIGN_PERFORMANCE_URL,
  ADD_PRO_EVENTS_URL,
  ADD_PRO_PROMOTION_URL,
  ADD_PRO_PROMOCODE_URL,
  ADD_PRO_OFFER_URL,
  UPDATE_PRO_OFFER_URL,
  DELETE_PRO_OFFER_URL,
  GET_PRO_MEDIA_CATEGORY,
  UPDATE_PRO_MEDIA_IMAGE,
  DELETE_PRO_EVENTS_URL,
  GET_FRIEND_LIST,
  POST_REEL_SHARE,
  GET_FEATURES_LIST,
  GET_COMMENT_REELS,
  GET_FAVORITES_LIST,
  GET_FAVORITE_FOLDER_LIST,
  GET_SUB_FAVORITE_FOLDER_LIST,
  CREATE_FOLDER,
  SELECT_FOLDER,
  UPDATE_FAVORITE_FOLDER_URL,
  DELETE_FAVORITE_FOLDER_URL,
  POST_COMMENT_URL,
  REELS_COMMENT_LIKE_URL,
  UPDATE_PRO_MEDIA_VIDEO,
  GET_PRO_ALL_MAIN_MEDIA,
  dEL_PRO_MEDIA_IMAGE,
  dEL_PRO_MEDIA_VIDEO,
  UPDATE_PRO_EVENTS_LIST_URL,
  GET_PRO_PRODUCT_LIST_URL,
  UPDATE_PRO_COVER,
  UPDATE_PRO_USER_PROFILE_URL,
  GET_DASHBORAD_PRO_USER_DATA_URL,
  GET_SUB_CATEGORY_BY_CATEGORY_URL,
  ADD_CARD_USER_URL,
  ADD_SUBSCRIPTION_PAYMENT_URL,
  VARIFY_PAYMENT_URL,
  GET_USER_CARD_LIST_URL,
  DELETE_PRO_PRODUCT_URL,
  UPDATE_PRO_PRODUCT_URL,
  GET_ORDER_AND_CONTROLS_LIST_URL,
  GET_PRO_SERVICES_LIST_URL,
  GET_PRO_DELIVERY_CHARGES_URL,
  UPDATE_PRO_DELIVERY_CHARGES_URL,
  GET_PRO_INVENTORY_URL,
  GET_MY_CUSTOMER_DATA_URL,
  GET_RESERVATION_DATA_URL,
  ADD_PRODUCT_CART,
  GET_PR0_ALL_ORDERS_LIST_URL,
  GET_PR0_ALL_ORDERS_BY_ID_URL,
  UPDATE_PRO_ORDER_DETAILS_URL,
  EDIT_PRO_ORDER_DETAILS_URL,
  GET_PRO_TICKET_LIST_URL,
  GET_PRO_PERFORMANCE_MATRICS_URL,
  GET_PRO_PERFORMANCE_ORDER_BREAKDOWN_URL,
  GET_PRO_INVENTORY_STATUS_URL,
  DELETE_PRO_INVENTORY_URL,
  UPDATE_PRO_INVENTORY_URL,
  GET_PRO_INVENTORY_BY_ID_URL,
  GET_COUNTRY_LIST_URL,
  GET_PRO_CATEGORY_PRODUCT_LIST_URL,
  POST_PRO_CATEGORY_ADD_PRODUCT,
  DELETE_PRO_PRODUCT_REQUEST,
  EDIT_PRO_PRODUCT_REQUEST,
  GET_PRO_PERFORMANCE_SALES_PERFORMANCE_URL,
  POST_PRO_DELIVERY_CHARGES_URL,
  GET_SHOPPING_CART_URL,
  GET_PRO_ADVERTISING_DASHBOARD_URL,
  CREATE_PRO_CAMPAIGN_URL,
  GET_SHOPPING_ORDER,
  GET_PRO_COUNTRY_LIST_URL,
  GET_PRO_ACCOUNTING_DATA_URL,
  EXPORT_PRO_ACCOUNTING_DATA_URL,
  UPDATE_PRO_PROMOTION_URL,
  UPDATE_PRO_PROMOCODE_URL,
  GET_SHOPPING_CART_COMPANY,
  UPDATE_PRO_PARAMETER_NOTIFICATION_URL,
  GET_PRO_PARAMETER_NOTIFICATION_URL,
  COMPANY_FOLLOW_BY_USER_URL,
  GET_COMPANY_DATA,
  GET_PRO_PARAMETER_EMPLOYEE_MANAGEMENT_URL,
  GET_CART_PROMOCODE,
  POST_CART_NOTE,
  GET_INVOICE_LIST_URL,
  UPDATE_PRO_USER_PASSWORD_URL,
  ADD_PRO_FEEDBACK_URL,
  ADD_PRO_EMPLOYEE_MANAGE_URL,
  UPDATE_PRO_EMPLOYEE_MANAGE_URL,
  DELETE_PRO_EMPLOYEEMANAGE_URL,
  SUBSCRIPTION_PREVIEW_URL,
  GET_PRO_DISPLAY_CATEGORY_PREVIEW_URL,
  GET_PRO_USER_DOC_VERI_STATUS_URL,
  GET_PRO_USER_DETAILS_URL,
  GET_PRO_USER_CRUSE_FACILITIES_URL,
  GET_PRO_USER_CRUSE_ROOM_TYPE_URL,
  GET_PRO_USER_ROOM_FACILITIES_URL,
  GET_USER_NOTIFICATION,
  GET_SUBSCRIPTION_TYPE_LIST_URL,
  GET_USER_HELP_SUPPORT,
  ADD_STRIPE_CUSTOMER_URL,
  ADD_ATTACH_PAYMENT_CUSTOMER_URL,
  ADD_CONTACT_SUPPORT_URL,
  GET_LOYALTY_CARD_LIST,
  GET_TICKET_LISTS,
  GET_DELIVERY_ADDRESS_LIST,
  DELIVERY_POST_URL,
  GET_PRIVACY_POLICY,
  POST_PRIVACY_POLICY,
  POST_FEEDBACK_FORM,
  GET_CONTACT_SUPPORT,
  GET_CONTACT_SUPPORT_TICKET,
  ADD_PRO_IMAGE_UPLOAD_URL,
  ADD_PRO_REPORT_URL,
  DELETE_DELEVERY_ADDRESS,
  ADD_PRO_BLOCK_URL,
  ADD_PRO_CLEARALL_URL,
  UPDATE_DELEVERY_ADDRESS,
  GET_ORDER_DETAILS,
  ADD_USER_PAYMENT_ORDER_URL,
  ADD_USER_STRIPE_CUSTOMER_URL,
  CREATE_USER_ORDER_URL,
  CREATE_USER_ORDER_TRAVEL_CRUISES_URL,
  CREATE_USER_ORDER_TRAVEL_HOTEL_URL,
  CREATE_USER_ORDER_MUSIC_CONCERT_URL,
  CREATE_USER_ORDER_AESTHETIC_URL,
  CREATE_USER_ORDER_RELAXATION_URL,
  CREATE_USER_ORDER_ART_CULTURE_URL,
  CREATE_USER_ORDER_AMUSMENTPARK_ACTIVITIES_CHILDREN_URL,
  CREATE_USER_ORDER_EVENT_WORKSHOP_URL,
  CREATE_USER_ORDER_SPORT_TOUR_NAUTICAL_URL,
  GET_PRO_PRODUCT_LISTING_URL,
  GET_TERMS_URL,
  GET_PRO_TICKET_MANAGEMENT_URL,
  CREATE_PRO_TICKET_MANAGEMENT_URL,
  GET_PRO_VIEW_USER_TICKET_MANAGEMENT_URL,
  GET_HOTEL_DETAILS_URL,
  GET_CRUISE_DETAILS_URL,
  GET_CRUISE_ROOM_GET,
  GET_SINGLE_ORDER_DETAILS_URL,
  CREATE_USER_TICKET_MANAGEMENT_URL,
  GET_AESTHETICS_DETAILS_URL,
  GET_FOOD_DRINK_URL,
  GET_RELAXATION_DETAILS_URL,
  GET_ARTCULTURE_DETAILS_URL,
  GET_MUSIC_DETAILS_URL,
  GET_AMUSEMENT_DETAILS_URL,
  GET_SPORTS_DETAILS_URL,
  GET_CRUISE_DESTINATION,
  GET_CRUISE_DEPARTURE_PORTS,
  GET_GUIDED_TOURES_URL,
  GET_PRODUCT_PURCHASE_URL,
  GET_EXPERIENCE_EVENTS_URL,
  GET_PRO_USER_DESTINATION_LIST_URL,
  GET_PRO_USER_PORT_LIST_URL,
  ADD_CARD_URL,
  GET_VERIFY_STATUS,
  UPLOAD_DOCUMENT,
  ADD_CONTACT_SUPPORT,
  DELETE_NOTIFICATION_ID,
  TRACK_ORDER_DETAILS_URL,
  PRO_PRODUCT_IMAGE_URL,
  PRO_GALLERY_IMAGE_URL,
  POLICY_CATEGORY,
  POLICY_CATEGORY_URL,
  POLICY_RULES_URL,
  PRIVACY_POLICY_URL,
  PRIVACY_POLICY_UPDATE_URL,
  PRIVACY_POLICY_LIST_URL,
  PRIVACY_POLICY_DELETE,
  ADD_REFUND_RULES_URL,
  UPDATE_DELETE_REFUND_RULES_URL,
  GET_REFUND_RULES_URL,
  GET_FACILITIEST,
  FACILITIES_URL,
  GET_COMPANY_FACILITIES_URL,
  GET_AVAILABLE_AESTHETICS_DETAILS_URL,
  COMPANY_URL,
  COMPANY_UPDATE_DELETE,
  GET_AVAILABLE_RELAXATION_DETAILS_URL,
  GET_AVAILABLE_ART_AND_CULTURE_DETAILS_URL,
  GET_AVAILABLE_NIGHI_CLUBES_DETAILS_URL,
  GET_AVAILABLE_EXPERIENCE_DETAILS_URL,
  CREATE_INVOICE,
  ORDER_CANCEL,
  CANCEL_REASON,
  CURRENT_LOCATION_DATA,
  GET_AVAILABLE_AMUSMENT_CHILD_ANIMAL_EXP_DETAILS_URL,
  PRODUCT_RATING_URL,
  COMAPNY_RATING_URL,
  RESON_REFUND_URL,
  USER_PROFILE_URL,
  UPDATE_PROFILE_URL,
  RETURN_REQUEST_URL,
  MEDIA_URL,
  ADVERTISMENT_URL,
  ADVERTISMENT_ID_URL,
  ONSITE_BOOKING_OPTION_URL,
  FOLLOW_FRIENDS_URL,
  SHARE_PROFILE_URL,
  GENERATE_LINK_URL,
  GET_LANGUAGES_LIST_URL,
  GET_NOTIFICATION_COUNT_URL,
  GET_SINGLE_REEL_URL,
  GET_REEL_REPORT_LIST_URL,
  REEL_REPORT_URL,
  DELETE_USER_API_URL,
  POST_PRODUCT_STORE_SHARE,
  GET_USER_FOLLOWER_URL,
  GET_FRIEND_SUGGESSION_URL,
  GET_PROFILE_BY_BARCOD_URL,
  GET_PRODUCT_SERVICES_FOOD
} from "./url_Service";

import { del, get, patch, post, put, postForNotFormData } from "./api_Service";

/**
 * Helper function to handle user login.
 * Sends login data to the server via a POST request.
 *
 * @param {object} data - The login credentials (e.g., username, password).
 */

export const getAccessToken = () => {
  try {
    const authUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    // console.log("Authuserdetails", authUser);
    return authUser?.access_token || null;
  } catch (err) {
    console.error("Failed to retrieve access token:", err);
    return null;
  }
};
//  USER WEB FUNCTIONS FOR API

export const getWebSocketUrl = (receiverId, token) => {
  return `wss://api.pealrstreet.com/ws/flexchat/${receiverId}/users/?token=${token}`;
};

export const getWebSocketUrlUsers = (userId) => {
  return `wss://api.pealrstreet.com/ws/chat/group-list/?type=users&id=${userId}`;
  // return `wss://pythonapi.digiexports.in/ws/chat/group-list/?type=users&${id}`;
};

export const getWebSocketUrlProffesional = (id) => {
  // return `wss://pythonapi.digiexports.in/ws/chat/group-list/?type=professional&id=36`;
  return `wss://api.pealrstreet.com/ws/chat/group-list/?type=professional&${id}`;
};

export const webSocketUrlUsersToUsersChat = (id, token) => {
  return `wss://api.pealrstreet.com/ws/flexchat/${id}/users/?token=${token}`;
};

export const webSocketUrlUsersToProffesional = (id, token) => {
  return `wss://api.pealrstreet.com/ws/flexchat/${id}/professional/?token=${token}`;
};

export const postLogin = async (data) => {
  try {
    const response = await post(POST_LOGIN, data);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

/**
 * Helper function to handle user registration.
 * Sends registration data to the server via a POST request.
 *
 * @param {object} userData - The registration information (name, email, password, etc.).
 */

export const postRegister = async (formData) => {
  try {
    const response = await post(POST_REGISTER_USER, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const postreelShare = async (payload) => {
  try {
    // const { reel_id } = payload;
    const response = await post(POST_REEL_SHARE, payload, {
      headers: { "Content-Type": "application/json" },
    });
    return response; // Return standardized response
  } catch (error) {
    // console.error("Error in postreelShare:", error);
    throw error; // Pass errors to the calling saga for handling
  }
};
export const postShareProductStoreAPI = async (payload) => {
  try {
    // const { reel_id } = payload;
    const response = await post(POST_PRODUCT_STORE_SHARE, payload, {
      headers: { "Content-Type": "application/json" },
    });
    return response; // Return standardized response
  } catch (error) {
    // console.error("Error in postreelShare:", error);
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getUsernameAvailability = async (payload) => {
  if (!payload || !payload.username) {
    throw new Error("Invalid payload: userName is required");
  }

  try {
    const response = await post(CHECK_USERNAME, payload, {
      headers: { "Content-Type": "application/json" }, // Use JSON instead
    });
    return response; // Assume `post` returns `response.data`
  } catch (error) {
    throw error;
  }
};

export const getUseremailAvailability = async (payload) => {
  if (!payload || !payload.email) {
    throw new Error("Invalid payload: email is required");
  }
  try {
    const response = await post(CHECK_USEREMAIL, payload); // Send payload directly
    return response; // Assume `post` returns `response.data`
  } catch (error) {
    throw error;
  }
};

export const getAddressByCoords = async (latitude, longitude) => {
  try {
    const response = await post(CHECK_ADDRESS, { latitude, longitude }); // Send payload directly
    return response; // Assume `post` returns `response.data`
  } catch (error) {
    throw error;
  }
};

/**
 * Fetches the user profile from the server.
 * Sends a GET request to retrieve the user's profile data.
 *
 * @returns {Promise} - Returns a promise that resolves to the user profile data.
 */
export const getUserProfile = async () => {
  try {
    const response = await get(GET_USER_PROFILE, {});
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

//follow friends
export const getFollowFriendsApi = async (data = {}) => {
  const queryParams = {
    page: data?.page || 1,
    per_page: data?.rowsPerPage || 10,
    userType: data?.userType || "all",
    ...(data?.query && { query: data?.query }),
  };
  const queryString = new URLSearchParams(queryParams).toString();
  return get(`${FOLLOW_FRIENDS_URL}?${queryString}`);
};
//share Profile Link
export const getShareProfileLinkApi = async (userId) => {
  return get(`${SHARE_PROFILE_URL}${userId}/`);
};
//generate share profile link
export const generateShareLinkApi = async (userId, payload) => {
  return postForNotFormData(`${GENERATE_LINK_URL}?user_id=${userId}`, payload);
};

export const getUserFollowerAPI = async (payload) => {
  console.log("cccccccccccc", payload);
  const { type } = payload;
  const response = await get(`${GET_USER_FOLLOWER_URL}?type=${type}`, {});
  return response;
};

export const getFriendSuggesionAPI = async (payload) => {
  const data = payload;
  console.log("fffffffffffghhhhhhhhhhhhh", data);
  const response = await put(GET_FRIEND_SUGGESSION_URL, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response;
};
export const getProfileByBarcodeAPI = async (payload) => {
  // const data = payload;
  console.log("fffffffffffghhhhhhhhhhhhh", payload);
  const response = await get(`${GET_PROFILE_BY_BARCOD_URL}${payload}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response;
};

export const RetriveHelpSupport = async () => {
  try {
    // const headers = { Authorization: `Bearer ${token}` };
    const response = await get(GET_USER_HELP_SUPPORT);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const RetriveNotification = async (token) => {
  try {
    const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    const response = await get(GET_USER_NOTIFICATION, { headers });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};
export const deleteNotificationIdApi = async (id) => {
  return del(`${DELETE_NOTIFICATION_ID}?notification_id=${id}`);
};
export const deleteNotificationApi = async () => {
  return del(DELETE_NOTIFICATION_ID);
};
export const getProductService = async (payload) => {
  try {
    const { companyId, servicePayload } = payload;
    const response = await postForNotFormData(
      `${GET_PRODUCT_SERVICES}${companyId}/`,
      servicePayload
    );
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};
export const getProductServiceFood = async (payload) => {
  try {
    const { companyId, servicePayload } = payload;
    const response = await postForNotFormData(
      `${GET_PRODUCT_SERVICES_FOOD}${companyId}/`,
      servicePayload
    );
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getProductMedia = async (payload) => {
  try {
    const { companyId } = payload;

    const response = await get(GET_PRODUCT_MEDIA(companyId), { noAuth: true });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};
export const getFeedback = async (payload) => {
  try {
    const { companyId } = payload;

    const response = await get(GET_PRODUCT_FEEDBACK(companyId), { noAuth: true });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getUserOrdersDetail = async (payload, token) => {
  console.log("hfwu3476737hiuyrukf", payload);
  try {
    const { company_id, category_id } = payload;

    const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    const response = await get(
      `${GET_ORDER_DETAILS}${company_id}/?category_id=${category_id}`,
      { headers }
    );
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getUserShoppingCartCompany = async (payload, token) => {
  console.log("getUserShoppingCartCompany", payload);
  try {
    const { company_id, category_id } = payload;

    const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    const response = await get(
      `${GET_SHOPPING_CART_COMPANY}${company_id}/?category_id=${category_id}`,
      { headers }
    );
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};
export const getShoppingOrder = async (token) => {
  try {
    const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    const response = await get(GET_SHOPPING_ORDER, { headers });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};
// export const getUserShoppingCartApi = async (token) => {
//   try {
//     const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
//     const response = await get(GET_SHOPPING_CART, { headers });
//     return response; // Ensure only the data is returned
//   } catch (error) {
//     throw error; // Pass errors to the calling saga for handling
//   }
// };
export const getUserShoppingCartApi = async (data) => {
  const response = await get(`${GET_SHOPPING_CART_URL}`);
  return response;
};

export const getDeliveryAddList = async (token) => {
  try {
    const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    const response = await get(GET_DELIVERY_ADDRESS_LIST, { headers });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getTicketList = async (token) => {
  try {
    const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    const response = await get(GET_TICKET_LISTS, { headers });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getfoodDrinkApi = async (payload) => {
  try {
    const { productID, key } = payload;
    const response = await get(`${GET_FOOD_DRINK_URL}${productID}?key=${key}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getProductPurchaseApi = async (payload) => {
  try {
    // const { productID, lat, lon, key } = payload;
    const { productID, key } = payload;
    // const url = `${GET_PRODUCT_PURCHASE_URL}${productID}/?lat=${lat}&lon=${lon}&key=${key}`;
    const url = `${GET_PRODUCT_PURCHASE_URL}${productID}/?key=${key}`;
    const response = await get(url);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getLoyalty = async (token) => {
  try {
    const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    const response = await get(GET_LOYALTY_CARD_LIST, { headers });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};
export const getCruiseRoomData = async () => {
  try {
    // const { productID } = payload;
    const response = await get(`${GET_CRUISE_ROOM_GET}`);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};
export const getHotelAvailability = async (payload) => {
  console.log("getHotelAvailability", payload);
  try {
    const { companyID, productID, headerFilter } = payload;
    const queryParams = new URLSearchParams({
      company_id: companyID,
      product_id: productID,
      ...(headerFilter || {}),
    }).toString();

    const response = await get(`${GET_HOTEL_DETAILS_URL}?${queryParams}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getCruiseAvailability = async (payload) => {
  console.log("getCruiseAvailability", payload);
  try {
    const { companyID, productID, headerFilter } = payload;
    const queryParams = new URLSearchParams({
      company_id: companyID,
      product_id: productID,
      ...(headerFilter || {}),
    }).toString();

    const response = await get(`${GET_CRUISE_DETAILS_URL}?${queryParams}`);
    return response;
  } catch (error) {
    throw error;
  }
};
export const getAestheticsData = async (payload) => {
  try {
    const { productID } = payload;
    const response = await get(`${GET_AESTHETICS_DETAILS_URL}${productID}/`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getRelaxationData = async (payload) => {
  try {
    const { productID } = payload;
    const response = await get(`${GET_RELAXATION_DETAILS_URL}${productID}/`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getArtCultureData = async (payload) => {
  try {
    const { productID } = payload;
    const response = await get(`${GET_ARTCULTURE_DETAILS_URL}${productID}/`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getMusicData = async (payload) => {
  try {
    const { productID } = payload;
    const response = await get(`${GET_MUSIC_DETAILS_URL}${productID}/`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getAmusementData = async (payload) => {
  console.log("getAmusement saga", payload);
  try {
    const { productID } = payload;
    const response = await get(`${GET_AMUSEMENT_DETAILS_URL}${productID}/`);
    console.log("experience response", response);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getSportsData = async (payload) => {
  try {
    const { productID } = payload;
    const response = await get(`${GET_SPORTS_DETAILS_URL}${productID}/`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getGuidedTouresApi = async (payload) => {
  try {
    const { productID } = payload;
    const response = await get(`${GET_GUIDED_TOURES_URL}${productID}/`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getExperienceEventsApi = async (payload) => {
  try {
    const { productID } = payload;
    const response = await get(`${GET_EXPERIENCE_EVENTS_URL}${productID}/`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getCruisePortData = async () => {
  try {
    const response = await get(GET_CRUISE_DEPARTURE_PORTS);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getCruiseDestination = async () => {
  try {
    const response = await get(GET_CRUISE_DESTINATION);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getEvent = async (payload) => {
  try {
    const { companyId } = payload;

    const response = await get(GET_PRODUCT_EVENT(companyId), { noAuth: true });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};
export const getReelsVideo = async (payload) => {
  try {
    // const headers = { Authorization: `Bearer ${token}` };
    const response = await post(GET_REELS_VIDEO, payload, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getFriendlist = async () => {
  try {
    const response = await get(GET_FRIEND_LIST);
    return response; // Ensure only the data is returned
  } catch (error) {
    //console.error("Error fetching REELS:", error);
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getFeatures = async () => {
  try {
    const response = await get(GET_FEATURES_LIST);
    return response; // Ensure only the data is returned
  } catch (error) {
    //console.error("Error fetching REELS:", error);
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getCompanyDetails = async (payload) => {
  try {
    const { companyId } = payload;
    const response = await get(GET_COMPANY_DATA(companyId), { noAuth: true });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};
export const postNote = async (payload, token) => {
  try {
    const { company_id, order_type_key, ...restPayload } = payload;
    const headers = { Authorization: `Bearer ${token}` };
    // const { company_id, order_type_key, promo_code,address_id,customer_name,contact_number,email } = payload;
    // const response = await get(`${GET_CART_PROMOCODE}${companyID}/`);
    const requestBody = {
      ...(restPayload.customer_name && {
        customer_name: restPayload.customer_name,
      }),
      ...(restPayload.contact_number && {
        contact_number: restPayload.contact_number,
      }),
      ...(restPayload.email && { email: restPayload.email }),
      ...(restPayload.promo_code && { promo_code: restPayload.promo_code }),
      ...(restPayload.address_id && { address_id: restPayload.address_id }),
      ...(restPayload.date && { date: restPayload.date }),
      ...(restPayload.time && { time: restPayload.time }),
      ...(restPayload.members && { members: restPayload.members }),
      // Add other optional fields here as needed
    };
    const response = await put(
      `${POST_CART_NOTE}${company_id}/${order_type_key}/`,
      requestBody,
      { headers }
    );
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getCartPromoCode = async (payload) => {
  try {
    const { company_id } = payload;
    // const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    // const response = await get(`${GET_CART_PROMOCODE}${companyID}/`);
    const response = await get(`${GET_CART_PROMOCODE}${company_id}/`);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};
export const getAbout = async (payload) => {
  try {
    const { companyId } = payload;
    const response = await get(`${GET_ABOUT_US}${companyId}/`, { noAuth: true });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const postUserDeliveryAddress = async (payload, token) => {

  try {
    // const { companyId } = payload;
    const headers = {
      Authorization: `Bearer ${token}`, // Send the token in the Authorization header
      "Content-Type": "application/json", // Use JSON format (same as Postman)
    };
    const response = await postForNotFormData(DELIVERY_POST_URL, payload, {
      headers,
    });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const deleteDeleveryAddressApi = async (id, token) => {
  console.log("apihelper delevery addres id", id);

  const headers = { Authorization: `Bearer ${token}` };

  const response = await del(`${DELETE_DELEVERY_ADDRESS}${id}/`, { headers });
  return response;
};

export const updateDeleverAddressApi = async (currentId, payload, token) => {
  console.log("payload upadte api helper currentId", currentId);

  console.log("payload upadte api helper payload", payload);

  const headers = { Authorization: `Bearer ${token}` };

  const response = await put(
    `${UPDATE_DELEVERY_ADDRESS}${currentId}/`,
    payload,
    { headers }
  );
  return response;
};

export const postCompanyFollow = async (payload, token) => {
  try {
    const { companyId } = payload;

    // const response = await postForNotFormData(
    //   `${COMPANY_FOLLOW_BY_USER_URL}${companyId}/follow-toggle/`,
    //   payload,
    //   {}
    // );
    const response = await postForNotFormData(
      `${COMPANY_FOLLOW_BY_USER_URL}follow-toggle/?company_id=${companyId}`,
      payload,
      {}
    );


    return response;
  } catch (error) {
    throw error;
  }
};

export const postContactSupport = async (payload, token) => {
  try {
    const headers = { Authorization: `Bearer ${token}` };
    const response = await post(ADD_CONTACT_SUPPORT, payload, { headers });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getContactSupport = async (token) => {
  const headers = { Authorization: `Bearer ${token}` };
  const response = await get(GET_CONTACT_SUPPORT, { headers });
  return response;
};

export const getContactSupportTicket = async (token) => {
  const headers = { Authorization: `Bearer ${token}` };
  const response = await get(GET_CONTACT_SUPPORT_TICKET, { headers });
  return response;
};
export const postAddCart = async (payload) => {
  try {
    const response = await postForNotFormData(ADD_PRODUCT_CART, payload);
    return response;
  } catch (error) {
    throw error;
  }
};

export const updateUserProfile = async (payload) => {
  try {
    const authUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = authUser?.access_token; // Safely retrieve the token
    const userID = authUser?.user?.id;

    const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    const response = await put(EDIT_USER_PROFILE(userID), payload, { headers });
    return response;
  } catch (error) {
    throw error;
  }
};

export const logoutUserProfile = async () => {
  try {
    const authUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = authUser?.access_token; // Safely retrieve the token
    if (!token) throw new Error("Unauthorized! Token not found.");
    const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    const response = await post(
      LOGOUT_USER_PROFILE,
      {
        refresh_token: authUser?.refresh_token,
      },
      { headers }
    );
    return response;
  } catch (error) {
    throw error;
  }
};
export const logoutProfessionalProfile = async () => {
  try {
    const authUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = authUser?.access_token;
    if (!token) throw new Error("Unauthorized! Token not found.");
    const headers = { Authorization: `Bearer ${token}` };
    const response = await post(
      LOGOUT_PROFESSIONAL_USER,
      {
        refresh_token: authUser?.refresh_token,
      },
      { headers }
    );
    return response;
  } catch (error) {
    throw error;
  }
};
export const deleteUserProfile = async (payload) => {
  try {
    const authUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const token = authUser?.access_token;
    if (!token) throw new Error("Unauthorized! Token not found.");
    const headers = { Authorization: `Bearer ${token}` };
    const response = await del(DELETE_USER_API_URL, { refresh_token: authUser?.refresh_token, },
      { headers });
    return response;
  } catch (error) {
    throw error;
  }
};

export const changePassword = async (payload, token) => {
  try {
    const headers = { Authorization: `Bearer ${token}` }; // Pass token in headers
    const response = await put(CHANGE_PASSWORD_URL, payload, { headers });
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const SendOtp = async (payload) => {
  try {
    const response = await post(GET_USER_EMAIL, payload);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const postProfileResend = async (payload) => {
  try {
    const response = await post(GET_RESEND_URL, payload);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const postVerify = async (payload) => {
  try {
    const response = await post(GET_USER_OTP, payload);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const verifyOtp = async (payload) => {
  try {
    const response = await post(GET_PROFILE_OTP, payload);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const postReset = async (payload) => {
  try {
    const response = await post(GET_USERESET_PASSWORD, payload);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const updateUserDetailsApi = async (userID, data, token) => {
  try {
    const response = await put(
      FETCH_LANGUAGE_DATA(userID),
      data, // Payload containing language data
      {
        headers: {
          Authorization: `Bearer ${token}`, // Send the token in the Authorization header
          "Content-Type": "application/json", // Use JSON format (same as Postman)
        },
      }
    );

    if (response?.status === 401) {
      throw new Error("Unauthorized access. Please log in again.");
    }

    return response; // Return response data
  } catch (error) {
    throw error; // Throw error to be handled by the saga
  }
};

export const getCountryListData = () => get(FETCH_COUNTRY_LIST_URL);

export const postProfessionalLogin = (data) => {
  return post(POST_PROFESSIONAL_LOGIN, data);
};

export const postProfessionalUserSignup = async (data) => {
  try {
    const response = await post(POST_PROFESSIONALUSER_SIGNUP, data);

    if (response && response.data) {
      return response.data; // Assuming the data is inside response.data
    } else {
      throw new Error("Unexpected response format");
    }
  } catch (error) {
    throw error; // Re-throw the error so it can be handled downstream
  }
};

export const profileVerify = async (payload) => {
  try {
    const response = await post(GET_PROFILE_URL, payload);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getverifyStatusApi = async () => {
  return get(GET_VERIFY_STATUS);
};
export const uploadDocumentApi = async (id, formData) => {
  return put(`${UPLOAD_DOCUMENT}?id=${id}`, formData);
};

export const SendProOtp = async (payload) => {
  try {
    const response = await post(GET_PRO_USER_EMAIL, payload);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const proPostVerify = async (payload) => {
  try {
    const response = await post(GET_PRO_USER_OTP, payload);
    return response; // Ensure only the data is returned
  } catch (error) {
    throw error; // Pass errors to the calling saga for handling
  }
};

export const getUsersListData = ({ roleId, search }) => {
  const apiUrl = `${GET_USERS_LIST_BY_ROLE_ID}/?roleId=${roleId}&search=${search}`;
  return get(apiUrl);
};

export const postGeneralInformationData = (data) => {
  return;
};

export const getUsersDetailsById = (payload) => {
  const apiUrl = `${GET_USERS_DETAILS_BY_ID}/${payload.userId}`;
  return get(apiUrl);
};

export const getSubscriptionPlanListData = async () => {
  try {
    const response = await get(GET_SUBSCRIPTION_PLAN);
    return response.data; // Assuming the data is inside response.data
  } catch (error) {
    throw error; // Re-throw to handle it further up the call stack
  }
};
// professinal user :-

export const updateProUserDetailsApi = async (data, token) => {
  try {
    const response = await put(UPDATE_PRO_USER_PROFILE_CATEGORY, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const proPostReset = async (payload) => {
  try {
    const response = await post(GET_PRO_REST_PASS, payload);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getProUserProfile = async (accessToken) => {
  try {
    const headers = { Authorization: `Bearer ${accessToken}` };
    const response = await get(GET_PRO_USER_PROFILE, { headers });
    return response;
  } catch (error) {
    throw error;
  }
};
export const getProCountryListData = async () => {
  try {
    // const headers = { Authorization: '' };
    const response = await get(GET_PRO_COUNTRY_LIST_URL, { noAuth: true });
    return response;
  } catch (error) {
    throw error;
  }
};

export const createProProduct = async (formData) => {
  const response = await post(`${CREATE_PRO_PRODUCT}`, formData);
  return response;
};

export const getProProductCategoryList = async (accessToken) => {
  try {
    const headers = { Authorization: `Bearer ${accessToken}` };
    const response = await get(GET_PRO_PRODUCT_CATEGORY, { headers });
    return response;
  } catch (error) {
    throw error;
  }
};

export const updateProStore = async (payload) => {
  try {
    // const token = localStorage.getItem("access_token");
    const token = getAccessToken();

    const headers = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      Authorization: `Bearer ${token}`,
    };
    const response = await put(UPDATE_PRO_STORE, payload, { headers });

    return response;
  } catch (error) {
    throw error;
  }
};

export const updateProCover = async (payload) => {
  try {
    // const token = localStorage.getItem("access_token");
    const token = getAccessToken();

    if (!token) {
      throw new Error("Access token is not available.");
    }

    const headers = {
      headers: {
        "Content-Type": "multipart/json",
      },
      Authorization: `Bearer ${token}`,
    };

    const response = await patch(UPDATE_PRO_COVER, payload, { headers });

    return response;
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
};

export const getProFacilityList = async () => {
  try {
    const response = await get(GET_PRO_FACILITY_LIST);
    return response;
  } catch (error) {
    throw error;
  }
};

export const selectProFacility = async () => {
  try {
    const response = await post(SELECT_PRO_FACILITY);
    return response;
  } catch (error) {
    throw error;
  }
};
export const uploadProstoreImage = async (formData) => {
  try {
    // const accessToken = localStorage.getItem("access_token");
    const token = getAccessToken();

    if (!token) {
      throw new Error("Access token not found in Authuserdetails");
    }
    const response = await post(UPLOAD_PRO_STORE_IMAGE, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const uploadProstoreVideo = async (formData) => {
  try {
    const token = getAccessToken();

    if (!token) {
      throw new Error("Access token not found in Authuserdetails");
    }

    const response = await post(UPLOAD_PRO_STORE_REEL_VIDEO, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });

    return response;
  } catch (error) {
    throw error;
  }
};

export const getProMediaList = async () => {
  if (typeof window === "undefined") {
    throw new Error("Window is undefined - can't access localStorage");
  }

  const authData = localStorage.getItem("Authuserdetails");

  if (!authData) {
    throw new Error("Missing Authuserdetails in local storage");
  }

  let parsedData, companyId, accessToken;

  try {
    parsedData = JSON.parse(authData);
    companyId = parsedData?.user?.company?.companyID;
    accessToken = parsedData?.access_token;
  } catch (error) {
    throw new Error("Failed to parse Authuserdetails from localStorage");
  }

  if (!companyId) {
    throw new Error("Company ID not found in Authuserdetails");
  }

  if (!accessToken) {
    throw new Error("Access token not found in Authuserdetails");
  }

  const response = await get(`${GET_PRO_MEDIA_LIST}/?company_id=${companyId}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return response;
};

export const postSearchProducts = async (data) => {
  try {
    const response = await post(POST_SEARCH_PRODUCTS, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

// Event
export const getProUserEventsListData = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.rowsPerPage,
      ...(data.search && { search: data.search }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(`${GET_PRO_EVENTS_LIST_URL}?${queryString}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const addProUserEventsData = async (formData) => {
  const response = await post(`${ADD_PRO_EVENTS_URL}`, formData);
  return response;
};
export const deleteProUserEvents = async (eventId) => {
  const response = await del(`${DELETE_PRO_EVENTS_URL}${eventId}/`);
  return response;
};
export const updateProUserEventsData = async (formData) => {
  const response = await put(`${UPDATE_PRO_EVENTS_LIST_URL}`, formData);
  return response;
};
export const getUserProfileApi = async (category_id) => {
  return get(`${USER_PROFILE_URL}?category_id=${category_id}`);
};
export const updateUserProfileApi = async (id, formDataToSend) => {
  return put(`${UPDATE_PROFILE_URL}${id}/`, formDataToSend);
};

export const getProMediaCategoryList = async (accessToken) => {
  try {
    const headers = { Authorization: `Bearer ${accessToken}` };
    const response = await get(GET_PRO_MEDIA_CATEGORY, { headers });
    return response;
  } catch (error) {
    throw error;
  }
};

export const updateProMediaImage = async (formData) => {
  try {
    const token = getAccessToken();
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data", // Required for FormData
    };

    const response = await patch(UPDATE_PRO_MEDIA_IMAGE, formData, { headers });
    return response;
  } catch (error) {
    throw error;
  }
};
export const updateProMediaVideo = async (payload) => {
  try {
    // const token = localStorage.getItem("access_token");
    const token = getAccessToken();
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    const response = await patch(UPDATE_PRO_MEDIA_VIDEO, payload, { headers });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getProAllMainMediaList = async () => {
  if (typeof window !== "undefined") {
    const authData = localStorage.getItem("Authuserdetails");
    // const accessToken = localStorage.getItem("access_token");
    const token = getAccessToken();
    if (!authData || !token) {
      throw new Error(
        "Missing Authuserdetails or access token in local storage"
      );
    }

    let companyId;
    try {
      const parsedData = JSON.parse(authData);
      companyId = parsedData?.user?.company?.companyID;
    } catch (error) {
      throw new Error("Failed to parse Authuserdetails from localStorage");
    }

    if (!companyId) {
      throw new Error("Company ID not found in Authuserdetails");
    }

    const response = await get(
      `${GET_PRO_ALL_MAIN_MEDIA}/?company_id=${companyId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response;
  }
};

export const delProMediaImage = async (imageId) => {
  if (typeof window !== "undefined") {
    // const accessToken = localStorage.getItem("access_token");
    const token = getAccessToken();
    const response = await del(`${dEL_PRO_MEDIA_IMAGE}${imageId}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return { ...response, id: imageId };
  }
};

export const delProMediaVideo = async (videoId) => {
  if (typeof window !== "undefined") {
    // const accessToken = localStorage.getItem("access_token");

    const token = getAccessToken();

    const response = await del(`${dEL_PRO_MEDIA_VIDEO}${videoId}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return { ...response, id: videoId };
  }
};

export const getCommentReels = async (reelId, token) => {
  try {
    const url = GET_COMMENT_REELS(reelId);
    const response = await get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response;
  } catch (error) {
    throw error;
  }
};

export const getReelReportApi = async () => {
  try {
    const response = await get(GET_REEL_REPORT_LIST_URL);
    return response;
  } catch (error) {
    throw error;
  }
};

export const createReelReportApi = async (payload) => {
  return post(REEL_REPORT_URL, payload);
};

export const getFavorites = async (token) => {
  try {
    const response = await get(GET_FAVORITES_LIST, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getFavoriteFolderApi = async (token, folderId) => {
  try {
    const response = await get(`${GET_FAVORITE_FOLDER_LIST}${folderId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getSubFavoriteFolderApi = async (token, folderId, contentType) => {
  try {
    const queryParams = {
      content_type: contentType,
    };
    const queryString = new URLSearchParams(queryParams).toString();

    const response = await get(
      `${GET_SUB_FAVORITE_FOLDER_LIST}${folderId}/?${queryString}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response;
  } catch (error) {
    throw error;
  }
};

export const updateFavoriteFolder = async (folderId, payload, token) => {
  try {
    const response = await put(
      `${UPDATE_FAVORITE_FOLDER_URL}${folderId}/update/`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteFvoriteFolder = async (folderId) => {
  const response = await del(
    `${DELETE_FAVORITE_FOLDER_URL}${folderId}/delete/`
  );
  return response;
};

export const createFolder = async (folderName) => {
  try {
    const response = await post(CREATE_FOLDER, folderName, {});

    return response;
  } catch (error) {
    throw error;
  }
};

export const selectFolderAPI = async (data) => {
  try {
    const response = await post(SELECT_FOLDER, data, {});
    return response;
  } catch (error) {
    throw error;
  }
};

export const postCommentAPI = async (data, token) => {
  try {
    const response = await post(POST_COMMENT_URL, data, {});

    return response;
  } catch (error) {
    throw error;
  }
};
export const reelsCommentLikeCommentAPI = async (data, token) => {
  try {
    const response = await post(REELS_COMMENT_LIKE_URL, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    return response;
  } catch (error) {
    throw error;
  }
};

// Product & Service
export const getProUserProductData = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.rowsPerPage,
      productType: data.productType,
      ...(data.product_name && { product_name: data.product_name }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(`${GET_PRO_PRODUCT_LIST_URL}?${queryString}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getProUserProductDataList = async (data = {}) => {
  try {
    const queryParams = {
      productType: data.productType,
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(`${GET_PRO_PRODUCT_LISTING_URL}?${queryString}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteProUserProductApi = async (productId) => {
  const response = await del(`${DELETE_PRO_PRODUCT_URL}${productId}/`);
  return response;
};

export const updateProUserProductData = async (payload) => {
  const response = await put(
    `${UPDATE_PRO_PRODUCT_URL}${payload.productId}/`,
    payload.formData
  );
  return response;
};

export const getProUserTicketData = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.rowsPerPage,
      productType: data.productType,
      ...(data.product_name && { product_name: data.product_name }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(`${GET_PRO_TICKET_LIST_URL}?${queryString}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const createProTicket = async (formData) => {
  const response = await post(`${CREATE_PRO_PRODUCT}`, formData);
  return response;
};

export const postProDeliveryChargesData = async (payload) => {
  try {
    // const { companyID } = payload;
    const token = getAccessToken();
    const headers = { Authorization: `Bearer ${token}` };
    const response = await post(POST_PRO_DELIVERY_CHARGES_URL, payload, {
      headers,
    });

    return response;
  } catch (error) {
    throw error;
  }
};
export const getProDeliveryChargesData = async (accessToken) => {
  try {
    // const { companyID } = payload;
    const headers = { Authorization: `Bearer ${accessToken}` };
    const response = await get(GET_PRO_DELIVERY_CHARGES_URL, { headers });

    return response;
  } catch (error) {
    throw error;
  }
};

export const updateProDeliveryChargesData = async (payload, accessToken) => {
  try {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };
    const response = await put(UPDATE_PRO_DELIVERY_CHARGES_URL, payload, {
      headers,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getProInventoryDataDataApi = async (payload = {}) => {
  const queryString = new URLSearchParams(payload).toString();
  const response = await get(`${GET_PRO_INVENTORY_URL}?${queryString}`);
  return response;
};

export const deleteProInventory = async (inventoryId) => {
  // const token = localStorage.getItem("access_token");
  const token = getAccessToken();
  const response = await del(
    `${DELETE_PRO_INVENTORY_URL}?inventory_id=${inventoryId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

export const updateProInventoryData = async (inventory_id, payload) => {
  // const token = localStorage.getItem("access_token");
  const token = getAccessToken();
  const response = await put(
    `${UPDATE_PRO_INVENTORY_URL}?inventory_id=${inventory_id}`,
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response;
  // return put(UPDATE_STOCK_URL(id), payload);
};
export const getProInventoryByIdData = async (product_id) => {
  // const token = localStorage.getItem("access_token");
  const token = getAccessToken();
  const response = await get(
    `${GET_PRO_INVENTORY_BY_ID_URL}?product_id=${product_id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response;
  // return put(UPDATE_STOCK_URL(id), payload);
};

export const updateProUserProfileData = async (formData) => {
  const response = await put(`${UPDATE_PRO_USER_PROFILE_URL}`, formData);
  return response;
};

export const getDashboardProUserDataAll = async (payload) => {
  const response = await get(`${GET_DASHBORAD_PRO_USER_DATA_URL}`, payload);
  return response;
};

export const getCustomerDataAll = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.page_size,
      ...(data.username && { username: data.username }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(`${GET_MY_CUSTOMER_DATA_URL}?${queryString}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getSubCategoryListByCategoryData = async (payload) => {
  const response = await postForNotFormData(
    `${GET_SUB_CATEGORY_BY_CATEGORY_URL}`,
    payload
  );
  return response;
};
export const addCardUserData = async (payload) => {
  const response = await postForNotFormData(`${ADD_CARD_USER_URL}`, payload);
  return response;
};

export const addCardApi = async (payload) => {
  const response = await postForNotFormData(`${ADD_CARD_URL}`, payload);
  return response;
};

export const getSubscriptionTypeListAPI = async (payload) => {
  const response = await get(
    `${GET_SUBSCRIPTION_TYPE_LIST_URL}?subscription_type=${payload?.subscriptionType}`,
    payload
  );
  return response;
};

export const getTermsAPI = async () => {
  try {
    const response = await get(GET_TERMS_URL);
    return response;
  } catch (error) {
    throw error;
  }
};

export const addSubscriptionPaymentData = async (payload) => {
  const response = await postForNotFormData(
    `${ADD_SUBSCRIPTION_PAYMENT_URL}`,
    payload
  );
  return response;
};
export const varifyPaymentData = async (payload) => {
  const response = await postForNotFormData(`${VARIFY_PAYMENT_URL}`, payload);
  return response;
};
export const getProUserCardListData = async (payload) => {
  const response = await get(`${GET_USER_CARD_LIST_URL}`, payload);
  return response;
};

export const getOrderAndControlsHelper = async (payload) => {
  const response = await get(`${GET_ORDER_AND_CONTROLS_LIST_URL}`, payload);
  return response;
};
export const getProUserServicesListDataApi = async (payload) => {
  const response = await get(`${GET_PRO_SERVICES_LIST_URL}`, payload);
  return response;
};
export const getProAllOrdersListDataApi = async (payload = {}) => {
  const queryString = new URLSearchParams(payload).toString();
  const response = await get(`${GET_PR0_ALL_ORDERS_LIST_URL}?${queryString}`);
  return response;
};

export const getProAllOrderByIdDataApi = async (payload) => {
  const response = await get(
    `${GET_PR0_ALL_ORDERS_BY_ID_URL}?user_id=${payload}`
  );
  return response;
};

// advertisment user
export const getAdvertismentApi = async () => {
  return get(ADVERTISMENT_URL);
};
export const getAdvertismentIdApi = async (id) => {
  return post(`${ADVERTISMENT_ID_URL}${id}/`);
};

export const updateProOrderDetailData = async (payload) => {
  try {
    const { orderId, orderStatus, is_paid, ...otherData } = payload;
    if (!orderId) {
      throw new Error("orderId is required");
    }

    const token = localStorage.getItem("access_token");
    if (!token) {
      throw new Error("Access token is not available.");
    }

    const headers = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    const updateData = {
      status: orderStatus,
      payment_status: is_paid ? "paid" : "unpaid",
      ...otherData,
    };

    const response = await put(
      `${UPDATE_PRO_ORDER_DETAILS_URL}?order_id=${orderId}`,
      updateData,
      headers
    );

    return response;
  } catch (error) {
    console.error("Error updating pro order details:", error);
    throw error;
  }
};

export const editProOrderDetailData = async (payload) => {
  const { orderId, ...updateData } = payload;
  if (!orderId) {
    throw new Error("orderId is required");
  }

  const response = await put(
    `${EDIT_PRO_ORDER_DETAILS_URL}?order_id=${orderId}`,
    updateData
  );
  return response;
};

export const deleteProOrderDetailData = async (payload) => {
  try {
    const { orderId, orderStatus, is_paid, ...otherData } = payload;
    if (!orderId) {
      throw new Error("orderId is required");
    }

    const token = localStorage.getItem("access_token");

    if (!token) {
      throw new Error("Access token is not available.");
    }

    const headers = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    const updateData = {
      status: orderStatus,
      payment_status: is_paid ? "paid" : "unpaid",
      ...otherData,
    };

    const response = await put(
      `${UPDATE_PRO_ORDER_DETAILS_URL}?order_id=${orderId}`,
      updateData,
      headers
    );

    return response;
  } catch (error) {
    //console.error("Error deleteProOrderDetailData details:", error);
    throw error;
  }
};

export const getProPerformanceMatrics = async (payload) => {
  try {
    const token = localStorage.getItem("access_token");

    if (!token) {
      throw new Error("Access token is not available.");
    }

    const headers = {
      headers: {
        "Content-Type": "multipart/json",
      },
      Authorization: `Bearer ${token}`,
    };

    const response = await get(GET_PRO_PERFORMANCE_MATRICS_URL, payload, {
      headers,
    });

    return response;
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
};
export const getProPerformanceOrderBreakdownData = async (params) => {
  const month = params?.month || [];
  const year = params?.year || [];

  try {
    const token = localStorage.getItem("access_token");

    const headers = {
      headers: {
        "Content-Type": "multipart/json",
      },
      Authorization: `Bearer ${token}`,
    };

    const response = await get(
      `${GET_PRO_PERFORMANCE_ORDER_BREAKDOWN_URL}?month=${month}&year=${year}`,
      {
        headers,
      }
    );

    return response;
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
};

export const getProPerformanceSalesPerformanceData = async (payload) => {
  const month = payload?.month || [];
  const year = payload?.year || [];
  try {
    const token = localStorage.getItem("access_token");

    const headers = {
      headers: {
        "Content-Type": "multipart/json",
      },
      Authorization: `Bearer ${token}`,
    };

    const response = await get(
      `${GET_PRO_PERFORMANCE_SALES_PERFORMANCE_URL}?month=${month}&year=${year}`,
      {
        headers,
      }
    );

    return response;
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
};

export const getProCategoryProductListDataApi = async (payload) => {
  try {
    const { tabId, page, page_size, folderName } = payload.data;
    const queryParams = {
      productType: tabId,
      page,
      page_size,
      ...(folderName && { folderName }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(
      `${GET_PRO_CATEGORY_PRODUCT_LIST_URL}?${queryString}`
    );
    return response;
  } catch (error) {
    console.error("Error fetching product list:", error);
    throw error;
  }
};

//ADD PRODUCT
export const postProCategoryAddProductApi = async (payload) => {
  const response = await post(POST_PRO_CATEGORY_ADD_PRODUCT, payload);
  return response;
};

export const deleteProUserCategoryApi = async (eventId, accessToken) => {
  const headers = { Authorization: `Bearer ${accessToken}` };
  const response = await del(`${DELETE_PRO_PRODUCT_REQUEST}${eventId}/`, {
    headers,
  });
  return response;
};

export const editProUserCategoryApi = async (formData, accessToken) => {
  const headers = { Authorization: `Bearer ${accessToken}` };
  const response = await put(
    `${EDIT_PRO_PRODUCT_REQUEST}/${formData.id}/`,
    formData,
    { headers }
  );
  return response;
};

//marketing:-
export const fetchProAdvertisingDashboard = async () => {
  const token = getAccessToken();
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await get(GET_PRO_ADVERTISING_DASHBOARD_URL, config);
  return response;
};

export const createProCampaignData = async (payload) => {
  const headers = {
    "Content-Type": "multipart/form-data",
    Authorization: `Bearer ${getAccessToken()}`,
  };
  const response = await post(`${CREATE_PRO_CAMPAIGN_URL}`, payload, {
    headers,
  });
  return response;
};

//Accounting Data:-
export const fetchProAccountingData = async () => {
  const token = getAccessToken();
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await get(GET_PRO_ACCOUNTING_DATA_URL, config);
  return response;
};

export const exportAccountingDataApi = async (payload) => {
  const token = getAccessToken();

  const response = await post(EXPORT_PRO_ACCOUNTING_DATA_URL, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  return response;
};
export const createInvoiceAPI = async (payload) => {
  return postForNotFormData(CREATE_INVOICE, payload);
};

export const getProUserPromotionListData = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.rowsPerPage,
      ...(data.search && { search: data.search }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(`${GET_PRO_PROMOTION_LIST_URL}?${queryString}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const addProUserPromotionData = async (formData) => {
  const response = await post(`${ADD_PRO_PROMOTION_URL}`, formData);
  return response;
};

export const updateProUserPromotionData = async (formData, promotionId) => {
  const response = await put(
    `${UPDATE_PRO_PROMOTION_URL}${promotionId}/`,
    formData
  );
  return response;
};

export const deleteProUserPromotionData = async (promotionId) => {
  const response = await del(`${DELETE_PRO_PROMOTION_URL}${promotionId}/`);
  return response;
};

export const getProUserPromocodeListData = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.rowsPerPage,
      ...(data.search && { search: data.search }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(`${GET_PRO_PROMOCODE_LIST_URL}?${queryString}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const addProUserPromocodeData = async (formData) => {
  const response = await post(`${ADD_PRO_PROMOCODE_URL}`, formData);
  return response;
};

export const updateProUserPromocodeData = async (formData, promotionId) => {
  const response = await put(
    `${UPDATE_PRO_PROMOCODE_URL}${promotionId}/`,
    formData
  );
  return response;
};

export const deleteProUserPromocodeData = async (promotionId) => {
  const response = await del(`${DELETE_PRO_PROMOCODE_URL}${promotionId}/`);
  return response;
};

export const getProUserOffersListData = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.rowsPerPage,
      ...(data.search && { search: data.search }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(`${GET_PRO_OFFERS_LIST_URL}?${queryString}`);
    return response;
  } catch (error) {
    throw error;
  }
};

//Campaign Performance Insights
export const getProUserCampaignPerformanceData = async (data) => {
  const response = await get(`${GET_PRO_CAMPAIGN_PERFORMANCE_URL}`);
  return response;
};

export const getProParameterNotification = async (payload) => {
  const response = await get(`${GET_PRO_PARAMETER_NOTIFICATION_URL}`, payload);
  return response;
};

export const updateProParameterNotification = async (payload) => {
  const response = await put(UPDATE_PRO_PARAMETER_NOTIFICATION_URL, payload);
  return response;
};

// export const getProParameterEmployeeManagement = async (payload) => {
//   const response = await get(
//     `${GET_PRO_PARAMETER_EMPLOYEE_MANAGEMENT_URL}`,
//     payload
//   );
//   return response;
// };

export const getProParameterEmployeeManagement = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.page_size,
      ...(data.search && { search: data.search }),
      ...(data.role && { role: data.role }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    console.log(
      "Request URL:",
      `${GET_PRO_PARAMETER_EMPLOYEE_MANAGEMENT_URL}?${queryString}`
    );
    console.log("Query Params:", queryParams);
    const response = await get(
      `${GET_PRO_PARAMETER_EMPLOYEE_MANAGEMENT_URL}?${queryString}`
    );
    return response;
  } catch (error) {
    console.error("API Error:", error.message, error.response?.data);
    throw error;
  }
};

export const addProUserOfferData = async (formData) => {
  const response = await post(`${ADD_PRO_OFFER_URL}`, formData);
  return response;
};

export const updateProUserOfferData = async (formData, offerId) => {
  const response = await put(
    `${UPDATE_PRO_OFFER_URL}${offerId}/update/`,
    formData
  );
  return response;
};

export const deleteProUserOfferData = async (offerId) => {
  const response = await del(`${DELETE_PRO_OFFER_URL}${offerId}/delete/`);
  return response;
};

export const fetchInvoiceList = async () => {
  try {
    const response = await get(GET_INVOICE_LIST_URL);
    return response;
  } catch (error) {
    throw error;
  }
};

// Password Management
export const updateProUserPasswordData = async (formData) => {
  const response = await put(`${UPDATE_PRO_USER_PASSWORD_URL}`, formData);
  return response;
};

// Feedback
export const addProUserFeedbackData = async (formData) => {
  const response = await post(`${ADD_PRO_FEEDBACK_URL}`, formData);
  return response;
};

export const addProEmployeeManageData = async (formData) => {
  const response = await post(`${ADD_PRO_EMPLOYEE_MANAGE_URL}`, formData);
  return response;
};

export const updateProEmployeeManageData = async (formData, employeeId) => {
  const response = await put(
    `${UPDATE_PRO_EMPLOYEE_MANAGE_URL}${employeeId}/`,
    formData
  );
  return response;
};

export const deleteProUserEmployeeManageData = async (employeeId) => {
  const response = await del(`${DELETE_PRO_EMPLOYEEMANAGE_URL}${employeeId}/`);
  return response;
};

// Subscription Preview
export const subscriptionPreviewData = async (formData) => {
  try {
    const response = await post(`${SUBSCRIPTION_PREVIEW_URL}`, formData);
    if (response.statusCode !== 200) {
      throw new Error(response.message || "Failed to fetch plan preview");
    }
    return response;
  } catch (error) {
    throw new Error(error.message || "Network error");
  }
};

export const getDisplayCategoryPreviewData = async (
  subscriptionTypeId,
  token
) => {
  try {
    const headers = { Authorization: `Bearer ${token}` };
    const response = await get(
      `${GET_PRO_DISPLAY_CATEGORY_PREVIEW_URL}${subscriptionTypeId}/`,
      { headers }
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// Document Verification Status
export const proUserDocVerificationStatusData = async (payload) => {
  const response = await get(`${GET_PRO_USER_DOC_VERI_STATUS_URL}`, payload);
  return response;
};
export const getProUserDetailsApi = async (payload) => {
  const response = await get(`${GET_PRO_USER_DETAILS_URL}`, payload);
  return response;
};
export const getLanguagesAPI = async (payload) => {
  const response = await get(`${GET_LANGUAGES_LIST_URL}`, { noAuth: true });
  return response;
};
export const getNotificationCountAPI = async (payload) => {
  const response = await get(`${GET_NOTIFICATION_COUNT_URL}`, {});
  return response;
};
export const getSingleReelAPI = async (data) => {
  const { id } = data;
  const response = await get(`${GET_SINGLE_REEL_URL}?reel_id=${id}`, {});
  return response;
};

export const addStripeCustomerAPI = async (payload) => {
  console.log("addStripeCustomerAPI", payload);
  const response = await postForNotFormData(
    `${ADD_STRIPE_CUSTOMER_URL}`,
    payload
  );
  return response;
};
export const addStripeAttachPaymentCustomerAPI = async (payload) => {
  const response = await postForNotFormData(
    `${ADD_ATTACH_PAYMENT_CUSTOMER_URL}`,
    payload
  );
  return response;
};
// getPrivacyPolicyApi,postPrivacyPolicayApi
export const getPrivacyPolicyApi = async (token) => {
  const headers = { Authorization: `Bearer ${token}` };

  const response = await get(GET_PRIVACY_POLICY, { headers });
  return response;
};

export const postPrivacyPolicayApi = async (payload, token) => {
  const headers = { Authorization: `Bearer ${token}` };

  // return put(POST_PRIVACY_POLICY,payload);

  const response = await put(POST_PRIVACY_POLICY, payload, { headers });
  return response;
};

export const postFeedBackFormApi = async (formData, token) => {
  const headers = { Authorization: `Bearer ${token}` };
  const response = await post(POST_FEEDBACK_FORM, formData, { headers });
  return response;
};

// Report/Block/Clear
// export const addProUserReportData = async (payload) => {
//   const response = await post(ADD_PRO_REPORT_URL, payload);
//   return response;
// };
export const addProUserReportData = async (payload) => {
  const response = await post(ADD_PRO_REPORT_URL(payload.chatId), payload);
  return response;
};

export const addProUserBlockData = async (payload) => {
  const response = await post(ADD_PRO_BLOCK_URL(payload.chatId), payload);
  return response;
};

export const addProUserClearallData = async (payload) => {
  const response = await post(ADD_PRO_CLEARALL_URL(payload.chatId), payload);
  return response;
};

// Image Upload
export const addProUserImageUploadData = async (formData) => {
  const response = await post(`${ADD_PRO_IMAGE_UPLOAD_URL}`, formData);
  return response;
};

// Create  create order API For User
export const createUserOrderAPI = async (payload) => {
  // const response = await postForNotFormData(
  //   `${CREATE_USER_ORDER_URL}${payload?.company_id}/${payload?.productType}/${payload?.category_id}/`,
  //   payload
  // );
  const response = await postForNotFormData(
    `${CREATE_USER_ORDER_URL}${payload?.company_id}/${payload?.category_id}/`,
    payload
  );
  return response;
};
// Create  create order taravel cruises API For User
export const createUserOrderTravelCruisesAPI = async (payload) => {
  const response = await postForNotFormData(
    `${CREATE_USER_ORDER_TRAVEL_CRUISES_URL}`,
    payload
  );
  return response;
};
// Create  create order taravel hotel API For User
export const createUserOrderTravelHotelAPI = async (payload) => {
  const response = await postForNotFormData(
    `${CREATE_USER_ORDER_TRAVEL_HOTEL_URL}`,
    payload
  );
  return response;
};

// Create  create order music concert API For User
export const createUserOrderMusicConcertAPI = async (payload) => {
  const response = await postForNotFormData(
    `${CREATE_USER_ORDER_MUSIC_CONCERT_URL}`,
    payload
  );
  return response;
};

// Create  create order aesthetic API For User
export const createUserOrderAestheticAPI = async (payload) => {
  const response = await postForNotFormData(
    `${CREATE_USER_ORDER_AESTHETIC_URL}`,
    payload
  );
  return response;
};

// Create  create order relaxation API For User
export const createUserOrderRelaxationAPI = async (payload) => {
  const response = await postForNotFormData(
    `${CREATE_USER_ORDER_RELAXATION_URL}`,
    payload
  );
  return response;
};

// Create  create order artCulture API For User
export const createUserOrderArtCultureAPI = async (payload) => {
  const response = await postForNotFormData(
    `${CREATE_USER_ORDER_ART_CULTURE_URL}`,
    payload
  );
  return response;
};

// Create  create order Amusmentpark,ActivitiesForChildren API For User
export const createUserOrderAmusmentparkActivitiesForChildrenAPI = async (
  payload
) => {
  const response = await postForNotFormData(
    `${CREATE_USER_ORDER_AMUSMENTPARK_ACTIVITIES_CHILDREN_URL}`,
    payload
  );
  return response;
};

// Create  create order Event and Workshopbooking API For User
export const createUserOrderEventWorkshopAPI = async (payload) => {
  const response = await postForNotFormData(
    `${CREATE_USER_ORDER_EVENT_WORKSHOP_URL}`,
    payload
  );
  return response;
};

// Create  create order Event and Workshopbooking API For User
export const createUserOrderSportTourNauticalAPI = async (payload) => {
  const response = await postForNotFormData(
    `${CREATE_USER_ORDER_SPORT_TOUR_NAUTICAL_URL}`,
    payload
  );
  return response;
};

// Create  stripe customer API For User
export const addUserStripeCustomerAPI = async (payload) => {
  const response = await postForNotFormData(
    `${ADD_USER_STRIPE_CUSTOMER_URL}`,
    payload
  );
  return response;
};
// use payment API For User
export const addUserPaymentOrderAPI = async (payload) => {
  const response = await postForNotFormData(
    `${ADD_USER_PAYMENT_ORDER_URL}`,
    payload
  );
  return response;
};

export const getProReservationListDataApi = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.page_size,
      ...(data.customer_name && { customer_name: data.customer_name }),
      ...(data.status && { status: data.status }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(`${GET_RESERVATION_DATA_URL}?${queryString}`);
    return response;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

// Ticket Management : -->
export const getProUserTicketManagementData = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.page_size,
      ...(data.ticket_category && { ticket_category: data.ticket_category }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(
      `${GET_PRO_TICKET_MANAGEMENT_URL}?${queryString}`
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const createProTicketManagement = async (formData) => {
  const response = await post(`${CREATE_PRO_TICKET_MANAGEMENT_URL}`, formData);
  return response;
};

export const getProViewUserTicketManagementData = async (data = {}) => {
  try {
    const queryParams = {
      page: data.page,
      page_size: data.page_size,
      ...(data.ticket_category && { ticket_category: data.ticket_category }),
    };
    const queryString = new URLSearchParams(queryParams).toString();
    const response = await get(
      `${GET_PRO_VIEW_USER_TICKET_MANAGEMENT_URL}?${queryString}`
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// Single Order Details
export const getSingleOrderDetailsData = async (payload) => {
  console.log("singleorderrrrrrr", payload);
  try {
    const { order_id } = payload;
    const response = await get(
      `${GET_SINGLE_ORDER_DETAILS_URL}/orders/fulfilled/${order_id}`
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const createUserTicketManagement = async (formData) => {
  const response = await post(`${CREATE_USER_TICKET_MANAGEMENT_URL}`, formData);
  return response;
};

// track order
export const trackOrderDetailsGet = async (order_id) => {
  // console.log("ffffjjjj", payload);
  // const { booking_id } = payload;
  const response = await get(
    `${TRACK_ORDER_DETAILS_URL}/?tracking_id=${order_id}`
  );
  return response;
};
// Cancel Reason
export const getCancelReasonApi = async (order_id) => {
  return get(`${CANCEL_REASON}?booking_id=${order_id}/`);
};
//product rating
export const productRatingApi = async (payload) => {
  return post(PRODUCT_RATING_URL, payload);
};
//company rating
export const companyRatingApi = async (payload) => {
  return post(COMAPNY_RATING_URL, payload);
};

//reson refund
export const reasonRefundApi = async () => {
  return get(RESON_REFUND_URL);
};
// retunr request
export const returnRequestApi = async (formData) => {
  return post(RETURN_REQUEST_URL, formData);
};
// media url
export const mediaUrlApi = async (formData) => {
  return post(MEDIA_URL, formData);
};

//Order Cancel
export const orderCancelApi = async (order_id, payload) => {
  return post(`${ORDER_CANCEL}${order_id}/`, payload);
};

// Destination List
export const getProUserDestinationListData = async () => {
  const response = await get(`${GET_PRO_USER_DESTINATION_LIST_URL}`);
  return response;
};

// Cruise Facilities
export const getProUserCruiseFacilitiesData = async () => {
  const response = await get(`${GET_PRO_USER_CRUSE_FACILITIES_URL}`);
  return response;
};

// Room Type
export const getProUserCruiseRoomTypeData = async () => {
  const response = await get(`${GET_PRO_USER_CRUSE_ROOM_TYPE_URL}`);
  return response;
};

// Room Facilities
export const getProUserRoomFacilitiesData = async () => {
  const response = await get(`${GET_PRO_USER_ROOM_FACILITIES_URL}`);
  return response;
};

// Port List
export const getProUserPortData = async () => {
  const response = await get(`${GET_PRO_USER_PORT_LIST_URL}`);
  return response;
};

// product Image  image
export const getProProductImageData = async (payload) => {
  const productImage = payload.payload.productImage;
  console.log("productImageproductImage", productImage);
  // const images = { image: productImage };
  const formData = new FormData();
  formData.append("image", productImage);
  const response = await post(`${PRO_PRODUCT_IMAGE_URL}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response;
};

// gallery Image
export const getProGalleryImageData = async (payload) => {
  const imageArray = payload.payload.galleryImage;
  const formData = new FormData();
  imageArray.forEach((item) => {
    formData.append("galleryImage", item.galleryImage);
  });
  const response = await post(`${PRO_GALLERY_IMAGE_URL}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response;
};

//policyCategory
export const getPolicyCategoryApi = async (user_id) => {
  return get(`${POLICY_CATEGORY}${user_id}/categories-subcategories/`);
};
export const addPolicyCategoryApi = async (payload) => {
  return postForNotFormData(POLICY_CATEGORY_URL, payload);
};
export const fetchPolicyCategoryApi = async (categoryType) => {
  return get(`${POLICY_CATEGORY_URL}?type=${categoryType}`);
};

export const updatePolicyCategoryApi = async (id, payload) => {
  return put(`${POLICY_CATEGORY_URL}${id}/`, payload);
};
export const deletePolicyCategoryApi = async (id) => {
  return del(`${POLICY_CATEGORY_URL}${id}/`);
};
export const addPolicyRulesApi = async (payload) => {
  return postForNotFormData(POLICY_RULES_URL, payload);
};
export const updatePolicyRulesApi = async (id, payload) => {
  return put(`${POLICY_RULES_URL}${id}/`, payload);
};
export const getPolicyRulesApi = async (categoryType) => {
  return get(`${POLICY_RULES_URL}?type=${categoryType}`);
};
export const deletePolicyRulesApi = async (id) => {
  return del(`${POLICY_RULES_URL}${id}/`);
};

export const addPrivacyPolicyApi = async (payload) => {
  return postForNotFormData(PRIVACY_POLICY_URL, payload);
};
export const updatePrivacyPolicyApi = async (id, payload) => {
  return patch(`${PRIVACY_POLICY_UPDATE_URL}${id}/`, payload);
};
export const getPrivacyPolicyurlApi = async (categoryType) => {
  return get(`${PRIVACY_POLICY_LIST_URL}?type=${categoryType}`);
};
export const deletePrivacyPolicyApi = async (id) => {
  return del(`${PRIVACY_POLICY_DELETE}${id}/`);
};
export const addRefundRulesApi = async (payload) => {
  return postForNotFormData(ADD_REFUND_RULES_URL, payload);
};
export const updateRefundRulesApi = async (id, payload) => {
  return patch(`${UPDATE_DELETE_REFUND_RULES_URL}${id}/`, payload);
};
export const getRefundRulesApi = async (categoryType) => {
  return get(`${GET_REFUND_RULES_URL}?type=${categoryType}`);
};
export const deleteRefundRulesApi = async (id) => {
  return del(`${UPDATE_DELETE_REFUND_RULES_URL}${id}/`);
};
export const getFacilityApi = async () => {
  return get(GET_FACILITIEST);
};
export const addFacilityApi = async (payload) => {
  return postForNotFormData(FACILITIES_URL, payload);
};
export const updateFacilityApi = async (id, payload) => {
  return patch(`${FACILITIES_URL}${id}/`, payload);
};
export const getCompanyFacilityApi = async (categoryType) => {
  return get(`${GET_COMPANY_FACILITIES_URL}?type=${categoryType}`);
};

// Available Aesthetic
export const getAvailableAestheticsSlots = async (payload) => {
  try {
    const queryParams = new URLSearchParams({
      product_id: payload?.product_id,
      date: payload?.date,
    }).toString();
    const response = await get(
      `${GET_AVAILABLE_AESTHETICS_DETAILS_URL}?${queryParams}`
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const addCompanyApi = async (payload) => {
  return postForNotFormData(COMPANY_URL, payload);
};
export const getCompanyApi = async (categoryType) => {
  return get(`${COMPANY_URL}?type=${categoryType}`);
};
export const updateCompanyApi = async (id, payload) => {
  return put(`${COMPANY_UPDATE_DELETE}${id}/`, payload);
};
export const deleteCompanyApi = async (id) => {
  return del(`${COMPANY_UPDATE_DELETE}${id}/`);
};
// Available Relaxation
export const getAvailableRelaxationSlots = async (payload) => {
  try {
    const queryParams = new URLSearchParams({
      product_id: payload?.product_id,
      date: payload?.date,
    }).toString();
    const response = await get(
      `${GET_AVAILABLE_RELAXATION_DETAILS_URL}?${queryParams}`
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// Available Art&Culture
export const getAvailableArtAndCultureSlots = async (payload) => {
  try {
    const queryParams = new URLSearchParams({
      product_id: payload?.product_id,
      date: payload?.date,
    }).toString();
    const response = await get(
      `${GET_AVAILABLE_ART_AND_CULTURE_DETAILS_URL}?${queryParams}`
    );
    return response;
  } catch (error) {
    throw error;
  }
};
// Available Art&Culture
export const getAvailableNightClubesSlots = async (payload) => {
  try {
    const queryParams = new URLSearchParams({
      product_id: payload?.product_id,
      date: payload?.date,
    }).toString();
    const response = await get(
      `${GET_AVAILABLE_NIGHI_CLUBES_DETAILS_URL}?${queryParams}`
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// Available Experience
export const getAvailableExperienceSlots = async (payload) => {
  try {
    const queryParams = new URLSearchParams({
      product_id: payload?.product_id,
      date: payload?.date,
    }).toString();
    const response = await get(
      `${GET_AVAILABLE_EXPERIENCE_DETAILS_URL}?${queryParams}`
    );
    return response;
  } catch (error) {
    throw error;
  }
};

//location
export const postLocationApi = async (payload) => {
  return post(CURRENT_LOCATION_DATA, payload);
};

// Available Experience ( amusment/children/animal/exp. )
export const getAvailableAmusmentChildAnimalExpSlots = async (payload) => {
  try {
    const queryParams = new URLSearchParams({
      product_id: payload?.product_id,
      date: payload?.date,
    }).toString();
    const response = await get(
      `${GET_AVAILABLE_AMUSMENT_CHILD_ANIMAL_EXP_DETAILS_URL}?${queryParams}`
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const onsiteBookingOptionsAPI = async (payload) => {
  try {
    // const queryParams = new URLSearchParams({
    //   company_id: payload?.company_id,
    // }).toString();
    const company_id = payload?.company_id;
    const category_id = payload?.category_id;
    const response = await get(`${ONSITE_BOOKING_OPTION_URL}${company_id}/${category_id}`);
    return response;
  } catch (error) {
    throw error;
  }
};
