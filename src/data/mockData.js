// 4 halls · 5 rooms each · 2 students per room
// kWh figures are realistic weekly dorm usage per appliance

export const halls = [
  {
    id: "sanford",
    name: "Sanford Hall",
    color: "#2D6A4F",
    bg: "#D8F3DC",
    textColor: "#1B4332",
    avatar: "SH",
    rooms: [
      {
        id: "s101", number: "101",
        students: [
          { name: "Akhil Gosala",   avatar: "AG", color: "#2D6A4F", bg: "#D8F3DC" },
          { name: "Sid Bathienini", avatar: "SB", color: "#1B4332", bg: "#B7E4C7" },
        ],
        appliances: { fridge: 7.8, pc: 5.2, lights: 2.1, chargers: 1.4, tv: 3.2, fan: 0.9 },
        studentSplit: [0.62, 0.38],
        peakHours: [8,9,20,21,22,23],
      },
      {
        id: "s102", number: "102",
        students: [
          { name: "Rohit Sodem",    avatar: "RS", color: "#2D6A4F", bg: "#D8F3DC" },
          { name: "Yashita Nallipogu", avatar: "YN", color: "#1B4332", bg: "#B7E4C7" },
        ],
        appliances: { fridge: 6.9, pc: 4.1, lights: 1.8, chargers: 1.1, tv: 2.4, fan: 0.7 },
        peakHours: [7,8,18,19,20],
      },
      {
        id: "s103", number: "103",
        students: [
          { name: "Anish Pandipati", avatar: "AP", color: "#2D6A4F", bg: "#D8F3DC" },
          { name: "Sofia Cruz",     avatar: "SC", color: "#1B4332", bg: "#B7E4C7" },
        ],
        appliances: { fridge: 8.2, pc: 6.8, lights: 2.6, chargers: 1.7, tv: 4.1, fan: 1.2 },
        peakHours: [10,11,21,22,23,0],
      },
      {
        id: "s104", number: "104",
        students: [
          { name: "Aisha Johnson",  avatar: "AJ", color: "#2D6A4F", bg: "#D8F3DC" },
          { name: "Noah Kim",       avatar: "NK", color: "#1B4332", bg: "#B7E4C7" },
        ],
        appliances: { fridge: 7.1, pc: 3.9, lights: 1.6, chargers: 1.0, tv: 1.8, fan: 0.6 },
        peakHours: [7,8,17,18],
      },
      {
        id: "s105", number: "105",
        students: [
          { name: "Ethan Morris",   avatar: "EM", color: "#2D6A4F", bg: "#D8F3DC" },
          { name: "Lena Park",      avatar: "LP", color: "#1B4332", bg: "#B7E4C7" },
        ],
        appliances: { fridge: 7.4, pc: 4.7, lights: 2.0, chargers: 1.2, tv: 2.9, fan: 0.8 },
        peakHours: [9,10,19,20,21],
      },
    ],
  },
  {
    id: "lynch",
    name: "Lynch Hall",
    color: "#1D4E89",
    bg: "#D6E4F0",
    textColor: "#0D2B4E",
    avatar: "LH",
    rooms: [
      {
        id: "l101", number: "101",
        students: [
          { name: "Camille Roy",    avatar: "CR", color: "#1D4E89", bg: "#D6E4F0" },
          { name: "Dante Reyes",    avatar: "DR", color: "#0D2B4E", bg: "#AED6F1" },
        ],
        appliances: { fridge: 9.1, pc: 7.4, lights: 3.1, chargers: 2.0, tv: 5.2, fan: 1.5 },
        peakHours: [11,12,20,21,22,23,0,1],
      },
      {
        id: "l102", number: "102",
        students: [
          { name: "Maya Singh",     avatar: "MS", color: "#1D4E89", bg: "#D6E4F0" },
          { name: "Jake Torres",    avatar: "JT", color: "#0D2B4E", bg: "#AED6F1" },
        ],
        appliances: { fridge: 8.8, pc: 6.9, lights: 2.8, chargers: 1.8, tv: 4.6, fan: 1.3 },
        peakHours: [10,11,21,22,23],
      },
      {
        id: "l103", number: "103",
        students: [
          { name: "Zoe Chen",       avatar: "ZC", color: "#1D4E89", bg: "#D6E4F0" },
          { name: "Ryan Murphy",    avatar: "RM", color: "#0D2B4E", bg: "#AED6F1" },
        ],
        appliances: { fridge: 9.4, pc: 8.1, lights: 3.3, chargers: 2.2, tv: 5.8, fan: 1.7 },
        peakHours: [12,13,22,23,0,1],
      },
      {
        id: "l104", number: "104",
        students: [
          { name: "Imani Brooks",   avatar: "IB", color: "#1D4E89", bg: "#D6E4F0" },
          { name: "Lucas Holt",     avatar: "LH2", color: "#0D2B4E", bg: "#AED6F1" },
        ],
        appliances: { fridge: 8.5, pc: 6.2, lights: 2.5, chargers: 1.6, tv: 4.0, fan: 1.1 },
        peakHours: [9,10,20,21,22],
      },
      {
        id: "l105", number: "105",
        students: [
          { name: "Aaliyah Ford",   avatar: "AF", color: "#1D4E89", bg: "#D6E4F0" },
          { name: "Owen Grant",     avatar: "OG", color: "#0D2B4E", bg: "#AED6F1" },
        ],
        appliances: { fridge: 9.0, pc: 7.8, lights: 3.0, chargers: 1.9, tv: 5.0, fan: 1.4 },
        peakHours: [11,12,21,22,23,0],
      },
    ],
  },
  {
    id: "hunt",
    name: "Hunt Hall",
    color: "#7B2D8B",
    bg: "#F3D9FA",
    textColor: "#4A1560",
    avatar: "HH",
    rooms: [
      {
        id: "h101", number: "101",
        students: [
          { name: "Destiny White",  avatar: "DW", color: "#7B2D8B", bg: "#F3D9FA" },
          { name: "Caleb Stone",    avatar: "CS", color: "#4A1560", bg: "#E9B8F5" },
        ],
        appliances: { fridge: 6.2, pc: 3.8, lights: 1.5, chargers: 0.9, tv: 2.1, fan: 0.6 },
        peakHours: [7,8,17,18,19],
      },
      {
        id: "h102", number: "102",
        students: [
          { name: "Nina Okafor",    avatar: "NO", color: "#7B2D8B", bg: "#F3D9FA" },
          { name: "Sam Rivera",     avatar: "SR", color: "#4A1560", bg: "#E9B8F5" },
        ],
        appliances: { fridge: 6.5, pc: 4.2, lights: 1.7, chargers: 1.0, tv: 2.4, fan: 0.7 },
        peakHours: [8,9,18,19,20],
      },
      {
        id: "h103", number: "103",
        students: [
          { name: "Tori Adams",     avatar: "TA", color: "#7B2D8B", bg: "#F3D9FA" },
          { name: "Finn Walsh",     avatar: "FW", color: "#4A1560", bg: "#E9B8F5" },
        ],
        appliances: { fridge: 5.9, pc: 3.5, lights: 1.4, chargers: 0.8, tv: 1.9, fan: 0.5 },
        peakHours: [7,8,16,17,18],
      },
      {
        id: "h104", number: "104",
        students: [
          { name: "Jasmine Bell",   avatar: "JB", color: "#7B2D8B", bg: "#F3D9FA" },
          { name: "Derek Nguyen",   avatar: "DN", color: "#4A1560", bg: "#E9B8F5" },
        ],
        appliances: { fridge: 6.8, pc: 4.5, lights: 1.8, chargers: 1.1, tv: 2.6, fan: 0.7 },
        peakHours: [8,9,19,20],
      },
      {
        id: "h105", number: "105",
        students: [
          { name: "Mia Foster",     avatar: "MF", color: "#7B2D8B", bg: "#F3D9FA" },
          { name: "Andre Jackson",  avatar: "AJ2", color: "#4A1560", bg: "#E9B8F5" },
        ],
        appliances: { fridge: 6.1, pc: 3.7, lights: 1.5, chargers: 0.9, tv: 2.0, fan: 0.6 },
        peakHours: [7,8,17,18],
      },
    ],
  },
  {
    id: "wallis",
    name: "Wallis Hall",
    color: "#9A3412",
    bg: "#FFEDD5",
    textColor: "#5C1A06",
    avatar: "WH",
    rooms: [
      {
        id: "w101", number: "101",
        students: [
          { name: "Carlos Vega",    avatar: "CV", color: "#9A3412", bg: "#FFEDD5" },
          { name: "Hana Suzuki",    avatar: "HS", color: "#5C1A06", bg: "#FED7AA" },
        ],
        appliances: { fridge: 7.5, pc: 5.0, lights: 2.0, chargers: 1.3, tv: 3.0, fan: 0.9 },
        peakHours: [9,10,20,21],
      },
      {
        id: "w102", number: "102",
        students: [
          { name: "Grace Kim",      avatar: "GK", color: "#9A3412", bg: "#FFEDD5" },
          { name: "Eli Turner",     avatar: "ET", color: "#5C1A06", bg: "#FED7AA" },
        ],
        appliances: { fridge: 7.2, pc: 4.8, lights: 1.9, chargers: 1.2, tv: 2.8, fan: 0.8 },
        peakHours: [8,9,19,20],
      },
      {
        id: "w103", number: "103",
        students: [
          { name: "Bria Coleman",   avatar: "BC", color: "#9A3412", bg: "#FFEDD5" },
          { name: "Jared Simmons",  avatar: "JS", color: "#5C1A06", bg: "#FED7AA" },
        ],
        appliances: { fridge: 7.8, pc: 5.3, lights: 2.1, chargers: 1.4, tv: 3.3, fan: 1.0 },
        peakHours: [10,11,20,21,22],
      },
      {
        id: "w104", number: "104",
        students: [
          { name: "Leah Hoffman",   avatar: "LH3", color: "#9A3412", bg: "#FFEDD5" },
          { name: "Omar Diallo",    avatar: "OD", color: "#5C1A06", bg: "#FED7AA" },
        ],
        appliances: { fridge: 7.0, pc: 4.6, lights: 1.8, chargers: 1.1, tv: 2.7, fan: 0.8 },
        peakHours: [8,9,18,19],
      },
      {
        id: "w105", number: "105",
        students: [
          { name: "Kira Moss",      avatar: "KM", color: "#9A3412", bg: "#FFEDD5" },
          { name: "David Obi",      avatar: "DO", color: "#5C1A06", bg: "#FED7AA" },
        ],
        appliances: { fridge: 7.6, pc: 5.1, lights: 2.0, chargers: 1.3, tv: 3.1, fan: 0.9 },
        peakHours: [9,10,21,22],
      },
    ],
  },
];

