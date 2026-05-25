export const staticAccounts = {
  teacher: {
    email: "teacher@test.com",
    name: "Dr. Nadia Hassan",
    role: "Teacher",
  },
  student: {
    email: "student@test.com",
    name: "Amina Rahman",
    role: "Student",
  },
};

export const studentClasses = [
  {
    id: "eng-204",
    name: "Academic Writing 204",
    section: "Section B",
    teacher: "Dr. Nadia Hassan",
    code: "WR204B",
    room: "Humanities Lab 3",
    color: "bg-[#20352f]",
    accent: "bg-[#5db7a7]",
    nextMeeting: "Tomorrow, 10:00 AM",
    progress: 68,
    students: 34,
  },
  {
    id: "his-118",
    name: "Modern History Seminar",
    section: "Research Group 1",
    teacher: "Prof. Rafiq Karim",
    code: "HIS118",
    room: "Room 405",
    color: "bg-[#50416f]",
    accent: "bg-[#f2c75c]",
    nextMeeting: "Friday, 2:30 PM",
    progress: 42,
    students: 28,
  },
];

export const assignments = [
  {
    id: "research-methods-essay",
    classId: "eng-204",
    title: "Research Methods Essay",
    status: "In progress",
    due: "May 30, 2026",
    wordLimit: 1800,
    wordCount: 940,
    type: "Individual",
    teacher: "Dr. Nadia Hassan",
    risk: "Low",
    question:
      "Explain how qualitative and quantitative research methods can be combined to produce stronger academic arguments. Use at least two classroom sources and one independent source.",
    instructions:
      "Write inside ScriptFlow so your drafting, editing, paste events, and revisions are captured. Use clear headings, cite your sources, and submit before the deadline.",
    materials: ["Research design checklist", "Citation guide", "Sample annotated paragraph"],
    lastEdited: "Today, 11:42 AM",
  },
  {
    id: "source-credibility-review",
    classId: "eng-204",
    title: "Source Credibility Review",
    status: "Not started",
    due: "June 3, 2026",
    wordLimit: 900,
    wordCount: 0,
    type: "Individual",
    teacher: "Dr. Nadia Hassan",
    risk: "None",
    question:
      "Choose three sources related to your essay topic and evaluate their credibility, bias, usefulness, and limitations.",
    instructions:
      "Create a short review for each source. Keep notes in your own words and avoid large pasted sections unless you clearly quote and cite them.",
    materials: ["Library database link", "CRAAP test rubric"],
    lastEdited: "Not opened yet",
  },
  {
    id: "group-archive-analysis",
    classId: "his-118",
    title: "Group Archive Analysis",
    status: "Group draft",
    due: "June 8, 2026",
    wordLimit: 2400,
    wordCount: 1260,
    type: "Group",
    teacher: "Prof. Rafiq Karim",
    risk: "Medium",
    question:
      "Analyze how a primary source archive changes our understanding of one political movement discussed in class.",
    instructions:
      "Coordinate with your group inside the editor. ScriptFlow will show individual contribution and revision activity.",
    materials: ["Archive packet", "Group rubric", "Contribution expectations"],
    lastEdited: "Yesterday, 5:18 PM",
  },
];

export const teacherClasses = [
  {
    id: "eng-204",
    name: "Academic Writing 204",
    section: "Section B",
    code: "WR204B",
    students: 34,
    activeAssignments: 2,
    pendingReviews: 7,
  },
  {
    id: "res-310",
    name: "Research Seminar 310",
    section: "Honors",
    code: "RS310H",
    students: 21,
    activeAssignments: 1,
    pendingReviews: 5,
  },
  {
    id: "comp-101",
    name: "Composition 101",
    section: "Morning",
    code: "CP101M",
    students: 42,
    activeAssignments: 3,
    pendingReviews: 12,
  },
];

export const submissionSignals = [
  {
    student: "Amina Rahman",
    assignment: "Research Methods Essay",
    risk: "Low",
    replay: "184 events",
    paste: "1 large paste",
    status: "Ready to review",
  },
  {
    student: "Rafi Ahmed",
    assignment: "Literature Review",
    risk: "High",
    replay: "31 events",
    paste: "4 paste spikes",
    status: "Needs attention",
  },
  {
    student: "Nora Islam",
    assignment: "Source Credibility Review",
    risk: "Medium",
    replay: "96 events",
    paste: "2 paste events",
    status: "Comment draft",
  },
];

export function getClass(classId: string) {
  return studentClasses.find((classroom) => classroom.id === classId);
}

export function getAssignmentsForClass(classId: string) {
  return assignments.filter((assignment) => assignment.classId === classId);
}

export function getAssignment(assignmentId: string) {
  return assignments.find((assignment) => assignment.id === assignmentId);
}
