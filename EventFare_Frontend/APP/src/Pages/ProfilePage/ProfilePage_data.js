import cast1 from "../../assets/cast1.png";

export const initialMyAccountData = {
  profile: {
    fullName: "Chandrika Awasthi",
    email: "chandrika@gmail.com",
    username: "Chandrika_user",
    phoneNumber: "+91 1234567890",
    address: "123 A, GTB Nagar, Delhi",
  },
  security: {
    twoFactorEnabled: true,
    twoFactorMethod: "SMS",
    passwordLastChanged: "2 months ago",
  },
};

export function getMyAccountData() {
  return initialMyAccountData;
}

export async function updateProfile(data) {
  console.log("UPDATE PROFILE - FULL DATA:", data);

  return {
    success: true,
    message: "Profile updated successfully",
    data,
  };
}

export async function updatePersonalInformation(data) {
  console.log("UPDATE PERSONAL INFORMATION - FULL DATA:", data);

  return {
    success: true,
    message: "Personal information updated successfully",
    data,
  };
}

export async function manageTwoFactorAuthentication(data) {
  console.log("MANAGE TWO FACTOR - FULL DATA:", data);

  return {
    success: true,
    message: "Two-factor authentication updated successfully",
    data,
  };
}

export async function changePassword(data) {
  console.log("CHANGE PASSWORD - FULL DATA:", data);

  return {
    success: true,
    message: "Password changed successfully",
    data,
  };
}

export async function editProfile(data) {
  console.log("EDIT PROFILE - FULL DATA:", data);

  return {
    success: true,
    message: "Edit profile requested",
    data,
  };
}


// ===============================
// OTP FUNCTIONS
// ===============================

let dummyOtp = "123456";


// Generate and send dummy OTP
export function sendDummyOtp(setOtp) {
  const generatedOtp = Math.floor(
    100000 + Math.random() * 900000
  ).toString();

  dummyOtp = generatedOtp;

  console.log("DUMMY OTP SENT:", generatedOtp);

  // React state update → component re-renders
  setOtp(generatedOtp);

  return generatedOtp;
}


// Get currently generated dummy OTP
export function getDummyOtp() {
  return "123456";
}


// Match entered OTP with generated OTP
export function matchDummyOtp(enteredOtp, setOtpVerified) {
  const isMatched = enteredOtp === dummyOtp;

  // true  → OTP matched
  // false → OTP did not match
  setOtpVerified(isMatched);

  return isMatched;
}
// ===============================
// MY TICKETS
// ===============================

export const getUpcomingTickets = (setUpcomingTickets) => {
  const data = [
    {
      id: "upcoming-001",
      title: "F1 The Movie",
      date: "Tuesday, July 8. 10:30",
      location: "Regal Gallery Place",
      tickets: "4 Tickets- Seat B6, B7, B8, B9",
      image: cast1,
    },
  ];

  setUpcomingTickets(data);
};


export const getPastTickets = (setPastTickets) => {
  const data = [
    {
      id: "past-001",
      title: "Small Things",
      date: "Tuesday, July 8. 10:30",
      location: "Regal Gallery Place & 4DX",
      tickets: "3 Tickets- Seat H6, H7, H8",
      image: cast1,
    },
    {
      id: "past-002",
      title: "The Return",
      date: "Tuesday, July 8. 10:30",
      location: "Regal Gallery Place & 4DX",
      tickets: "2 Tickets- Seat D5, D6",
      image: cast1,
    },
    {
      id: "past-003",
      title: "The Last Showgirl",
      date: "Tuesday, July 8. 10:30",
      location: "Regal Gallery Place & 4DX",
      tickets: "2 Tickets- Seat D5, D6",
      image: cast1,
    },
  ];

  setPastTickets(data);
};