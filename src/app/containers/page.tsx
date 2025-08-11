"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Select from "react-select";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { FiDownload } from "react-icons/fi";

const tankOptions = [
  { value: "Tank 1", label: "Tank 1" },
  { value: "Tank 2", label: "Tank 2" },
  { value: "Tank 3", label: "Tank 3" },
  { value: "Tank 4", label: "Tank 4" },
];

const dummyLineData = [
  { name: "Jan", value: 400 },
  { name: "Feb", value: 600 },
  { name: "Mar", value: 800 },
  { name: "Apr", value: 500 },
];

const dummyBarData = [
  { name: "Tank 1", volume: 120 },
  { name: "Tank 2", volume: 300 },
  { name: "Tank 3", volume: 200 },
  { name: "Tank 4", volume: 150 },
];

export default function AnalyticsPage() {
  const [formData, setFormData] = useState({
    vesselName: "",
    eta: "",
    cargoVolume: "",
    apiGravity: "",
    tanks: [] as any[],
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleExport = () => {
    // Replace with real export logic
    alert("Exporting analytical data...");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-8">
      <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
        <h1 className="text-2xl font-bold">
          Crude Oil Discharge Simulator - Kemari Port to PARCO TS-1
        </h1>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg shadow"
        >
          <FiDownload />
          Export
        </button>
      </div>

      <div className="flex flex-col md:flex-row h-[80vh]">
        {/* Form */}
        <motion.div
          initial={{ x: 0 }}
          animate={submitted ? { x: 0, width: "25%" } : { x: 0, width: "100%" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className={`bg-gray-800 p-6 rounded-lg shadow-lg overflow-auto ${
            submitted ? "md:mr-4" : ""
          }`}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-xl font-bold mb-4">Vessel Information</h2>

            <div>
              <label className="block text-sm mb-1">Vessel Name</label>
              <input
                type="text"
                value={formData.vesselName}
                onChange={(e) => handleChange("vesselName", e.target.value)}
                className="w-full p-2 rounded text-black"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">ETA at Port</label>
              <input
                type="datetime-local"
                value={formData.eta}
                onChange={(e) => handleChange("eta", e.target.value)}
                className="w-full p-2 rounded text-black"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">
                Crude Cargo Volume (MT)
              </label>
              <input
                type="number"
                value={formData.cargoVolume}
                onChange={(e) => handleChange("cargoVolume", e.target.value)}
                className="w-full p-2 rounded text-black"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">API Gravity</label>
              <input
                type="number"
                value={formData.apiGravity}
                onChange={(e) => handleChange("apiGravity", e.target.value)}
                className="w-full p-2 rounded text-black"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">
                Select Tanks at PARCO TS-1
              </label>
              <Select
                options={tankOptions}
                value={formData.tanks}
                onChange={(val) => handleChange("tanks", val)}
                isMulti
                className="text-black"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg shadow"
              >
                Submit
              </button>
            </div>
          </form>
        </motion.div>

        {/* Graphs */}
        {submitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 md:mt-0"
          >
            <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
              <h3 className="mb-2 font-semibold">Monthly Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dummyLineData}>
                  <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#4ade80"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
              <h3 className="mb-2 font-semibold">Tank Volumes</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dummyBarData}>
                  <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="volume" fill="#60a5fa" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
