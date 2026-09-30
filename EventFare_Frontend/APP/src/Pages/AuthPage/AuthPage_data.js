// datahook.js
import { getAuthUser } from "../../utils/authStorage.js";

export async function signin(data) {
  console.log("SIGN IN DATA:", data);

  await new Promise((resolve) => setTimeout(resolve, 500));

  // Accept whatever phone number was entered
  return {
    success: true,
    message: "OTP sent successfully",
    data: {
      phone: data.phone,
    },
  };
}


export async function verifyOtp(data) {
  console.log("OTP DATA:", data);

  await new Promise((resolve) => setTimeout(resolve, 500));

  const user = getAuthUser(data.phone);

  return {
    success: true,
    message: "OTP verified successfully",
    data: {
      newUser: !user,
      user,
    },
  };
}