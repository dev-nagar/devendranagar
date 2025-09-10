"use client";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import APIROUTES from "@/components/config/apiRoute";
import { getRequest, postRequest, putRequest } from "@/components/utlis/api";
import { removeFromLocalStorage } from "@/components/helper/LocalStorage";
import api from "@/components/utlis/api";
import { get } from "@/Services/api_Service";

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await postRequest(
        APIROUTES.LOGIN_URL,
        { email, password },
        false
      );
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

export const sendOtpNumber = createAsyncThunk(
  "auth/sendOtpNumber",
  async ({ phone }, { rejectWithValue }) => {
    try {
      const response = await postRequest(APIROUTES.SEND_OTP, { phone }, false);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

export const sendOtpEmail = createAsyncThunk(
  "auth/sendOtpEmail",
  async ({ email }, { rejectWithValue }) => {
    try {
      const response = await postRequest(APIROUTES.SEND_OTP, { email }, false);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

export const verifyOtpLogin = createAsyncThunk(
  "auth/verifyOtpLogin",
  async ({ otp }, { rejectWithValue }) => {
    try {
      const response = await postRequest(
        APIROUTES.VERIFY_OTP_LOGIN,
        { otp },
        false
      );

      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await postRequest(APIROUTES.VERIFY_OTP, payload, false);
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await postRequest(
        APIROUTES.RESET_PASSWORD,
        { email, password },
        false
      );
      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

export const getUserDetails = createAsyncThunk(
  "auth/getUserDetails",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getRequest(APIROUTES.GET_USER_DETAIL, true);

      return response;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

export const signup = createAsyncThunk(
  "auth/signup",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await postRequest(APIROUTES.SIGNUP_URL, payload);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

export const uploadProfile = createAsyncThunk(
  "image/uploadProfile",
  async (base64Image, { rejectWithValue }) => {
    try {
      const response = await postRequest(
        APIROUTES.UPLOAD_PROFILE,
        {
          profileImage: base64Image,
        },
        true
      );
      return response; // Assuming the API returns the image URL
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  "user/updateUserProfile",
  async (updatedUser, { rejectWithValue }) => {
    try {
      // Replace with your API endpoint
      const response = await putRequest(
        APIROUTES.USER_PROFILE,
        updatedUser,
        true
      );
      return response.data; // Return the response data
    } catch (error) {
      return rejectWithValue(error.response.data); // Handle errors
    }
  }
);

export const getUserProfessionalProducts = createAsyncThunk(
  "auth/getUserProfessionalProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await get(APIROUTES.GET_USER_PROFESSIONAL_PRODUCTS);
     
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);

export const addUserProfessionalProducts = createAsyncThunk(
  "auth/addUserProfessionalProducts",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await postRequest(APIROUTES.ADD_USER_PROFESSIONAL_PRODUCTS, payload, true);
      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);

// Create the auth slice
const authSlice = createSlice({
  name: "auth",
  initialState: {
    signupStatus: "idle",
    signupError: null,
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.data.access_token;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getUserDetails.fulfilled, (state, action) => {
        state.user = action.payload.user;
      })
      .addCase(verifyOtpLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtpLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.access_token;
      })
      .addCase(verifyOtpLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(signup.pending, (state) => {
        state.signupStatus = "loading";
        state.signupError = null;
      })
      .addCase(signup.fulfilled, (state) => {
        state.signupStatus = "succeeded";
      })
      .addCase(signup.rejected, (state, action) => {
        state.signupStatus = "failed";
        state.signupError = action.payload || "Signup failed";
        // state.loading = false;
        // state.error = action.payload;
      })
      .addCase(getUserProfessionalProducts.pending, (state) => {
        state.productsLoading = true;
        state.productsError = null;
      })
      .addCase(getUserProfessionalProducts.fulfilled, (state, action) => {
        state.productsLoading = false;
        state.professionalProducts = action.payload;
      })
      .addCase(getUserProfessionalProducts.rejected, (state, action) => {
        state.productsLoading = false;
        state.productsError = action.payload;
      })
      .addCase(addUserProfessionalProducts.pending, (state) => {
        state.addProductStatus = "loading";
        state.addProductError = null;
      })
      .addCase(addUserProfessionalProducts.fulfilled, (state, action) => {
        state.addProductStatus = "succeeded";
        state.addedProductResponse = action.payload;
      })
      .addCase(addUserProfessionalProducts.rejected, (state, action) => {
        state.addProductStatus = "failed";
        state.addProductError = action.payload;
      })
      
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
