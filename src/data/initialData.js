// Self-contained SVG Data URIs ensuring 100% image reliability across all browsers & environments
const SVG_ICONS = {
  health: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='600' height='400' fill='%230F4C81'/><rect x='270' y='120' width='60' height='160' rx='10' fill='%23E63946'/><rect x='220' y='170' width='160' height='60' rx='10' fill='%23E63946'/><path d='M300 90 C280 60 230 90 300 150 C370 90 320 60 300 90 Z' fill='%23FDB515'/><text x='300' y='330' font-family='Arial, sans-serif' font-weight='900' font-size='24' fill='%23FFFFFF' text-anchor='middle'>Health Care Aid</text></svg>",
  
  education: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='600' height='400' fill='%23111827'/><polygon points='300,90 480,180 300,270 120,180' fill='%23FDB515'/><rect x='280' y='270' width='40' height='60' fill='%23E63946'/><text x='300' y='360' font-family='Arial, sans-serif' font-weight='900' font-size='24' fill='%23FFFFFF' text-anchor='middle'>Education & Scholarships</text></svg>",

  flood: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='600' height='400' fill='%230284C7'/><path d='M0 250 Q150 200 300 250 T600 250 L600 400 L0 400 Z' fill='%230369A1'/><polygon points='300,100 420,200 180,200' fill='%23E63946'/><text x='300' y='340' font-family='Arial, sans-serif' font-weight='900' font-size='24' fill='%23FFFFFF' text-anchor='middle'>Flood & Disaster Relief</text></svg>",

  food: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='600' height='400' fill='%23D97706'/><circle cx='300' cy='200' r='110' fill='%23FFFFFF'/><circle cx='300' cy='200' r='90' fill='%23E63946'/><path d='M300 140 C280 110 230 140 300 200 C370 140 320 110 300 140 Z' fill='%23FDB515'/><text x='300' y='360' font-family='Arial, sans-serif' font-weight='900' font-size='24' fill='%23FFFFFF' text-anchor='middle'>Food Distribution</text></svg>",

  elder: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='600' height='400' fill='%234C1D95'/><circle cx='240' cy='160' r='50' fill='%23FDB515'/><circle cx='360' cy='160' r='50' fill='%23E63946'/><path d='M300 130 C270 90 200 130 300 220 C400 130 330 90 300 130 Z' fill='%23FFFFFF'/><text x='300' y='340' font-family='Arial, sans-serif' font-weight='900' font-size='24' fill='%23FFFFFF' text-anchor='middle'>Elder Care Support</text></svg>",

  avatar1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' rx='100' fill='%23E63946'/><circle cx='100' cy='80' r='35' fill='%23FFFFFF'/><path d='M40 170 C40 120 160 120 160 170 Z' fill='%23FDB515'/><text x='100' y='185' font-family='Arial, sans-serif' font-weight='bold' font-size='16' fill='%23111827' text-anchor='middle'>AV</text></svg>",
  avatar2: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' rx='100' fill='%230F4C81'/><circle cx='100' cy='80' r='35' fill='%23FDB515'/><path d='M40 170 C40 120 160 120 160 170 Z' fill='%23FFFFFF'/><text x='100' y='185' font-family='Arial, sans-serif' font-weight='bold' font-size='16' fill='%23111827' text-anchor='middle'>LP</text></svg>",
  avatar3: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' rx='100' fill='%2310B981'/><circle cx='100' cy='80' r='35' fill='%23FFFFFF'/><path d='M40 170 C40 120 160 120 160 170 Z' fill='%23E63946'/><text x='100' y='185' font-family='Arial, sans-serif' font-weight='bold' font-size='16' fill='%23FFFFFF' text-anchor='middle'>KS</text></svg>",
  avatar4: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' rx='100' fill='%238B5CF6'/><circle cx='100' cy='80' r='35' fill='%23FDB515'/><path d='M40 170 C40 120 160 120 160 170 Z' fill='%230F4C81'/><text x='100' y='185' font-family='Arial, sans-serif' font-weight='bold' font-size='16' fill='%23FFFFFF' text-anchor='middle'>MR</text></svg>"
};

export const initialCategories = [
  {
    id: "ASU - 0001",
    name: "Health Care",
    description: "Financial & medical aid for critical surgeries, treatments, and hospital equipment.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    displayCategory: 1,
    status: "Active",
    itemCount: 14
  },
  {
    id: "ASU - 0002",
    name: "Education",
    description: "School fee sponsorships, books, uniforms, and higher education assistance for underprivileged students.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    displayCategory: 2,
    status: "Active",
    itemCount: 22
  },
  {
    id: "ASU - 0003",
    name: "Flood Relief",
    description: "Emergency shelter, dry rations, and rehabilitation support during natural disasters.",
    image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80",
    displayCategory: 3,
    status: "Active",
    itemCount: 8
  },
  {
    id: "ASU - 0004",
    name: "Food Distribution",
    description: "Daily meal drives, community kitchens, and nutrition kits for daily wage workers and homeless.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    displayCategory: 4,
    status: "Active",
    itemCount: 31
  },
  {
    id: "ASU - 0005",
    name: "Elder Care",
    description: "Medicines, monthly pension support, and shelter provisions for senior citizens without support.",
    image: "https://images.unsplash.com/photo-1581579438747-1dc8d1e05842?auto=format&fit=crop&w=800&q=80",
    displayCategory: 5,
    status: "Active",
    itemCount: 11
  }
];

