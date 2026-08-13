// Centralized Mock Database & Analytics Service for Statue of Hindubhushan Ticket System
// Manages tickets in localStorage and computes analytics for Today, This Week, and This Month.

const STORAGE_KEY = 'statue_hindubhushan_tickets_v2';

// Helper to generate ISO date strings relative to today
const getRelativeDate = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

// Initial seed data with realistic visitor distribution across Today, This Week, and This Month
const initialSeedTickets = [
  // TODAY'S TICKETS
  {
    bookingId: "SBH-2026-9821",
    visitDate: getRelativeDate(0),
    timeSlot: "05:00 PM - 07:00 PM",
    packageName: "Royal Maratha Combo All-Access Pass",
    name: "Rajesh Shinde",
    phone: "9823012345",
    email: "rajesh.shinde@example.com",
    adults: 2,
    children: 1,
    seniors: 0,
    totalPaid: 550,
    status: "CONFIRMED",
    isCheckedIn: false,
    checkInTime: null,
    bookingTimestamp: new Date().toISOString()
  },
  {
    bookingId: "SBH-2026-4412",
    visitDate: getRelativeDate(0),
    timeSlot: "09:00 AM - 11:00 AM",
    packageName: "Standard Monument Entry",
    name: "Priya Kulkarni",
    phone: "9890123456",
    email: "priya.k@example.com",
    adults: 4,
    children: 2,
    seniors: 1,
    totalPaid: 325,
    status: "CHECKED_IN",
    isCheckedIn: true,
    checkInTime: `${getRelativeDate(0)}T09:45:00`,
    bookingTimestamp: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    bookingId: "SBH-2026-7890",
    visitDate: getRelativeDate(0),
    timeSlot: "07:15 PM - 08:30 PM",
    packageName: "3D Laser Show & Sound Spectacle",
    name: "Amitabh Bhosale",
    phone: "9765432109",
    email: "amitabh.b@example.com",
    adults: 3,
    children: 0,
    seniors: 2,
    totalPaid: 500,
    status: "CONFIRMED",
    isCheckedIn: false,
    checkInTime: null,
    bookingTimestamp: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    bookingId: "SBH-2026-1122",
    visitDate: getRelativeDate(0),
    timeSlot: "11:00 AM - 01:00 PM",
    packageName: "Educational School & College Guided Group Tour",
    name: "Prof. Sachin Deshmukh (DY Patil School)",
    phone: "9422011223",
    email: "sachin.d@dypatil.edu",
    adults: 4,
    children: 45, // Students
    seniors: 0,
    totalPaid: 1125,
    status: "CHECKED_IN",
    isCheckedIn: true,
    checkInTime: `${getRelativeDate(0)}T11:15:00`,
    bookingTimestamp: new Date(Date.now() - 3600000 * 6).toISOString()
  },

  // THIS WEEK'S HISTORICAL TICKETS
  {
    bookingId: "SBH-2026-3301",
    visitDate: getRelativeDate(-1),
    timeSlot: "03:00 PM - 05:00 PM",
    packageName: "Royal Maratha Combo All-Access Pass",
    name: "Vikram Patil",
    phone: "9822198765",
    email: "vikram.patil@example.com",
    adults: 5,
    children: 2,
    seniors: 1,
    totalPaid: 1650,
    status: "CHECKED_IN",
    isCheckedIn: true,
    checkInTime: `${getRelativeDate(-1)}T15:20:00`,
    bookingTimestamp: getRelativeDate(-2)
  },
  {
    bookingId: "SBH-2026-3302",
    visitDate: getRelativeDate(-2),
    timeSlot: "09:00 AM - 11:00 AM",
    packageName: "Standard Monument Entry",
    name: "Sunita More",
    phone: "9970123890",
    email: "sunita.m@example.com",
    adults: 3,
    children: 1,
    seniors: 2,
    totalPaid: 300,
    status: "CHECKED_IN",
    isCheckedIn: true,
    checkInTime: `${getRelativeDate(-2)}T09:30:00`,
    bookingTimestamp: getRelativeDate(-3)
  },
  {
    bookingId: "SBH-2026-3303",
    visitDate: getRelativeDate(-3),
    timeSlot: "07:15 PM - 08:30 PM",
    packageName: "3D Laser Show & Sound Spectacle",
    name: "Rahul Jadhav",
    phone: "9881023456",
    email: "rahul.j@example.com",
    adults: 6,
    children: 3,
    seniors: 0,
    totalPaid: 900,
    status: "CHECKED_IN",
    isCheckedIn: true,
    checkInTime: `${getRelativeDate(-3)}T19:05:00`,
    bookingTimestamp: getRelativeDate(-4)
  },
  {
    bookingId: "SBH-2026-3304",
    visitDate: getRelativeDate(-4),
    timeSlot: "11:00 AM - 01:00 PM",
    packageName: "Educational School & College Guided Group Tour",
    name: "Dr. Anjali Pawar (Modern High School)",
    phone: "9158012345",
    email: "anjali.pawar@modernschool.edu",
    adults: 6,
    children: 80,
    seniors: 0,
    totalPaid: 2000,
    status: "CHECKED_IN",
    isCheckedIn: true,
    checkInTime: `${getRelativeDate(-4)}T11:10:00`,
    bookingTimestamp: getRelativeDate(-5)
  },

  // THIS MONTH'S HISTORICAL TICKETS
  {
    bookingId: "SBH-2026-2201",
    visitDate: getRelativeDate(-10),
    timeSlot: "01:00 PM - 03:00 PM",
    packageName: "Royal Maratha Combo All-Access Pass",
    name: "Ganesh Gaikwad",
    phone: "9890987654",
    email: "ganesh.g@example.com",
    adults: 4,
    children: 2,
    seniors: 2,
    totalPaid: 1800,
    status: "CHECKED_IN",
    isCheckedIn: true,
    checkInTime: `${getRelativeDate(-10)}T13:15:00`,
    bookingTimestamp: getRelativeDate(-12)
  },
  {
    bookingId: "SBH-2026-2202",
    visitDate: getRelativeDate(-15),
    timeSlot: "05:00 PM - 07:00 PM",
    packageName: "Standard Monument Entry",
    name: "Mahesh Chavan",
    phone: "9762019283",
    email: "mahesh.c@example.com",
    adults: 10,
    children: 5,
    seniors: 4,
    totalPaid: 875,
    status: "CHECKED_IN",
    isCheckedIn: true,
    checkInTime: `${getRelativeDate(-15)}T17:10:00`,
    bookingTimestamp: getRelativeDate(-16)
  },
  {
    bookingId: "SBH-2026-2203",
    visitDate: getRelativeDate(-20),
    timeSlot: "07:15 PM - 08:30 PM",
    packageName: "3D Laser Show & Sound Spectacle",
    name: "Sanjay Salunkhe",
    phone: "9423987123",
    email: "sanjay.s@example.com",
    adults: 8,
    children: 4,
    seniors: 2,
    totalPaid: 1400,
    status: "CHECKED_IN",
    isCheckedIn: true,
    checkInTime: `${getRelativeDate(-20)}T19:20:00`,
    bookingTimestamp: getRelativeDate(-22)
  }
];

