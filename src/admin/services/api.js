import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const demoPhotographers = [
  { _id: "demo-photo-1", name: "Maya Sharma", email: "maya@tkmomentscapture.com", phone: "+91 98765 43210", city: "Bengaluru", role: "photographer", perDayRate: 8500, isActive: true, bookedDates: ["2026-08-28"] },
  { _id: "demo-photo-2", name: "Arjun Mehta", email: "arjun@tkmomentscapture.com", phone: "+91 98765 43211", city: "Mumbai", role: "videographer", perDayRate: 10500, isActive: true, bookedDates: ["2026-08-29"] },
  { _id: "demo-photo-3", name: "Nisha Rao", email: "nisha@tkmomentscapture.com", phone: "+91 98765 43212", city: "Hyderabad", role: "cinematographer", perDayRate: 12000, isActive: false, bookedDates: [] },
  { _id: "demo-photo-4", name: "Dev Malhotra", email: "dev@tkmomentscapture.com", phone: "+91 98765 43213", city: "Delhi", role: "photographer", perDayRate: 9000, isActive: true, bookedDates: ["2026-09-05"] },
  { _id: "demo-photo-5", name: "Sara Joseph", email: "sara@tkmomentscapture.com", phone: "+91 98765 43214", city: "Goa", role: "drone_operator", perDayRate: 7000, isActive: true, bookedDates: [] },
];

const demoServices = [
  { _id: "demo-service-1", name: "Photography", type: "shoot", priceType: "per_day", price: 18000, role: "photographer" },
  { _id: "demo-service-2", name: "Cinematic Video", type: "shoot", priceType: "per_day", price: 24000, role: "videographer" },
  { _id: "demo-service-3", name: "Drone Coverage", type: "addon", priceType: "fixed", price: 7500, role: "drone_operator" },
  { _id: "demo-service-4", name: "500GB Hard Drive", type: "addon", priceType: "fixed", price: 6000, role: "hard_drive" },
  { _id: "demo-service-5", name: "Same Day Edit", type: "addon", priceType: "fixed", price: 15000, role: "same_day_edit" },
];

