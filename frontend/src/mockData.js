// Mock data for AISSMS Student Portal

export const studentInfo = {
  name: "Ananya Pankaj Kapse",
  rollNo: "1072251085",
  studentType: "Student",
  year: "FY-IT-A",
  semester: "Semester I (First)",
  institute: "AISSMS Institute of Information Technology",
  email: "ananyakapse02@gmail.com",
  phone: "",
  profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya"
};

export const subjects = [
  {
    id: 1,
    code: "FEESCL",
    name: "Basic Electronics Engineering",
    credits: 4,
    insemMarks: 38,
    insemTotal: 40,
    endsemMarks: 54,
    endsemTotal: 60,
    totalMarks: 92,
    totalMaxMarks: 100,
    grade: "O",
    gradePoint: 10,
    attendance: 94.55,
    eligible: true
  },
  {
    id: 2,
    code: "FEELCL",
    name: "C Programming",
    credits: 4,
    insemMarks: 35,
    insemTotal: 40,
    endsemMarks: 50,
    endsemTotal: 60,
    totalMarks: 85,
    totalMaxMarks: 100,
    grade: "A+",
    gradePoint: 9,
    attendance: 85.75,
    eligible: true
  },
  {
    id: 3,
    code: "FEBSCL",
    name: "Engineering Mathematics-I",
    credits: 4,
    insemMarks: 30,
    insemTotal: 40,
    endsemMarks: 45,
    endsemTotal: 60,
    totalMarks: 75,
    totalMaxMarks: 100,
    grade: "A",
    gradePoint: 8,
    attendance: 85.75,
    eligible: true
  },
  {
    id: 4,
    code: "FEMCIL",
    name: "Engineering Mechanics",
    credits: 4,
    insemMarks: 32,
    insemTotal: 40,
    endsemMarks: 35,
    endsemTotal: 60,
    totalMarks: 67,
    totalMaxMarks: 100,
    grade: "B+",
    gradePoint: 7,
    attendance: 82.50,
    eligible: true
  },
  {
    id: 5,
    code: "FEPHCL",
    name: "Engineering Physics",
    credits: 4,
    insemMarks: 26,
    insemTotal: 40,
    endsemMarks: 41,
    endsemTotal: 60,
    totalMarks: 67,
    totalMaxMarks: 100,
    grade: "B+",
    gradePoint: 7,
    attendance: 80.36,
    eligible: true
  },
  {
    id: 6,
    code: "FEEGCL",
    name: "Engineering Graphics and Introduction",
    credits: 2,
    insemMarks: 35,
    insemTotal: 40,
    endsemMarks: 51,
    endsemTotal: 60,
    totalMarks: 86,
    totalMaxMarks: 100,
    grade: "A+",
    gradePoint: 9,
    attendance: 90.50,
    eligible: true
  },
  {
    id: 7,
    code: "FEMCIL",
    name: "Sports I (Audit Course)",
    credits: 0,
    attendance: 88.00,
    eligible: true,
    auditCourse: true
  },
  {
    id: 8,
    code: "FEMCIL",
    name: "UAV-(Audit Course)",
    credits: 0,
    attendance: 92.00,
    eligible: true,
    auditCourse: true
  }
];

export const calculateSGPA = () => {
  const creditSubjects = subjects.filter(sub => sub.credits > 0 && !sub.auditCourse);
  const totalCredits = creditSubjects.reduce((sum, sub) => sum + sub.credits, 0);
  const totalGradePoints = creditSubjects.reduce((sum, sub) => sum + (sub.gradePoint * sub.credits), 0);
  return (totalGradePoints / totalCredits).toFixed(2);
};

