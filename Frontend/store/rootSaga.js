import { all, fork } from "redux-saga/effects";
import { watchUsernameAvailability } from "./auth/userName/saga";
import { masterSaga } from "./master/saga";
import { LoginUserSaga, LoginProfessionalUserSaga } from "./auth/login/saga";
import forgotPasswordSaga, {
  watchForgotPasswordSaga,
} from "./auth/forgotPassword/saga";
import { OtpVerifySaga } from "./auth/otpVerification/saga";
import ProOtpVerifySaga from "./auth/otpVerification/saga";
import {
  proResetPasswordSaga,
  resetPasswordSaga,
} from "./auth/resetPassword/saga";
import { watchFetchUserProfile } from "./auth/userProfile/saga";
import { watchEditUserProfile } from "./auth/editUserDetails/saga";
import {
  RegisterUserSaga,
  watchSignupProfeissionalUser,
} from "./auth/signup/saga";
import {
  watchLogoutUser,
  watchLogoutProfessionalUser,
} from "./auth/logoutUser/saga";
import { watchReelsSaga } from "./reelVideo/saga";
import { watchUpdatePasswordSaga } from "./auth/updatePassword/saga";
import { watchProfileSaga } from "./auth/profileVerification/saga";
import { profileOtpVerifySaga } from "./auth/profileOtpVerification/saga";
import { resendOtpVerifySaga } from "./auth/profileOtpResend/saga";
import { watchUseremailAvailability } from "./auth/checkUserEmail/saga";
import { watchGetAddressByCoords } from "./auth/address/saga";
import { watchProductService } from "./productServices/saga";
import { watchProductMedia } from "./productMedia/saga";
import { watchEvent } from "./event/saga";
import { watchFeedback } from "./feedback/saga";
import { watchAbout } from "./about/saga";
// import { watchComment } from "./comments/saga";
import { watchSearchProducts } from "../store/searchProducts/saga";
import { watchFriendlist } from "./friendlist/saga";
import { watchreelShareSaga } from "./reelShare/saga";
import { watchFeatureslist } from "./filterFeatures/saga";
import { watchGetCommentReel } from "./commentReels/saga";
import { watchGetFavorites } from "./favorites/saga";
import { watchCreateFolder } from "./createfavorites/saga";
import { watchSelectFolder } from "./folderSelect/saga";
import { watchPostComment } from "./createComments/saga";
import { addCartSaga } from "./addCart/saga";
import { watchShoppingOrder } from "./orderShopingList/saga";
import { watchUserCopanyCart } from "./shoppingCartListByCompany/saga";
import { watchCompanyDetailSaga } from "./companyDetails/saga";
import { followSaga } from "./companyFollow/saga";
import { watchPromoCode } from "./promoCode/saga";
import { watchShoppingCart } from "./shoppingCartList/saga";
import { getNotificationSaga } from "./notification/saga";
import { getHelpSupportSaga } from "./helpSupport/saga";
import { addContactSupportSaga } from "./contactSuport/saga";
import { watchLoyaltyCard } from "./loyaltyCard/saga";
import { watchTicketManagement } from "./ticketManagement/saga";
import { watchDeliveryAdress } from "./deliveryAddress/saga";
import { watchPrivacyPolicy } from "./privacyPolicy/saga";
import { watchFeedBackForm } from "./feedbackForm/saga";
import { watchUserOrderDetail } from "./orderDetails/saga";
import { watchGetTerms } from "./termConditions/saga";
import { watchHotelData } from "./hotelDetails/saga";
import { watchCruiseRoomGet } from "./cruiseRoomGet/saga";
import { watchCruiseFilterSaga } from "./cruiseFilterData/saga";
import { watchProductPurchase } from "./productPurchase/saga";
import { watchpolicyCategory } from "./policyCategory/saga";
import { watchAdvertisment } from "./advertisment/saga";
import { watchUpdateProUserProfileSaga } from "./profileAndCompany/saga";

// Import the invoices saga

export default function* rootSaga() {
  yield all([
    fork(RegisterUserSaga),
    fork(LoginUserSaga),
    fork(watchUsernameAvailability),
    fork(masterSaga),
    fork(LoginProfessionalUserSaga),
    fork(watchSignupProfeissionalUser),
    fork(forgotPasswordSaga),
    fork(OtpVerifySaga),
    fork(resetPasswordSaga),
    fork(proResetPasswordSaga),
    fork(watchForgotPasswordSaga),
    fork(ProOtpVerifySaga),
    fork(watchFetchUserProfile),
    fork(watchEditUserProfile),
    fork(watchLogoutUser),
    fork(watchLogoutProfessionalUser),
    fork(watchReelsSaga),
    fork(watchUpdatePasswordSaga),
    fork(watchProfileSaga),
    fork(profileOtpVerifySaga),
    fork(resendOtpVerifySaga),
    fork(watchUseremailAvailability),
    fork(watchGetAddressByCoords),

    fork(watchProductService),
    fork(watchProductMedia),
    fork(watchEvent),
    fork(watchFeedback),
    fork(watchAbout),
    fork(watchShoppingCart),
    fork(watchShoppingOrder),
    fork(watchSearchProducts),
    fork(watchFriendlist),
    fork(watchreelShareSaga),
    fork(watchFeatureslist),
    fork(watchGetCommentReel),
    fork(watchGetFavorites),
    fork(watchCreateFolder),
    fork(watchSelectFolder),
    fork(watchPostComment),
    fork(addCartSaga),
    fork(watchUserCopanyCart),
    fork(watchCompanyDetailSaga),
    fork(followSaga),
    fork(watchPromoCode),
    fork(getNotificationSaga),
    fork(getHelpSupportSaga),
    fork(addContactSupportSaga),
    fork(watchLoyaltyCard),
    fork(watchTicketManagement),
    fork(watchDeliveryAdress),
    fork(watchPrivacyPolicy),
    fork(watchFeedBackForm),
    fork(watchUserOrderDetail),
    fork(watchGetTerms),
    fork(watchHotelData),
    fork(watchCruiseRoomGet),
    fork(watchCruiseFilterSaga),
    fork(watchProductPurchase),
    fork(watchpolicyCategory),
    fork(watchAdvertisment),
    fork(watchUpdateProUserProfileSaga),
    
  ]);
}