const demoBookings = [
  {
    _id: "demo-booking-1", type: "booking", bookingId: "TK-2608-001", status: "confirmed", workStatus: "in_progress",
    customer: { name: "Ananya and Rohan", email: "ananya@example.com", phone: "+91 90000 11111" },
    events: [{ day: "day-1", date: "2026-08-28", location: "The Leela Palace, Bengaluru", services: [{ serviceId: demoServices[0], quantity: 1, price: 18000 }, { serviceId: demoServices[1], quantity: 1, price: 24000 }] }],
    assigned: [{ day: "day-1", assignments: [{ photographerId: demoPhotographers[0], payAmount: 8500 }, { photographerId: demoPhotographers[1], payAmount: 10500 }] }],
    subtotal: 42000, profitAmount: 8400, totalPrice: 50400, finalAmount: 50400, payment: { status: "partial", totalAmount: 50400, paidAmount: 25000, remainingAmount: 25400 },
    createdAt: "2026-08-12T09:30:00.000Z", updatedAt: "2026-08-20T14:00:00.000Z",
  },
  {
    _id: "demo-booking-2", type: "booking", bookingId: "TK-2608-002", status: "pending", workStatus: "pending",
    customer: { name: "Priya Menon", email: "priya@example.com", phone: "+91 90000 22222" },
    events: [{ day: "day-1", date: "2026-09-05", location: "Alila Fort, Jaipur", services: [{ serviceId: demoServices[0], quantity: 1, price: 18000 }] }],
    assigned: [], subtotal: 18000, profitAmount: 3600, totalPrice: 21600, finalAmount: 21600, payment: { status: "pending", totalAmount: 21600, paidAmount: 0, remainingAmount: 21600 },
    createdAt: "2026-08-21T11:15:00.000Z", updatedAt: "2026-08-21T11:15:00.000Z",
  },
  {
    _id: "demo-booking-3", type: "booking", bookingId: "TK-2608-003", status: "confirmed", workStatus: "pending",
    customer: { name: "Ishita and Varun", email: "ishita@example.com", phone: "+91 90000 55555" },
    events: [{ day: "day-1", date: "2026-09-05", location: "Alila Fort, Jaipur", services: [{ serviceId: demoServices[0], quantity: 1, price: 18000 }, { serviceId: demoServices[2], quantity: 1, price: 7500 }] }],
    assigned: [{ day: "day-1", assignments: [{ photographerId: demoPhotographers[3], payAmount: 9000 }, { photographerId: demoPhotographers[4], payAmount: 7000 }] }],
    subtotal: 25500, profitAmount: 5100, totalPrice: 30600, finalAmount: 30600, payment: { status: "paid", totalAmount: 30600, paidAmount: 30600, remainingAmount: 0 },
    createdAt: "2026-08-10T15:00:00.000Z", updatedAt: "2026-08-22T10:30:00.000Z",
  },
  {
    _id: "demo-booking-4", type: "booking", bookingId: "TK-2608-004", status: "pending", workStatus: "pending",
    customer: { name: "Rahul Verma", email: "rahul@example.com", phone: "+91 90000 66666" },
    events: [{ day: "day-1", date: "2026-09-12", location: "Taj Exotica, Goa", services: [{ serviceId: demoServices[1], quantity: 1, price: 24000 }, { serviceId: demoServices[4], quantity: 1, price: 15000 }] }],
    assigned: [], subtotal: 39000, profitAmount: 7800, totalPrice: 46800, finalAmount: 46800, payment: { status: "pending", totalAmount: 46800, paidAmount: 0, remainingAmount: 46800 },
    createdAt: "2026-08-23T12:10:00.000Z", updatedAt: "2026-08-23T12:10:00.000Z",
  },
  {
    _id: "demo-booking-5", type: "booking", bookingId: "TK-2608-005", status: "cancelled", workStatus: "pending",
    customer: { name: "Meera and Aditya", email: "meera@example.com", phone: "+91 90000 77777" },
    events: [{ day: "day-1", date: "2026-07-30", location: "The Oberoi, Gurgaon", services: [{ serviceId: demoServices[0], quantity: 1, price: 18000 }] }],
    assigned: [], subtotal: 18000, profitAmount: 3600, totalPrice: 21600, finalAmount: 21600, payment: { status: "pending", totalAmount: 21600, paidAmount: 0, remainingAmount: 21600 },
    createdAt: "2026-07-20T09:00:00.000Z", updatedAt: "2026-07-25T17:00:00.000Z",
  },
];

const demoInquiries = [
  { _id: "demo-inquiry-1", type: "enquiry", status: "pending", name: "Kabir and Simran", email: "kabir@example.com", phone: "+91 90000 33333", message: "We are planning a two-day wedding in Goa and would love a photography and film package.", createdAt: "2026-08-24T08:45:00.000Z" },
  { _id: "demo-inquiry-2", type: "enquiry", status: "confirmed", name: "Neha Kapoor", email: "neha@example.com", phone: "+91 90000 44444", message: "Please share availability and pricing for an intimate engagement ceremony in Delhi.", createdAt: "2026-08-18T13:20:00.000Z" },
  { _id: "demo-inquiry-3", type: "enquiry", status: "pending", name: "Aarav Singh", email: "aarav@example.com", phone: "+91 90000 88888", message: "Could you send a quote for a sangeet and wedding reception in Chandigarh?", createdAt: "2026-08-16T10:05:00.000Z" },
  { _id: "demo-inquiry-4", type: "enquiry", status: "pending", name: "Tanya and Kunal", email: "tanya@example.com", phone: "+91 90000 99999", message: "We are looking for candid photography for our intimate wedding in Udaipur.", createdAt: "2026-08-11T16:40:00.000Z" },
  { _id: "demo-inquiry-5", type: "enquiry", status: "confirmed", name: "Zoya Khan", email: "zoya@example.com", phone: "+91 90000 00000", message: "Please confirm availability for our pre-wedding shoot in Lonavala.", createdAt: "2026-08-06T07:30:00.000Z" },
];