export const initialCampaigns = [
  {
    id: "CMP-101",
    banner: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    name: "Warm Meals for Every Soul 2026",
    category: "Food Distribution",
    eventName: "Mega Annadhanam Drive",
    organizer: "Anbu Suzh Ulagu Trust",
    contactPerson: "Ramesh Kumar ",
    contactNumber: "+91 98401 23456",
    location: "Koyambedu, Chennai",
    mapLink: "https://maps.google.com/?q=Koyambedu+Chennai",
    startDate: "01-08-2026",
    endDate: "15-08-2026",
    startDateTime: "09:00",
    endDateTime: "08:00",
    description: "A 15-day continuous food distribution drive serving over 10,000 hot nutritious meals to daily wage workers, homeless, and street children across Chennai metro stations.\n\nOur team of volunteers works round-the-clock preparing freshly cooked meals, packaging them hygienically, and dispatching mobile distribution vans to underserved areas.\n\nEach meal kit contains Sambar Rice, Curd Rice, Poriyal, Water Bottle, and Chikki snacks. Together, we ensure no one sleeps hungry in our city.",
    status: "Active",
    isPublished: true,
    gallery: [
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80"
    ],
    volunteers: [
      { sNo: 1, name: "Arun Kumar", phone: "+91 98401 12345", date: "2026-07-25", status: "Approved" },
      { sNo: 2, name: "Priya Dharshini", phone: "+91 97100 88776", date: "2026-07-26", status: "Approved" },
      { sNo: 3, name: "Karthik Subramanian", phone: "+91 93821 54321", date: "2026-07-27", status: "Pending" },
      { sNo: 4, name: "Meena Rajendran", phone: "+91 91760 33221", date: "2026-07-28", status: "Approved" }
    ],
    participants: [
      { sNo: 1, name: "Selvamani M.", phone: "+91 98765 11223", date: "2026-08-01", status: "Attended" },
      { sNo: 2, name: "Mariammal P.", phone: "+91 98400 44332", date: "2026-08-02", status: "Attended" },
      { sNo: 3, name: "Ganesan R.", phone: "+91 97111 22334", date: "2026-08-03", status: "Registered" },
      { sNo: 4, name: "Devi K.", phone: "+91 91234 88990", date: "2026-08-04", status: "Attended" },
      { sNo: 5, name: "Murugesh S.", phone: "+91 94455 66778", date: "2026-08-05", status: "Registered" }
    ]
  },
  {
    id: "CMP-102",
    banner: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    name: "Kalvi Deepam School Kit Drive",
    category: "Education",
    eventName: "Back to School Kit Distribution",
    organizer: "Vidya Kalvi Foundation",
    contactPerson: "Dr. Senthil Nathan",
    contactNumber: "+91 97100 88776",
    location: "Madurai North",
    mapLink: "https://maps.google.com/?q=Madurai+North",
    startDate: "2026-08-10",
    endDate: "2026-09-05",
    startDateTime: "2026-08-10T10:00",
    endDateTime: "2026-09-05T17:00",
    description: "Providing 2,000 rural government school children with school bags, notebooks, stationery, shoes, and water bottles for the academic year.\n\nEmpowering underprivileged children to continue their primary education without financial barrier.",
    status: "Upcoming",
    isPublished: true,
    gallery: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
    ],
    volunteers: [
      { sNo: 1, name: "Suresh Babu", phone: "+91 94432 11099", date: "2026-07-20", status: "Approved" },
      { sNo: 2, name: "Anita Ramesh", phone: "+91 98456 78901", date: "2026-07-22", status: "Pending" },
      { sNo: 3, name: "Venkatesh K.", phone: "+91 91234 56789", date: "2026-07-24", status: "Approved" }
    ],
    participants: [
      { sNo: 1, name: "Kavitha Viswanathan", phone: "+91 98410 99887", date: "2026-08-10", status: "Registered" },
      { sNo: 2, name: "Deepak Raj", phone: "+91 97100 55443", date: "2026-08-11", status: "Registered" },
      { sNo: 3, name: "Shanthi Mohan", phone: "+91 93821 22110", date: "2026-08-12", status: "Attended" }
    ]
  },
  {
    id: "CMP-103",
    banner: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    name: "Free Cardiac Health Camp",
    category: "Health Care",
    eventName: "Heart Health Awareness & Screening",
    organizer: "Apollo Community Health",
    contactPerson: "Dr. Ramanathan M.",
    contactNumber: "+91 93821 54321",
    location: "Coimbatore South",
    mapLink: "https://maps.google.com/?q=Coimbatore+South",
    startDate: "2026-07-01",
    endDate: "2026-07-20",
    startDateTime: "2026-07-01T08:30",
    endDateTime: "2026-07-20T16:30",
    description: "Specialist cardiologists conducted free ECG, Echo, blood pressure and sugar tests for over 1,200 rural elders with free medication distribution.",
    status: "Completed",
    isPublished: true,
    gallery: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
    ],
    volunteers: [
      { sNo: 1, name: "Dr. Anand Raj", phone: "+91 98410 99887", date: "2026-07-02", status: "Approved" },
      { sNo: 2, name: "Kavitha S.", phone: "+91 94440 12345", date: "2026-07-05", status: "Approved" },
      { sNo: 3, name: "Saravanan V.", phone: "+91 96555 43210", date: "2026-07-10", status: "Approved" }
    ],
    participants: [
      { sNo: 1, name: "Ramanathan M.", phone: "+91 98402 33445", date: "2026-07-01", status: "Attended" },
      { sNo: 2, name: "Kamatchi Ammal", phone: "+91 94433 22110", date: "2026-07-03", status: "Attended" },
      { sNo: 3, name: "Subbiah P.", phone: "+91 91766 55443", date: "2026-07-06", status: "Attended" }
    ]
  },
  {
    id: "CMP-104",
    banner: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=80",
    name: "Cuddalore Flood Recovery Taskforce",
    category: "Flood Relief",
    eventName: "Monsoon Preparedness & Relief",
    organizer: "Tamil Nadu Disaster Relief Wing",
    contactPerson: "K. Murugan",
    contactNumber: "+91 94432 11099",
    location: "Cuddalore Coastal Belt",
    mapLink: "https://maps.google.com/?q=Cuddalore",
    startDate: "2026-06-01",
    endDate: "2026-06-30",
    startDateTime: "2026-06-01T07:00",
    endDateTime: "2026-06-30T19:00",
    description: "Rehabilitation and emergency kit assembly for flood prone coastal communities.",
    status: "Completed",
    isPublished: false,
    gallery: [
      "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80"
    ],
    volunteers: [
      { sNo: 1, name: "Murugan K.", phone: "+91 94432 11099", date: "2026-06-05", status: "Approved" },
      { sNo: 2, name: "Dinesh Kumar", phone: "+91 96555 43210", date: "2026-06-12", status: "Approved" }
    ],
    participants: [
      { sNo: 1, name: "Kathirvel N.", phone: "+91 98400 99001", date: "2026-06-02", status: "Attended" },
      { sNo: 2, name: "Anjalai T.", phone: "+91 97100 88112", date: "2026-06-04", status: "Attended" }
    ]
  },
  {
    id: "CMP-105",
    banner: "https://images.unsplash.com/photo-1581579438747-1dc8d1e05842?auto=format&fit=crop&w=1200&q=80",
    name: "Golden Years Wellness & Medical Drive",
    category: "Elder Care",
    eventName: "Senior Citizens Health & Vision Camp",
    organizer: "Anbu Senior Care",
    contactPerson: "Sister Mary V.",
    contactNumber: "+91 91234 56789",
    location: "Tirunelveli Central",
    mapLink: "https://maps.google.com/?q=Tirunelveli",
    startDate: "2026-08-15",
    endDate: "2026-08-30",
    startDateTime: "2026-08-15T09:00",
    endDateTime: "2026-08-30T17:00",
    description: "Free eye checkups, cataract surgeries, hearing aids, and nutrition support for 500+ senior citizens.",
    status: "Active",
    isPublished: true,
    gallery: [
      "https://images.unsplash.com/photo-1581579438747-1dc8d1e05842?auto=format&fit=crop&w=800&q=80"
    ],
    volunteers: [
      { sNo: 1, name: "Sister Mary V.", phone: "+91 91234 56789", date: "2026-07-15", status: "Approved" },
      { sNo: 2, name: "Lakshmi Priya", phone: "+91 94440 12345", date: "2026-07-18", status: "Approved" },
      { sNo: 3, name: "Ramesh Kannan", phone: "+91 98402 11223", date: "2026-07-21", status: "Pending" }
    ],
    participants: [
      { sNo: 1, name: "Velusamy K.", phone: "+91 98411 77665", date: "2026-08-15", status: "Attended" },
      { sNo: 2, name: "Sundari M.", phone: "+91 94422 33445", date: "2026-08-16", status: "Registered" },
      { sNo: 3, name: "Perumal R.", phone: "+91 91755 44332", date: "2026-08-17", status: "Attended" }
    ]
  }
];

