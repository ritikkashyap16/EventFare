import axios from "axios";
import { useEffect } from "react";
import Movieherobg from '../../assets/Movieherobg.png';
import Movieheroleft from '../../assets/movieheroleft.png';
import Movieheroright from '../../assets/movieheroright.png';
import Cast1 from '../../assets/cast1.png';
import Cast2 from '../../assets/cast2.png';
import Cast3 from '../../assets/cast3.png';
import M1 from '../../assets/mustwatch2.png';
import M2 from '../../assets/mustwatch2.png';
import M3 from '../../assets/mustwatch3.png';

const castAssets = import.meta.glob("../../assets/cast*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});
const castImage = (name) =>
  Object.entries(castAssets).find(([path]) => path.split("/").pop().split(".")[0] === name)?.[1] ?? "";


const DummyData = {
  id: "evt-001",
  eventName: "HOW TO TRAIN YOUR DRAGON",
  eventType: "Movie Screening",
  genre: "Fantasy Adventure",
  language: "English",
  ageLimit: "UA",
  duration: "2h 15m",
  date: "2026-08-15",
  time: "19:30",
  description: "Dubbed “the greatest that never was,” Sonny Hayes (Brad Pitt) was FORMULA 1’s most promising phenom of the 1990s until an accident on the track nearly ended his career. Thirty years later, he’s a nomadic racer-for-hire when he’s approached by his former teammate Ruben Cervantes (Javier Bardem), owner of a struggling FORMULA 1 team that is on the verge of collapse. Ruben convinces Sonny to come back to FORMULA 1 for one last shot at saving the team and being the best in the world. He’ll drive alongside Joshua Pearce (Damson Idris), the team’s hotshot rookie intent on setting his own pace.",
  bannerImages: [
    Movieherobg,
    Movieheroleft,
    Movieheroright
  ],

  venue: {
  name: "JLN Stadium, Delhi",
  address: "Jawaharlal Nehru Stadium, Bhishma Pitamah Marg, Pragati Vihar, New Delhi, Delhi 110003",
  city: "New Delhi",
  state: "Delhi",
  pincode: "110003",
  location: {
    latitude: "28.5830", // approx
    longitude: "77.2334", // approx
    googleMapLink: "https://maps.google.com/?q=28.5830,77.2334"
  },

  facilities: {
    parking: "Available — P1, P2 lots",
    food: "Stalls inside & outside",
    wheelchairAccessibility: "Wheelchair ramps & elevators",
    elevator: "Elevators present",
    metroStation: "JLN Metro (Blue Line, Gate 3)",
    metroInstructions: "8 min walk from JLN Metro Station",
    lostAndFoundCounter: "Not specified"
  }
  },

  organizer: {
    id: "org-001",
    name: "CineWorld Events",
    email: "info@cineworld.com",
    phone: "+91-9876543210",
    website: "https://cineworld.com"
  },

  director: {
    id: "dir-001",
    name: "Joseph Kosinski",
    image: "https://dummyimage.com/200x300/000/fff&text=Director"
  },

  writers: [
    {
      id: "wr-001",
      name: "Ehren Kruger",
      image: "https://dummyimage.com/200x300/000/fff&text=Writer"
    },
    {
      id: "wr-002",
      name: "Joseph Kosinski",
      image: "https://dummyimage.com/200x300/000/fff&text=Writer"
    }
  ],

  cast: [
    {
      id: 1,
      name: "Nico Parker",
      role: "Astrid Hofferson",
      image: castImage("cast4")
    },
    {
      id: 2,
      name: "Mason Thames",
      role: "Hiccup Horrendous",
      image: Cast3
    },
    {
      id: 3,
      name: "Gerard Butler",
      role: "Stoick The Vast",
      image: Cast2
    },
    {
      id: 4,
      name: "Nick Frost",
      role: "Gobber The Belch",
      image: Cast1
    },
    {
      id: 5,
      name: "Bronwyn James",
      role: "Ruffnut",
      image: castImage("cast5")
    }
  ],

  rating: {
    average: 4.7,
    totalRatings: 15234
  },

  eventPolicies: [
    {
      id: 1,
      title: "Age Restriction",
      description:
        "Entry permitted only for attendees aged 18 years and above. Valid government-issued photo ID may be required."
    },
    {
      id: 2,
      title: "Security Check",
      description:
        "All visitors will undergo mandatory security screening. Bags may be checked before entry."
    },
    {
      id: 3,
      title: "Prohibited Items",
      description:
        "Weapons, alcohol, drugs, fireworks, laser pointers, and dangerous objects are strictly prohibited."
    },
    {
      id: 4,
      title: "Photography",
      description:
        "Professional cameras and video recording equipment are not allowed unless approved by the organizer."
    },
    {
      id: 5,
      title: "Late Entry",
      description:
        "Late entry may be restricted until an appropriate break in the performance."
    },
    {
      id: 6,
      title: "Ticket Policy",
      description:
        "Tickets once booked are non-refundable and non-transferable unless the event is cancelled."
    }
  ],

  safetyMeasures: [
    {
      id: 1,
      title: "Metal Detector Screening",
      description: "All attendees will pass tMedical assistance is available inside the venue hrough metal detector gates."
    },
    {
      id: 2,
      title: "Bag Checking",
      description: "Security staff will inspeMedical assistance is available inside the venue ct handbags and backpacks."
    },
    {
      id: 3,
      title: "Emergency Exits",
      description: "Clearly marked eMedical assistance is available inside the venue mergency exits are available throughout the venue."
    },
    {
      id: 4,
      title: "CCTV Surveillance",
      description: "Entire vMedical assistance is available inside the venue enue is monitored using CCTV cameras."
    },
    {
      id: 5,
      title: "Fire Safety ",
      description: "Fire extinguishers and trained emergency staff are available.Medical assistance is available inside the venue "
    },
    {
      id: 6,
      title: "First Aid Desk",
      description: "Medical assistance is available inside the venue Medical assistance is available inside the venue ."
    }
  ],

  emergencyContacts: {
    medicalEmergency: "102/ +91 11 2436 5678",
    eventHelpDesk: "+91 99100 00000",
    venuewSecurty: "+91 11 2436 1234"
  },

  mustWatchEvents: 
    [
  {
    id: "mw-001",
    name: "Avengers: Endgame",
    image: M1,
    duration: "3h 2m",
    rating: 4.8,
    totalRatings: 200000
  },
  {
    id: "mw-002",
    name: "Inception",
    image: M2,
    duration: "2h 28m",
    rating: 4.7,
    totalRatings: 180000
  },
  {
    id: "mw-003",
    name: "Interstellar",
    image: M3,
    duration: "2h 49m",
    rating: 4.6,
    totalRatings: 150000
  },
  {
    id: "mw-004",
    name: "The Dark Knight",
    image: M1,
    duration: "2h 32m",
    rating: 4.9,
    totalRatings: 250000
  },
  {
    id: "mw-005",
    name: "Titanic",
    image: M2,
    duration: "3h 14m",
    rating: 4.7,
    totalRatings: 300000
  },
  {
    id: "mw-006",
    name: "The Matrix",
    image: M3,
    duration: "2h 16m",
    rating: 4.8,
    totalRatings: 220000
  },
  {
    id: "mw-007",
    name: "Jurassic Park",
    image: M1,
    duration: "2h 7m",
    rating: 4.5,
    totalRatings: 140000
  },
  {
    id: "mw-008",
    name: "Gladiator",
    image: M2,
    duration: "2h 35m",
    rating: 4.6,
    totalRatings: 160000
  },
  {
    id: "mw-009",
    name: "Avatar",
    image: M3,
    duration: "2h 42m",
    rating: 4.7,
    totalRatings: 280000
  },
  {
    id: "mw-010",
    name: "The Lord of the Rings: The Fellowship of the Ring",
    image: M1,
    duration: "2h 58m",
    rating: 4.9,
    totalRatings: 310000
  }

  ]
};

export const getEventPageData = (eventSlug) => ({
  ...DummyData,
  id: eventSlug,
  eventName: eventSlug
    ? eventSlug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ")
    : DummyData.eventName,
});

const useEventPageDataFetcher = (
  eventSlug,
  setEventData,
  setLoading
) => {
 
  useEffect(() => {
    setEventData(getEventPageData(eventSlug));
    setLoading(false);
  }, [eventSlug, setEventData, setLoading]);
};

export default useEventPageDataFetcher;