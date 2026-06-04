import React from "react";

interface StudentCardProps {
  name: string;
  studentId: string;
  program: string;
  gpa: number;
  year: number;
  bio?: string;
  highlight?: boolean;
  onSelect: (studentId: string) => void;
}

const StudentCard = ({
  name,
  studentId,
  program,
  gpa,
  year,
  bio = "No bio provided",
  highlight = false,
  onSelect,
}: StudentCardProps) => {
  return (
    <div
      className={`bg-white rounded-xl p-6 flex flex-col gap-3
    border-2
    ${
      highlight
        ? "border-blue-500 shadow-md shadow-blue-100"
        : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
    }
    `}
    >
        {/* Name + Program */}
        <div className="flex flex-col">
            <h3 className="font-bold text-gray-900 text-base">{name}</h3>
            <p className="text-sm text-gray-500">{program}</p>
        </div>

        {/* GPA + Year */}
        <div className="felx items-center gap-4 text-sm">
            <span className="font-semibold text-gray-800"> GPA: {gpa.toFixed(1)}</span>
            <span className="text-gray-400">|</span>
            <span className="text-gray-600"> Year {year}</span>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed">{bio}</p>

        {/* Callback Button */}
        <button className="mt-1 text-sm font-medium text-blue-600 hover:underline"
        onClick={()=> onSelect(studentId)}
        >
            Select Student
        </button>
    </div>
  );
};

export default StudentCard;
