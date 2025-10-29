import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { apiConnector } from "../../services/apiConnector";
import { labApi } from "../../services/apis";
import { toast } from "react-hot-toast";
import { useSelector } from "react-redux";

export default function Lab() {
    const [labs, setLabs] = useState([]);
    const { token } = useSelector((state) => state.auth);

    const fetchLabs = async () => {
        try {
            const response = await apiConnector(
                "GET",
                labApi.GetAllLabs,
                null,
                { Authorization: `Bearer ${token}` }
            );
            setLabs(response.data.data);
            toast.success("Labs fetched successfully");
        } catch (error) {
            toast.error("Failed to fetch Labs");
        }
    };

    useEffect(() => {
        fetchLabs();
    }, []);

    return (
        <div className="text-white text-3xl font-bold">
            {labs.length === 0 ? "No labs found." : (
                <div className="mt-6">
                    <table className="min-w-full bg-gray-700">
                        <thead>
                            <tr>
                                <th className="py-2 px-4 border-b border-gray-600">Lab Name</th>
                                <th className="py-2 px-4 border-b border-gray-600">Building</th>
                                <th className="py-2 px-4 border-b border-gray-600">Capacity</th>
                                <th className="py-2 px-4 border-b border-gray-600">Actions</th>
                            </tr>   
                        </thead>
                        <tbody>
                            {labs.map((lab) => (
                                <tr key={lab._id}>
                                    <td className="py-2 px-4 border-b border-gray-600">{lab.name}</td>
                                    <td className="py-2 px-4 border-b border-gray-600">{lab.buildingName}</td>
                                    <td className="py-2 px-4 border-b border-gray-600">{lab.capacity}</td>
                                    <td className="py-2 px-4 border-b border-gray-600">
                                        <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-3 rounded">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            

        </div>
    )
}