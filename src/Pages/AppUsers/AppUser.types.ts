export type UserStatus = "Active" | "Inactive" | "Blocked";

export interface AppUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  joinedDate: string;
  status: UserStatus;
}

export const initialUsers: AppUser[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "user1@example.com",
    phone: "+91 9800000000",
    organisation: "TechCorp",
    joinedDate: "1/1/2024",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Mehta",
    email: "user2@example.com",
    phone: "+91 9800000001",
    organisation: "InfoSys",
    joinedDate: "2/2/2024",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "user3@example.com",
    phone: "+91 9800000002",
    organisation: "Wipro",
    joinedDate: "3/3/2024",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Sunita Patel",
    email: "user4@example.com",
    phone: "+91 9800000003",
    organisation: "HCL",
    joinedDate: "4/4/2024",
    status: "Active",
  },
  {
    id: 5,
    name: "Vijay Singh",
    email: "user5@example.com",
    phone: "+91 9800000004",
    organisation: "TCS",
    joinedDate: "5/5/2024",
    status: "Blocked",
  },
  {
    id: 6,
    name: "Rahul Sharma",
    email: "user1@example.com",
    phone: "+91 9800000000",
    organisation: "TechCorp",
    joinedDate: "1/1/2024",
    status: "Active",
  },
  {
    id: 7,
    name: "Priya Mehta",
    email: "user2@example.com",
    phone: "+91 9800000001",
    organisation: "InfoSys",
    joinedDate: "2/2/2024",
    status: "Active",
  },
  {
    id: 8,
    name: "Amit Kumar",
    email: "user3@example.com",
    phone: "+91 9800000002",
    organisation: "Wipro",
    joinedDate: "3/3/2024",
    status: "Inactive",
  },
  {
    id: 9,
    name: "Sunita Patel",
    email: "user4@example.com",
    phone: "+91 9800000003",
    organisation: "HCL",
    joinedDate: "4/4/2024",
    status: "Active",
  },
  {
    id: 10,
    name: "Vijay Singh",
    email: "user5@example.com",
    phone: "+91 9800000004",
    organisation: "TCS",
    joinedDate: "5/5/2024",
    status: "Blocked",
  },
];
