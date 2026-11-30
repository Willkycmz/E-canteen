import {
  DEMO_ACCOUNTS,
  type AuthUser,
  type DemoAccount,
  type UserPreferences,
} from "@/lib/auth";

// Penyimpanan sementara di memori server untuk akun pembeli yang baru mendaftar
// dan perubahan profil/password selama server berjalan
const registeredBuyers: DemoAccount[] = [];
const profileOverrides = new Map<string, Partial<DemoAccount>>();

export function findAccountByEmail(email: string): DemoAccount | undefined {
  const normalized = email.trim().toLowerCase();
  const base =
    DEMO_ACCOUNTS.find((a) => a.email.toLowerCase() === normalized) ||
    registeredBuyers.find((a) => a.email.toLowerCase() === normalized);
  if (!base) return undefined;
  const override = profileOverrides.get(base.id);
  return override ? { ...base, ...override } : base;
}

export function updateAccountProfile(
  userId: string,
  updates: {
    fullName?: string;
    nimNip?: string;
    phoneNumber?: string;
    password?: string;
    preferences?: UserPreferences;
  },
  fallbackUser?: AuthUser
): AuthUser | null {
  const base =
    DEMO_ACCOUNTS.find((a) => a.id === userId) ||
    registeredBuyers.find((a) => a.id === userId);

  const prev = profileOverrides.get(userId) || {};
  const merged: Partial<DemoAccount> = {
    ...prev,
    ...(updates.fullName !== undefined ? { fullName: updates.fullName } : {}),
    ...(updates.nimNip !== undefined ? { nimNip: updates.nimNip } : {}),
    ...(updates.phoneNumber !== undefined
      ? { phoneNumber: updates.phoneNumber }
      : {}),
    ...(updates.password !== undefined ? { password: updates.password } : {}),
    ...(updates.preferences !== undefined
      ? { preferences: updates.preferences }
      : {}),
  };
  profileOverrides.set(userId, merged);

  if (base) {
    return sanitizeAccount({ ...base, ...merged });
  }

  if (fallbackUser) {
    return {
      ...fallbackUser,
      ...(updates.fullName !== undefined ? { fullName: updates.fullName } : {}),
      ...(updates.nimNip !== undefined ? { nimNip: updates.nimNip } : {}),
      ...(updates.phoneNumber !== undefined
        ? { phoneNumber: updates.phoneNumber }
        : {}),
      ...(updates.preferences !== undefined
        ? { preferences: updates.preferences }
        : {}),
    };
  }

  return null;
}

export function registerBuyerAccount(input: {
  fullName: string;
  email: string;
  password: string;
  nimNip: string;
  phoneNumber: string;
}): AuthUser {
  const newAccount: DemoAccount = {
    id: `usr-buyer-${Date.now()}`,
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    password: input.password,
    role: "buyer",
    nimNip: input.nimNip.trim(),
    phoneNumber: input.phoneNumber.trim(),
    label: "Pembeli (Terdaftar)",
  };
  registeredBuyers.push(newAccount);
  const { password: _pw, label: _lbl, ...user } = newAccount;
  void _pw;
  void _lbl;
  return user;
}

export function sanitizeAccount(account: DemoAccount): AuthUser {
  const { password: _pw, label: _lbl, ...user } = account;
  void _pw;
  void _lbl;
  return user;
}
