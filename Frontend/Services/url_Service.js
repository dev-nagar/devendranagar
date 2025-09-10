/*  USER WEB ENDPOINT */

export const POST_LOGIN = "/users/login/";
export const POST_REGISTER_USER = "/users/register/";
export const CHECK_USERNAME = "/users/check-username/";
export const CHECK_USEREMAIL = "/users/check-email/";
export const FETCH_COUNTRY_LIST_URL = "/countries/list";
export const FETCH_COUNTRY_UPDATE_URL = "/users/edit-profile";
// export const GET_USER_PROFILE = (userID) =>
//   `/users/get-users-profile/${userID}`;
export const GET_USER_PROFILE = `/users/get-user-profile/`;
export const EDIT_USER_PROFILE = (userID) =>
  `/users/update-profile/?&id=${userID}`;
export const LOGOUT_USER_PROFILE = "/users/logout/";
export const GET_USER_EMAIL = "/users/forgot-password/";
export const GET_USER_OTP = "/users/verify-otp/";
export const GET_PROFILE_OTP = "/users/verify-user-otp/";
export const GET_REST_PASS = "/users/update-password/";
export const GET_USERESET_PASSWORD = "/users/reset-password/";
export const FETCH_LANGUAGE_DATA = (userID) =>
  `/users/update-profile/?&id=${userID}`;
export const GET_PROFILE_URL = "/users/send-otp/";
export const GET_VERIFY_STATUS = "/users/verification-status/";
export const UPLOAD_DOCUMENT = "/users/update-profile/";
export const CHANGE_PASSWORD_URL = "/users/update-password/";
export const GET_RESEND_URL = "/users/resend-otp/";
export const CHECK_ADDRESS = "/users/get-automatic-address/";
export const GET_REELS_VIDEO = "/users/search-tab/";
export const ADD_PRODUCT_CART = "/users/cart/add/";
export const GET_SHOPPING_CART_URL = "/users/cart/my-carts/";
// export const GET_SHOPPING_ORDER = "/users/orders/";
export const GET_SHOPPING_ORDER = "/users/orders-new/";
export const GET_SHOPPING_CART_COMPANY = "/users/cart/company/";
export const GET_USER_HELP_SUPPORT = "/users/help-support/";
export const ADD_CONTACT_SUPPORT_URL = "/users/support-tickets/create/";
export const GET_LOYALTY_CARD_LIST = "/users/loyalty-points/";
export const GET_TICKET_LISTS = "/users/support-tickets/";
export const GET_DELIVERY_ADDRESS_LIST = "/users/address/list/";
export const DELIVERY_POST_URL = "/users/add-new-address/";
export const GET_ORDER_DETAILS = "/users/order-detail/";
export const GET_CRUISE_ROOM_GET = "/users/cruise-rooms/";
export const GET_SINGLE_ORDER_DETAILS_URL = "/users";
// export const GET_CRUISE_DESTINATION = "/admin/destinations-list/";
export const GET_CRUISE_DESTINATION = "/admin/get-Designatios-ports-list/";
export const GET_CRUISE_DEPARTURE_PORTS = "/admin/get-ports-list/";

export const POST_REEL_SHARE = () =>
  `/chat/chatapp-share-reels-in-chats/`;
export const GET_COMPANY_DATA = (companyID) => `/users/company/${companyID}/details`;
export const GET_ABOUT_US = "/users/company-about-user/";
export const GET_CART_PROMOCODE = "/users/promocodes/";
export const GET_USER_NOTIFICATION = "/userprofessional/reel-notifications/";
export const GET_HOTEL_DETAILS_URL = "/users/hotel-products/";
// export const GET_HOTEL_DETAILS_URL = "/users/hotel-info-by-company/";
export const GET_CRUISE_DETAILS_URL = "/users/cruise-products/";

export const GET_AESTHETICS_DETAILS_URL = "/users/aesthetics-products/";
export const GET_RELAXATION_DETAILS_URL = "/users/relaxation-products/";
export const GET_ARTCULTURE_DETAILS_URL = "/users/artandculture-products/";
export const GET_MUSIC_DETAILS_URL = "/users/music-products/";
export const GET_AMUSEMENT_DETAILS_URL = "/users/experience-products/";
export const GET_SPORTS_DETAILS_URL = "/users/sportsandnauticalactivity-products/";
export const GET_GUIDED_TOURES_URL = "/users/guidedandpersonalized-products/";
export const GET_EXPERIENCE_EVENTS_URL = "/users/eventworkshop-products/";

