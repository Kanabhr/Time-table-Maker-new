import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { apiConnector } from "../../services/apiConnector";
import { classroomApi } from "../../services/apis";
import { toast } from "react-hot-toast";

// Edit icon SVG
const EditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
    strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-blue-600">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M16.862 4.487a2.1 2.1 0 113 2.97l-9.54 9.535a4.2 4.2 0 01-1.516.98l-3.101 1.12
      1.122-3.1a4.2 4.2 0 01.98-1.516l9.535-9.54z"/>
  </svg>
);

// Delete icon SVG
const DeleteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
    strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-red-500">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M6 18L18 6M6 6l12 12"/>
  </svg>
);

export default function ManageClassroomsPanel() {
  const [classrooms, setClassrooms] = useState([]);
  const [createBuildingModal, setCreateBuildingModal] = useState(false);
  const { token } = useSelector((state) => state.auth);

  const fetchClassrooms = async () => {
    try {
      const response = await apiConnector(
        "GET",
        classroomApi.GetAllClasses,
        null,
        { Authorization: `Bearer ${token}` }
      );
      setClassrooms(response.data.data);
      toast.success("Classrooms fetched successfully");
    } catch (error) {
      toast.error("Failed to fetch Classrooms");
    }
  };

  useEffect(() => {
    fetchClassrooms();
    // Optionally, re-fetch when createBuildingModal changes
  }, [createBuildingModal]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center px-4 py-8 md:px-8 md:py-12">
      {/* Header Section */}
      <div className="w-full max-w-screen-2xl mb-8 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2 drop-shadow-lg">
          Manage Classrooms
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          View and manage all classrooms efficiently
        </p>
      </div>

      {/* Card Wrapper */}
      <div className="w-full max-w-screen-2xl bg-white rounded-2xl shadow-lg border border-gray-200 px-4 md:px-6 pt-6 pb-8 relative overflow-hidden">
        {/* Add Classroom Button */}
        <div className="flex justify-end mb-6">
          <button
            className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition duration-200 flex items-center gap-2 shadow-md"
            onClick={() => setCreateBuildingModal(true)}
          >
            {/* Your SVG icon can go here if needed */}
            Add Classroom
          </button>
        </div>

        {/* Classrooms Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-4 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Room No.
                </th>
                <th className="py-4 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Building
                </th>
                <th className="py-4 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Floor
                </th>
                <th className="py-4 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Capacity
                </th>
                <th className="py-4 px-6 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {classrooms.map((room) => (
                <tr
                  key={room.classroomNumber}
                  className="hover:bg-gray-50 transition duration-150"
                >
                  <td className="py-4 px-6 whitespace-nowrap text-sm font-medium text-gray-900">
                    {room.classroomNumber}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-sm text-gray-500">
                    {room?.building?.name}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-sm text-gray-500">
                    {room.floor}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-sm text-gray-500">
                    {room.capacity}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-right text-sm font-medium flex justify-end gap-2">
                    <button
                      className="p-2 hover:bg-blue-100 rounded-lg transition duration-200 bg-blue-50 text-blue-600"
                      title="Edit"
                      // add onClick for edit functionality if needed
                    >
                      <EditIcon />
                    </button>
                    <button
                      className="p-2 hover:bg-red-100 rounded-lg transition duration-200 bg-red-50 text-red-600"
                      title="Delete"
                      // add onClick for delete functionality if needed
                    >
                      <DeleteIcon />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Optionally, show an empty state message */}
          {classrooms.length === 0 && (
            <div className="text-center py-10 text-gray-400">
              No classrooms found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