// Initialize localStorage if empty
export const initializeTicketDatabase = () => {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSeedTickets));
    return initialSeedTickets;
  }
  try {
    return JSON.parse(existing);
  } catch (e) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSeedTickets));
    return initialSeedTickets;
  }
};

// Retrieve all tickets
export const getAllTickets = () => {
  return initializeTicketDatabase();
};

// Add a new ticket from Audience Booking Modal
export const addNewTicket = (ticket) => {
  const tickets = getAllTickets();
  const newEntry = {
    ...ticket,
    status: ticket.status || 'CONFIRMED',
    isCheckedIn: false,
    checkInTime: null,
    bookingTimestamp: new Date().toISOString()
  };
  tickets.unshift(newEntry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  return newEntry;
};

// Verify ticket by Booking ID or QR code text
export const verifyTicketCode = (code) => {
  if (!code) return { valid: false, message: "Please enter or scan a valid Ticket Booking ID." };
  const cleanCode = code.trim().toLowerCase();
  const tickets = getAllTickets();
  
  const ticket = tickets.find(
    (t) => t.bookingId.toLowerCase() === cleanCode || (t.phone && t.phone.trim() === cleanCode)
  );

  if (!ticket) {
    return {
      valid: false,
      status: "NOT_FOUND",
      message: `No active ticket found for code "${code}". Please verify the booking ID or phone number.`
    };
  }

  if (ticket.status === 'CANCELLED') {
    return {
      valid: false,
      status: "CANCELLED",
      ticket,
      message: "This ticket has been CANCELLED and refunded. Entry is restricted."
    };
  }

  if (ticket.isCheckedIn) {
    return {
      valid: false,
      status: "ALREADY_USED",
      ticket,
      message: `Ticket already scanned & checked-in at ${ticket.checkInTime ? new Date(ticket.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'gate'}.`
    };
  }

  return {
    valid: true,
    status: "VALID",
    ticket,
    message: "✅ Ticket Verified Successfully! Grant Entry to Visitor."
  };
};

// Toggle Check-in status
export const markTicketCheckedIn = (bookingId) => {
  const tickets = getAllTickets();
  const updated = tickets.map((t) => {
    if (t.bookingId.toLowerCase() === bookingId.toLowerCase()) {
      return {
        ...t,
        isCheckedIn: true,
        status: "CHECKED_IN",
        checkInTime: new Date().toISOString()
      };
    }
    return t;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated.find((t) => t.bookingId.toLowerCase() === bookingId.toLowerCase());
};

// Cancel a ticket
export const cancelTicketById = (bookingId) => {
  const tickets = getAllTickets();
  const updated = tickets.map((t) => {
    if (t.bookingId.toLowerCase() === bookingId.toLowerCase()) {
      return {
        ...t,
        status: "CANCELLED"
      };
    }
    return t;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated.find((t) => t.bookingId.toLowerCase() === bookingId.toLowerCase());
};

// Analytics computation for Today, This Week, and This Month
export const getAnalyticsData = (timeframe = 'today') => {
  const tickets = getAllTickets();
  const todayStr = getRelativeDate(0);

  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay()); // Sunday start

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  // Filter tickets by timeframe
  const filteredTickets = tickets.filter((t) => {
    if (!t.visitDate) return false;
    const vDate = new Date(t.visitDate);

    if (timeframe === 'today') {
      return t.visitDate === todayStr;
    } else if (timeframe === 'week') {
      return vDate >= startOfWeek;
    } else if (timeframe === 'month') {
      return vDate >= startOfMonth;
    }
    return true;
  });

  // Calculate metrics
  let totalVisitors = 0;
  let adultVisitors = 0;
  let childVisitors = 0;
  let seniorVisitors = 0;
  let totalRevenue = 0;
  let checkedInCount = 0;
  let educationalGroupCount = 0;
  let educationalStudentCount = 0;

  const packageCounts = {
    "Standard Monument Entry": 0,
    "Royal Maratha Combo All-Access Pass": 0,
    "3D Laser Show & Sound Spectacle": 0,
    "Educational School & College Guided Group Tour": 0
  };

  const slotCounts = {
    "09:00 AM - 11:00 AM": 0,
    "11:00 AM - 01:00 PM": 0,
    "01:00 PM - 03:00 PM": 0,
    "03:00 PM - 05:00 PM": 0,
    "05:00 PM - 07:00 PM": 0,
    "07:15 PM - 08:30 PM": 0
  };

  filteredTickets.forEach((t) => {
    const totalHeadcount = (t.adults || 0) + (t.children || 0) + (t.seniors || 0);
    totalVisitors += totalHeadcount;
    adultVisitors += t.adults || 0;
    childVisitors += t.children || 0;
    seniorVisitors += t.seniors || 0;

    if (t.status !== 'CANCELLED') {
      totalRevenue += t.totalPaid || 0;
    }

    if (t.isCheckedIn) {
      checkedInCount += totalHeadcount;
    }

    if (t.packageName && t.packageName.includes('Educational')) {
      educationalGroupCount += 1;
      educationalStudentCount += t.children || 0;
    }

    if (t.packageName && packageCounts[t.packageName] !== undefined) {
      packageCounts[t.packageName] += totalHeadcount;
    }

    if (t.timeSlot && slotCounts[t.timeSlot] !== undefined) {
      slotCounts[t.timeSlot] += totalHeadcount;
    }
  });

  return {
    timeframe,
    totalBookings: filteredTickets.length,
    totalVisitors,
    adultVisitors,
    childVisitors,
    seniorVisitors,
    totalRevenue,
    checkedInCount,
    educationalGroupCount,
    educationalStudentCount,
    packageCounts,
    slotCounts,
    recentTickets: filteredTickets
  };
};