export const initialProjects = [
  {
    id: "PRJ-501",
    coverImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    name: "Urgent Open Heart Surgery for Master Kavin",
    beneficiaryName: "Kavin (Age 6)",
    category: "Health Care",
    donationType: "One-Time",
    donationTypeLabel: "⚡ 1-Time Emergency Help",
    location: "Apollo Children's Hospital, Chennai",
    description: "Little Kavin has been diagnosed with Ventricular Septal Defect. He urgently requires open heart corrective surgery to survive.",
    goalAmount: 350000,
    raisedAmount: 285000,
    remainingAmount: 65000,
    progressPercentage: 81,
    startDate: "2026-07-01",
    endDate: "2026-08-15",
    status: "Active",
    beneficiaryInfo: {
      fatherName: "Murugan (Auto Driver)",
      contact: "+91 98765 43210",
      address: "No. 45, Gandhi Nagar, Villupuram, TN",
      doctorName: "Dr. K. R. Raman, Pediatric Cardiologist"
    },
    updates: [
      { date: "2026-07-15", title: "Hospital Admission Completed", note: "Kavin admitted to ICU pre-surgery ward. Tests undergoing." },
      { date: "2026-07-05", title: "Fund Drive Reached 50%", note: "Over 120 donors contributed within 5 days!" }
    ],
    attachedDocuments: [
      { name: "Medical_Diagnosis_Report_Apollo.pdf", size: "2.4 MB", date: "2026-07-01", status: "Verified" },
      { name: "Income_Certificate_Tehsildar.pdf", size: "1.1 MB", date: "2026-07-01", status: "Verified" },
      { name: "Aadhaar_Verification_Card.pdf", size: "850 KB", date: "2026-07-01", status: "Verified" }
    ],
    gallery: ["https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"]
  },
  {
    id: "PRJ-502",
    coverImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    name: "Engineering Degree Fee Support for Priyanka",
    beneficiaryName: "Priyanka S. (1st Yr B.E)",
    category: "Education",
    donationType: "One-Time",
    donationTypeLabel: "⚡ 1-Time Academic Support",
    location: "Government College of Engineering, Salem",
    description: "Priyanka scored 96% in 12th standard. Her father is a weaver earning minimal wage. Help fund her college tuition and hostel fees.",
    goalAmount: 85000,
    raisedAmount: 85000,
    remainingAmount: 0,
    progressPercentage: 100,
    startDate: "2026-06-15",
    endDate: "2026-07-20",
    status: "Completed",
    beneficiaryInfo: {
      fatherName: "Senthil Kumar (Handloom Weaver)",
      contact: "+91 94432 11099",
      address: "Street 3, Weavers Colony, Salem",
      doctorName: "N/A"
    },
    updates: [
      { date: "2026-07-20", title: "College Fee Paid", note: "Fee demand draft submitted directly to college registrar." }
    ],
    attachedDocuments: [
      { name: "HSC_12th_MarkSheet_Statement.pdf", size: "1.8 MB", date: "2026-06-15", status: "Verified" },
      { name: "College_Admission_Allotment.pdf", size: "920 KB", date: "2026-06-15", status: "Verified" }
    ],
    gallery: ["https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"]
  },
  {
    id: "PRJ-503",
    coverImage: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    name: "Community Rice Bank & Grocery Kits for 200 Families",
    beneficiaryName: "200 Tribal Families in Jawadhu Hills",
    category: "Food Distribution",
    donationType: "Monthly Helping",
    donationTypeLabel: "🔄 Monthly Helping Donation",
    monthlyTarget: 50000,
    monthlyRaised: 38000,
    monthlySponsorsCount: 32,
    suggestedMonthlyTiers: [250, 500, 1000, 2500],
    location: "Jawadhu Hills, Tiruvannamalai",
    description: "Providing continuous monthly ration packets (Rice, Dal, Oil, Spices) to remote indigenous settlements lacking access to shops.",
    goalAmount: 160000,
    raisedAmount: 110000,
    remainingAmount: 50000,
    progressPercentage: 68,
    startDate: "2026-07-10",
    endDate: "2026-08-30",
    status: "Active",
    beneficiaryInfo: {
      fatherName: "Community Panchayat Head",
      contact: "+91 97890 12345",
      address: "Jamunamarathur, Jawadhu Hills",
      doctorName: "N/A"
    },
    updates: [
      { date: "2026-07-18", title: "First Batch Distributed", note: "70 families received dry ration packs." }
    ],
    attachedDocuments: [
      { name: "Village_Panchayat_Resolution_Letter.pdf", size: "1.4 MB", date: "2026-07-10", status: "Verified" }
    ],
    gallery: ["https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"]
  },
  {
    id: "PRJ-504",
    coverImage: "https://images.unsplash.com/photo-1581579438747-1dc8d1e05842?auto=format&fit=crop&w=1200&q=80",
    name: "Monthly Dialysis & Medicine Kit for Elders",
    beneficiaryName: "15 Destitute Senior Citizens",
    category: "Elder Care",
    donationType: "Monthly Helping",
    donationTypeLabel: "🔄 Monthly Helping Donation",
    monthlyTarget: 40000,
    monthlyRaised: 28000,
    monthlySponsorsCount: 24,
    suggestedMonthlyTiers: [500, 1000, 2000, 5000],
    location: "Anbu Senior Home, Trichy",
    description: "Sponsoring monthly hemodialysis sessions, insulin, and hypertension medications for elder home residents every 1st of the month.",
    goalAmount: 120000,
    raisedAmount: 45000,
    remainingAmount: 75000,
    progressPercentage: 37,
    startDate: "2026-07-05",
    endDate: "2026-09-01",
    status: "Active",
    beneficiaryInfo: {
      fatherName: "Managing Trustee, Anbu Care",
      contact: "+91 91234 56789",
      address: "Woraiyur, Trichy",
      doctorName: "Dr. Selvam, Nephrologist"
    },
    updates: [],
    attachedDocuments: [
      { name: "Senior_Care_Home_Reg_Certificate.pdf", size: "2.1 MB", date: "2026-07-05", status: "Verified" }
    ],
    gallery: ["https://images.unsplash.com/photo-1581579438747-1dc8d1e05842?auto=format&fit=crop&w=800&q=80"]
  },
  {
    id: "PRJ-505",
    coverImage: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1200&q=80",
    name: "Clean Drinking Water & RO Unit Installation",
    beneficiaryName: "Primary School Students & Villagers",
    category: "Health Care",
    donationType: "One-Time",
    donationTypeLabel: "⚡ 1-Time Clean Water Drive",
    location: "Kanchipuram Rural District",
    description: "Installing commercial grade RO water purifiers in 3 government schools to prevent waterborne diseases.",
    goalAmount: 95000,
    raisedAmount: 76000,
    remainingAmount: 19000,
    progressPercentage: 80,
    startDate: "2026-07-12",
    endDate: "2026-08-25",
    status: "Active",
    beneficiaryInfo: {
      fatherName: "Headmaster, Govt Primary School",
      contact: "+91 98456 78901",
      address: "Walajabad, Kanchipuram",
      doctorName: "N/A"
    },
    updates: [],
    attachedDocuments: [
      { name: "Water_Quality_Lab_Analysis.pdf", size: "1.6 MB", date: "2026-07-12", status: "Verified" }
    ],
    gallery: [SVG_ICONS.health]
  }
];


