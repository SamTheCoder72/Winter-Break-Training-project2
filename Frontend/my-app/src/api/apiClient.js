const BASE_URL = import.meta.env.VITE_API_BASE_URL + "/api";

export const authHeader = () => {
  const token = localStorage.getItem("token");

  return token
    ? { Authorization: `Bearer ${token}` }
    : {};
};

export const apiRequest = async (
  url,
  method = "GET",
  body = null,
  isAuth = false
) => {
  const headers = {
    "Content-Type": "application/json",
    ...(isAuth ? authHeader() : {})
  };

  const fullUrl = `${BASE_URL}${url}`;

  console.log("REQUEST URL:", fullUrl);
  console.log("REQUEST METHOD:", method);
  console.log("REQUEST BODY:", body);

  const res = await fetch(fullUrl, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null
  });

  console.log("RESPONSE STATUS:", res.status);
  console.log("RESPONSE URL:", res.url);

  const text = await res.text();

  console.log("RAW RESPONSE:", text);

  let data = {};

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      console.error("Response is NOT valid JSON:", text);
      throw new Error("Server returned invalid JSON");
    }
  }

  if (!res.ok) {
    throw new Error(data.error || "API Error");
  }

  return data;
};