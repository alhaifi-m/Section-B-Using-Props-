"use client";
import { useState } from "react";
import { students } from "./data/students";
import StudentCard from "./components/StudentCard";

export default function Home() {
  const [selectedId, setSelectedID] = useState<string | null>(null);

  const handleSelect = (studentId: string) => {
    setSelectedID((prev) => (prev === studentId ? null : studentId));
  };

  const selectedStudent = students.find((student) => student.id === selectedId);
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-99">Enrolled Students</h2>
        <p className="text-gray-500 mt-1 text-sm">
          Click any Card to select a student. Props flow down; then the callback
          follow up
        </p>
      </div>

      {/* Banner Conditional Rendering  */}
      {selectedStudent && (
        <div className="mb-6 flex items-center justify-between bg-blue-50 border border-blue-200-rounded-xl px-5 py-3">
          <p className="text-sm font-medium text-blue-800">
            Selected: <span className="font-bold">{selectedStudent.name}</span>{" "}
            . {selectedStudent.program}
          </p>
          <button
            onClick={() => setSelectedID(null)}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium hover:underline"
          >
            Clear
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {
          students.map((student)=>(
            <StudentCard 
            key={student.id}
            studentId={student.id}
            name={student.name}
            program={student.program}
            gpa={student.gpa}
            highlight={student.id === selectedId}
            year={student.year}
            bio={student.bio}
            onSelect={handleSelect}
            />
          ))
        }

      </div>
    </main>
  );
}
