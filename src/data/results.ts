export interface SubjectResult {
  name: string;
  marks: number;
  maxMarks: number;
  grade: string;
}

export interface StudentResult {
  rollNo: string;
  name: string;
  class: string;
  section: string;
  results: SubjectResult[];
  totalMarks: number;
  percentage: number;
  status: 'Pass' | 'Fail';
}

export const MOCK_RESULTS: Record<string, StudentResult> = {
  "101": {
    rollNo: "101",
    name: "John Doe",
    class: "10th",
    section: "A",
    results: [
      { name: "Mathematics", marks: 85, maxMarks: 100, grade: "A" },
      { name: "Science", marks: 78, maxMarks: 100, grade: "B+" },
      { name: "English", marks: 92, maxMarks: 100, grade: "A+" },
      { name: "History", marks: 70, maxMarks: 100, grade: "B" },
      { name: "Geography", marks: 88, maxMarks: 100, grade: "A" }
    ],
    totalMarks: 393,
    percentage: 78.6,
    status: 'Pass'
  },
  "102": {
    rollNo: "102",
    name: "Jane Smith",
    class: "10th",
    section: "B",
    results: [
      { name: "Mathematics", marks: 95, maxMarks: 100, grade: "A+" },
      { name: "Science", marks: 91, maxMarks: 100, grade: "A+" },
      { name: "English", marks: 88, maxMarks: 100, grade: "A" },
      { name: "History", marks: 82, maxMarks: 100, grade: "A" },
      { name: "Geography", marks: 90, maxMarks: 100, grade: "A+" }
    ],
    totalMarks: 446,
    percentage: 89.2,
    status: 'Pass'
  },
  "103": {
    rollNo: "103",
    name: "Robert Brown",
    class: "10th",
    section: "A",
    results: [
      { name: "Mathematics", marks: 45, maxMarks: 100, grade: "D" },
      { name: "Science", marks: 52, maxMarks: 100, grade: "C" },
      { name: "English", marks: 60, maxMarks: 100, grade: "B" },
      { name: "History", marks: 38, maxMarks: 100, grade: "E" },
      { name: "Geography", marks: 42, maxMarks: 100, grade: "D" }
    ],
    totalMarks: 237,
    percentage: 47.4,
    status: 'Pass'
  }
};