// export const GET_PRODUCT_SERVICES = (companyID) => `/users/company/${companyID}/products-services/`;
export const GET_PRODUCT_SERVICES = "/users/company/items-by-service/";
 export const GET_PRODUCT_SERVICES_FOOD = "/users/company/items-by-service-food/";
export const GET_PRODUCT_MEDIA = (companyID) =>
  `/users/company/${companyID}/media/`;
export const GET_PRODUCT_EVENT = (companyID) =>
  `/users/company/${companyID}/event/`;
export const GET_PRODUCT_FEEDBACK = (companyID) =>
  `/users/company/${companyID}/feedback/`;
export const POST_CART_NOTE = "/users/cart/update-meta/";
export const GET_FRIEND_LIST = "/users/users-list/";
export const COMPANY_FOLLOW_BY_USER_URL = "/users/company/";
export const GET_FEATURES_LIST = "/admin/facility/list/";

export const POST_PROFESSIONAL_LOGIN = "/userProfessionalRoutes/login";
export const POST_PROFESSIONALUSER_SIGNUP =
  "/userProfessionalRoutes/company-profiles";
export const GET_SUBSCRIPTION_PLAN = "/subscription/list";
export const FETCH_SUBSCRIPTION_PLAN = "/subscription/list";
export const GET_PRO_USER_EMAIL = "/userprofessional/forgot-password/";
export const GET_PRO_USER_OTP = "/userprofessional/verify-otp/";
export const GET_PRO_REST_PASS = "/userprofessional/reset-password/";
export const UPDATE_PRO_USER_PROFILE_CATEGORY =
  "/userProfessionalRoutes/company-profiles";

export const UPDATE_PRO_STORE = "/userprofessional/company-update-details/";
export const UPDATE_PRO_COVER = "/userprofessional/company-coverphoto-update/";

export const GET_PRO_USER_PROFILE = "/userprofessional/company-details/";
export const GET_PRO_COUNTRY_LIST_URL = "/admin/country-list/";

export const GET_PRO_PRODUCT_CATEGORY = "/userprofessional/profile/";

export const GET_PRO_FACILITY_LIST = "/admin/facility/list/";
export const SELECT_PRO_FACILITY = "/admin/facility/select/";
export const LOGOUT_PROFESSIONAL_USER = "/userprofessional/logout/";
export const UPLOAD_PRO_STORE_IMAGE = "/userprofessional/upload-store-images/";
export const UPLOAD_PRO_STORE_REEL_VIDEO = "/userprofessional/reels-upload/";
export const GET_PRO_MEDIA_LIST = "/userprofessional/get-store-media";
// export const GET_PRO_MEDIA_LIST = '/userprofessional/get-store-media-category';

export const POST_SEARCH_PRODUCTS = "/users/search-tab/";
export const GET_PRO_EVENTS_LIST_URL = "/userprofessional/store-get-events/";
export const ADD_PRO_EVENTS_URL = "/userprofessional/store-add-event/";
export const UPDATE_PRO_EVENTS_LIST_URL = "/userprofessional/store-event-update/";
export const GET_TERMS_URL = "/admin/terms-conditions/get-list/";

// Product & Services
export const GET_PRO_PRODUCT_LIST_URL = "/userprofessional/get/products/";
export const GET_PRO_PRODUCT_LISTING_URL = "/userprofessional/get/products/";
export const CREATE_PRO_PRODUCT = "/userprofessional/create-products/";
export const DELETE_PRO_PRODUCT_URL = "/userprofessional/delete/products/";
export const UPDATE_PRO_PRODUCT_URL = `/userprofessional/update/products/`;
export const POST_PRO_DELIVERY_CHARGES_URL =
  "/userprofessional/create-delivery-charges/";
export const GET_PRO_DELIVERY_CHARGES_URL =
  "/userprofessional/get-delivery-charges/";
export const UPDATE_PRO_DELIVERY_CHARGES_URL =
  "/userprofessional/update-delivery-charges/";
export const GET_PRO_INVENTORY_URL = "/userprofessional/get-inventory-details/";
export const GET_PRO_INVENTORY_STATUS_URL = "/userprofessional/get-inventory-details/";

