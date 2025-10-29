import React, { useEffect } from "react";
import { apiConnector } from "../../services/apiConnector";
import {BuildingApi} from "../../services/apis";
import { toast } from "react-hot-toast";
import { useState } from "react";
import { useSelector } from "react-redux";
import CreateBuilding from "../../components/core/building/createBuildingModal";


export default function Building() {
    const [buildings, setBuildings] = useState([]);
    const [createBuildingModal, setCreateBuildingModal] = useState(false);
    const {token} = useSelector((state) => state.auth);

    const fetchBuildings = async () => {
        try {
            const response = await apiConnector("GET", BuildingApi.GetAllBuildings);
            setBuildings(response.data.data);
            console.log(response);
            toast.success("Buildings fetched successfully");
        } catch (error) {
            toast.error("Failed to fetch buildings");
        }
    }

    useEffect(() => {
        fetchBuildings();
    }, [],[createBuildingModal]);

    return (
        <div className="text-white text-3xl font-bold w-full">
            <div className="p-6 bg-gray-800 rounded-lg shadow-lg flex justify-between items-center w-full">
                <div className="mb-4">
                    <p>
                        Manage Buildings
                    </p>
                    <p>Create and manage building infrastructure</p>
                </div>
                <div>
                    <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" 
                    onClick={() => {
                        setCreateBuildingModal(true);
                    }}>
                        <p>+</p>
                        <span className="ml-2">Add New Building</span>
                        </button>
                </div>
            </div>

            {buildings.length > 0 ? (
                <div className="mt-6">
                    <table className="min-w-full bg-gray-700">
                        <thead>
                            <tr>
                                <th className="py-2 px-4 border-b border-gray-600">Building Name</th>
                                <th className="py-2 px-4 border-b border-gray-600">Location</th>
                                <th className="py-2 px-4 border-b border-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {buildings.map((building) => (
                                <tr key={building._id}>
                                    <td className="py-2 px-4 border-b border-gray-600">{building.name}</td>
                                    <td className="py-2 px-4 border-b border-gray-600">{building.location}</td>
                                    <td className="py-2 px-4 border-b border-gray-600">
                                        <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-1 px-3 rounded mr-2">Edit</button>
                                        <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <p className="mt-6">No buildings available. Please add a new building.</p>
            )}

            {createBuildingModal && (
                <CreateBuilding setCreateBuildingModal={setCreateBuildingModal}  />
            )}
        </div>
    )
}