const demoPayments = [
  { _id: "demo-payment-1", photographerId: demoPhotographers[0], month: "2026-08", status: "partial", totalDays: 2, perDayRate: 8500, totalAmount: 17000, advancePaid: 8500, remainingAmount: 8500, transactions: [{ transactionId: "UPI-TK-081", paymentMethod: "upi", type: "advance", amount: 8500, date: "2026-08-20T10:00:00.000Z" }] },
  { _id: "demo-payment-2", photographerId: demoPhotographers[1], month: "2026-08", status: "paid", totalDays: 1, perDayRate: 10500, totalAmount: 10500, advancePaid: 10500, remainingAmount: 0, transactions: [{ transactionId: "NEFT-TK-079", paymentMethod: "bank transfer", type: "full", amount: 10500, date: "2026-08-19T16:30:00.000Z" }] },
  { _id: "demo-payment-3", photographerId: demoPhotographers[3], month: "2026-09", status: "pending", totalDays: 1, perDayRate: 9000, totalAmount: 9000, advancePaid: 0, remainingAmount: 9000, transactions: [] },
  { _id: "demo-payment-4", photographerId: demoPhotographers[4], month: "2026-09", status: "partial", totalDays: 1, perDayRate: 7000, totalAmount: 7000, advancePaid: 3500, remainingAmount: 3500, transactions: [{ transactionId: "UPI-TK-090", paymentMethod: "upi", type: "advance", amount: 3500, date: "2026-08-24T11:00:00.000Z" }] },
  { _id: "demo-payment-5", photographerId: demoPhotographers[2], month: "2026-07", status: "overdue", totalDays: 1, perDayRate: 12000, totalAmount: 12000, advancePaid: 0, remainingAmount: 12000, transactions: [] },
];

const demoData = {
  dashboard: { success: true, data: { photographers: demoPhotographers.length } },
  bookings: { success: true, bookings: demoBookings },
  enquiries: { success: true, data: demoInquiries },
  photographers: { success: true, data: demoPhotographers },
  services: { success: true, services: demoServices },
  payments: { success: true, payments: demoPayments },
  profit: { success: true, setting: { profitPercentage: 20 } },
};

const isDemoSession = () => window.localStorage.getItem("tk-admin-session") === "demo";
const getDemoResponse = (path) => {
  if (path === "/admin/dashboard") return demoData.dashboard;
  if (path === "/admin/bookings") return demoData.bookings;
  if (path.startsWith("/admin/bookings/")) return { success: true, booking: demoBookings.find((item) => item._id === path.split("/").pop()) };
  if (path === "/admin/enquiries") return demoData.enquiries;
  if (path === "/photographers") return demoData.photographers;
  if (path === "/services") return demoData.services;
  if (path === "/payments" || path === "/payments/unpaid") return demoData.payments;
  if (path.startsWith("/payments/photographer/")) return { success: true, payments: demoPayments.filter((item) => item.photographerId._id === path.split("/").pop()) };
  if (path.startsWith("/payments/month/")) return { success: true, payments: demoPayments.filter((item) => item.month === path.split("/").pop()) };
  if (path === "/admin/profit") return demoData.profit;
  if (path.startsWith("/admin/photographers/available")) return { success: true, photographers: demoPhotographers.filter((item) => item.isActive) };
  return { success: true };
};

async function request(path, options = {}) {
  return getDemoResponse(path);
}