// Ticket
export const GET_PRO_TICKET_LIST_URL = "/userprofessional/get/products/";

export const GET_PRO_MEDIA_CATEGORY = "/userprofessional/profile/";
export const UPDATE_PRO_MEDIA_IMAGE = "/userprofessional/update-image/";
export const DELETE_PRO_EVENTS_URL = "/userprofessional/store-deleteEvent/";
export const GET_COMMENT_REELS = (reelId) =>
  `/userprofessional/get-comments-reel/${reelId}`;

export const GET_REEL_REPORT_LIST_URL = "/users/report-reasons/";
export const REEL_REPORT_URL = "/users/report-reel/";

export const GET_FAVORITES_LIST = "/users/get-saved-reels/";
export const GET_FAVORITE_FOLDER_LIST = "/userprofessional/folder-preview/";
export const GET_SUB_FAVORITE_FOLDER_LIST = "/userprofessional/folder-content/";
export const UPDATE_FAVORITE_FOLDER_URL = "/users/reelfolder/";
export const DELETE_FAVORITE_FOLDER_URL = "/users/reelfolder/";

export const CREATE_FOLDER = "/userprofessional/folder/create/";
export const SELECT_FOLDER =
  "/userprofessional/reel-like/";
export const POST_COMMENT_URL = "/userprofessional/comments-reel/";
export const REELS_COMMENT_LIKE_URL = "/userprofessional/like-comment/";
export const UPDATE_PRO_MEDIA_VIDEO = "/userprofessional/reels-title-update/";
export const GET_PRO_ALL_MAIN_MEDIA =
  "/userprofessional/get-store-media-category";
export const dEL_PRO_MEDIA_IMAGE = "/userprofessional/store-images-delete/";
export const dEL_PRO_MEDIA_VIDEO = "/userprofessional/store-reels-delete/";
export const UPDATE_PRO_USER_PROFILE_URL = "/userprofessional/update/";
export const GET_DASHBORAD_PRO_USER_DATA_URL =
  "/userprofessional/dashboard-list/";
export const GET_MY_CUSTOMER_DATA_URL = "/userprofessional/unique-get-order/";
export const GET_SUB_CATEGORY_BY_CATEGORY_URL = "/admin/subcategories/filter/";
export const ADD_CARD_USER_URL = "/payment/add-card/";
export const ADD_SUBSCRIPTION_PAYMENT_URL =
  "/payment/create-subscription-payment/";
export const VARIFY_PAYMENT_URL =
  "payment/verify-payment/";
export const GET_USER_CARD_LIST_URL = "/payment/get-cards";
export const GET_ORDER_AND_CONTROLS_LIST_URL =
  "/userprofessional/get-count-all-orders/";
export const GET_PRO_SERVICES_LIST_URL = "ssssssssssssssssss/";
export const GET_PR0_ALL_ORDERS_LIST_URL = "/userprofessional/get-all-users-orders/";
export const GET_PR0_ALL_ORDERS_BY_ID_URL = "/userprofessional/get-all-users-orders/";
export const UPDATE_PRO_ORDER_DETAILS_URL = "/userprofessional/order-update-details/";
export const EDIT_PRO_ORDER_DETAILS_URL = "/userprofessional/order-update-details/";
export const DELETE_PRO_ORDER_DETAILS_URL = "/userprofessional/order-update-details/";
export const GET_PRO_PERFORMANCE_MATRICS_URL = "/userprofessional/performance-metrics/";
export const GET_PRO_PERFORMANCE_ORDER_BREAKDOWN_URL = "/userprofessional/order-performance/";
export const GET_PRO_PERFORMANCE_SALES_PERFORMANCE_URL = "/userprofessional/review-performance/";
export const DELETE_PRO_INVENTORY_URL = "/userprofessional/delete-inventory/";
export const UPDATE_PRO_INVENTORY_URL = "/userprofessional/update-inventory/";
export const GET_PRO_INVENTORY_BY_ID_URL =
  "/userprofessional/get-inventory-details/";
export const GET_PRO_CATEGORY_PRODUCT_LIST_URL =
  "/userprofessional/get-all-product-folder/";
export const POST_PRO_CATEGORY_ADD_PRODUCT =
  "userprofessional/create-product-folder";
export const DELETE_PRO_PRODUCT_REQUEST = "/userprofessional/delete/products/";
export const EDIT_PRO_PRODUCT_REQUEST =
  "/userprofessional/update-product-folder";

