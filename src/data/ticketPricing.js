export const ticketPackages = [
  {
    id: "standard-pass",
    name: "Standard Monument & Park Entry",
    badge: "Popular",
    description: "Access to Statue Ground, 40-ft Pedestal Viewing Deck, Shambhu Srishti Museum & Fort Replicas.",
    prices: {
      adult: 50,
      child: 25,
      senior: 30,
      student: 20,
      foreigner: 250
    },
    included: [
      "Statue Ground & Pedestal Deck Access",
      "Shambhu Srishti Heritage Museum Entry",
      "Mavla Smarak & Hambirrao Mohite Gallery",
      "Fort Replicas & Landscaped Botanical Gardens"
    ]
  },
  {
    id: "vip-express-pass",
    name: "VIP Express Viewpoint & Elevator Pass",
    badge: "Fast Track",
    description: "Priority express elevator access to the 40-ft viewing deck + Free audio guide app download.",
    prices: {
      adult: 150,
      child: 75,
      senior: 100,
      student: 75,
      foreigner: 400
    },
    included: [
      "Everything in Standard Entry Pass",
      "Express Queueing for Pedestal Glass Elevators",
      "Complimentary Audio Guide Access (Marathi/Hindi/English)",
      "Reserved Souvenir Shop Voucher (10% Off)"
    ]
  },
  {
    id: "royal-combo-pass",
    name: "Royal Maratha Combo All-Access Pass",
    badge: "Best Value",
    description: "Includes Entry + Pedestal Viewpoint + 3D Holographic VR Show + Evening 3D Laser Light Show.",
    prices: {
      adult: 220,
      child: 110,
      senior: 150,
      student: 110,
      foreigner: 550
    },
    included: [
      "Full Monument, Museum & Pedestal Deck Entry",
      "3D Holographic & VR Maratha History Show",
      "Guaranteed Seated Pass for Evening Laser Light Show",
      "Express Parking & Electric Transit Golf Cart Shuttle"
    ]
  }
];

export const timeSlots = [
  { id: "slot-1", label: "09:00 AM - 11:00 AM", period: "Morning", totalCapacity: 300, booked: 112 },
  { id: "slot-2", label: "11:00 AM - 01:00 PM", period: "Morning", totalCapacity: 350, booked: 284 },
  { id: "slot-3", label: "01:00 PM - 03:00 PM", period: "Afternoon", totalCapacity: 350, booked: 195 },
  { id: "slot-4", label: "03:00 PM - 05:00 PM", period: "Afternoon", totalCapacity: 400, booked: 341 },
  { id: "slot-5", label: "05:00 PM - 07:00 PM", period: "Evening", totalCapacity: 450, booked: 420 },
  { id: "slot-6", label: "07:00 PM - 09:00 PM", period: "Evening (Laser Show Special)", totalCapacity: 500, booked: 310 }
];

export const addOnServices = [
  { id: "addon-laser", name: "Reserved Evening Laser Show Seat", price: 50, desc: "Dedicated front-row seat at the 7:15 PM or 8:15 PM Laser Mapping show" },
  { id: "addon-vr", name: "3D VR Battlefield Experience", price: 60, desc: "25-minute 4D motion VR helmet experience of Sambhaji Maharaj battles" },
  { id: "addon-golfcart", name: "Electric Shuttle Golf Cart Pass", price: 30, desc: "Hop-on hop-off electric golf cart transportation inside 45-acre complex" },
  { id: "addon-audioguide", name: "Smart Audio Guide Headset", price: 40, desc: "Multi-language handheld audio guide covering all 12 museum galleries" }
];

export const promoCoupons = {
  "SHAMBHU10": { discountPercent: 10, description: "10% Welcome Discount on all online bookings" },
  "MAHARASHTRA20": { discountPercent: 20, description: "20% State Cultural Heritage Special" },
  "STUDENT50": { discountPercent: 15, description: "Extra 15% Off for Student Groups" }
};
