const schemesData = require('./schemes');

// Pre-seeded Demo Users
const users = [
  {
    id: "usr_citizen_1",
    fullName: "Priya Sharma",
    email: "citizen@jansahayak.in",
    phone: "9876543210",
    password: "password123", // In production use bcrypt
    role: "Citizen",
    age: 21,
    gender: "Female",
    occupation: "Student",
    incomeCategory: "Low",
    socialCategory: "OBC",
    state: "Uttar Pradesh",
    district: "Lucknow",
    familyMembers: 4,
    createdAt: new Date().toISOString()
  },
  {
    id: "usr_officer_1",
    fullName: "Rajesh Kumar (Nodal Officer)",
    email: "officer@jansahayak.in",
    phone: "9876543211",
    password: "password123",
    role: "Officer",
    department: "Public Welfare & Grievance Department",
    district: "Lucknow",
    createdAt: new Date().toISOString()
  },
  {
    id: "usr_admin_1",
    fullName: "System Administrator",
    email: "admin@jansahayak.in",
    phone: "9876543212",
    password: "password123",
    role: "Admin",
    createdAt: new Date().toISOString()
  }
];

// Pre-seeded Grievances
const grievances = [
  {
    id: "GRV-2026-8941",
    userId: "usr_citizen_1",
    citizenName: "Priya Sharma",
    citizenEmail: "citizen@jansahayak.in",
    citizenPhone: "9876543210",
    category: "Scholarship & Education",
    schemeName: "National Scholarship Portal",
    subject: "Post-Matric Scholarship Disbursement Delay",
    description: "Applied for Post-Matric OBC Scholarship in September 2025. Verification completed by college node, but status still shows pending at district treasury level.",
    district: "Lucknow",
    state: "Uttar Pradesh",
    status: "Under Review", // Submitted, Under Review, Resolved, Closed
    officerResponse: "Grievance received. Treasury officer has been notified. Verification under process.",
    officerUpdatedBy: "Rajesh Kumar (Nodal Officer)",
    createdAt: "2026-07-15T10:30:00.000Z",
    updatedAt: "2026-07-20T14:15:00.000Z",
    timeline: [
      { status: "Submitted", note: "Grievance registered successfully", timestamp: "2026-07-15T10:30:00.000Z" },
      { status: "Under Review", note: "Assigned to District Welfare Officer Lucknow", timestamp: "2026-07-20T14:15:00.000Z" }
    ]
  },
  {
    id: "GRV-2026-5120",
    userId: "usr_citizen_1",
    citizenName: "Amit Verma",
    citizenEmail: "amit.verma@example.com",
    citizenPhone: "9123456789",
    category: "Agriculture Support",
    schemeName: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    subject: "Aadhaar Seeding Issue in Bank Account",
    description: "14th installment not credited due to e-KYC mismatch error in DBT portal.",
    district: "Varanasi",
    state: "Uttar Pradesh",
    status: "Resolved",
    officerResponse: "e-KYC biometric verification updated at CSC center. Installment released to bank account.",
    officerUpdatedBy: "Rajesh Kumar (Nodal Officer)",
    createdAt: "2026-06-10T09:15:00.000Z",
    updatedAt: "2026-06-18T16:40:00.000Z",
    timeline: [
      { status: "Submitted", note: "Complaint logged", timestamp: "2026-06-10T09:15:00.000Z" },
      { status: "Under Review", note: "Assigned to Agriculture Nodal Desk", timestamp: "2026-06-12T11:00:00.000Z" },
      { status: "Resolved", note: "Bank account re-linked and status resolved", timestamp: "2026-06-18T16:40:00.000Z" }
    ]
  }
];

module.exports = {
  users,
  schemes: schemesData,
  grievances
};