export const initialRequests = [
  {
    id: "REQ-901",
    applicantName: "Kavitha R.",
    mobileNumber: "+91 98401 23456",
    category: "Health Care",
    requestTitle: "Chemotherapy Support for Breast Cancer Treatment",
    description: "My mother is undergoing 6 cycles of chemo at Adyar Cancer Institute. We have exhausted savings for tests and need assistance for drug bills.",
    requiredAmount: 150000,
    supportingDocuments: ["Medical_Report_Adyar.pdf", "Income_Certificate.pdf", "Aadhaar_Card.pdf"],
    address: "Door No 12, Main Street, Tambaram, Chennai",
    submittedDate: "2026-07-22",
    status: "Pending"
  },
  {
    id: "REQ-902",
    applicantName: "Senthil Nathan",
    mobileNumber: "+91 97100 88776",
    category: "Education",
    requestTitle: "Laptop Assistance for Visually Impaired Computer Student",
    description: "I am a 2nd year BCA visually impaired student. A screen-reader enabled laptop will help me complete programming assignments.",
    requiredAmount: 42000,
    supportingDocuments: ["Disability_Cert.pdf", "College_ID_Card.pdf"],
    address: "Visually Impaired Hostel, Guindy, Chennai",
    submittedDate: "2026-07-21",
    status: "Pending"
  },
  {
    id: "REQ-903",
    applicantName: "Marimuthu P.",
    mobileNumber: "+91 93821 54321",
    category: "Elder Care",
    requestTitle: "Motorized Wheelchair for Paralyzed Senior Citizen",
    description: "72-year-old retired watchman living alone needs a motorized wheelchair for mobility after spinal injury.",
    requiredAmount: 65000,
    supportingDocuments: ["Doctor_Recommendation.pdf", "Ration_Card.pdf"],
    address: "East Gate Street, Thanjavur",
    submittedDate: "2026-07-19",
    status: "Approved"
  },
  {
    id: "REQ-904",
    applicantName: "Dinesh Kumar",
    mobileNumber: "+91 96555 43210",
    category: "Flood Relief",
    requestTitle: "Roof Repair & Household Restoration",
    description: "Roof collapsed during heavy rains. Requesting basic tin sheet replacement.",
    requiredAmount: 25000,
    supportingDocuments: ["House_Damage_Photo.png"],
    address: "Fishermen Colony, Nagapattinam",
    status: "Rejected"
  }
];

