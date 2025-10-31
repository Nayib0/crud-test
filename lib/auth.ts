import axios from "axios";

const API_URL = "http://localhost:4000";

export async function login(email: string, password: string) {
  try {
    const response = await axios.get(
      `${API_URL}/users?email=${email}& password=${password}`
    );

    if (response.data.length === 0) {
      return false;
    }
    const user = response.data[0];
    const fakeToken = btoa(`${user.email}:${Date.now()}`);

    localStorage.setItem("token", fakeToken);
    localStorage.setItem("user", JSON.stringify("user"));
    return true;
  } catch (error) {
    console.error("login error", error);
    return false;
  }
}
