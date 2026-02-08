import type { User } from "@/types/auth";
import type { LoginCredentials, RegisterData } from "@/types/auth";

/** Mock users for demo. In production, replace with real API. */
const MOCK_USERS: (User & { password: string })[] = [
  { id: "1", email: "patient@demo.com", name: "John Patient", role: "patient", active: true, password: "demo123" },
  { id: "2", email: "doctor@demo.com", name: "Dr. Jane Smith", role: "doctor", active: true, password: "demo123" },
  { id: "3", email: "pharmacy@demo.com", name: "Pharmacy User", role: "pharmacy", active: true, password: "demo123" },
  { id: "4", email: "admin@demo.com", name: "Admin User", role: "admin", active: true, password: "demo123" },
];

function stripPassword(u: User & { password: string }): User {
  const { password: _, ...user } = u;
  return user;
}

/** Simulated login – replace with axios call to your backend */
export async function login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
  await new Promise((r) => setTimeout(r, 500));
  const found = MOCK_USERS.find(
    (u) => u.email === credentials.email && u.password === credentials.password && u.active
  );
  if (!found) throw new Error("Invalid email or password");
  const token = `mock-jwt-${found.id}-${Date.now()}`;
  return { user: stripPassword(found), token };
}

/** Simulated register – replace with axios call to your backend */
export async function register(data: RegisterData): Promise<{ user: User; token: string }> {
  await new Promise((r) => setTimeout(r, 500));
  if (MOCK_USERS.some((u) => u.email === data.email)) {
    throw new Error("Email already registered");
  }
  const user: User = {
    id: String(MOCK_USERS.length + 1),
    email: data.email,
    name: data.name,
    role: data.role,
    active: true,
  };
  MOCK_USERS.push({ ...user, password: data.password });
  const token = `mock-jwt-${user.id}-${Date.now()}`;
  return { user, token };
}