export const initialUsers = [
  {
    id: "USR-001",
    profilePhoto: SVG_ICONS.avatar1,
    fullName: "Anand Viswanathan",
    mobileNumber: "+91 98410 99887",
    email: "anand.v@gmail.com",
    address: "Anna Nagar West, Chennai",
    registrationDate: "2025-01-12",
    totalDonationsCount: 10,
    totalAmountDonated: 145000,
    preferredCategory: "Health Care",
    donationModel: "One time Help",
    lastDonationDate: "2026-07-22",
    status: "Active",
    donationHistory: [
      { id: "TXN-8801", project: "Urgent Open Heart Surgery for Master Kavin", amount: 25000, receipt: "REC-2026-7891", date: "2026-07-22" },
      { id: "TXN-8740", project: "Engineering Degree Fee Support for Priyanka", amount: 50000, receipt: "REC-2026-7840", date: "2026-06-25" },
      { id: "TXN-8690", project: "Community Rice Bank for 200 Families", amount: 20000, receipt: "REC-2026-7790", date: "2026-05-18" },
      { id: "TXN-8520", project: "Monthly Dialysis & Medicine Kit for Elders", amount: 15000, receipt: "REC-2026-7620", date: "2026-04-10" },
      { id: "TXN-8410", project: "Digital Classroom & Laptops for Rural School", amount: 35000, receipt: "REC-2026-7510", date: "2026-03-05" }
    ],
    requestHistory: [
      { code: "ASU - 0067", title: "Karthik", goal: 100000, reached: 60000, status: "Completed" },
      { code: "ASU - 0089", title: "Medical Emergency Help", goal: 50000, reached: 50000, status: "Completed" }
    ]
  },
  {
    id: "USR-002",
    profilePhoto: SVG_ICONS.avatar2,
    fullName: "Dr. Lakshmi Priya",
    mobileNumber: "+91 94440 12345",
    email: "lakshmi.priya@healthcare.org",
    address: "R.S. Puram, Coimbatore",
    registrationDate: "2025-03-20",
    totalDonationsCount: 8,
    totalAmountDonated: 98000,
    preferredCategory: "Education",
    donationModel: "Monthly",
    lastDonationDate: "2026-07-18",
    status: "Active",
    donationHistory: [
      { id: "TXN-8802", project: "Community Rice Bank for 200 Families", amount: 20000, receipt: "REC-2026-7892", date: "2026-07-18" },
      { id: "TXN-8715", project: "Engineering Degree Fee Support for Priyanka", amount: 30000, receipt: "REC-2026-7815", date: "2026-06-15" }
    ],
    requestHistory: [
      { code: "ASU - 0092", title: "Lakshmi Priya - Health Camp Support", goal: 80000, reached: 80000, status: "Completed" }
    ]
  },
  {
    id: "USR-003",
    profilePhoto: SVG_ICONS.avatar3,
    fullName: "Karthik Subramanian",
    mobileNumber: "+91 98840 55443",
    email: "karthik.subbu@techmail.com",
    address: "Velachery Main Road, Chennai",
    registrationDate: "2025-05-14",
    totalDonationsCount: 6,
    totalAmountDonated: 32000,
    preferredCategory: "Food Distribution",
    donationModel: "Yearly",
    lastDonationDate: "2026-07-10",
    status: "Active",
    donationHistory: [
      { id: "TXN-8803", project: "Monthly Dialysis & Medicine Kit for Elders", amount: 10000, receipt: "REC-2026-7893", date: "2026-07-15" },
      { id: "TXN-8650", project: "Warm Meals for Every Soul 2026", amount: 22000, receipt: "REC-2026-7750", date: "2026-05-01" }
    ],
    requestHistory: [
      { code: "ASU - 0067", title: "Karthik", goal: 100000, reached: 60000, status: "Completed" }
    ]
  },
  {
    id: "USR-004",
    profilePhoto: SVG_ICONS.avatar4,
    fullName: "Meena Rajendran",
    mobileNumber: "+91 91760 33221",
    email: "meena.r@yahoo.com",
    address: "KK Nagar, Madurai",
    registrationDate: "2025-08-01",
    totalDonationsCount: 2,
    totalAmountDonated: 12000,
    preferredCategory: "Elder Care",
    donationModel: "One time Help",
    lastDonationDate: "2026-07-11",
    status: "Active",
    donationHistory: [
      { id: "TXN-8806", project: "Digital Classroom & Laptops for Rural School", amount: 12000, receipt: "REC-2026-7896", date: "2026-07-11" }
    ],
    requestHistory: []
  },
  {
    id: "USR-005",
    profilePhoto: SVG_ICONS.avatar1,
    fullName: "Ramesh Kumar",
    mobileNumber: "+91 98402 11223",
    email: "ramesh.k@gmail.com",
    address: "T. Nagar, Chennai",
    registrationDate: "2026-07-01",
    totalDonationsCount: 1,
    totalAmountDonated: 5000,
    preferredCategory: "Education",
    donationModel: "Monthly",
    lastDonationDate: "2026-07-12",
    status: "Active",
    donationHistory: [
      { id: "TXN-8805", project: "Urgent Open Heart Surgery for Master Kavin", amount: 5000, receipt: "REC-2026-7895", date: "2026-07-12" }
    ],
    requestHistory: []
  }
];

