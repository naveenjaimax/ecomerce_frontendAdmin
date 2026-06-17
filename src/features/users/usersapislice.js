import { apiSlice } from "../../app/api/apiSlice";

export const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    getAllUsers: builder.query({
      query: () => ({
        url: "/user/get-allusers",
        method: "GET",
      }),
      providesTags: [{ type: "Users", id: "LIST" }],
    }),

    updateProfile: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/user/profile/update/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: [{ type: "Users", id: "LIST" }],
    }),

  }),
});

export const {
  useGetAllUsersQuery,
  useUpdateProfileMutation,
} = userApi;