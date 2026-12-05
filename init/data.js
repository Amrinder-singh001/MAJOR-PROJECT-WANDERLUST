const mongoose = require("mongoose");

let sampleListing = [
  {
    title: "Cozy Mountain Cabin",
    description: "A peaceful wooden cabin surrounded by mountains and pine trees.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-1/1600/1000",
      filename: "listingImage1"
    },
    price: 4500,
    location: "Manali",
    country: "India"
  },
  {
    title: "Modern Apartment",
    description: "A stylish apartment with modern furniture and city views.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-2/1600/1000",
      filename: "listingImage2"
    },
    price: 3200,
    location: "Mumbai",
    country: "India"
  },
  {
    title: "Beachside Villa",
    description: "Beautiful villa located close to the beach with a relaxing atmosphere.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-3/1600/1000",
      filename: "listingImage3"
    },
    price: 7800,
    location: "Goa",
    country: "India"
  },
  {
    title: "Luxury City Loft",
    description: "A spacious loft in the heart of the city with premium interiors.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-4/1600/1000",
      filename: "listingImage4"
    },
    price: 6200,
    location: "Delhi",
    country: "India"
  },
  {
    title: "Himalayan Retreat",
    description: "Quiet retreat offering stunning Himalayan mountain views.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-5/1600/1000",
      filename: "listingImage5"
    },
    price: 3900,
    location: "Shimla",
    country: "India"
  },
  {
    title: "Lake View Cottage",
    description: "Charming cottage overlooking a peaceful mountain lake.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-6/1600/1000",
      filename: "listingImage6"
    },
    price: 5100,
    location: "Nainital",
    country: "India"
  },
  {
    title: "Royal Heritage Home",
    description: "Traditional home featuring beautiful heritage architecture.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-7/1600/1000",
      filename: "listingImage7"
    },
    price: 5800,
    location: "Jaipur",
    country: "India"
  },
  {
    title: "Peaceful Forest House",
    description: "A comfortable house surrounded by lush green forests.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-8/1600/1000",
      filename: "listingImage8"
    },
    price: 4200,
    location: "Rishikesh",
    country: "India"
  },
  {
    title: "Seaside Studio",
    description: "Compact studio apartment just minutes away from the sea.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-9/1600/1000",
      filename: "listingImage9"
    },
    price: 3500,
    location: "Pondicherry",
    country: "India"
  },
  {
    title: "Luxury Farmhouse",
    description: "Large farmhouse with open spaces and a peaceful countryside setting.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-10/1600/1000",
      filename: "listingImage10"
    },
    price: 7000,
    location: "Chandigarh",
    country: "India"
  },
  {
    title: "Mountain View Apartment",
    description: "Modern apartment offering panoramic views of the mountains.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-11/1600/1000",
      filename: "listingImage11"
    },
    price: 4700,
    location: "Dharamshala",
    country: "India"
  },
  {
    title: "Coastal Escape",
    description: "Relaxing coastal home perfect for a peaceful holiday.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-12/1600/1000",
      filename: "listingImage12"
    },
    price: 6500,
    location: "Alibaug",
    country: "India"
  },
  {
    title: "Modern Villa",
    description: "Contemporary villa with spacious rooms and beautiful surroundings.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-13/1600/1000",
      filename: "listingImage13"
    },
    price: 8500,
    location: "Lonavala",
    country: "India"
  },
  {
    title: "Old Town House",
    description: "Comfortable house located near the historic old town.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-14/1600/1000",
      filename: "listingImage14"
    },
    price: 3600,
    location: "Amritsar",
    country: "India"
  },
  {
    title: "Green Valley Home",
    description: "Beautiful home surrounded by green valleys and fresh mountain air.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-15/1600/1000",
      filename: "listingImage15"
    },
    price: 4300,
    location: "Mussoorie",
    country: "India"
  },
  {
    title: "Riverside Cottage",
    description: "Cozy cottage located beside a peaceful river.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-16/1600/1000",
      filename: "listingImage16"
    },
    price: 4800,
    location: "Rishikesh",
    country: "India"
  },
  {
    title: "Desert Retreat",
    description: "Traditional stay offering a unique desert experience.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-17/1600/1000",
      filename: "listingImage17"
    },
    price: 4100,
    location: "Jaisalmer",
    country: "India"
  },
  {
    title: "Garden Villa",
    description: "Spacious villa with a beautiful private garden.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-18/1600/1000",
      filename: "listingImage18"
    },
    price: 5900,
    location: "Bangalore",
    country: "India"
  },
  {
    title: "Urban Comfort Stay",
    description: "Comfortable apartment located close to major city attractions.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-19/1600/1000",
      filename: "listingImage19"
    },
    price: 3300,
    location: "Pune",
    country: "India"
  },
  {
    title: "Hilltop Cottage",
    description: "A quiet cottage located on a scenic hilltop.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-20/1600/1000",
      filename: "listingImage20"
    },
    price: 4600,
    location: "Kasauli",
    country: "India"
  },
  {
    title: "Parisian Apartment",
    description: "Elegant apartment with classic interiors in a charming neighborhood.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-21/1600/1000",
      filename: "listingImage21"
    },
    price: 9500,
    location: "Paris",
    country: "France"
  },
  {
    title: "Santorini White House",
    description: "Beautiful whitewashed home overlooking the Aegean Sea.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-22/1600/1000",
      filename: "listingImage22"
    },
    price: 12000,
    location: "Santorini",
    country: "Greece"
  },
  {
    title: "Swiss Mountain Chalet",
    description: "Traditional chalet surrounded by spectacular Alpine scenery.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-23/1600/1000",
      filename: "listingImage23"
    },
    price: 11000,
    location: "Zermatt",
    country: "Switzerland"
  },
  {
    title: "Bali Tropical Villa",
    description: "Tropical villa surrounded by greenery and peaceful gardens.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-24/1600/1000",
      filename: "listingImage24"
    },
    price: 7200,
    location: "Bali",
    country: "Indonesia"
  },
  {
    title: "Tokyo Modern Studio",
    description: "Compact modern studio in a convenient Tokyo neighborhood.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-25/1600/1000",
      filename: "listingImage25"
    },
    price: 8500,
    location: "Tokyo",
    country: "Japan"
  },
  {
    title: "New York City Loft",
    description: "Stylish loft apartment with amazing city atmosphere.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-26/1600/1000",
      filename: "listingImage26"
    },
    price: 13000,
    location: "New York",
    country: "United States"
  },
  {
    title: "London Townhouse",
    description: "Classic townhouse located close to London's famous attractions.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-27/1600/1000",
      filename: "listingImage27"
    },
    price: 11500,
    location: "London",
    country: "United Kingdom"
  },
  {
    title: "Dubai Luxury Apartment",
    description: "Luxury apartment with modern interiors and skyline views.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-28/1600/1000",
      filename: "listingImage28"
    },
    price: 14000,
    location: "Dubai",
    country: "United Arab Emirates"
  },
  {
    title: "Amalfi Coast Villa",
    description: "Scenic villa overlooking the beautiful Mediterranean coastline.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-29/1600/1000",
      filename: "listingImage29"
    },
    price: 15500,
    location: "Amalfi",
    country: "Italy"
  },
  {
    title: "Icelandic Cabin",
    description: "Warm wooden cabin surrounded by dramatic Icelandic landscapes.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-30/1600/1000",
      filename: "listingImage30"
    },
    price: 9000,
    location: "Reykjavik",
    country: "Iceland"
  },
  {
    title: "Canadian Lake House",
    description: "Peaceful lake house surrounded by forests and nature.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-31/1600/1000",
      filename: "listingImage31"
    },
    price: 8000,
    location: "Toronto",
    country: "Canada"
  },
  {
    title: "Australian Beach House",
    description: "Bright beach house located near the Australian coast.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-32/1600/1000",
      filename: "listingImage32"
    },
    price: 10500,
    location: "Sydney",
    country: "Australia"
  },
  {
    title: "Moroccan Courtyard Home",
    description: "Traditional Moroccan home with a beautiful central courtyard.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-33/1600/1000",
      filename: "listingImage33"
    },
    price: 6500,
    location: "Marrakech",
    country: "Morocco"
  },
  {
    title: "Lisbon Riverside Apartment",
    description: "Bright apartment with easy access to the river and city center.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-34/1600/1000",
      filename: "listingImage34"
    },
    price: 7000,
    location: "Lisbon",
    country: "Portugal"
  },
  {
    title: "Greek Island Retreat",
    description: "Peaceful island home with sea views and traditional architecture.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-35/1600/1000",
      filename: "listingImage35"
    },
    price: 8800,
    location: "Mykonos",
    country: "Greece"
  },
  {
    title: "New Zealand Mountain Home",
    description: "Modern home surrounded by spectacular mountain scenery.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-36/1600/1000",
      filename: "listingImage36"
    },
    price: 9200,
    location: "Queenstown",
    country: "New Zealand"
  },
  {
    title: "California Beach Villa",
    description: "Modern villa near the beach with spacious living areas.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-37/1600/1000",
      filename: "listingImage37"
    },
    price: 12500,
    location: "Malibu",
    country: "United States"
  },
  {
    title: "Amsterdam Canal Home",
    description: "Charming home located beside a beautiful Amsterdam canal.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-38/1600/1000",
      filename: "listingImage38"
    },
    price: 9800,
    location: "Amsterdam",
    country: "Netherlands"
  },
  {
    title: "Vienna Classic Apartment",
    description: "Elegant apartment featuring classic European architecture.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-39/1600/1000",
      filename: "listingImage39"
    },
    price: 7600,
    location: "Vienna",
    country: "Austria"
  },
  {
    title: "Prague Old Town Stay",
    description: "Comfortable stay in the historic heart of Prague.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-40/1600/1000",
      filename: "listingImage40"
    },
    price: 6900,
    location: "Prague",
    country: "Czech Republic"
  },
  {
    title: "Kerala Backwater Villa",
    description: "Relaxing villa surrounded by Kerala's famous backwaters.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-41/1600/1000",
      filename: "listingImage41"
    },
    price: 5400,
    location: "Alappuzha",
    country: "India"
  },
  {
    title: "Udaipur Lake Palace Stay",
    description: "Elegant stay inspired by the royal architecture of Rajasthan.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-42/1600/1000",
      filename: "listingImage42"
    },
    price: 6800,
    location: "Udaipur",
    country: "India"
  },
  {
    title: "Varanasi Riverside Home",
    description: "Traditional home close to the famous Ganges riverfront.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-43/1600/1000",
      filename: "listingImage43"
    },
    price: 2800,
    location: "Varanasi",
    country: "India"
  },
  {
    title: "Sikkim Mountain Lodge",
    description: "Quiet mountain lodge offering beautiful Himalayan views.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-44/1600/1000",
      filename: "listingImage44"
    },
    price: 3700,
    location: "Gangtok",
    country: "India"
  },
  {
    title: "Coorg Coffee Estate",
    description: "Peaceful estate stay surrounded by coffee plantations.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-45/1600/1000",
      filename: "listingImage45"
    },
    price: 4500,
    location: "Coorg",
    country: "India"
  },
  {
    title: "Ooty Garden Cottage",
    description: "Small cottage surrounded by beautiful gardens and hills.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-46/1600/1000",
      filename: "listingImage46"
    },
    price: 3400,
    location: "Ooty",
    country: "India"
  },
  {
    title: "Munnar Tea Estate Home",
    description: "Scenic home overlooking green tea plantations.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-47/1600/1000",
      filename: "listingImage47"
    },
    price: 4300,
    location: "Munnar",
    country: "India"
  },
  {
    title: "Kashmir Valley Cottage",
    description: "Traditional cottage surrounded by beautiful Kashmir landscapes.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-48/1600/1000",
      filename: "listingImage48"
    },
    price: 5000,
    location: "Srinagar",
    country: "India"
  },
  {
    title: "Leh Mountain Homestay",
    description: "Simple and comfortable homestay in the Himalayan region.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-49/1600/1000",
      filename: "listingImage49"
    },
    price: 3000,
    location: "Leh",
    country: "India"
  },
  {
    title: "Cape Town Ocean Apartment",
    description: "Modern apartment with beautiful coastal views.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-50/1600/1000",
      filename: "listingImage50"
    },
    price: 7800,
    location: "Cape Town",
    country: "South Africa"
  },
  {
    title: "Safari Lodge",
    description: "Unique lodge surrounded by natural landscapes and wildlife areas.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-51/1600/1000",
      filename: "listingImage51"
    },
    price: 8900,
    location: "Nairobi",
    country: "Kenya"
  },
  {
    title: "Egyptian Desert Villa",
    description: "Traditional-style villa offering a peaceful desert experience.",
    image: {
      url: "https://picsum.photos/seed/wanderlust-listing-52/1600/1000",
      filename: "listingImage52"
    },
    price: 5700,
    location: "Cairo",
    country: "Egypt"
  }
];

module.exports = { data: sampleListing };