export const initialTransactions = [
  {
    id: "TXN-8801",
    userName: "Anand Viswanathan",
    projectName: "Urgent Open Heart Surgery for Master Kavin",
    beneficiaryName: "Master Kavin",
    campaignName: "Free Cardiac Health Camp",
    amount: 25000,
    paymentMethod: "GPay",
    transactionDate: "2026-07-22 14:32",
    paymentStatus: "Success",
    receiptNo: "REC-2026-7891"
  },
  {
    id: "TXN-8802",
    userName: "Dr. Lakshmi Priya",
    projectName: "Community Rice Bank & Grocery Kits",
    beneficiaryName: "Selvaraj M. (200 Families)",
    campaignName: "Warm Meals for Every Soul 2026",
    amount: 20000,
    paymentMethod: "Credit Card",
    transactionDate: "2026-07-18 11:15",
    paymentStatus: "Success",
    receiptNo: "REC-2026-7892"
  },
  {
    id: "TXN-8803",
    userName: "Karthik Subramanian",
    projectName: "Monthly Dialysis & Medicine Kit for Elders",
    beneficiaryName: "Kamatchi Ammal",
    campaignName: "N/A",
    amount: 10000,
    paymentMethod: "PhonePe",
    transactionDate: "2026-07-15 09:45",
    paymentStatus: "Success",
    receiptNo: "REC-2026-7893"
  },
  {
    id: "TXN-8804",
    userName: "Saravanan V.",
    projectName: "Engineering Degree Fee Support for Priyanka",
    beneficiaryName: "Priyanka S.",
    campaignName: "Kalvi Deepam School Kit Drive",
    amount: 15000,
    paymentMethod: "Paytm",
    transactionDate: "2026-07-14 18:20",
    paymentStatus: "Success",
    receiptNo: "REC-2026-7894"
  },
  {
    id: "TXN-8805",
    userName: "Ramesh Kannan",
    projectName: "Urgent Open Heart Surgery for Master Kavin",
    beneficiaryName: "Master Kavin",
    campaignName: "N/A",
    amount: 5000,
    paymentMethod: "UPI",
    transactionDate: "2026-07-12 16:05",
    paymentStatus: "Success",
    receiptNo: "REC-2026-7895"
  },
  {
    id: "TXN-8806",
    userName: "Meena Rajendran",
    projectName: "Digital Classroom & Laptops for Rural School",
    beneficiaryName: "Panchayat School Children",
    campaignName: "Kalvi Deepam School Kit Drive",
    amount: 12000,
    paymentMethod: "NetBanking",
    transactionDate: "2026-07-11 10:15",
    paymentStatus: "Success",
    receiptNo: "REC-2026-7896"
  },
  {
    id: "TXN-8807",
    userName: "Priya Dharshini",
    projectName: "Engineering Degree Fee Support for Priyanka",
    beneficiaryName: "Priyanka S.",
    campaignName: "N/A",
    amount: 10000,
    paymentMethod: "UPI",
    transactionDate: "2026-07-09 15:30",
    paymentStatus: "Success",
    receiptNo: "REC-2026-7897"
  },
  {
    id: "TXN-8808",
    userName: "Sundaramurthy K.",
    projectName: "Monthly Dialysis & Medicine Kit for Elders",
    beneficiaryName: "Kamatchi Ammal",
    campaignName: "N/A",
    amount: 8000,
    paymentMethod: "GPay",
    transactionDate: "2026-07-08 11:20",
    paymentStatus: "Success",
    receiptNo: "REC-2026-7898"
  }
];

