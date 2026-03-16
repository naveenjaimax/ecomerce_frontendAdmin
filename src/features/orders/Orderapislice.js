import { apiSlice } from "../../app/api/apiSlice";

export const orderApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        // ───────── ADMIN APIs ─────────

        getAdminOrderStats: builder.query({
            query: () => ({
                url: "/orders/admin/stats",
                method: "GET",
            }),
            transformResponse: (response) => {
                return response;
            },
        }),

        getAllOrders: builder.query({
            query: (params = {}) => ({
                url: "/orders/admin",
                method: "GET",
                params,
            }),
            transformResponse: (response) => {
                return response;
            },
        }),

        getOrderById: builder.query({
            query: (id) => ({
                url: `/orders/admin/${id}`,
                method: "GET",
            }),
            transformResponse: (response) => {
                return response;
            },
        }),

        updateOrderStatus: builder.mutation({
            query: ({ id, status }) => ({
                url: `/orders/admin/${id}/status`,
                method: "PATCH",
                body: { status },
            }),
            transformResponse: (response) => {
                return response;
            },
        }),

        updateTracking: builder.mutation({
            query: ({ id, ...body }) => ({
                url: `/orders/admin/${id}/tracking`,
                method: "PATCH",
                body,
            }),
            transformResponse: (response) => {
                return response;
            },
        }),

        updatePaymentStatus: builder.mutation({
            query: ({ id, paymentStatus }) => ({
                url: `/orders/admin/${id}/payment-status`,
                method: "PATCH",
                body: { paymentStatus },
            }),
            transformResponse: (response) => {
                return response;
            },
        }),

        updateAdminNotes: builder.mutation({
            query: ({ id, notes }) => ({
                url: `/orders/admin/${id}/notes`,
                method: "PATCH",
                body: { notes },
            }),
            transformResponse: (response) => {
                return response;
            },
        }),

        updateItemStatus: builder.mutation({
            query: ({ id, itemId, status }) => ({
                url: `/orders/admin/${id}/item/${itemId}/status`,
                method: "PATCH",
                body: { status },
            }),
            transformResponse: (response) => {
                return response;
            },
        }),

    }),

    overrideExisting: false,
});

export const {
    useGetAdminOrderStatsQuery,
    useGetAllOrdersQuery,
    useGetOrderByIdQuery,
    useUpdateOrderStatusMutation,
    useUpdateTrackingMutation,
    useUpdatePaymentStatusMutation,
    useUpdateAdminNotesMutation,
    useUpdateItemStatusMutation,
} = orderApi;