// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import { setCredentials, logout } from "../../features/auth/authSlice";

// const baseUrl = import.meta.env.VITE_BASE_URL || "http://localhost:3004/api";

// const baseQuery = fetchBaseQuery({
//   baseUrl,
//   credentials: "include",

//   prepareHeaders: (headers, { getState }) => {
//     const token = getState()?.auth?.user?.token;

//     console.log(token, "token")

//     if (token) {
//       headers.set("authorization", `Bearer ${token}`);
//     }

//     return headers;
//   },
// });

// const baseQueryWithReauth = async (args, api, extraOptions) => {

//   let result = await baseQuery(args, api, extraOptions);
//   const refreshToken = api.getState()?.auth?.user?.refreshToken;
//   console.log(refreshToken, "refreshToken")

//   console.log(result?.error?.status, 'result?.error?.status')

//   // If access token expired
//   if (result?.error?.status === 401) {

//     console.log("Access token expired. Attempting refresh...");

//     // Call refresh endpoint
//     const refreshResult = await baseQuery(
//       {
//         url: "/user/refreshToken",
//         method: "POST",
//         body: { refreshToken },
//       },
//       api,
//       extraOptions
//     );
//     console.log(refreshResult?.data, "refreshResult?.data")

//     if (refreshResult?.data) {
//       // const currentUser = api.getState().auth.user;

//       // Store new token
//       api.dispatch(
//         setCredentials({
//           ...api.getState().auth.user,
//           token: refreshResult.data.accessToken,
//         })
//       );

//       // Retry original request
//       result = await baseQuery(args, api, extraOptions);

//     } else {

//       // Refresh failed → logout
//       api.dispatch(logout());

//     }
//   }

//   return result;
// };

// export const apiSlice = createApi({
//   reducerPath: "api",
//   baseQuery: baseQueryWithReauth,
//   tagTypes: ["User", "Auth", "Category"],
//   endpoints: () => ({}),
// });


import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logout } from "../../features/auth/authSlice";

const baseUrl = import.meta.env.VITE_BASE_URL || "http://localhost:3004/api";

// ── Base query — credentials:include sends cookies automatically ──
const baseQuery = fetchBaseQuery({
  baseUrl,
  credentials: "include", // browser auto-sends accessToken + refreshToken cookies
});

// ── Reauth wrapper ──
const baseQueryWithReauth = async (args, api, extraOptions) => {

  let result = await baseQuery(args, api, extraOptions);

  // 401 = accessToken expired or invalid
  if (result?.error?.status === 401) {
    console.log("401 — attempting token refresh...");

    // Hit refresh endpoint
    // Browser sends refreshToken cookie automatically
    // Backend clears old cookies and sets new accessToken + refreshToken cookies
    const refreshResult = await baseQuery(
      { url: "/user/refreshToken", method: "POST" },
      api,
      extraOptions
    );

    if (refreshResult?.data?.success) {
      // New cookies are already set by the backend in Set-Cookie headers
      // Browser has replaced old cookies automatically — just retry
      console.log("Token refreshed — retrying original request...");
      result = await baseQuery(args, api, extraOptions);

    } else {
      // Refresh token also expired or invalid — force logout
      console.log("Refresh failed — logging out");
      api.dispatch(logout());
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["User", "Auth", "Category"],
  endpoints: () => ({}),
});