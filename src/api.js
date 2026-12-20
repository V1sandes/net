const DOMAIN = "https://randomuser.me";
const PATH = "/api/?results=500&seed=exam";
export const API_URL = `${DOMAIN}${PATH}`;

export const normalizeUser = (raw, index) => ({
  id: raw.login?.uuid || raw.id || String(index),
  firstName:
    raw.name?.first ||
    raw.name?.firstname ||
    raw.firstName ||
    (typeof raw.name === "string" ? raw.name.split(" ")[0] : "Без имени"),
  lastName:
    raw.name?.last ||
    raw.name?.lastname ||
    raw.lastName ||
    (typeof raw.name === "string" ? raw.name.split(" ").slice(1).join(" ") : ""),
  email: raw.email || "—",
  gender: raw.gender || "unknown",
  age: raw.dob?.age ?? raw.age ?? 0,
  country: raw.location?.country || raw.address?.country || raw.country || "—",
  city: raw.location?.city || raw.address?.city || raw.city || "—",
  street: raw.location?.street
    ? `${raw.location.street.name} ${raw.location.street.number}`
    : raw.address?.street || raw.address?.address || "—",
  phone: raw.phone || "—",
  registeredDate: raw.registered?.date
    ? new Date(raw.registered.date).toLocaleDateString("ru-RU")
    : raw.birthDate || "—",
  avatar: raw.picture?.large || raw.image || raw.avatar || ""
});

export async function loadUsersFromApi(url = API_URL) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }
  const data = await response.json();
  const list = Array.isArray(data)
    ? data
    : data.results || data.users || data.data || [];
  return list.map(normalizeUser);
}
