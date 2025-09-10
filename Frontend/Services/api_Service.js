import axios from "axios";
const token = "";

// const API_URL = import.meta.env.NEXT_PUBLIC_API_URL;
const baseURL = "https://api.pealrstreet.com/api/v1"// "https://api.pealrstreet.com/api/v1"; //process.env.NEXT_PUBLIC_API_URL;

const axiosApi = axios.create({
  baseURL: baseURL,
});

// axiosApi.interceptors.request.use(
//   (config) => {
//     if (typeof window !== "undefined") {
//       // Retrieve token dynamically from localStorage
//       const authuserdetails = JSON.parse(
//         localStorage.getItem("Authuserdetails")
//       );
//       const token = authuserdetails?.access_token;
//       // const token = localStorage.getItem("access_token");
//       if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//       }
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

axiosApi.interceptors.request.use(
  (config) => {
    // If `noAuth` flag is set, skip adding Authorization
    if (config.noAuth) {
      return config;
    }

    if (typeof window !== "undefined") {
      const authuserdetails = JSON.parse(localStorage.getItem("Authuserdetails"));
      const token = authuserdetails?.access_token;

      if (token) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        };
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);


// Response interceptor for error handling
axiosApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    if (status === 401) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refreshToken");
      // window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

/**
 * Sends a GET request to the specified URL.
 *
 * @param {string} url - The endpoint to send the GET request to.
 * @param {Object} [config={}] - Optional configuration for the request.
 * @returns {Promise<Object>} - The response data from the GET request.
 */

export function get(url, config = {}) {
  return axiosApi
    .get(url, { ...config })
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw error;
    });
}

/**
 * Sends a POST request to the specified URL with the provided data.
 *
 * @param {string} url - The endpoint to send the POST request to.
 * @param {Object} data - The data to include in the request body.
 * @param {Object} [config={}] - Optional configuration for the request.
 * @returns {Promise<Object>} - The response data from the POST request.
 */

export function post(url, formData, config = {}) {
  return axiosApi
    .post(url, formData, {
      headers: { "Content-Type": "multipart/form-data" },
      ...config,
    })
    .then((response) => {
      if (url === "/users/register/" || url === "/login") {
        const { accessToken, refreshToken } = response.data.tokens || {};
        if (accessToken) localStorage.setItem("accessToken", accessToken);
        if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
      }

      return response.data;
    })
    .catch((error) => {
      throw error; // Re-throw the error for Redux-Saga to catch
    });
}

/**
 * Sends a POST request to the specified URL with the provided data for professional user login.
 *
 * @param {string} url - The endpoint to send the POST request to.
 * @param {Object} data - The data to include in the request body.
 * @param {Object} [config={}] - Optional configuration for the request.
 * @returns {Promise<Object>} - The response data from the POST request.
 */

/**
 * Sends a PUT request to the specified URL with the provided data.
 *
 * @param {string} url - The endpoint to send the PUT request to.
 * @param {Object} data - The data to include in the request body.
 * @param {Object} [config={}] - Optional configuration for the request.
 * @returns {Promise<Object>} - The response data from the PUT request.
 */
export function put(url, data, config = {}) {
  return axiosApi
    .put(url, data, {
      headers: { "Content-Type": "multipart/form-data" }, // Ensure JSON content type
      ...config,
    })
    .then((response) => response.data);
}

/**
 * Sends a DELETE request to the specified URL.
 *
 * @param {string} url - The endpoint to send the DELETE request to.
 * @param {Object} [config={}] - Optional configuration for the request.
 * @returns {Promise<Object>} - The response data from the DELETE request.
 */
export function del(url, config = {}) {

  return axiosApi.delete(url, { ...config }).then((response) => response.data);
}

// * @param {string} url - The endpoint to send the PUT request to.
// * @param {Object} data - The data to include in the request body.
// * @param {Object} [config={}] - Optional configuration for the request.
// * @returns {Promise<Object>} - The response data from the PUT request.
export function patch(url, data, config = {}) {
  return axiosApi
    .patch(url, data, {
      headers: { "Content-Type": "multipart/form-data" }, // Ensure JSON content type
      ...config,
    })
    .then((response) => response.data);
}

export function postForNotFormData(url, formData, config = {}) {
  return axiosApi
    .post(url, formData, {
      headers: { "Content-Type": "application/json" },
      ...config,
    })
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw error; // Re-throw the error for Redux-Saga to catch
    });
}