const toId = (item) => item ? { ...item, id: item._id || item.id } : item;
const toBooking = (item) => item ? {
  ...toId(item),
  status: item.status || "pending",
} : item;
const toAvatar = (item) => item ? {
  ...toId(item),
  avatar: item.avatar?.url || item.avatar || "",
} : item;
const list = (items, mapper = toId) => (items || []).map(mapper);
const bookingList = (data) => data.bookings || data.data || [];

export const adminLogin = (payload) => request("/admin/login", {
  method: "POST",
  body: JSON.stringify(payload),
});

export const adminLogout = () => request("/admin/logout", { method: "POST" });

export const verifyAdminSession = () => request("/admin/dashboard", {
  skipAuthRedirect: true,
});

export function useGetDashboardSummary() {
  return useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: async () => {
      const data = await request("/admin/dashboard");
      return data.data;
    },
  });
}

export function useGetBookings() {
  return useQuery({
    queryKey: ["admin", "bookings"],
    queryFn: async () => {
      const data = await request("/admin/bookings");
      return list(bookingList(data), toBooking).filter((booking) => booking.type === "booking" || !booking.type);
    },
  });
}

export const getGetBookingQueryKey = (id) => ["admin", "booking", String(id)];

export function useGetBooking(id, options = {}) {
  return useQuery({
    queryKey: getGetBookingQueryKey(id),
    enabled: !!id,
    queryFn: async () => {
      const data = await request(`/admin/bookings/${id}`);
      return toBooking(data.booking);
    },
    ...(options.query || {}),
  });
}

export function useUpdateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => request(`/admin/bookings/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin", "bookings"] });
      queryClient.invalidateQueries({ queryKey: getGetBookingQueryKey(variables.id) });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useUpdateBookingPrice() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => request(`/bookings/booking/${id}/update-price`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin", "bookings"] });
      queryClient.invalidateQueries({ queryKey: getGetBookingQueryKey(variables.id) });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useGetProfit() {
  return useQuery({
    queryKey: ["admin", "profit"],
    queryFn: async () => {
      const data = await request("/admin/profit");
      return data.setting;
    },
  });
}

export function useUpdateProfit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => request("/admin/profit", {
      method: "PUT",
      body: JSON.stringify(data),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "profit"] });
    },
  });
}

export function useDeleteBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => request(`/admin/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "bookings"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "inquiries"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "photographers"] });
    },
  });
}

export const useDeleteInquiry = useDeleteBooking;

export function useUpdateDataHandover() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => request(`/bookings/booking/${id}/handover`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: getGetBookingQueryKey(variables.id) });
      queryClient.invalidateQueries({ queryKey: ["admin", "bookings"] });
    },
  });
}

export function useUpdateWorkStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => request(`/bookings/work-status/${id}`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: getGetBookingQueryKey(variables.id) });
      queryClient.invalidateQueries({ queryKey: ["admin", "bookings"] });
    },
  });
}

