import { baseApi } from "@/redux/hooks/baseApi";
import { DashboardOverview } from "./dashboardType";

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardOverview: builder.query<DashboardOverview, void>({
      query: () => "/dashboard/overview",
      transformResponse: (
        res: { data?: DashboardOverview } | DashboardOverview
      ) => ("data" in res && res.data ? res.data : (res as DashboardOverview)),
      providesTags: ["Dashboard"],
    }),
  }),
});

export const { useGetDashboardOverviewQuery } = dashboardApi;
