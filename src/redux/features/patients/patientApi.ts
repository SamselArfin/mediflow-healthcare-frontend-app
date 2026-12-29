import { baseApi } from "@/redux/hooks/baseApi";
import { CreatePatientRequest, PatientRecord } from "./patientType";

export const patientApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPatients: builder.query<PatientRecord[], void>({
      query: () => "/patients",
      transformResponse: (res: { data?: PatientRecord[] } | PatientRecord[]) =>
        Array.isArray(res) ? res : res?.data ?? [],
      providesTags: ["Patient"],
    }),
    createPatient: builder.mutation<PatientRecord, CreatePatientRequest>({
      query: (body) => ({
        url: "/patients",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Patient"],
    }),
    updatePatient: builder.mutation<
      PatientRecord,
      { id: number | string; data: Partial<CreatePatientRequest> }
    >({
      query: ({ id, data }) => ({
        url: `/patients/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Patient"],
    }),
    deletePatient: builder.mutation<void, number | string>({
      query: (id) => ({
        url: `/patients/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Patient"],
    }),
  }),
});

export const {
  useGetPatientsQuery,
  useCreatePatientMutation,
  useUpdatePatientMutation,
  useDeletePatientMutation,
} = patientApi;
