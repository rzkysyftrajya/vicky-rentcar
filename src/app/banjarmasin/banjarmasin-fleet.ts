export type BanjarmasinFleetVehicle = {
  name: string;
  image?: string;
  homeOrder?: number;
};

export const banjarmasinFleet: BanjarmasinFleetVehicle[] = [
  { name: "Agya", image: "/banjarmasin/armada/new-agya-cvt.webp" },
  { name: "New Brio", image: "/banjarmasin/armada/new-brio.webp" },
  {
    name: "All New Avanza",
    image: "/banjarmasin/armada/all-new-avanza.webp",
    homeOrder: 3,
  },
  {
    name: "New Ertiga Hybrid",
    image: "/banjarmasin/armada/new-ertiga-hybrid.webp",
  },
  { name: "New Terios", image: "/banjarmasin/armada/new-terios.webp" },
  {
    name: "New Honda WR-V",
    image: "/banjarmasin/armada/new-honda-wr-v.webp",
  },
  {
    name: "Innova Reborn",
    image: "/banjarmasin/armada/innova-reborn.webp",
    homeOrder: 1,
  },
  {
    name: "Innova Zenix",
    image: "/banjarmasin/armada/innova-zenix.webp",
    homeOrder: 2,
  },
  {
    name: "Triton Double Cabin 4x4",
    image: "/banjarmasin/armada/triton-double-cabin-4x4.webp",
  },
  {
    name: "Hiace Minibus",
    image: "/banjarmasin/armada/hiace-commuter-15-seat.webp",
    homeOrder: 5,
  },
  { name: "Fortuner", image: "/banjarmasin/armada/fortuner-gr.webp" },
  { name: "Pajero", image: "/banjarmasin/armada/pajero-sport-dakar.webp" },
  {
    name: "Alphard",
    image: "/banjarmasin/armada/alphard-facelift.webp",
    homeOrder: 4,
  },
  { name: "Innova Venturer", image: "/banjarmasin/armada/innova-venturer.webp" },
  { name: "New Veloz Hybrid", image: "/banjarmasin/armada/new-veloz-hybrid.webp" },
  { name: "New Xpander CVT", image: "/banjarmasin/armada/new-xpander-cvt.webp" },
  { name: "New XL7", image: "/banjarmasin/armada/new-xl7.webp" },
  {
    name: "Land Cruiser 300 VX-R",
    image: "/banjarmasin/armada/landcruiser-300-vx-r.webp",
  },
  {
    name: "Hiace Premio Luxury 9 Seat",
    image: "/banjarmasin/armada/Hiace-Premio-Luxury-9-Seat.webp",
  },
  { name: "Big Bus 50 Seat", image: "/banjarmasin/armada/bigbus-50-seat.webp" },
  {
    name: "Isuzu Elf Long 19 Seat",
    image: "/banjarmasin/armada/elf-long-19-seat.webp",
  },
  { name: "Medium Bus 35 Seat", image: "/banjarmasin/armada/bus-medium-35-seat.webp" },
  {
    name: "New Alphard HEV",
    image: "/banjarmasin/armada/new-alphard-hev.webp",
  },
];

export const banjarmasinHomeFleet = [...banjarmasinFleet]
  .filter((vehicle) => vehicle.homeOrder !== undefined)
  .sort((left, right) => (left.homeOrder ?? 0) - (right.homeOrder ?? 0));
