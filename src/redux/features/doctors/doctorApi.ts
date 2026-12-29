import { baseApi } from "@/redux/hooks/baseApi";
import { CreateDoctorRequest, DoctorRecord } from "./doctorType";

export const doctorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDoctors: builder.query<DoctorRecord[], void>({
      query: () => "/doctors",
      transformResponse: (res: { data?: DoctorRecord[] } | DoctorRecord[]) =>
        Array.isArray(res) ? res : res?.data ?? [],
      providesTags: ["Doctor"],
    }),
    createDoctor: builder.mutation<DoctorRecord, CreateDoctorRequest>({
      query: (body) => ({
        url: "/doctors",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Doctor"],
    }),
    updateDoctor: builder.mutation<
      DoctorRecord,
      { id: number | string; data: Partial<CreateDoctorRequest> }
    >({
      query: ({ id, data }) => ({
        url: `/doctors/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Doctor"],
    }),
  }),
});

export const {
  useGetDoctorsQuery,
  useCreateDoctorMutation,
  useUpdateDoctorMutation,
} = doctorApi;