// Derived helpers
export const getRoomTotal = (room) =>
  Object.values(room.appliances).reduce((a, b) => a + b, 0);

export const getHallTotal = (hall) =>
  hall.rooms.reduce((sum, r) => sum + getRoomTotal(r), 0);

export const getHallAvg = (hall) =>
  getHallTotal(hall) / hall.rooms.length;

export const RATE_PER_KWH = 0.13; // $ per kWh — NC average
export const WEEKLY_BUDGET = 25;  // kWh target per room per week
export const CO2_PER_KWH   = 0.386; // lbs CO2 per kWh — US average
export const MILES_PER_LB_CO2 = 2.3;

// Weekly trend data per hall (Mon-Sun)
export const weeklyTrends = {
  sanford: [18.2, 19.1, 17.8, 20.4, 22.1, 16.3, 14.9],
  lynch:   [26.1, 27.4, 25.8, 28.2, 30.1, 24.6, 22.8],
  hunt:    [15.4, 16.2, 14.9, 17.1, 18.3, 13.8, 12.6],
  wallis:  [21.3, 22.0, 20.7, 23.1, 24.8, 19.4, 18.1],
};

export const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

// Semester month-over-month savings
export const semesterData = [
  { month: "Jan", sanford: 98, lynch: 142, hunt: 81, wallis: 114 },
  { month: "Feb", sanford: 91, lynch: 138, hunt: 76, wallis: 109 },
  { month: "Mar", sanford: 84, lynch: 131, hunt: 70, wallis: 103 },
  { month: "Apr", sanford: 78, lynch: 124, hunt: 65, wallis: 97  },
  { month: "May", sanford: 71, lynch: 118, hunt: 60, wallis: 91  },
];

