import React from "react";
interface UserCardProps {
  name: string;
  email: string;
  role?: "Admin" | "User";
}
const UserCard = ({ name, email, role = "User" }: UserCardProps) => {
  return (
    <div className="border p-4 rounded-lg shadow bg-white">
      <h3 className="font-bold text-lg">{name}</h3>
      <p className="text-gray-500">{email}</p>
      {/* Conditional Rendering */}
      <span
        className={`text-xs p-1 rounded ${
          role === "Admin" ? "bg-red-100 text-red-800" : "bg-gray-100"
        }`}
      >
        {role}
      </span>
    </div>
  );
};

export default UserCard;
