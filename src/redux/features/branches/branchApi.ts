import { baseApi } from "@/redux/hooks/baseApi";
import { Branch, CreateBranchRequest, UpdateBranchRequest } from "./branchType";

export const branchApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBranches: builder.query<Branch[], void>({
      query: () => "/branches",
      transformResponse: (res: { data?: Branch[] } | Branch[]) =>
        Array.isArray(res) ? res : res?.data ?? [],
      providesTags: ["Branch"],
    }),
    createBranch: builder.mutation<Branch, CreateBranchRequest>({
      query: (body) => ({
        url: "/branches",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Branch"],
    }),
    updateBranch: builder.mutation<Branch, UpdateBranchRequest>({
      query: ({ id, data }) => ({
        url: `/branches/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Branch"],
    }),
    deleteBranch: builder.mutation<void, number | string>({
      query: (id) => ({
        url: `/branches/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Branch"],
    }),
  }),
});

export const {
  useGetBranchesQuery,
  useCreateBranchMutation,
  useUpdateBranchMutation,
  useDeleteBranchMutation,
} = branchApi;