export const timetable = [
  {
    day: "Monday",
    date: "Jan 27, 2026",
    classes: [
      { time: "08:15 - 10:15 AM", subject: "Engineering Mathematics-I Lab.", room: "N.A.S. [FY-IT-A] | [.106]" },
      { time: "10:30 - 11:30 AM", subject: "Engineering Mechanics-(TH)", room: "P.D.N. [A1.] | [.114]" },
      { time: "11:30 - 12:30 PM", subject: "UAV-(Audit Course)-(AC)", room: "A.N.K. [A1.] | [.114]" }
    ]
  },
  {
    day: "Tuesday",
    date: "Jan 28, 2026",
    classes: [
      { time: "08:15 - 09:15 AM", subject: "C Programming-(TH)", room: "S.M.K. [FY-IT-A] | [.106]" },
      { time: "09:15 - 10:15 AM", subject: "Engineering Physics-(TH)", room: "R.S.D. [FY-IT-A] | [.106]" },
      { time: "10:30 - 12:30 PM", subject: "Basic Electronics Engineering Lab.", room: "M.P.S. [FY-IT-A] | [.102]" }
    ]
  },
  {
    day: "Wednesday",
    date: "Jan 29, 2026",
    classes: [
      { time: "08:15 - 09:15 AM", subject: "Engineering Mathematics-I-(TH)", room: "N.A.S. [FY-IT-A] | [.106]" },
      { time: "09:15 - 10:15 AM", subject: "Basic Electronics Engineering-(TH)", room: "M.P.S. [FY-IT-A] | [.106]" },
      { time: "10:30 - 11:30 AM", subject: "Engineering Graphics-(TH)", room: "V.K.P. [A1.] | [.114]" }
    ]
  },
  {
    day: "Thursday",
    date: "Jan 30, 2026",
    classes: [
      { time: "08:15 - 09:15 AM", subject: "C Programming-(TH)", room: "S.M.K. [FY-IT-A] | [.106]" },
      { time: "09:15 - 10:15 AM", subject: "Engineering Mechanics-(TH)", room: "P.D.N. [FY-IT-A] | [.106]" },
      { time: "10:30 - 12:30 PM", subject: "C Programming Lab.", room: "S.M.K. [FY-IT-A] | [.Lab 3]" }
    ]
  },
  {
    day: "Friday",
    date: "Jan 30, 2026",
    classes: [
      { time: "08:15 - 10:15 AM", subject: "Engineering Mathematics-I Lab.", room: "N.A.S. [FY-IT-A] | [.106]" },
      { time: "10:30 - 11:30 AM", subject: "Engineering Mechanics-(TH)", room: "P.D.N. [A1.] | [.114]" },
      { time: "11:30 - 12:30 PM", subject: "UAV-(Audit Course)-(AC)", room: "A.N.K. [A1.] | [.114]" }
    ]
  }
];

export const syllabusStatus = [
  { code: "FEESCL", percentage: 100, label: "100%" },
  { code: "FEELCL", percentage: 100, label: "100%" },
  { code: "FEBSCL", percentage: 100, label: "100%" },
  { code: "FEMCIL", percentage: 100, label: "100%" },
  { code: "FEPHCL", percentage: 100, label: "100%" },
  { code: "FEEGCL", percentage: 68, label: "68%" },
  { code: "FEMCIL", percentage: 100, label: "100%" },
  { code: "FEPHCL", percentage: 100, label: "100%" },
  { code: "FEESCL", percentage: 100, label: "100%" },
  { code: "FEELCL", percentage: 100, label: "100%" },
  { code: "FEBSCL", percentage: 100, label: "100%" },
  { code: "FEMCIL", percentage: 100, label: "100%" },
  { code: "FEPHCL", percentage: 16, label: "16%" },
  { code: "CAAPECA", percentage: 16, label: "16%" }
];

export const exams = [
  {
    date: "28 Dec, 2025",
    time: "08:00 AM - 04:30 PM",
    subject: "Problem Solving and Programming",
    type: "PM"
  },
  {
    date: "12 Jan, 2026",
    time: "02:00 PM - 04:30 PM",
    subject: "Problem Solving and Programming",
    type: "PM"
  },
  {
    date: "17 Jan, 2026",
    time: "02:00 PM - 04:30 PM",
    subject: "Engineering Mathematics-I",
    type: "PM"
  },
  {
    date: "17 Jan, 2026",
    time: "02:00 PM - 04:30 PM",
    subject: "Engineering Physics",
    type: "PM"
  }
];

export const feesData = {
  regularFee: {
    status: "Paid",
    amount: 75000,
    paidAmount: 75000,
    dueDate: "31/01/2026",
    transactionId: "TXN123456789",
    paymentDate: "15/01/2026"
  },
  examFee: {
    status: "Paid",
    amount: 5000,
    paidAmount: 5000,
    dueDate: "20/12/2025",
    transactionId: "TXN987654321",
    paymentDate: "10/12/2025"
  }
};

export const backSubjects = [];

export const importantUpdates = [
  {
    id: 1,
    title: "Semester End Examination Schedule",
    date: "25 Jan, 2026",
    description: "End semester examination will commence from 15th February 2026."
  },
  {
    id: 2,
    title: "Project Submission Deadline",
    date: "20 Jan, 2026",
    description: "All semester projects must be submitted by 10th February 2026."
  },
  {
    id: 3,
    title: "Sports Day Event",
    date: "15 Jan, 2026",
    description: "Annual sports day will be held on 5th February 2026. Register now!"
  }
];
