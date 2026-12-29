import { baseApi } from "@/redux/hooks/baseApi";
import { CreatePaymentRequest, InvoiceRecord } from "./billingType";

export const billingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getInvoices: builder.query<InvoiceRecord[], void>({
      query: () => "/billing/invoices",
      transformResponse: (res: { data?: InvoiceRecord[] } | InvoiceRecord[]) =>
        Array.isArray(res) ? res : res?.data ?? [],
      providesTags: ["Billing"],
    }),
    recordPayment: builder.mutation<unknown, CreatePaymentRequest>({
      query: (body) => ({
        url: "/billing/payments",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Billing", "Dashboard"],
    }),
  }),
});

export const { useGetInvoicesQuery, useRecordPaymentMutation } = billingApi;
