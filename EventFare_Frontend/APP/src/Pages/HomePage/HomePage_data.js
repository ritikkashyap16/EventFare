const MOVIES = [
  {
    id: 1,
    type: "movie",
    title: "How to Train Your Dragon",
    subtitle: "The Hidden World",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600",
    posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
    imdbRating: "8.1",
    voteCount: "9.421",
    year: "2010",
    duration: "1h 38m",
    genre: "Adventure",
    language: "English",
    description: "A young Viking forms an unexpected friendship with a dragon and discovers that dragons may not be the enemies his people believe them to be.",
    path: "/movies/how-to-train-your-dragon"
  },
  {
    id: 9,
    type: "movie",
    title: "Avengers",
    subtitle: "Endgame",
    imageUrl: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=1600",
    posterUrl: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600",
    imdbRating: "8.4",
    voteCount: "15.231",
    year: "2019",
    duration: "3h 2m",
    genre: "Action",
    language: "English",
    description: "The Avengers assemble once again to reverse the destruction caused by Thanos and bring back everything they lost.",
    path: "/movies/avengers-endgame"
  },
  {
    id: 11,
    type: "movie",
    title: "Avengers",
    subtitle: "Infinity War",
    imageUrl: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1600",
    posterUrl: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=600",
    imdbRating: "8.4",
    voteCount: "13.821",
    year: "2018",
    duration: "2h 29m",
    genre: "Action",
    language: "English",
    description: "The Avengers and their allies attempt to defeat Thanos before he can collect all the Infinity Stones.",
    path: "/movies/avengers-infinity-war"
  },
  {
    id: 10,
    type: "movie",
    title: "Avengers",
    subtitle: "Age of Ultron",
    imageUrl: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1600",
    posterUrl: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600",
    imdbRating: "7.3",
    voteCount: "11.532",
    year: "2015",
    duration: "2h 21m",
    genre: "Action",
    language: "English",
    description: "The Avengers face a powerful artificial intelligence that threatens to bring humanity to the edge of extinction.",
    path: "/movies/avengers-age-of-ultron"
  },
  {
    id: 2,
    type: "movie",
    title: "Avengers",
    subtitle: "The Avengers",
    imageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1600",
    posterUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600",
    imdbRating: "8.0",
    voteCount: "12.745",
    year: "2012",
    duration: "2h 23m",
    genre: "Action",
    language: "English",
    description: "Earth's mightiest heroes must come together to stop an alien invasion and save the world.",
    path: "/movies/the-avengers"
  },
  {
    id: 3,
    type: "movie",
    title: "Interstellar",
    subtitle: "",
    imageUrl: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=1600",
    posterUrl: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=600",
    imdbRating: "8.7",
    voteCount: "19.827",
    year: "2014",
    duration: "2h 49m",
    genre: "Sci-Fi",
    language: "English",
    description: "A team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival.",
    path: "/movies/interstellar"
  },
  {
    id: 4,
    type: "movie",
    title: "The Batman",
    subtitle: "",
    imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600",
    posterUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
    imdbRating: "7.8",
    voteCount: "10.532",
    year: "2022",
    duration: "2h 56m",
    genre: "Crime",
    language: "English",
    description: "Batman investigates a series of mysterious crimes while uncovering a deeper conspiracy within Gotham City.",
    path: "/movies/the-batman"
  }
];
const CATEGORY_IMAGE = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80";
const HOME_PAGE_DATA = {
  carousel: {
    items: MOVIES.map(({ id, title, subtitle, imageUrl, posterUrl, path }) => ({
      id,
      title,
      subtitle,
      imageUrl,
      posterUrl,
      path
    }))
  },
  movieSelection: {
    items: MOVIES
  },
  movieSections: {
    trending: {
      title: "TRENDING",
      items: [MOVIES[0], MOVIES[1], MOVIES[3], MOVIES[4]]
    },
    newOnSmallfare: {
      title: "NEW ON SMALLFARE",
      items: [MOVIES[2], MOVIES[5], MOVIES[1], MOVIES[6]]
    },
    comingSoon: {
      title: "COMING SOON",
      items: [MOVIES[3], MOVIES[0], MOVIES[2], MOVIES[6]]
    }
  },
  movieListing: {
    navigation: [
      {
        key: "musicStudio",
        label: "Music Studio",
        type: "music"
      },
      {
        key: "laughterTherapy",
        label: "Laughter Therapy",
        type: "comedy"
      },
      {
        key: "techEvents",
        label: "Tech Events",
        type: "event"
      },
      {
        key: "games",
        label: "Games",
        type: "game"
      },
      {
        key: "comingSoon",
        label: "Coming Soon",
        type: "movie"
      },
      {
        key: "offers",
        label: "Offers",
        type: "offer"
      }
    ],
    filters: {
      genres: [
        "All Genres",
        "Action",
        "Adventure",
        "Animation",
        "Comedy",
        "Drama",
        "Horror",
        "Thriller",
        "Sci-Fi",
        "Crime",
        "Romance",
        "Live Music",
        "Music Concert",
        "Classical Music",
        "Stand-up Comedy",
        "Technology",
        "Startup",
        "Cloud",
        "Racing",
        "Puzzle"
      ],
      languages: [
        "All Languages",
        "English",
        "Hindi",
        "Telugu",
        "Tamil",
        "Malayalam",
        "Kannada"
      ]
    },
    musicStudio: {
      key: "musicStudio",
      title: "Music Studio",
      cardType: "music-studio",
      filtersEnabled: true,
      items: [
        {
          ...MOVIES[0],
          sectionType: "musicStudio",
          language: "Hindi",
          genre: "Live Music",
          badge: "NEW RELEASE",
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        },
        {
          ...MOVIES[1],
          sectionType: "musicStudio",
          language: "Hindi",
          genre: "Music Concert",
          badge: "NEW RELEASE",
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        },
        {
          ...MOVIES[2],
          sectionType: "musicStudio",
          language: "Hindi",
          genre: "Classical Music",
          badge: null,
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        },
        {
          ...MOVIES[3],
          sectionType: "musicStudio",
          language: "Hindi",
          genre: "Live Performance",
          badge: null,
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        },
        {
          ...MOVIES[4],
          sectionType: "musicStudio",
          language: "Hindi",
          genre: "Comedy Music",
          badge: "NEW RELEASE",
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        },
        {
          ...MOVIES[5],
          sectionType: "musicStudio",
          language: "Hindi",
          genre: "Soul Music",
          badge: "RE-RELEASE",
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        },
        {
          ...MOVIES[6],
          sectionType: "musicStudio",
          language: "Hindi",
          genre: "Live Music",
          badge: "RE-RELEASE",
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        }
      ]
    },
    laughterTherapy: {
      key: "laughterTherapy",
      title: "Laughter Therapy",
      cardType: "laughter-therapy",
      filtersEnabled: true,
      items: [
        {
          ...MOVIES[1],
          sectionType: "laughterTherapy",
          language: "Hindi",
          genre: "Stand-up Comedy",
          badge: "NEW",
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        },
        {
          ...MOVIES[4],
          sectionType: "laughterTherapy",
          language: "Hindi",
          genre: "Comedy",
          badge: "NEW",
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        },
        {
          ...MOVIES[6],
          sectionType: "laughterTherapy",
          language: "Hindi",
          genre: "Stand-up Comedy",
          badge: null,
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        },
        {
          ...MOVIES[0],
          sectionType: "laughterTherapy",
          language: "Hindi",
          genre: "Comedy",
          badge: null,
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        },
        {
          ...MOVIES[3],
          sectionType: "laughterTherapy",
          language: "Hindi",
          genre: "Comedy",
          badge: "SPECIAL",
          actions: {
            primary: "Book",
            secondary: "Read More"
          }
        }
      ]
    },
    techEvents: {
      key: "techEvents",
      title: "Tech Events",
      cardType: "tech-event",
      filtersEnabled: false,
      items: [
        {
          id: 301,
          type: "tech-event",
          status: "upcoming",
          title: "AI & Future Technology Summit",
          subtitle: "Innovation Beyond Tomorrow",
          imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600",
          genre: "Technology",
          language: "English",
          eventDate: "2026-05-10",
          eventTime: "10:00 AM",
          venue: "Bangalore International Centre",
          description: "Discover the latest developments in artificial intelligence, software and emerging technologies.",
          path: "/events/ai-future-technology-summit",
          actions: {
            primary: "Read More",
            secondary: "Register"
          }
        },
        {
          id: 302,
          type: "tech-event",
          status: "upcoming",
          title: "Developer Conference 2026",
          subtitle: "Build. Learn. Innovate.",
          imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
          genre: "Technology",
          language: "English",
          eventDate: "2026-05-18",
          eventTime: "9:30 AM",
          venue: "Hyderabad Convention Centre",
          description: "A developer-focused conference featuring modern web development, cloud computing and AI.",
          path: "/events/developer-conference-2026",
          actions: {
            primary: "Read More",
            secondary: "Register"
          }
        },
        {
          id: 303,
          type: "tech-event",
          status: "upcoming",
          title: "Startup & Innovation Expo",
          subtitle: "Ideas Into Reality",
          imageUrl: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600",
          genre: "Startup",
          language: "English",
          eventDate: "2026-06-02",
          eventTime: "11:00 AM",
          venue: "Chennai Trade Centre",
          description: "Meet startups, founders and technology innovators creating the next generation of products.",
          path: "/events/startup-innovation-expo",
          actions: {
            primary: "Read More",
            secondary: "Register"
          }
        },
        {
          id: 304,
          type: "tech-event",
          status: "upcoming",
          title: "Cloud & DevOps Summit",
          subtitle: "Scale Without Limits",
          imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
          genre: "Cloud",
          language: "English",
          eventDate: "2026-06-15",
          eventTime: "10:30 AM",
          venue: "Mumbai Exhibition Centre",
          description: "Explore cloud infrastructure, DevOps practices, automation and modern deployment strategies.",
          path: "/events/cloud-devops-summit",
          actions: {
            primary: "Read More",
            secondary: "Register"
          }
        }
      ]
    },
    games: {
      key: "games",
      title: "Games",
      cardType: "game",
      filtersEnabled: false,
      items: [
        {
          id: 401,
          type: "game",
          title: "Racing Arena",
          subtitle: "High Speed Challenge",
          imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600",
          genre: "Racing",
          language: "English",
          gameType: "Arcade",
          difficulty: "Medium",
          description: "Race against competitors in an exciting arcade-style racing experience.",
          path: "/games/racing-arena",
          actions: {
            primary: "Play Now",
            secondary: "Read More"
          }
        },
        {
          id: 402,
          type: "game",
          title: "VR Adventure",
          subtitle: "Step Into Another World",
          imageUrl: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=600",
          genre: "Adventure",
          language: "English",
          gameType: "VR",
          difficulty: "Hard",
          description: "Experience a next-generation virtual reality adventure with immersive challenges.",
          path: "/games/vr-adventure",
          actions: {
            primary: "Play Now",
            secondary: "Read More"
          }
        },
        {
          id: 403,
          type: "game",
          title: "Battle Zone",
          subtitle: "Enter The Arena",
          imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600",
          genre: "Action",
          language: "English",
          gameType: "Multiplayer",
          difficulty: "Hard",
          description: "Challenge your friends in an intense multiplayer battle arena.",
          path: "/games/battle-zone",
          actions: {
            primary: "Play Now",
            secondary: "Read More"
          }
        },
        {
          id: 404,
          type: "game",
          title: "Puzzle World",
          subtitle: "Think. Solve. Win.",
          imageUrl: "https://images.unsplash.com/photo-1605870445919-838d1902a5b9?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1605870445919-838d1902a5b9?w=600",
          genre: "Puzzle",
          language: "English",
          gameType: "Puzzle",
          difficulty: "Easy",
          description: "Solve challenging puzzles and unlock new levels in an addictive game experience.",
          path: "/games/puzzle-world",
          actions: {
            primary: "Play Now",
            secondary: "Read More"
          }
        }
      ]
    },
    comingSoon: {
      key: "comingSoon",
      title: "Coming Soon",
      cardType: "coming-soon",
      filtersEnabled: true,
      items: [
        {
          id: 501,
          type: "movie",
          status: "coming-soon",
          title: "Akaal",
          subtitle: "",
          imageUrl: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=600",
          genre: "Action",
          language: "Hindi",
          year: "2026",
          duration: "2h 25m",
          imdbRating: "8.1",
          voteCount: "2.421",
          releaseDate: "2026-04-06",
          releaseText: "Releasing on Sun Apr 06",
          description: "A powerful historical action drama filled with courage, sacrifice and family values.",
          path: "/movies/akaal",
          actions: {
            primary: "Read More",
            secondary: "Notify Me"
          }
        },
        {
          id: 502,
          type: "movie",
          status: "coming-soon",
          title: "Bazooka",
          subtitle: "",
          imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
          genre: "Action",
          language: "Hindi",
          year: "2026",
          duration: "2h 18m",
          imdbRating: "7.9",
          voteCount: "1.821",
          releaseDate: "2026-04-06",
          releaseText: "Releasing on Sun Apr 06",
          description: "A mysterious man returns to the city and becomes involved in a dangerous mission.",
          path: "/movies/bazooka",
          actions: {
            primary: "Read More",
            secondary: "Notify Me"
          }
        },
        {
          id: 503,
          type: "movie",
          status: "coming-soon",
          title: "Carvaan Live",
          subtitle: "Intimate Sit Down Sing Along",
          imageUrl: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600",
          genre: "Music",
          language: "Hindi",
          year: "2026",
          duration: "2h 10m",
          imdbRating: "8.0",
          voteCount: "1.932",
          releaseDate: "2026-04-18",
          releaseText: "Releasing on Sat Apr 18",
          description: "An intimate musical experience bringing artists and audiences together.",
          path: "/events/carvaan-live",
          actions: {
            primary: "Read More",
            secondary: "Notify Me"
          }
        },
        {
          id: 504,
          type: "movie",
          status: "coming-soon",
          title: "Humare Ram",
          subtitle: "Discover Ramayana Untold Chapters Live On Stage",
          imageUrl: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=600",
          genre: "Drama",
          language: "Hindi",
          year: "2026",
          duration: "2h 30m",
          imdbRating: "8.2",
          voteCount: "2.102",
          releaseDate: "2026-04-25",
          releaseText: "Releasing on Sat Apr 25",
          description: "A grand theatrical presentation inspired by the timeless story of Ramayana.",
          path: "/events/humare-ram",
          actions: {
            primary: "Read More",
            secondary: "Notify Me"
          }
        },
        {
          id: 505,
          type: "movie",
          status: "coming-soon",
          title: "Main Shayar Toh Nahi",
          subtitle: "A Live Comedy Special",
          imageUrl: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=1600",
          posterUrl: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=600",
          genre: "Comedy",
          language: "Hindi",
          year: "2026",
          duration: "1h 50m",
          imdbRating: "7.8",
          voteCount: "1.612",
          releaseDate: "2026-05-02",
          releaseText: "Releasing on Sat May 02",
          description: "A fun-filled live comedy and poetry experience for audiences of all ages.",
          path: "/events/main-shayar-toh-nahi",
          actions: {
            primary: "Read More",
            secondary: "Notify Me"
          }
        }
      ]
    },
    offers: {
      key: "offers",
      title: "Offers",
      cardType: "offer",
      filtersEnabled: false,
      items: [
        {
          id: 601,
          type: "offer",
          title: "Weekend Movie Offer",
          subtitle: "Book 2 Tickets & Save",
          imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600",
          badge: "WEEKEND OFFER",
          discount: "20% OFF",
          validFrom: "2026-04-01",
          validUntil: "2026-04-30",
          description: "Enjoy your weekend with friends and family and save on selected movie bookings.",
          path: "/offers/weekend-movie-offer",
          actions: {
            primary: "View Offer"
          }
        },
        {
          id: 602,
          type: "offer",
          title: "Student Special",
          subtitle: "Movie Tickets at Special Prices",
          imageUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1600",
          badge: "STUDENT OFFER",
          discount: "30% OFF",
          validFrom: "2026-04-01",
          validUntil: "2026-05-31",
          description: "Students can enjoy selected movies at specially discounted prices.",
          path: "/offers/student-special",
          actions: {
            primary: "View Offer"
          }
        },
        {
          id: 603,
          type: "offer",
          title: "Family Movie Pack",
          subtitle: "More Tickets. More Savings.",
          imageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1600",
          badge: "FAMILY OFFER",
          discount: "25% OFF",
          validFrom: "2026-04-01",
          validUntil: "2026-06-30",
          description: "Bring the whole family and enjoy special pricing on selected movie shows.",
          path: "/offers/family-movie-pack",
          actions: {
            primary: "View Offer"
          }
        }
      ]
    }
  },
  specialOffers: {
    items: [
      {
        id: 101,
        title: "Horror Film Festival",
        subtitle: "Spine-Chilling Classics",
        badge: "SPECIAL EVENT",
        imageUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=1600",
        path: "/events/horror-film-festival",
        description: "Experience spine-chilling classics, terrifying stories, and unforgettable horror screenings.",
        buttonText: "Learn More"
      },
      {
        id: 102,
        title: "Classic Cinema Festival",
        subtitle: "Timeless Movies",
        badge: "FESTIVAL",
        imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600",
        path: "/events/classic-cinema-festival",
        description: "Rediscover timeless cinematic masterpieces and legendary films on the big screen.",
        buttonText: "Learn More"
      },
      {
        id: 103,
        title: "International Film Week",
        subtitle: "Cinema Without Borders",
        badge: "SPECIAL SCREENING",
        imageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1600",
        path: "/events/international-film-week",
        description: "Explore extraordinary movies from around the world during our international film week.",
        buttonText: "Learn More"
      }
    ]
  },
    exploreEvents: {
    eyebrow: "EXPLORE CATEGORIES",
    title: "EXPLORE",
    subtitle: "Events",
    description: "Whatever moves you, find it here.",
    moreCategoriesText: "3x more categories",
    moreCategoriesCount: 3,
    moreCategoriesImages: [
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=200",
      "https://images.unsplash.com/photo-1521337581100-8ca9a73a5f79?w=200",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=200"
    ],
    action: {
      label: "Explore All",
      path: "/events"
    },
    featuredItems: [
      {
        id: 701,
        categoryKey: "musicStudio",
        number: "01",
        title: "Samay Raina",
        subtitle: "Stand-up Comedy",
        countText: "+100 events",
        imageUrl: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=1000",
        path: "/events/stand-up-comedy"
      },
      {
        id: 702,
        categoryKey: "musicStudio",
        number: "02",
        title: "Live Concert",
        subtitle: "Live Music",
        countText: "+200 events",
        imageUrl: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1000",
        path: "/events/live-concert"
      },
      {
        id: 703,
        categoryKey: "musicStudio",
        number: "03",
        title: "Live Cricket",
        subtitle: "Sports",
        countText: "+500 events",
        imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1000",
        path: "/events/live-cricket"
      }
    ],
    categoryNavigation: [
      {
        key: "musicStudio",
        label: "Music Studio",
        icon: "music"
      },
      {
        key: "laughterTherapy",
        label: "Laughter Therapy",
        icon: "smile"
      },
      {
        key: "techEvents",
        label: "Tech Events",
        icon: "globe"
      },
      {
        key: "games",
        label: "Games",
        icon: "gamepad"
      },
      {
        key: "sports",
        label: "Sports",
        icon: "trophy"
      },
      {
        key: "theatre",
        label: "Theatre",
        icon: "theatre"
      },
      {
        key: "workshops",
        label: "Workshops",
        icon: "tools"
      },
      {
        key: "art",
        label: "Art",
        icon: "palette"
      },
      {
        key: "allCategories",
        label: "All Categories",
        icon: "grid"
      }
    ],
    categories: {
      musicStudio: {
        title: "Music Studio",
        items: [
          {
            id: 711,
            title: "Samay Raina",
            subtitle: "Stand-up Comedy",
            countText: "+100 events",
            imageUrl: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=1000",
            path: "/events/samay-raina"
          },
          {
            id: 712,
            title: "Divine Concert",
            subtitle: "Live Concert",
            countText: "+200 events",
            imageUrl: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1000",
            path: "/events/divine-concert"
          },
          {
            id: 713,
            title: "Sing With Kishore",
            subtitle: "Live Music",
            countText: "+150 events",
            imageUrl: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=1000",
            path: "/events/sing-with-kishore"
          },
          {
            id: 714,
            title: "Main Shayar Toh Nahi",
            subtitle: "Live Comedy",
            countText: "+120 events",
            imageUrl: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=1000",
            path: "/events/main-shayar-toh-nahi"
          }
        ]
      },
      laughterTherapy: {
        title: "Laughter Therapy",
        items: [
          {
            id: 721,
            title: "Stand-up Special",
            subtitle: "Comedy Show",
            countText: "+100 events",
            imageUrl: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=1000",
            path: "/events/stand-up-special"
          },
          {
            id: 722,
            title: "Comedy Night",
            subtitle: "Live Comedy",
            countText: "+150 events",
            imageUrl: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=1000",
            path: "/events/comedy-night"
          },
          {
            id: 723,
            title: "Open Mic Night",
            subtitle: "Open Mic",
            countText: "+80 events",
            imageUrl: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=1000",
            path: "/events/open-mic-night"
          },
          {
            id: 724,
            title: "Comedy Festival",
            subtitle: "Comedy Festival",
            countText: "+250 events",
            imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1000",
            path: "/events/comedy-festival"
          }
        ]
      },
      techEvents: {
        title: "Tech Events",
        items: [
          {
            id: 731,
            title: "AI Summit",
            subtitle: "Artificial Intelligence",
            countText: "+100 events",
            imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1000",
            path: "/events/ai-summit"
          },
          {
            id: 732,
            title: "Developer Conference",
            subtitle: "Technology",
            countText: "+200 events",
            imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000",
            path: "/events/developer-conference"
          },
          {
            id: 733,
            title: "Startup Expo",
            subtitle: "Innovation",
            countText: "+300 events",
            imageUrl: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1000",
            path: "/events/startup-expo"
          },
          {
            id: 734,
            title: "Cloud Summit",
            subtitle: "Cloud & DevOps",
            countText: "+150 events",
            imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000",
            path: "/events/cloud-summit"
          }
        ]
      },
      games: {
        title: "Games",
        items: [
          {
            id: 741,
            title: "Racing Arena",
            subtitle: "Racing",
            countText: "+100 games",
            imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1000",
            path: "/games/racing-arena"
          },
          {
            id: 742,
            title: "VR Adventure",
            subtitle: "Virtual Reality",
            countText: "+80 games",
            imageUrl: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1000",
            path: "/games/vr-adventure"
          },
          {
            id: 743,
            title: "Battle Zone",
            subtitle: "Multiplayer",
            countText: "+200 games",
            imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000",
            path: "/games/battle-zone"
          },
          {
            id: 744,
            title: "Puzzle World",
            subtitle: "Puzzle",
            countText: "+120 games",
            imageUrl: "https://images.unsplash.com/photo-1605870445919-838d1902a5b9?w=1000",
            path: "/games/puzzle-world"
          }
        ]
      },
      sports: {
        title: "Sports",
        items: [
          {
            id: 751,
            title: "Live Cricket",
            subtitle: "Cricket",
            countText: "+500 events",
            imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1000",
            path: "/events/live-cricket"
          },
          {
            id: 752,
            title: "Football Live",
            subtitle: "Football",
            countText: "+300 events",
            imageUrl: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1000",
            path: "/events/football-live"
          },
          {
            id: 753,
            title: "Basketball Live",
            subtitle: "Basketball",
            countText: "+150 events",
            imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1000",
            path: "/events/basketball-live"
          }
        ]
      },
      theatre: {
        title: "Theatre",
        items: [
          {
            id: 761,
            title: "Live Drama",
            subtitle: "Drama",
            countText: "+100 events",
            imageUrl: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=1000",
            path: "/events/live-drama"
          },
          {
            id: 762,
            title: "Musical Night",
            subtitle: "Musical",
            countText: "+120 events",
            imageUrl: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=1000",
            path: "/events/musical-night"
          },
          {
            id: 763,
            title: "Stage Classics",
            subtitle: "Classics",
            countText: "+80 events",
            imageUrl: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=1000",
            path: "/events/stage-classics"
          }
        ]
      },
      workshops: {
        title: "Workshops",
        items: [
          {
            id: 771,
            title: "Photography Workshop",
            subtitle: "Photography",
            countText: "+50 events",
            imageUrl: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=1000",
            path: "/events/photography-workshop"
          },
          {
            id: 772,
            title: "Design Workshop",
            subtitle: "Design",
            countText: "+70 events",
            imageUrl: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1000",
            path: "/events/design-workshop"
          },
          {
            id: 773,
            title: "Coding Workshop",
            subtitle: "Programming",
            countText: "+90 events",
            imageUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1000",
            path: "/events/coding-workshop"
          }
        ]
      },
      art: {
        title: "Art",
        items: [
          {
            id: 781,
            title: "Modern Art Expo",
            subtitle: "Modern Art",
            countText: "+80 events",
            imageUrl: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=1000",
            path: "/events/modern-art-expo"
          },
          {
            id: 782,
            title: "Art Exhibition",
            subtitle: "Exhibition",
            countText: "+100 events",
            imageUrl: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=1000",
            path: "/events/art-exhibition"
          },
          {
            id: 783,
            title: "Creative Showcase",
            subtitle: "Creative Arts",
            countText: "+60 events",
            imageUrl: "https://images.unsplash.com/photo-1561839561-b13bcfe95249?w=1000",
            path: "/events/creative-showcase"
          }
        ]
      },
      allCategories: {
        title: "All Categories",
        items: [
          {
            id: 791,
            title: "Music",
            subtitle: "Music Events",
            countText: "+500 events",
            imageUrl: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1000",
            path: "/events/music"
          },
          {
            id: 792,
            title: "Comedy",
            subtitle: "Comedy Events",
            countText: "+300 events",
            imageUrl: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=1000",
            path: "/events/comedy"
          },
          {
            id: 793,
            title: "Sports",
            subtitle: "Sports Events",
            countText: "+700 events",
            imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1000",
            path: "/events/sports"
          },
          {
            id: 794,
            title: "Technology",
            subtitle: "Tech Events",
            countText: "+400 events",
            imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1000",
            path: "/events/technology"
          }
        ]
      }
    }
  },
  categories: {
    items: [
      "Action",
      "Adventure",
      "Comedy",
      "Drama",
      "Horror"
    ].map((name, index) => ({
      id: index + 1,
      name,
      images: [CATEGORY_IMAGE, CATEGORY_IMAGE, CATEGORY_IMAGE, CATEGORY_IMAGE]
    }))
  }
};
export const fetchHomePageData = async () => HOME_PAGE_DATA;