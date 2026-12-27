import vehicleData from "./vehicles.json";
import { z } from "zod";
import { KnowledgeItemSchema } from "./types";

const VehicleKnowledgeSchema = KnowledgeItemSchema.extend({
  category: z.literal("vehicle"),
  capacity: z.number().positive(),
  capacity_label: z.string().min(1),
  usage: z.string().min(1),
  image: z.string().min(1),
  alt: z.string().min(1),
  highlights: z.array(z.string()).min(1),
});

const vehicles = VehicleKnowledgeSchema.array().parse(vehicleData);

export const banjarmasinVehicles = vehicles.filter(
  (vehicle) =>
    vehicle.category === "vehicle" &&
    vehicle.city === "Banjarmasin" &&
    vehicle.verification_status === "VERIFIED",
);