export const GET_PRO_ADVERTISING_DASHBOARD_URL =
  "/userprofessional/marketing-advertising-dashboard/";

export const CREATE_PRO_CAMPAIGN__URL =
  "/userprofessional/marketing-create-campaign/";

export const GET_PRO_ACCOUNTING_DATA_URL =
  "/userprofessional/accounting-recent-transactions/";

export const EXPORT_PRO_ACCOUNTING_DATA_URL =
  "/userprofessional/accounting-export-data/";
export const CREATE_PRO_CAMPAIGN_URL = "/userprofessional/marketing-create-campaign/";

// Promotion and offers ( Promotion )
export const GET_PRO_PROMOTION_LIST_URL = "/userprofessional/promotion/";
export const ADD_PRO_PROMOTION_URL = "/userprofessional/promotion/create/";
export const UPDATE_PRO_PROMOTION_URL = "/userprofessional/promotion/update/";
export const DELETE_PRO_PROMOTION_URL = "/userprofessional/promotion/delete/";

// Promotion and offers ( PromoCode )
export const GET_PRO_PROMOCODE_LIST_URL = "/userprofessional/promocode/";
export const ADD_PRO_PROMOCODE_URL = "/userprofessional/promocode/create/";
export const UPDATE_PRO_PROMOCODE_URL = "/userprofessional/promocode/update/";
export const DELETE_PRO_PROMOCODE_URL = "/userprofessional/promocode/delete/";

// Promotion and offers ( Offers )
export const GET_PRO_OFFERS_LIST_URL = "/userprofessional/offers/list/";

export const GET_PRO_PARAMETER_NOTIFICATION_URL = "/userprofessional/profile/";
export const GET_PRO_PARAMETER_EMPLOYEE_MANAGEMENT_URL = "/userprofessional/employees/";
export const UPDATE_PRO_PARAMETER_NOTIFICATION_URL = "/userprofessional/update/";
export const GET_PRO_CAMPAIGN_PERFORMANCE_URL = "/userprofessional/marketing/performance-insights/"
export const ADD_PRO_OFFER_URL = "/userprofessional/offers/create/";
export const UPDATE_PRO_OFFER_URL = "/userprofessional/offers/";
export const DELETE_PRO_OFFER_URL = "/userprofessional/offers/";
export const GET_INVOICE_LIST_URL = "/api/v1/userprofessional/accounting-recent-transactions/";

// Password Management
export const UPDATE_PRO_USER_PASSWORD_URL = "/userprofessional/update-password/";

// Feedback
export const ADD_PRO_FEEDBACK_URL = "/userprofessional/feedback-pro/";

export const ADD_PRO_EMPLOYEE_MANAGE_URL = "/userprofessional/employees/create/";
export const UPDATE_PRO_EMPLOYEE_MANAGE_URL = "/userprofessional/employees/update/";
export const DELETE_PRO_EMPLOYEEMANAGE_URL = "/userprofessional/employee/delete/";

// Subscription Preview
export const SUBSCRIPTION_PREVIEW_URL = "/userprofessional/preview-subscription-change/";

export const GET_PRO_DISPLAY_CATEGORY_PREVIEW_URL = "/userprofessional/preview-categories-update/";

// Document Verification Status
export const GET_PRO_USER_DOC_VERI_STATUS_URL = "/userprofessional/document-status/";
export const GET_PRO_USER_DETAILS_URL = "/userprofessional/profile/";
export const GET_LANGUAGES_LIST_URL = "/admin/languages-list/";
export const GET_NOTIFICATION_COUNT_URL = "/users/buzz-count/";
export const GET_SUBSCRIPTION_TYPE_LIST_URL = "/userprofessional/get/subscription/list/";
export const ADD_STRIPE_CUSTOMER_URL = "/payment/create-stripe-customer/";
export const ADD_ATTACH_PAYMENT_CUSTOMER_URL = "/payment/attach-payment-method/";



export const GET_PRIVACY_POLICY = "/users/get-privacy-settings/";
export const POST_PRIVACY_POLICY = "/users/update-privacy-settings/";

export const POST_FEEDBACK_FORM = "/users/feedback/";

export const GET_CONTACT_SUPPORT = "/users/support/options/";

export const GET_CONTACT_SUPPORT_TICKET = "/users/ticket/categories-choices/";

