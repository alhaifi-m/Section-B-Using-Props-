export interface Student {
  id: string;
  name: string;
  program: string;
  gpa: number;
  year: number;
  bio?: string; // optional — not every student has a bio
}


export const students: Student[] = [
  {
    id: "S001",
    name: "Aisha Rahman",
    program: "Computer Science",
    gpa: 3.9,
    year: 2,
    bio: "Interested in machine learning and UI design.",
  },
  {
    id: "S002",
    name: "Bilal Torres",
    program: "Information Technology",
    gpa: 3.4,
    year: 1,
    bio: "Passionate about networking and cloud infrastructure.",
  },
  {
    id: "S003",
    name: "Chloe Park",
    program: "Computer Science",
    gpa: 3.7,
    year: 3,
    // No bio — the component will use the default value
  },
  {
    id: "S004",
    name: "David Mensah",
    program: "Cybersecurity",
    gpa: 3.5,
    year: 2,
    bio: "Focused on ethical hacking and digital forensics.",
  },
];