export const monthlyDonationChartData = [
  { month: "Jan", amount: 140000, donors: 120 },
  { month: "Feb", amount: 185000, donors: 160 },
  { month: "Mar", amount: 220000, donors: 210 },
  { month: "Apr", amount: 190000, donors: 175 },
  { month: "May", amount: 310000, donors: 290 },
  { month: "Jun", amount: 420000, donors: 380 },
  { month: "Jul", amount: 525000, donors: 490 }
];

export const categoryWiseDonationData = [
  { name: "Health Care", value: 385000, color: "#E63946" },
  { name: "Education", value: 240000, color: "#FDB515" },
  { name: "Food Distribution", value: 210000, color: "#0F4C81" },
  { name: "Flood Relief", value: 130000, color: "#10B981" },
  { name: "Elder Care", value: 95000, color: "#8B5CF6" }
];


export const campaignPerformanceData = [
  { week: "Week 1", WarmMeals: 25000, KalviDeepam: 15000, CardiacCamp: 40000 },
  { week: "Week 2", WarmMeals: 45000, KalviDeepam: 32000, CardiacCamp: 68000 },
  { week: "Week 3", WarmMeals: 78000, KalviDeepam: 54000, CardiacCamp: 95000 },
  { week: "Week 4", WarmMeals: 112000, KalviDeepam: 82000, CardiacCamp: 120000 }
];

