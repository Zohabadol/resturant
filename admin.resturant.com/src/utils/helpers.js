import { Toastify } from "@/components/Toastify/Toastify";

 
// token set in cookie
const setCookie = (name, value, days) => {
  const date = new Date();
  date.setTime(date.getTime() + days * 1 * 60 * 60 * 1000);
  const expires = `expires=${date.toUTCString()}`;
  document.cookie = `${name}=${value}; ${expires}; path=/; Secure; SameSite=Strict`;
};
//   get token using cookie
const getCookie = (name) => {
  const cookieArr = document.cookie.split(";");

  for (let cookie of cookieArr) {
    cookie = cookie.trim();
    if (cookie.startsWith(`${name}=`)) {
      return cookie.split("=")[1];
    }
  }
  return null; // Return null if the cookie is not found
};
//   remove token from cookie
const removeCookie = (name) => {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; Secure; SameSite=Strict`;
};
export const getToken = () => {
  return getCookie("token");
};

/* set token */
export const setToken = (token) => {
  return setCookie("token", token, 7);
  // return localStorage.setItem("token", token);
};

/* remove token */
export const removeToken = () => {
  return removeCookie("token");
};

/* Global network error handeller */
export const networkErrorHandeller = (error) => {
  if (
    error  
    
  ) {
  
    console.log(error,"---------------------------------->");
    error.response.data.errors.map((item, idx) => {
      return (
        <span className="" key={idx}>
          {Toastify.Error(error?.response?.data?.errors[0])}
        </span>
      );
    });
  } else {
    // console.log(error,"---------------------------------->");
    return Toastify.Error("Something going wrong, Try again.");
  }
};