// Report/Block/Clear
export const ADD_PRO_REPORT_URL = (chat_id) => `/chat/chatapp-report-users/?chat_id=${chat_id}`;
export const ADD_PRO_BLOCK_URL = (chat_id) => `/chat/chatapp-block-unblock-users/?chat_id=${chat_id}`;
export const ADD_PRO_CLEARALL_URL = (chat_id) => `/chat/chatapp-clear-chats-per-users/?chat_id=${chat_id}`;

// upload image
export const ADD_PRO_IMAGE_UPLOAD_URL = "/chat/chatapp-upload-media/";

export const DELETE_DELEVERY_ADDRESS = "/users/address/delete/";
export const UPDATE_DELEVERY_ADDRESS = "/users/address/update/";

// use payment API For User
export const CREATE_USER_ORDER_URL = "/users/order/create/";
// Create  create order taravel cruises API For User
export const CREATE_USER_ORDER_TRAVEL_CRUISES_URL = "/users/cruise-rooms/book/";
// Create  create order taravel hotel API For User
export const CREATE_USER_ORDER_TRAVEL_HOTEL_URL = "/users/hotel-rooms/book/";
// Create  create order music concert API For User
export const CREATE_USER_ORDER_MUSIC_CONCERT_URL = "/users/musicbooking/create/";
// Create  create order aesthetic API For User
export const CREATE_USER_ORDER_AESTHETIC_URL = "/users/book-Aestheticslot/";
// Create  create order relaxation API For User
export const CREATE_USER_ORDER_RELAXATION_URL = "/users/book-Relaxationslot/";
// Create  create order artCulture API For User
export const CREATE_USER_ORDER_ART_CULTURE_URL = "/users/book-Artandcultureslot/";
// Create  create order amusment API For User
export const CREATE_USER_ORDER_AMUSMENTPARK_ACTIVITIES_CHILDREN_URL = "/users/experiencebooking/create/";
// Create  create order event workshop API For User
export const CREATE_USER_ORDER_EVENT_WORKSHOP_URL = "/users/eventandworkshopBooking/create/";
// Create  create order sport, Tour & nautical API For User
export const CREATE_USER_ORDER_SPORT_TOUR_NAUTICAL_URL = "/users/book-slot/";

export const ADD_USER_STRIPE_CUSTOMER_URL = "/payment/user/order/create-stripe-customer/";
export const ADD_USER_PAYMENT_ORDER_URL = "/payment/user/order/payment/";

// Reservation
export const GET_RESERVATION_DATA_URL = "/userprofessional/bookings/";

// Ticket Management
export const GET_PRO_TICKET_MANAGEMENT_URL = "/userprofessional/support-tickets/profuser-list/";
export const CREATE_PRO_TICKET_MANAGEMENT_URL = "/userprofessional/suppot-tickets/create-profuser/";
export const GET_PRO_VIEW_USER_TICKET_MANAGEMENT_URL = "/userprofessional/support-tickets/specific-orders/";

export const CREATE_USER_TICKET_MANAGEMENT_URL = "/users/support-tickets/create/";
export const TRACK_ORDER_DETAILS_URL = "users/get-order/tracking";
export const GET_FOOD_DRINK_URL = "/users/product/";

// Cruise Facilities
export const GET_PRO_USER_CRUSE_FACILITIES_URL = "/userprofessional/cruise-facilities/";

// Destination List
export const GET_PRO_USER_DESTINATION_LIST_URL = "/admin/get-Designatios-ports-list/";

// Room Type
export const GET_PRO_USER_CRUSE_ROOM_TYPE_URL = "/userprofessional/cruise/room-types/";

// Room Facilities
export const GET_PRO_USER_ROOM_FACILITIES_URL = "/userprofessional/room-facilities-list/";

//Product Purchase 
// export const GET_PRODUCT_PURCHASE_URL = "/users/product/";
export const GET_PRODUCT_PURCHASE_URL = "/users/product-purchase/";

// Port List
export const GET_PRO_USER_PORT_LIST_URL = "/admin/get-ports-list/";
export const ADD_CARD_URL = "users/cart/add/";

// PRODUCT IMAGE
export const PRO_PRODUCT_IMAGE_URL = "/userprofessional/upload-product-image/"

// galler image
export const PRO_GALLERY_IMAGE_URL = "/userprofessional/upload-product-gallery-image/"



