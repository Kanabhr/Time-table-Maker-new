import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { ImCancelCircle } from "react-icons/im";
import { FaBuilding, FaLayerGroup, FaFlask, FaChalkboardTeacher } from "react-icons/fa";
import { FiCheckCircle } from "react-icons/fi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { apiConnector } from "../../../services/apiConnector";
import { BuildingApi } from "../../../services/apis";
import { useSelector } from "react-redux";

export default function CreateBuilding({ setCreateBuildingModal }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const {token} = useSelector((state) => state.auth);

  const onSubmit = async (data) => {
    setLoading(true);
    const response = await apiConnector("POST", BuildingApi.CreateBuilding, data , {
        Authorization: `Bearer ${token}`
        });
    await new Promise(res => setTimeout(res, 1500));
    console.log("Building Data Submitted: ", data);
    toast.success("Building created successfully!");
    setLoading(false);
    setCreateBuildingModal(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-xl z-50 animate-fadeIn">
      <div className="relative w-full max-w-xl bg-gradient-to-br from-slate-900/80 to-slate-800/80 
                      rounded-3xl border border-slate-700/60 shadow-[0_8px_60px_rgba(0,0,0,0.6)] 
                      overflow-hidden backdrop-saturate-150">
        {/* HEADER */}
        <div className="flex justify-between items-center px-8 py-5 border-b border-white/10">
          <div className="flex items-center gap-2 text-white">
            <FaBuilding className="text-blue-400 text-xl" />
            <h2 className="text-lg font-semibold tracking-wide">Create Building</h2>
          </div>
          <button onClick={() => setCreateBuildingModal(false)} className="text-yellow-600 hover:text-red-400 transition-all">
            <ImCancelCircle size={20} />
          </button>
        </div>

        {/* BODY */}
        <form onSubmit={handleSubmit(onSubmit)} className="px-8 py-6 space-y-6 text-gray-200">
          {/* NAME */}
          {/* numberOfFloors, numberOfClassrooms,numberOfLabs,Classrooms,Labs */}
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-300">Building Name</label>
            <div className="relative group">
              <FaBuilding className="absolute left-3 top-3 text-slate-400" />
              <input
                {...register("name", { required: "Enter building name" })}
                type="text"
                placeholder="Science Center"
                className="w-full pl-10 pr-3 py-3 rounded-lg bg-slate-900/60 text-white placeholder-slate-500 
                          border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 
                          outline-none transition-all"
              />
            </div>
            {errors.name && <p className="text-red-400 mt-1 text-xs">{errors.name.message}</p>}
          </div>

          {/* GRID FIELDS */}
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { name: "numberOfFloors", label: "Floors", icon: FaLayerGroup, placeholder: "Ex: 5" },
              { name: "numberOfLabs", label: "Labs", icon: FaFlask, placeholder: "Ex: 3" },
              { name: "numberOfClassrooms", label: "Classrooms", icon: FaChalkboardTeacher, placeholder: "Ex: 20" },
            ].map((f, i) => (
              <div key={i}>
                <label className="block text-sm font-medium mb-1 text-slate-300">{f.label}</label>
                <div className="relative">
                  <f.icon className="absolute left-3 top-3 text-slate-400" />
                  <input
                    type="number"
                    {...register(f.name, { required: true, min: 0 })}
                    placeholder={f.placeholder}
                    className="w-full pl-10 pr-3 py-3 rounded-lg bg-slate-900/60 text-white 
                              border border-slate-700 focus:border-blue-500 focus:ring-2 
                              focus:ring-blue-500/40 outline-none transition-all"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold text-white 
                       flex justify-center items-center gap-2 transition-all duration-300 
                       ${loading ? 'bg-slate-600 cursor-not-allowed' :
                       'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:scale-[1.02] shadow-lg shadow-indigo-600/30'}`}
          >
            {loading ? <AiOutlineLoading3Quarters className="animate-spin" /> : <FiCheckCircle />}
            {loading ? "Creating..." : "Create"}
          </button>
        </form>

        {/* FOOTER */}
        <div className="flex justify-end px-8 py-4 border-t border-white/10 text-slate-400">
          <button onClick={() => setCreateBuildingModal(false)} className="hover:text-blue-400 transition">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
