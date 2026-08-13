// Database Service for Visitor Contact Queries & Help Requests
// Features automatic 30-Day Auto-Purge retention policy

const QUERY_STORAGE_KEY = 'statue_hindubhushan_user_queries_v1';
const RETENTION_DAYS = 30; // 30-day expiration policy

// Helper to compute expiration date (30 days from creation)
const getExpirationDate = (createdIsoString) => {
  const d = new Date(createdIsoString);
  d.setDate(d.getDate() + RETENTION_DAYS);
  return d.toISOString();
};

// Seed query data for initial state
const initialSeedQueries = [
  {
    queryId: "QRY-2026-901",
    name: "Prof. Mahendra Kulkarni",
    phone: "9822019283",
    email: "mahendra.k@college.edu",
    category: "Educational Tour Booking",
    subject: "Bus Parking & Group Discount for 120 Students",
    message: "We are planning an educational visit for 120 engineering students next Thursday. Kindly confirm if electric shuttle carts and reserved bus parking are available.",
    status: "NEW", // NEW | IN_PROGRESS | RESOLVED
    adminNote: "",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    expiresAt: getExpirationDate(new Date(Date.now() - 3600000 * 5).toISOString())
  },
  {
    queryId: "QRY-2026-902",
    name: "Mrs. Sneha Deshpande",
    phone: "9890123789",
    email: "sneha.d@example.com",
    category: "Accessibility & Wheelchairs",
    subject: "Elevator Access for Elderly Senior Citizens",
    message: "My elderly parents (82 years old) will be visiting this Saturday. Is elevator access available all the way up to the 40ft statue pedestal deck?",
    status: "IN_PROGRESS",
    adminNote: "Staff confirmed complimentary wheelchair & priority elevator escort.",
    createdAt: new Date(Date.now() - 3600000 * 28).toISOString(),
    expiresAt: getExpirationDate(new Date(Date.now() - 3600000 * 28).toISOString())
  },
  {
    queryId: "QRY-2026-903",
    name: "Rohan Varma",
    phone: "9765432109",
    email: "rohan.v@example.com",
    category: "3D Laser Show",
    subject: "Evening Laser Show Timings & Seating Capacity",
    message: "Does the 7:15 PM laser show require separate tickets or is it included in the Royal Combo Pass?",
    status: "RESOLVED",
    adminNote: "Resolved via phone call - Royal Combo Pass includes VIP amphitheatre seating.",
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
    expiresAt: getExpirationDate(new Date(Date.now() - 3600000 * 72).toISOString())
  }
];

// Initialize database & run 30-day auto-purge garbage collector
export const initializeQueryDatabase = () => {
  const existing = localStorage.getItem(QUERY_STORAGE_KEY);
  let queries = [];

  if (!existing) {
    queries = initialSeedQueries;
  } else {
    try {
      queries = JSON.parse(existing);
    } catch (e) {
      queries = initialSeedQueries;
    }
  }

  // AUTOMATIC 30-DAY AUTO-PURGE ROUTINE
  const now = new Date();
  const validQueries = queries.filter((q) => {
    if (!q.expiresAt) return true;
    const expDate = new Date(q.expiresAt);
    return expDate > now; // Retain only queries that have not reached 30 days
  });

  localStorage.setItem(QUERY_STORAGE_KEY, JSON.stringify(validQueries));
  return validQueries;
};

// Get all non-expired user queries
export const getAllUserQueries = () => {
  return initializeQueryDatabase();
};

// Add new user query from Contact Section
export const addUserQuery = (queryData) => {
  const queries = getAllUserQueries();
  const createdIso = new Date().toISOString();
  
  const newQuery = {
    queryId: `QRY-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
    name: queryData.name || "Anonymous Visitor",
    phone: queryData.phone || "N/A",
    email: queryData.email || "N/A",
    category: queryData.category || "General Inquiry",
    subject: queryData.subject || "Visitor Inquiry",
    message: queryData.message || "",
    status: "NEW",
    adminNote: "",
    createdAt: createdIso,
    expiresAt: getExpirationDate(createdIso)
  };

  queries.unshift(newQuery);
  localStorage.setItem(QUERY_STORAGE_KEY, JSON.stringify(queries));
  return newQuery;
};

// Update status or add admin response note
export const updateQueryStatus = (queryId, newStatus, adminNote = "") => {
  const queries = getAllUserQueries();
  const updated = queries.map((q) => {
    if (q.queryId.toLowerCase() === queryId.toLowerCase()) {
      return {
        ...q,
        status: newStatus,
        adminNote: adminNote || q.adminNote
      };
    }
    return q;
  });

  localStorage.setItem(QUERY_STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

// Calculate remaining days for retention countdown badge
export const getRemainingDays = (expiresAt) => {
  if (!expiresAt) return 30;
  const now = new Date();
  const exp = new Date(expiresAt);
  const diffTime = exp - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
};
