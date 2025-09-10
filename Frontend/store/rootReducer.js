import { combineReducers } from "redux";
import userNameReducer from "./auth/userName/reducer";
import {
  masterListReducer,
  subscriptionReducer,
  proUserDetilasReducer,
} from "./master/reducer";
import {
  forgotPasswordReducer,
  proForgotPasswordReducer,
} from "./auth/forgotPassword/reducer";
import {
  otpVerifyReducer,
  proOtpVerifyReducer,
} from "./auth/otpVerification/reducer";
import {
  proResetPasswordReducer,
  resetPasswordReducer,
} from "./auth/resetPassword/reducer";
import {
  registerUserReducer,
  signupProfeissionalUserReducer,
} from "./auth/signup/reducer";
import { loginReducer, loginProfessionalReducer } from "./auth/login/reducer";
import { userProfileReducer, getUserFollowerReducer, getSuggestedFriendReducer, getprofileByBarcodeReducer } from "./auth/userProfile/reducer";
import { editUserProfileReducer } from "./auth/editUserDetails/reducer";
import {
  logoutReducer,
  logoutProfessionalReducer, deleteUserReducer
} from "./auth/logoutUser/reducer";
import { reelsReducer, getSingleReelReducer } from "./reelVideo/reducer";
import passwordReducer from "./auth/updatePassword/reducer";
import profileReducer from "./auth/profileVerification/reducer";
import { profileOtpVerifyReducer } from "./auth/profileOtpVerification/reducer";
import { otpResendReducer } from "./auth/profileOtpResend/reducer";
import userEmailReducer from "./auth/checkUserEmail/reducer";
import { addressReducer } from "./auth/address/reducer";
import { productServiceReducer } from "./productServices/reducer";
import { productMediaReducer } from "./productMedia/reducer";
import { eventReducer } from "./event/reducer";
import { feedbackReducer } from "./feedback/reducer";
import { aboutReducer } from "./about/reducer";
// import { commentsReducer } from "./comments/reducer";
import { searchProductReducer } from "./searchProducts/reducer";
import friendlistReducer from "./friendlist/reducer";
import { reelShareReducer, shareProductStoreImageSagaReducer } from "./reelShare/reducer";
import featureReducer from "./filterFeatures/reducer";
import { commentsReelsReducer } from "./commentReels/reducer";
import { favoritesLikeReducer } from "./favorites/reducer";
import { createFavoriteFolderReducer } from "./createfavorites/reducer";
import { selectFolderReducer } from "./folderSelect/reducer";
import { commentReducer } from "./createComments/reducer";
import { addCartReducer } from "./addCart/reducer";
import { UserGetShoppingCartReducer } from "./shoppingCartList/reducer";

import { shoppingOrderReducer } from "./orderShopingList/reducer";

import { UserGetShoppingCartByCompanyReducer } from "./shoppingCartListByCompany/reducer";
import { comanyDetailReducer } from "./companyDetails/reducer";
import { companyFollowReducer } from "./companyFollow/reducer";
import { promoCodeReducer } from "./promoCode/reducer";
// adjust path

import { getNotificationReducer } from "./notification/reducer";
import { helpSupportReducer } from "./helpSupport/reducer";
import { addContactSupportReducer } from "./contactSuport/reducer";
import { loyaltyCardReducer } from "./loyaltyCard/reducer";
import { ticketManagementReducer } from "./ticketManagement/reducer";
import { deliveryAddressReducer } from "./deliveryAddress/reducer";

import { privacyPolicyReducer } from "./privacyPolicy/reducer";
import { feedBackFormReducer } from "./feedbackForm/reducer";
import {
  UserGetOrderDetailsReducer,
  getSingleOrderDetailsReducer,
} from "./orderDetails/reducer";
import termsReducer from "./termConditions/reducer";
import { hotelDetailsReducer } from "./hotelDetails/reducer";
import { cruiseRoomReducer } from "./cruiseRoomGet/reducer";
import CruiseFilterReducer from "./cruiseFilterData/reducer";
import { productPurchaseReducer } from "./productPurchase/reducer";
import { getTrackOrderReducer } from "./orderDetails/reducer";
import { getPolicyCategoryReducer } from "./policyCategory/reducer";
import { getAdvertismentReducer } from "./advertisment/reducer";
import {
  addProUserBlockReducer,
  addProUserClearallReducer,
  addProUserImageUploadReducer,
  addProUserReportReducer,
} from "./profileAndCompany/reducer";
import { sidebarDataReducer } from "./sidebarData/sidebarReducer";
/**
 * Combines all the individual reducers into a single root reducer.
 *
 * @returns {object} - The root reducer that will be passed to the Redux store.
 */
const rootReducer = combineReducers({
  sidebarDataReducer,
  masterListReducer,
  proUserDetilasReducer,
  forgotPasswordReducer,
  proForgotPasswordReducer,
  login: loginReducer,
  register: registerUserReducer,
  userName: userNameReducer,
  loginProfessionalReducer,
  registerUserReducer,
  signupProfeissionalUserReducer,
  otpVerifyReducer,
  proOtpVerifyReducer,
  resetPasswordReducer,
  proResetPasswordReducer,
  userProfile: userProfileReducer,
  getUserFollowerReducer,
  getSuggestedFriendReducer,
  getprofileByBarcodeReducer,
  productService: productServiceReducer,
  editUserProfileReducer,
  logoutReducer,
  logoutProfessionalReducer,
  deleteUserReducer,
  reels: reelsReducer,
  getSingleReelReducer,
  passwordReducer,
  profileReducer,
  profileOtpVerifyReducer,
  otpResendReducer,
  checkUserEmail: userEmailReducer,
  address: addressReducer,
  productMedia: productMediaReducer,
  event: eventReducer,
  feedback: feedbackReducer,
  about: aboutReducer,
  UserGetShoppingCartReducer,
  shoppingOrderReducer,
  productSearch: searchProductReducer,
  friendlist: friendlistReducer,
  reelShare: reelShareReducer,
  shareProductStoreImageSagaReducer,
  features: featureReducer,
  commentsReels: commentsReelsReducer,
  favoritesLike: favoritesLikeReducer,
  createFavoriteFolderReducer,
  selectFolderReducer,
  commentReducer,
  addCartReducer,
  UserGetShoppingCartByCompanyReducer,
  comanyDetail: comanyDetailReducer,
  companyFollowReducer,
  promocode: promoCodeReducer,
  notifications: getNotificationReducer,
  helpSupport: helpSupportReducer,
  addContactSupportReducer,
  loyalty: loyaltyCardReducer,
  ticketManagement: ticketManagementReducer,
  deliveryAddress: deliveryAddressReducer,
  privacyPolicyReducer,
  feedBackFormReducer,
  userOrders: UserGetOrderDetailsReducer,
  userSingleOrder: getSingleOrderDetailsReducer,
  terms: termsReducer,
  hotelDetails: hotelDetailsReducer,
  cruiseRoomDetails: cruiseRoomReducer,
  cruiseDestination: CruiseFilterReducer,
  productDetails: productPurchaseReducer,
  getTrackOrderReducer,
  getPolicyCategoryReducer,
  getAdvertismentReducer,
  addProUserReportReducer,
  addProUserBlockReducer,
  addProUserClearallReducer,
  addProUserImageUploadReducer,
});

export default rootReducer;