// Current logged-in student (Akhil in Sanford 101)
export const ME = {
  hallId: "sanford",
  roomId: "s101",
  studentIndex: 0,
  points: 340,
  streak: 5,
};

// Rewards store
export const rewardItems = [
  { id: 1, name: "Free Coffee",         sub: "Any campus café",             pts: 200,  category: "food",     icon: "☕", color: "#9A3412", bg: "#FFEDD5" },
  { id: 2, name: "$5 Dining Dollars",   sub: "Any campus dining hall",      pts: 90,   category: "dining",   icon: "🍽️", color: "#2D6A4F", bg: "#D8F3DC" },
  { id: 3, name: "$10 Dining Dollars",  sub: "Any campus dining hall",      pts: 180,  category: "dining",   icon: "🍽️", color: "#2D6A4F", bg: "#D8F3DC" },
  { id: 4, name: "Late Library Pass",   sub: "Access until 2am, one night", pts: 350,  category: "academic", icon: "📚", color: "#1D4E89", bg: "#D6E4F0" },
  { id: 5, name: "Campus Store Credit", sub: "$10 toward any purchase",     pts: 600,  category: "store",    icon: "🛍️", color: "#7B2D8B", bg: "#F3D9FA" },
  { id: 6, name: "Priority Housing",    sub: "Early room selection next yr",pts: 3500, category: "academic", icon: "🏠", color: "#1D4E89", bg: "#D6E4F0" },
  { id: 7, name: "Floor Pizza Party",   sub: "For your entire floor",       pts: 2000, category: "social",   icon: "🍕", color: "#9A3412", bg: "#FFEDD5" },
  { id: 8, name: "0.5 Course Credit",   sub: "Applied to your transcript",  pts: 5000, category: "academic", icon: "🎓", color: "#2D6A4F", bg: "#D8F3DC" },
  { id: 9, name: "$15 Dining Dollars",  sub: "Any campus dining hall",      pts: 1200, category: "dining",   icon: "🍽️", color: "#2D6A4F", bg: "#D8F3DC" },
];

