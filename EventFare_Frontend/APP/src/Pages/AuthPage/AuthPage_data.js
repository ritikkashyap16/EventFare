// datahook.js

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


export async function createAccount(data) {
  console.log("CREATE ACCOUNT DATA:", data);

  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    success: true,
    message: "OTP sent successfully",
    data: {
      email: data.email,
    },
  };
}


export async function verifyOtp(data) {
  console.log("OTP DATA:", data);

  await new Promise((resolve) => setTimeout(resolve, 500));

  // For now accept any OTP
  return {
    success: true,
    message: "OTP verified successfully",
  };
}