export function useUpdateClientPayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => request(`/bookings/payment/${id}`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: getGetBookingQueryKey(variables.id) });
      queryClient.invalidateQueries({ queryKey: ["admin", "bookings"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useGetInquiries() {
  return useQuery({
    queryKey: ["admin", "inquiries"],
    queryFn: async () => {
      const data = await request("/admin/enquiries");
      return list(data.data).map((item) => ({
        ...item,
        name: item.customer?.name || item.name,
        email: item.customer?.email || item.email,
        phone: item.customer?.phone || item.phone,
        message: item.customer?.note || item.message || "Booking enquiry",
      }));
    },
  });
}

export function useConvertInquiryToBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => request(`/admin/convert/${id}`, { method: "PATCH" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "inquiries"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "bookings"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useGetPhotographers() {
  return useQuery({
    queryKey: ["admin", "photographers"],
    queryFn: async () => {
      const data = await request("/photographers");
      return list(data.data, toAvatar);
    },
  });
}

export function useGetPhotographer(id, options = {}) {
  return useQuery({
    queryKey: ["admin", "photographer", String(id)],
    enabled: !!id,
    queryFn: async () => {
      const data = await request("/photographers");
      return list(data.data, toAvatar).find((item) => item.id === id);
    },
    ...(options.query || {}),
  });
}

export function useGetAvailablePhotographers(params = {}, options = {}) {
  const query = new URLSearchParams();
  if (params.date) query.set("date", params.date);
  if (params.role) query.set("role", params.role);

  return useQuery({
    queryKey: ["admin", "available-photographers", params],
    enabled: !!params.date,
    queryFn: async () => {
      const data = await request(`/admin/photographers/available?${query.toString()}`);
      return list(data.photographers, toAvatar);
    },
    ...(options.query || {}),
  });
}

export function useAssignPhotographer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => request(`/bookings/assign/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: getGetBookingQueryKey(variables.id) });
      queryClient.invalidateQueries({ queryKey: ["admin", "bookings"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "photographers"] });
    },
  });
}

export function useCreatePhotographer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => request("/photographers", {
      method: "POST",
      body: data instanceof FormData ? data : JSON.stringify(data),
    }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "photographers"] }),
  });
}

export function useUpdatePhotographer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => request(`/photographers/${id}`, {
      method: "PATCH",
      body: data instanceof FormData ? data : JSON.stringify(data),
    }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin", "photographers"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "photographer", String(variables.id)] });
    },
  });
}

export function useGetRoleSources() {
  const photographersQuery = useGetPhotographers();
  const servicesQuery = useGetPackages();

  return {
    photographers: photographersQuery.data || [],
    services: servicesQuery.data || [],
    isLoading: photographersQuery.isLoading || servicesQuery.isLoading,
  };
}

export function useDeletePhotographer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => request(`/photographers/${id}`, { method: "DELETE" }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "photographers"] }),
  });
}

export function useGetPackages() {
  return useQuery({
    queryKey: ["admin", "services"],
    queryFn: async () => {
      const data = await request("/services");
      return list(data.services);
    },
  });
}

export const useGetAddons = useGetPackages;

export function useCreateService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => request("/services", {
      method: "POST",
      body: JSON.stringify(data),
    }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "services"] }),
  });
}

export function useUpdateService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => request(`/services/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "services"] }),
  });
}

export function useDeleteService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => request(`/services/${id}`, { method: "DELETE" }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "services"] }),
  });
}

export const useUpdatePackage = useUpdateService;
export const useUpdateAddon = useUpdateService;

export function useGetPayments() {
  return useQuery({
    queryKey: ["admin", "payments"],
    queryFn: async () => {
      const data = await request("/payments");
      return list(data.payments);
    },
  });
}

export function useGetUnpaidPayments() {
  return useQuery({
    queryKey: ["admin", "payments", "unpaid"],
    queryFn: async () => {
      const data = await request("/payments/unpaid");
      return list(data.payments);
    },
  });
}

export function useGetPaymentsByPhotographer(photographerId, options = {}) {
  return useQuery({
    queryKey: ["admin", "payments", "photographer", photographerId],
    enabled: !!photographerId,
    queryFn: async () => {
      try {
        const data = await request(`/payments/photographer/${photographerId}`);
        return list(data.payments);
      } catch (error) {
        if (/no payment data found/i.test(error.message)) return [];
        throw error;
      }
    },
    ...(options.query || {}),
  });
}

export function useGetPaymentsByMonth(month, options = {}) {
  return useQuery({
    queryKey: ["admin", "payments", "month", month],
    enabled: !!month,
    queryFn: async () => {
      try {
        const data = await request(`/payments/month/${month}`);
        return list(data.payments);
      } catch (error) {
        if (/no payments found/i.test(error.message)) return [];
        throw error;
      }
    },
    ...(options.query || {}),
  });
}

export function useUpdatePhotographerPayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => request("/payments/update", {
      method: "POST",
      body: JSON.stringify(data),
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "payments"] });
    },
  });
}
