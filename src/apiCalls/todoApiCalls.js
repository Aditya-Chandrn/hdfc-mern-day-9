import axios from "axios";
import { SERVER_URL } from "../utils/globalVariables";

export async function addTodoApiCall(todos) {
  const user = JSON.parse(localStorage.getItem("user"));
  const url = `${SERVER_URL}/users/${user.id}`;

  console.log(user, todos);

  try {
    await axios.patch(
      url,
      { todos },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      }
    );

    return { status: true, message: "Todo updated successfully" };
  } catch (error) {
    console.error(error);
    return {
      status: false,
      message: error.response ? error.response.message : error.message,
    };
  }
}
