export const getToken = () => {
  return localStorage.getItem("accessToken"); // Retrieve token from localStorage
};

export const saveToken = (token) => {
  localStorage.setItem("accessToken", token); // Store token on login
};

export const checkUserAuth = (data) => {
   return 
};