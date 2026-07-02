export const SESSION_COOKIE = "erp-session";

export const DEMO_USER = {
  email: "admin@orbitpoint.lk",
  password: "orbitpoint2026",
  name: "Ravindu Silva",
  role: "Operations Admin",
};

export function isValidCredentials(email: string, password: string) {
  return email === DEMO_USER.email && password === DEMO_USER.password;
}
