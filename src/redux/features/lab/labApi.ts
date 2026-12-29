import { baseApi } from "@/redux/hooks/baseApi";
import { CreateLabOrderRequest, LabOrderRecord } from "./labType";

export const labApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLabOrders: builder.query<LabOrderRecord[], void>({
      query: () => "/lab/orders",
      transformResponse: (res: { data?: LabOrderRecord[] } | LabOrderRecord[]) =>
        Array.isArray(res) ? res : res?.data ?? [],
      providesTags: ["Lab"],
    }),
    createLabOrder: builder.mutation<LabOrderRecord, CreateLabOrderRequest>({
      query: (body) => ({
        url: "/lab/orders",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Lab", "Dashboard"],
    }),
    updateLabOrderStatus: builder.mutation<
      LabOrderRecord,
      { id: number | string; status: string }
    >({
      query: ({ id, status }) => ({
        url: `/lab/orders/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Lab"],
    }),
  }),
});

export const {
  useGetLabOrdersQuery,
  useCreateLabOrderMutation,
  useUpdateLabOrderStatusMutation,
} = labApi;