export const ADD_CONTACT_SUPPORT = "users/support/create/";
export const DELETE_NOTIFICATION_ID = "userprofessional/delete-reel-notifications/";


export const POLICY_CATEGORY = "userprofessional/professional/";
export const POLICY_CATEGORY_URL = "userprofessional/cancellation-policies/";
export const POLICY_RULES_URL = "userprofessional/my-company/rules/";
export const PRIVACY_POLICY_URL = "userprofessional/company-privacy-policy/";
export const PRIVACY_POLICY_UPDATE_URL = "userprofessional/company-privacy-policy/update/";
export const PRIVACY_POLICY_LIST_URL = "userprofessional/company-privacy-policy/list/";
export const PRIVACY_POLICY_DELETE = "userprofessional/company-privacy-policy/delete/";

export const ADD_REFUND_RULES_URL = "userprofessional/company/refund-policies/create/";
export const UPDATE_DELETE_REFUND_RULES_URL = "userprofessional/company/refund-policy/update-delete/";
export const GET_REFUND_RULES_URL = "userprofessional/company/refund-policies/";
export const GET_FACILITIEST = "admin/facility/list/";
export const FACILITIES_URL = "userprofessional/my-company/facilities/";
export const GET_COMPANY_FACILITIES_URL = "userprofessional/my-company/facilities-list";
export const COMPANY_URL = "userprofessional/how-to-get/company/";
export const COMPANY_UPDATE_DELETE = "userprofessional/how-to-get/";
// Avaialble Aesthetic
export const GET_AVAILABLE_AESTHETICS_DETAILS_URL = "/users/availableaesthetics-slots/";

// Avaialble Relaxation
export const GET_AVAILABLE_RELAXATION_DETAILS_URL = "/users/availablerelaxation-slots/";

// Available Art&Culture
export const GET_AVAILABLE_ART_AND_CULTURE_DETAILS_URL = "/users/availableartandculture-slots/";

// Available nightclub
export const GET_AVAILABLE_NIGHI_CLUBES_DETAILS_URL = "/users/availablenightclub-slots/";

// Available nightclub
export const GET_AVAILABLE_EXPERIENCE_DETAILS_URL = "/users/availablesportsandnutical-slots/";

// Available Experience ( amusment/children/animal/exp. )
export const GET_AVAILABLE_AMUSMENT_CHILD_ANIMAL_EXP_DETAILS_URL = "/users/available-slots/";

//Professional user invoice create
export const CREATE_INVOICE = "userprofessional/accounting-invoice/";
//User Order Cancel
export const ORDER_CANCEL = "users/orders/cancel/";
export const CANCEL_REASON = "userprofessional/pro-cancellation-reasons/";

//location
export const CURRENT_LOCATION_DATA = "users/api/nearby-details/";

//product rating 
export const PRODUCT_RATING_URL = "users/product/review/";
//company rating
export const COMAPNY_RATING_URL = "userprofessional/company/review/";
//refund reason
export const RESON_REFUND_URL = "users/ticket/categories-choices-new/";

//profession profile 
export const USER_PROFILE_URL = "userprofessional/category-store-get/";
export const UPDATE_PROFILE_URL = "userprofessional/category-update-store/";

//product return request
export const RETURN_REQUEST_URL = "users/support-tickets/create/";
//media url 
export const MEDIA_URL = "users/support/upload-return-item-media/";

//advertisment
export const ADVERTISMENT_URL = "users/advertisements/random/";
export const ADVERTISMENT_ID_URL = "users/advertisements/count/";
export const ONSITE_BOOKING_OPTION_URL = "users/onsite-booking-options/";

//follow friends
export const FOLLOW_FRIENDS_URL = "users/search/friends/";
//share profile link
export const SHARE_PROFILE_URL = "admin/regular-users/get/";
//generate share link
export const GENERATE_LINK_URL = "userprofessional/share-user-profile/";

export const GET_SINGLE_REEL_URL = "userprofessional/all-reels/";

export const DELETE_USER_API_URL = "users/delete-user/";

export const POST_PRODUCT_STORE_SHARE = "/chat/chatapp-share-content-by-user/";

export const GET_USER_FOLLOWER_URL = "users/user-followers-following/";
export const GET_FRIEND_SUGGESSION_URL = "/users/friends/request/send/";

export const GET_PROFILE_BY_BARCOD_URL = "/users/get-users-profile-by-barcode/";







