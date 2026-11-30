import {
  DEMO_ACCOUNTS,
  type AuthUser,
  type DemoAccount,
} from "@/lib/auth";

// Penyimpanan sementara di memori server untuk akun pembeli yang baru mendaftar
// (Akan digantikan oleh Supabase Auth + tabel profiles pada fase integrasi DB)
const registeredBuyers: DemoAccount[] = [];

export function findAccountByEmail(email: string): DemoAccount | undefined {
  const normalized = email.trim().toLowerCase();
  return (
    DEMO_ACCOUNTS.find((a) => a.email.toLowerCase() === normalized) ||
    registeredBuyers.find((a) => a.email.toLowerCase() === normalized)
  );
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
