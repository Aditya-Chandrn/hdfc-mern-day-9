import axios from "axios";
import { SERVER_URL } from "../utils/globalVariables";

export async function loginApiCall(user) {
  const url = `${SERVER_URL}/users?email=${user.email.toLowerCase()}`;

  try {
    const response = await axios.get(url, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    if (
      response.data.length === 0 ||
      user.password !== response.data[0].password
    )
      return { status: false, message: "Incorrect Credentials" };

    delete response.data[0].password;
    localStorage.setItem("user", JSON.stringify(response.data[0]));
    return { status: true, message: "Login Successful" };
  } catch (error) {
    console.error(error);
    return { status: false, message: error.response.message };
  }
}
