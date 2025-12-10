export function decodeJWT() {
  return {
    sub: localStorage.getItem("email") || "employee@example.com",
    role: localStorage.getItem("role") || "employee",
  };
}

export function getUserRole() {
  return localStorage.getItem("role") || "employee";
}
