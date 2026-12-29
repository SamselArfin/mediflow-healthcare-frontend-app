import { baseApi } from "@/redux/hooks/baseApi";
import {
  AppointmentRecord,
  CreateAppointmentRequest,
} from "./appointmentType";

export const appointmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAppointments: builder.query<AppointmentRecord[], void>({
      query: () => "/appointments",
      transformResponse: (
        res: { data?: AppointmentRecord[] } | AppointmentRecord[]
      ) => (Array.isArray(res) ? res : res?.data ?? []),
      providesTags: ["Appointment"],
    }),
    createAppointment: builder.mutation<
      AppointmentRecord,
      CreateAppointmentRequest
    >({
      query: (body) => ({
        url: "/appointments",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Appointment", "Dashboard"],
    }),
    updateAppointmentStatus: builder.mutation<
      AppointmentRecord,
      { id: number | string; status: string }
    >({
      query: ({ id, status }) => ({
        url: `/appointments/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Appointment", "Dashboard"],
    }),
  }),
});

export const {
  useGetAppointmentsQuery,
  useCreateAppointmentMutation,
  useUpdateAppointmentStatusMutation,
} = appointmentApi;
