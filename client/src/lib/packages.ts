import { TourPackage } from "./types";

export const packages: TourPackage[] = [
  {
    id: "meghalaya",
    title: "Meghalaya Delight",
    duration: "5N/6D",
    price: "₹18,999",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    rating: 5,
    reviews: 128,
    shortDescription: "Explore Shillong, Cherrapunji, and the living root bridges. Witness Asia's cleanest village and crystal-clear rivers.",
    highlights: [
      { id: "1", text: "Visit Nohkalikai Falls - India's tallest plunge waterfall" },
      { id: "2", text: "Explore living root bridges in Cherrapunji" },
      { id: "3", text: "Experience Asia's cleanest village - Mawlynnong" },
      { id: "4", text: "Dawki river crystal clear waters boat ride" },
      { id: "5", text: "Shillong city tour and local markets" }
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Shillong",
        description: "Arrive at Guwahati airport, drive to Shillong (3 hours). Check-in hotel, evening at leisure exploring Police Bazaar.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 2",
        title: "Shillong Sightseeing",
        description: "Visit Elephant Falls, Shillong Peak, Ward's Lake, and Don Bosco Museum. Evening at Wards Lake.",
        image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 3",
        title: "Cherrapunji Excursion",
        description: "Day trip to Cherrapunji - visit Nohkalikai Falls, Mawsmai Cave, Seven Sisters Falls, and Eco Park.",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 4",
        title: "Dawki & Mawlynnong",
        description: "Visit crystal clear Dawki river, boat ride, then proceed to Mawlynnong - Asia's cleanest village. Living root bridges trek.",
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 5",
        title: "Local Culture & Shopping",
        description: "Visit local markets, interact with Khasi tribes, traditional weaving centers. Evening cultural program.",
        image: "https://images.unsplash.com/photo-1541599468348-e96984315921?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 6",
        title: "Departure",
        description: "After breakfast, drive back to Guwahati airport for onward journey. Tour ends with sweet memories.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      }
    ]
  },
  {
    id: "kaziranga",
    title: "Kaziranga Safari",
    duration: "3N/4D",
    price: "₹12,499",
    image: "https://pixabay.com/get/g8736f5bfae2d51e0eeac507ea6006bc2dded86a6fd44fd4d76a32a70ea17be4fc38c7ec881807c78cd19a1cc6ad368bedbcfc3710ab2ab995dd247baaf54d338_1280.jpg",
    rating: 5,
    reviews: 95,
    shortDescription: "Wildlife adventure in UNESCO World Heritage Site. Spot one-horned rhinos, tigers, and exotic birds.",
    highlights: [
      { id: "1", text: "UNESCO World Heritage Site safari" },
      { id: "2", text: "Spot one-horned rhinoceros and tigers" },
      { id: "3", text: "Bird watching - 500+ species" },
      { id: "4", text: "Elephant safari experience" },
      { id: "5", text: "Visit nearby tea gardens" }
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kaziranga",
        description: "Arrive at Guwahati, drive to Kaziranga (4 hours). Check-in resort, evening at leisure.",
        image: "https://images.unsplash.com/photo-1604431696980-01d3c0e67319?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 2",
        title: "Morning Jeep Safari",
        description: "Early morning jeep safari in Central Range. Afternoon elephant safari. Evening nature walk.",
        image: "https://images.unsplash.com/photo-1597318122605-6bd85214c3a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 3",
        title: "Western Range Safari",
        description: "Full day safari in Western Range. Visit Kaziranga Orchid Park. Bird watching session.",
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 4",
        title: "Departure",
        description: "Morning tea garden visit, then drive back to Guwahati airport for departure.",
        image: "https://images.unsplash.com/photo-1541599468348-e96984315921?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      }
    ]
  },
  {
    id: "sikkim",
    title: "Sikkim Explorer",
    duration: "6N/7D",
    price: "₹22,999",
    image: "https://pixabay.com/get/gbb8e07690474fb3eccea3b595d32c959f7849472eaf549fb45bff902b470b91f1da2ff65eac147bd1293c20534186e72317eac08141c524c99a541d92010fa8f_1280.jpg",
    rating: 4,
    reviews: 87,
    shortDescription: "Himalayan adventure with Gangtok, Pelling, and stunning views of Kanchenjunga. Monasteries and mountain culture.",
    highlights: [
      { id: "1", text: "Kanchenjunga mountain views" },
      { id: "2", text: "Buddhist monasteries and culture" },
      { id: "3", text: "Gangtok city exploration" },
      { id: "4", text: "Pelling scenic beauty" },
      { id: "5", text: "Traditional Sikkimese cuisine" }
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Gangtok",
        description: "Arrive at Bagdogra airport, drive to Gangtok (4 hours). Check-in hotel, evening MG Marg walk.",
        image: "https://pixabay.com/get/gbb8e07690474fb3eccea3b595d32c959f7849472eaf549fb45bff902b470b91f1da2ff65eac147bd1293c20534186e72317eac08141c524c99a541d92010fa8f_1280.jpg"
      },
      {
        day: "Day 2",
        title: "Gangtok Sightseeing",
        description: "Visit Rumtek Monastery, Enchey Monastery, Institute of Tibetology, and Flower Exhibition Centre.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 3",
        title: "Tsomgo Lake & Baba Mandir",
        description: "Day trip to Tsomgo Lake (12,400 ft) and Baba Harbhajan Singh Mandir. Snow activities (seasonal).",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 4",
        title: "Gangtok to Pelling",
        description: "Drive to Pelling (5 hours). En route visit Ravangla Buddha Park. Check-in hotel.",
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 5",
        title: "Pelling Sightseeing",
        description: "Visit Pemayangtse Monastery, Rabdentse Ruins, Khecheopalri Lake (Wishing Lake), and Kanchenjunga Falls.",
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 6",
        title: "Sunrise at Tiger Hill",
        description: "Early morning drive to Tiger Hill for Kanchenjunga sunrise. Return to Gangtok via Namchi.",
        image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 7",
        title: "Departure",
        description: "After breakfast, drive to Bagdogra airport for departure. Shopping at local markets if time permits.",
        image: "https://images.unsplash.com/photo-1541599468348-e96984315921?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      }
    ]
  },
  {
    id: "arunachal",
    title: "Arunachal Adventure",
    duration: "7N/8D",
    price: "₹28,999",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    rating: 5,
    reviews: 76,
    shortDescription: "Discover the Land of Rising Sun. Tawang Monastery, Sela Pass, and pristine Buddhist culture in the Himalayas.",
    highlights: [
      { id: "1", text: "Tawang Monastery - largest in India" },
      { id: "2", text: "Sela Pass at 13,700 feet" },
      { id: "3", text: "War memorial and museums" },
      { id: "4", text: "Buddhist culture immersion" },
      { id: "5", text: "Pristine Himalayan landscapes" }
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Guwahati",
        description: "Arrive at Guwahati airport. Check-in hotel, visit Kamakhya Temple. Evening river cruise on Brahmaputra.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 2",
        title: "Guwahati to Bomdila",
        description: "Drive to Bomdila (8 hours) via Tezpur. Check-in hotel, rest and acclimatization.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 3",
        title: "Bomdila to Tawang",
        description: "Drive to Tawang (6 hours) via Sela Pass (13,700 ft). Visit Sela Lake. Check-in hotel in Tawang.",
        image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 4",
        title: "Tawang Sightseeing",
        description: "Visit Tawang Monastery, War Memorial, Ani Gompa Nunnery, and local markets. Cultural interactions.",
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 5",
        title: "Bumla Pass Excursion",
        description: "Day trip to Bumla Pass (China border), Madhuri Lake, and P.T. Tso Lake. Subject to permits.",
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 6",
        title: "Tawang to Bomdila",
        description: "Return journey to Bomdila. Stop at Dirang valley and hot springs. Overnight in Bomdila.",
        image: "https://images.unsplash.com/photo-1541599468348-e96984315921?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 7",
        title: "Bomdila to Guwahati",
        description: "Drive back to Guwahati (8 hours). Evening shopping at local markets.",
        image: "https://images.unsplash.com/photo-1597318122605-6bd85214c3a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 8",
        title: "Departure",
        description: "Transfer to Guwahati airport for departure. Tour concludes with lifelong memories.",
        image: "https://images.unsplash.com/photo-1604431696980-01d3c0e67319?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      }
    ]
  },
  {
    id: "assam",
    title: "Assam Tea Trails",
    duration: "4N/5D",
    price: "₹15,999",
    image: "https://pixabay.com/get/g4f5f769ff392aa9678d2e1a91a635d483e1f06cfdd4ce74c4b7b9c89bbc8a840435c56af5c3eec669754be666fc835b215f8955844b3ef1517b8eadcac1f407c_1280.jpg",
    rating: 4,
    reviews: 63,
    shortDescription: "Experience tea garden heritage, Majuli Island, and authentic Assamese culture. Perfect for cultural enthusiasts.",
    highlights: [
      { id: "1", text: "World's largest tea gardens" },
      { id: "2", text: "Majuli Island river island culture" },
      { id: "3", text: "Traditional Assamese cuisine" },
      { id: "4", text: "Silk weaving demonstrations" },
      { id: "5", text: "River cruise on Brahmaputra" }
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Guwahati",
        description: "Arrive at Guwahati. Visit Kamakhya Temple, Assam State Museum. Evening Brahmaputra river cruise.",
        image: "https://images.unsplash.com/photo-1604431696980-01d3c0e67319?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 2",
        title: "Jorhat Tea Gardens",
        description: "Drive to Jorhat. Visit tea gardens, learn tea processing, interact with tea pluckers. Tea tasting session.",
        image: "https://pixabay.com/get/g4f5f769ff392aa9678d2e1a91a635d483e1f06cfdd4ce74c4b7b9c89bbc8a840435c56af5c3eec669754be666fc835b215f8955844b3ef1517b8eadcac1f407c_1280.jpg"
      },
      {
        day: "Day 3",
        title: "Majuli Island",
        description: "Ferry to Majuli Island - world's largest river island. Visit Satras (monasteries), mask making, pottery.",
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 4",
        title: "Sivasagar Historical Tour",
        description: "Explore Sivasagar - ancient Ahom capital. Visit Rang Ghar, Talatal Ghar, and Shiva Dol temples.",
        image: "https://images.unsplash.com/photo-1541599468348-e96984315921?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 5",
        title: "Return to Guwahati",
        description: "Drive back to Guwahati. Shopping for Assam silk and tea. Departure from airport.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      }
    ]
  },
  {
    id: "nagaland",
    title: "Nagaland Cultural",
    duration: "5N/6D",
    price: "₹19,999",
    image: "https://pixabay.com/get/g43640d9d6e4923fecad24b60d41b3139379f9b776060e797b9a4fe9c2f777d269668a837d0855ad27a292600822591d0270093a7e471e221b56b3ecbc855c34b_1280.jpg",
    rating: 4,
    reviews: 42,
    shortDescription: "Immerse in Naga heritage, Hornbill Festival, and tribal traditions. A unique cultural experience in the hills.",
    highlights: [
      { id: "1", text: "Hornbill Festival (December)" },
      { id: "2", text: "Traditional Naga villages" },
      { id: "3", text: "Headhunting history museums" },
      { id: "4", text: "Local handicrafts and weaving" },
      { id: "5", text: "Naga cuisine experience" }
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kohima",
        description: "Arrive at Dimapur airport, drive to Kohima (3 hours). Check-in hotel, visit local market.",
        image: "https://pixabay.com/get/g43640d9d6e4923fecad24b60d41b3139379f9b776060e797b9a4fe9c2f777d269668a837d0855ad27a292600822591d0270093a7e471e221b56b3ecbc855c34b_1280.jpg"
      },
      {
        day: "Day 2",
        title: "Kohima Sightseeing",
        description: "Visit War Cemetery, State Museum, Kohima Cathedral. Learn about WWII Battle of Kohima.",
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 3",
        title: "Traditional Villages",
        description: "Visit Khonoma Green Village and Kisama Heritage Village. Interact with local tribes, traditional demonstrations.",
        image: "https://images.unsplash.com/photo-1541599468348-e96984315921?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 4",
        title: "Hornbill Festival (Seasonal)",
        description: "Attend Hornbill Festival at Kisama (Dec 1-10) or visit cultural centers. Traditional dances and food.",
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 5",
        title: "Dimapur Exploration",
        description: "Drive to Dimapur. Visit Kachari Ruins, local markets. Shopping for Naga handicrafts and shawls.",
        image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      },
      {
        day: "Day 6",
        title: "Departure",
        description: "Transfer to Dimapur airport for departure. Farewell with traditional Naga blessings.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
      }
    ]
  }
];

export const getPackageById = (id: string): TourPackage | undefined => {
  return packages.find(pkg => pkg.id === id);
};

export const getFeaturedPackages = (): TourPackage[] => {
  return packages.slice(0, 6);
};
