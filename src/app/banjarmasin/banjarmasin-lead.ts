import { formatRentalDate } from "./banjarmasin-date";
import type {
  ConversationState,
  VehicleModel,
} from "./banjarmasin-conversation-state";

const vehicleNames: Record<VehicleModel, string> = {
  TOYOTA_AVANZA: "Toyota Avanza",
  INNOVA_REBORN: "Innova Reborn",
  HIACE_PREMIO: "Hiace Premio",
};

export function createBanjarmasinConversationLeadMessage(
  state: ConversationState,
) {
  const detail = (label: string, value: string | number | null) =>
    `- ${label}: ${value ?? "Belum ditentukan"}`;
  const vehicleName = state.slots.vehicleModel
    ? vehicleNames[state.slots.vehicleModel]
    : null;
  const date = state.slots.rentalDate
    ? formatRentalDate(state.slots.rentalDate)
    : null;
  return [
    "Halo Admin Vicky Rentcar Banjarmasin,",
    "",
    "Saya ingin konsultasi penyewaan kendaraan.",
    "",
    "Detail kebutuhan:",
    detail(
      "Jumlah penumpang",
      state.slots.passengerCount
        ? `${state.slots.passengerCount} orang`
        : null,
    ),
    detail("Kendaraan pilihan", vehicleName),
    detail("Layanan", state.slots.serviceType),
    detail("Tanggal", date),
    detail("Jam penjemputan", state.slots.pickupTime),
    detail("Durasi", state.slots.rentalDuration),
    detail("Titik jemput", state.slots.pickupLocation),
    detail("Tujuan", state.slots.destination),
    "",
    "Mohon informasi ketersediaan armada dan penawaran harga.",
    "",
    "Terima kasih.",
  ].join("\n");
}
