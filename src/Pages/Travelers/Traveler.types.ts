export type TravelerStatus = "Active" | "Inactive";

export interface Traveler {
  id: number;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  vehicle: string;
  beacon: string;
  trips: number;
  lastTrip: string;
  status: "Active" | "Inactive";
}

export const initialTravelers: Traveler[] = [
  {
    id: 1,
    name: "Anjali Shah",
    email: "traveler1@mail.com",
    phone: "+91 9500000000",
    organisation: "TechCorp",
    trips: 27,
    lastTrip: "1/1/2025",
    status: "Inactive",
    vehicle: "BUS-12",
    beacon: "BCN-1003",
  },
  {
    id: 2,
    name: "Dev Kapoor",
    email: "traveler2@mail.com",
    phone: "+91 9500000001",
    organisation: "InfoSys",
    trips: 1,
    lastTrip: "2/2/2025",
    status: "Active",
    vehicle: "BUS-12",
    beacon: "BCN-1003",
  },
  {
    id: 3,
    name: "Nisha Reddy",
    email: "traveler3@mail.com",
    phone: "+91 9500000002",
    organisation: "Wipro",
    trips: 32,
    lastTrip: "3/3/2025",
    status: "Active",
    vehicle: "BUS-12",
    beacon: "BCN-1003",
  },
];