// Badges
export const badges = [
  { id: 1, name: "Early Saver",      desc: "Used under 5 kWh in a single day",           pts: 50,  earned: true,  date: "Mar 18" },
  { id: 2, name: "Night Owl Off",    desc: "No usage after midnight for 5 days straight", pts: 75,  earned: true,  date: "Mar 21" },
  { id: 3, name: "Carbon Crusher",   desc: "Saved 50 lbs CO₂ in a semester",             pts: 100, earned: true,  date: "Mar 17" },
  { id: 4, name: "Streak Master",    desc: "Maintained a 7-day under-budget streak",      pts: 100, earned: false, date: null },
  { id: 5, name: "Fridge Whisperer", desc: "Mini fridge below avg watts for a month",     pts: 75,  earned: false, date: null },
  { id: 6, name: "Perfect Week",     desc: "Under budget all 7 days in a week",           pts: 100, earned: false, date: null },
  { id: 7, name: "Spring Break Zero",desc: "Zero usage during spring break",               pts: 150, earned: false, date: null },
  { id: 8, name: "Hall Champion",    desc: "Your hall wins the weekly leaderboard",        pts: 200, earned: false, date: null },
];

// Points history
export const pointsHistory = [
  { date: "Mar 27", desc: "Daily under-budget bonus",   pts: +15,  type: "daily" },
  { date: "Mar 26", desc: "Daily under-budget bonus",   pts: +15,  type: "daily" },
  { date: "Mar 25", desc: "Daily under-budget bonus",   pts: +15,  type: "daily" },
  { date: "Mar 24", desc: "Daily under-budget bonus",   pts: +15,  type: "daily" },
  { date: "Mar 23", desc: "5-day streak bonus",         pts: +50,  type: "streak" },
  { date: "Mar 21", desc: "Badge: Night Owl Off",       pts: +75,  type: "badge" },
  { date: "Mar 18", desc: "Badge: Early Saver",         pts: +50,  type: "badge" },
  { date: "Mar 17", desc: "Badge: Carbon Crusher",      pts: +100, type: "badge" },
  { date: "Mar 10", desc: "Weekly floor challenge",     pts: +5,   type: "challenge" },
  { date: "Mar 3",  desc: "Redeemed: Free Coffee",      pts: -200, type: "redeem" },
  { date: "Feb 28", desc: "Weekly floor challenge",     pts: +15,  type: "challenge" },
  { date: "Feb 21", desc: "7-day streak bonus",         pts: +100, type: "streak" },
  { date: "Feb 14", desc: "Daily under-budget bonus",   pts: +15,  type: "daily" },
];

// How to earn guide
export const earnGuide = [
  { action: "Stay under daily budget",    pts: "+15 pts/day",  detail: "Every day your room uses less than 3.6 kWh" },
  { action: "7-day streak",               pts: "+100 pts",     detail: "Bonus when you hit a full week under budget" },
  { action: "Earn a badge",               pts: "+50–200 pts",  detail: "Unlock achievements for specific behaviors" },
  { action: "Floor wins weekly ranking",  pts: "+200 pts/room",detail: "Distributed to all rooms when your floor wins" },
  { action: "Refer a friend to DormPulse",pts: "+50 pts",      detail: "When they complete their first week" },
];