export const initialAdmins = [
  {
    id: "ADM-001",
    name: "Anbu Administrator",
    email: "admin@anbusuzhulagu.org",
    mobileNumber: "+91 98400 00001",
    pin: "1234",
    role: "Super Admin",
    status: "Active",
    avatar: SVG_ICONS.avatar1,
    assignedDate: "2024-01-10",
    lastLogin: "2026-07-23 1:45"
  },
  {
    id: "ADM-002",
    name: "Kavitha Raj",
    email: "kavitha.admin@anbusuzhulagu.org",
    mobileNumber: "+91 98400 00002",
    pin: "1234",
    role: "Admin",
    status: "Active",
    avatar: SVG_ICONS.avatar2,
    assignedDate: "2024-03-15",
    lastLogin: "2026-07-23 11:20"
  },
  {
    id: "ADM-003",
    name: "Senthil Kumar",
    email: "senthil.admin@anbusuzhulagu.org",
    mobileNumber: "+91 98400 00003",
    pin: "1234",
    role: "Admin",
    status: "Active",
    avatar: SVG_ICONS.avatar3,
    assignedDate: "2024-05-20",
    lastLogin: "2026-07-22 8:10"
  },
  {
    id: "ADM-004",
    name: "Priya Raman",
    email: "priya.manager@anbusuzhulagu.org",
    mobileNumber: "+91 98400 00004",
    pin: "1234",
    role: "Manager",
    status: "Active",
    avatar: SVG_ICONS.avatar4,
    assignedDate: "2025-01-05",
    lastLogin: "2026-07-23 1:05"
  },
  {
    id: "ADM-005",
    name: "Vijay Anand",
    email: "vijay.staff@anbusuzhulagu.org",
    mobileNumber: "+91 98400 00005",
    pin: "1234",
    role: "Employee ",
    status: "Active",
    avatar: SVG_ICONS.avatar1,
    assignedDate: "12-04-2025",
    lastLogin: "2026-07-21 9:30"
  },
  {
    id: "ADM-006",
    name: "Subashini M.",
    email: "subashini.staff@anbusuzhulagu.org",
    mobileNumber: "+91 98400 00006",
    pin: "1234",
    role: "Employee ",
    status: "Active",
    avatar: SVG_ICONS.avatar3,
    assignedDate: "18-06-2025",
    lastLogin: "2026-07-25 10:15"
  },
  {
    id: "ADM-007",
    name: "Dinesh Raj",
    email: "dinesh.staff@anbusuzhulagu.org",
    mobileNumber: "+91 98400 00007",
    pin: "1234",
    role: "Employee ",
    status: "Active",
    avatar: SVG_ICONS.avatar2,
    assignedDate: "01-08-2026",
    lastLogin: "2026-07-26 15:40"
  }
];

export const initialRoles = [
  {
    id: "ROLE-001",
    name: "Admin",
    status: "Active",
    description: "Full administrative access across standard charity operations.",
    userCount: 2,
    badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
    permissions: {
      dashboard: ["view", "stats"],
      categories: ["view", "create", "edit"],
      campaigns: ["view", "create", "edit", "publish"],
      projects: ["view", "create", "edit", "approve"],
      requests: ["view", "create", "approve"],
      users: ["view", "create", "edit"],
      transactions: ["view", "receipt"],
      reports: ["view"],
      roles: ["view"]
    }
  },
  {
    id: "ROLE-002",
    name: "Super Admin",
    status: "Active",
    description: "Unrestricted master access to all system modules, financial reports, and security settings.",
    userCount: 1,
    badgeColor: "bg-red-100 text-red-700 border-red-200",
    permissions: {
      dashboard: ["view", "stats", "export"],
      categories: ["view", "create", "edit", "delete"],
      campaigns: ["view", "create", "edit", "publish", "delete"],
      projects: ["view", "create", "edit", "approve", "delete"],
      requests: ["view", "create", "approve", "reject"],
      users: ["view", "create", "edit", "suspend", "export"],
      transactions: ["view", "receipt", "export"],
      reports: ["view", "export"],
      roles: ["view", "manage_admins", "manage_roles"]
    }
  },
  {
    id: "ROLE-003",
    name: "Manager",
    status: "Inactive",
    description: "Managerial access to campaigns, assistance requests, and project operations.",
    userCount: 1,
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    permissions: {
      dashboard: ["view"],
      categories: ["view", "create"],
      campaigns: ["view", "create", "edit"],
      projects: ["view", "create", "edit"],
      requests: ["view"],
      users: ["view"],
      transactions: ["view"],
      reports: ["view"],
      roles: ["view"]
    }
  },
  {
    id: "ROLE-004",
    name: "Employee ",
    status: "Active",
    description: "Standard staff member role with operational view and verification access.",
    userCount: 3,
    badgeColor: "bg-indigo-100 text-indigo-700 border-indigo-200",
    permissions: {
      dashboard: ["view"],
      categories: ["view"],
      campaigns: ["view"],
      projects: ["view"],
      requests: ["view", "create"],
      users: ["view"],
      transactions: ["view"],
      reports: ["view"],
      roles: ["view"]
    }
  }
];

