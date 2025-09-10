import { call, put, takeEvery } from "redux-saga/effects";
import { postAddCart } from "@/Services/api_Helper";
import { ADD_CART, ADD_CART_SUCCESS, ADD_CART_FAILURE } from "./actionType";
import { addCart, addCartSuccess, addCartFailure } from "./action";
/**
 * Worker saga to handle user login
 * @param {Object} action - Dispatched action with payload and callback.
 */
function* AddCart(action) {
  const { payload, callback } = action;
  const filterData = [
    { id: 1, name: "Onsite" },
    { id: 2, name: "Click and Collect" },
    { id: 3, name: "Delivery" },
  ];
  const item = filterData.find((obj) => obj.name === payload.order_type_key);
  if (payload) {
    payload.order_type_key = item?.id;
  }
  try {
    // const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    // const token = registerUser?.access_token;
    // if (!token) {
    //   throw new Error("Authentication details missing.");
    // }
    const response = yield call(postAddCart, payload);

    yield put(addCartSuccess(response));
    if (callback) {
      callback(response, null);
    }
  } catch (error) {
    yield put(
      addCartFailure({
        message: error.message || "Something went wrong",
      })
    );

    if (callback) {
      callback(null, error.message || "Something went wrong");
    }
  }
}

function* addCartSaga() {
  yield takeEvery(ADD_CART, AddCart);
}

export { addCartSaga };
