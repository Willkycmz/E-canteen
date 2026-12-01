export type UserRole = "buyer" | "tenant" | "admin";
export type StaffRole = "owner" | "cashier";

export interface UserPreferences {
  defaultOrderType: "dine_in" | "takeaway";
  pushNotifications: boolean;
  vibrationFeedback: boolean;
}

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  nimNip?: string;
  phoneNumber?: string;
  /** Diisi jika role === 'tenant' */
  tenantId?: string;
  tenantName?: string;
  boothNumber?: string;
  staffRole?: StaffRole;
  preferences?: UserPreferences;
}

export interface DemoAccount extends AuthUser {
  password: string;
  label: string;
}

export const AUTH_COOKIE_NAME = "ecanteen_session";

/**
 * Akun demo multi-user sesuai skema DESIGN.md:
 * - Pembeli (Mahasiswa)
 * - Tenant Owner (Stan A-01)
 * - Tenant Cashier (Stan A-01 - multi-user untuk kios yang sama)
 * - Admin Kantin (Pengelola Kampus Viktor)
 */
export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: "usr-buyer-01",
    fullName: "Rizky Pratama",
    email: "rizky.mhs@unpam.ac.id",
    password: "password123",
    role: "buyer",
    nimNip: "221011400123",
    phoneNumber: "081234567890",
    label: "Pembeli (Mahasiswa)",
  },
  {
    id: "usr-tenant-owner-01",
    fullName: "Ibu Sari Dewi",
    email: "owner.a01@ecanteen.id",
    password: "password123",
    role: "tenant",
    phoneNumber: "081298765432",
    tenantId: "tenant-a01",
    tenantName: "Warung Nusantara Ibu Sari",
    boothNumber: "A-01",
    staffRole: "owner",
    label: "Tenant Owner (Kios A-01)",
  },
  {
    id: "usr-tenant-cashier-01",
    fullName: "Andi Kasir",
    email: "kasir.a01@ecanteen.id",
    password: "password123",
    role: "tenant",
    phoneNumber: "081311223344",
    tenantId: "tenant-a01",
    tenantName: "Warung Nusantara Ibu Sari",
    boothNumber: "A-01",
    staffRole: "cashier",
    label: "Tenant Kasir (Kios A-01)",
  },
  {
    id: "usr-admin-01",
    fullName: "Pengelola Kantin Viktor",
    email: "admin@ecanteen.id",
    password: "password123",
    role: "admin",
    nimNip: "19880512001",
    phoneNumber: "081122334455",
    label: "Admin Kantin",
  },
];

export function getRoleHomePath(role: UserRole): string {
  switch (role) {
    case "tenant":
      return "/kds";
    case "admin":
      return "/admin";
    case "buyer":
    default:
      return "/";
  }
}

export function getRoleLabel(user: Pick<AuthUser, "role" | "staffRole">): string {
  if (user.role === "admin") return "Admin Kantin";
  if (user.role === "tenant") {
    return user.staffRole === "owner" ? "Owner Kios" : "Kasir Kios";
  }
  return "Pembeli";
}

export function encodeSessionCookie(user: AuthUser): string {
  return Buffer.from(JSON.stringify(user), "utf8").toString("base64url");
}

export function decodeSessionCookie(value: string | undefined): AuthUser | null {
  if (!value) return null;
  try {
    const json = Buffer.from(value, "base64url").toString("utf8");
    const parsed = JSON.parse(json) as AuthUser;
    if (!parsed || !parsed.id || !parsed.role || !parsed.email) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
