/**
 * Call Duration Analysis Chart Component.
 *
 * Displays an area chart showing call duration distribution.
 * Users can edit the data after providing their email.
 */

import { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { supabase } from "../lib/supabase";
import EmailModal from "./EmailModal";
import OverwriteModal from "./OverwriteModal";
import { CallDurationData } from "../types/charts";

// Default dummy data - bell curve distribution
const defaultData: CallDurationData[] = [
  { time: "0-30s", duration: 5 },
  { time: "30-60s", duration: 15 },
  { time: "1-2min", duration: 35 },
  { time: "2-3min", duration: 50 },
  { time: "3-4min", duration: 45 },
  { time: "4-5min", duration: 30 },
  { time: "5-10min", duration: 20 },
  { time: "10+min", duration: 10 },
];

interface CallDurationChartProps {
  onEdit?: () => void;
}

const CallDurationChart = ({ onEdit }: CallDurationChartProps) => {
  const [data, setData] = useState<CallDurationData[]>(defaultData);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showOverwriteModal, setShowOverwriteModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [previousData, setPreviousData] = useState<CallDurationData[] | null>(
    null
  );

  // Load user's previous data on mount
  useEffect(() => {
    const loadUserData = async () => {
      const email = localStorage.getItem("user_email");
      if (email) {
        const { data: savedData } = await supabase
          .from("user_chart_data")
          .select("*")
          .eq("email", email)
          .eq("chart_type", "call_duration")
          .single();

        if (savedData) {
          setData(savedData.data as CallDurationData[]);
          setUserEmail(email);
        }
      }
    };
    loadUserData();
  }, []);

  const handleEdit = () => {
    if (userEmail) {
      setIsEditing(true);
    } else {
      setShowEmailModal(true);
    }
  };

  const handleEmailSubmit = async (email: string) => {
    setPendingEmail(email);

    // Check for previous data
    const { data: previousDataResult } = await supabase
      .from("user_chart_data")
      .select("*")
      .eq("email", email)
      .eq("chart_type", "call_duration")
      .single();

    if (previousDataResult) {
      // Show overwrite modal with previous values
      setPreviousData(previousDataResult.data as CallDurationData[]);
      setShowEmailModal(false);
      setShowOverwriteModal(true);
    } else {
      // No previous data, proceed directly
      localStorage.setItem("user_email", email);
      setUserEmail(email);
      setShowEmailModal(false);
      setIsEditing(true);
    }
  };

  const handleOverwriteConfirm = () => {
    if (pendingEmail && previousData) {
      // Load previous data for editing
      setData(previousData);
    }
    if (pendingEmail) {
      localStorage.setItem("user_email", pendingEmail);
      setUserEmail(pendingEmail);
    }
    setShowOverwriteModal(false);
    setIsEditing(true);
    setPendingEmail(null);
    setPreviousData(null);
  };

  const handleOverwriteCancel = () => {
    setShowOverwriteModal(false);
    setPendingEmail(null);
    setPreviousData(null);
  };

  const handleSave = async (newData: CallDurationData[]) => {
    if (!userEmail) return;

    try {
      // Upsert with conflict resolution on unique constraint
      const { error } = await supabase.from("user_chart_data").upsert(
        {
          email: userEmail,
          chart_type: "call_duration",
          data: newData,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "email,chart_type",
        }
      );

      if (error) throw error;

      setData(newData);
      setIsEditing(false);
      onEdit?.();
    } catch (error: any) {
      console.error("Error saving data:", error);
      if (error?.message?.includes("Invalid API key")) {
        alert(
          "Invalid API key. Please check your VITE_SUPABASE_ANON_KEY in the .env file.\n\nMake sure you're using the ANON/PUBLIC key (not service_role key)."
        );
      } else {
        alert(
          `Failed to save data: ${
            error?.message || "Unknown error"
          }. Please try again.`
        );
      }
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 hover:shadow-2xl hover:border-white/30 transition-all duration-500 relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">
              Call Duration Analysis
            </h2>
            <p className="text-sm text-white/80 font-medium">Distribution of call durations across time intervals</p>
          </div>
          <button
            onClick={handleEdit}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all text-sm font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 active:scale-95"
          >
            {isEditing ? "✏️ Editing..." : "✏️ Edit Values"}
          </button>
        </div>

      <ResponsiveContainer width="100%" height={350}>
        <AreaChart
          data={data}
          margin={{ top: 20, right: 20, left: 10, bottom: 10 }}
        >
          <defs>
            <linearGradient id="colorDuration" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0.2} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" strokeOpacity={0.3} />
          <XAxis
            dataKey="time"
            tick={{ fill: "#ffffff", fontSize: 12, fontWeight: 600 }}
            axisLine={{ stroke: "rgba(255,255,255,0.3)", strokeWidth: 2 }}
          />
          <YAxis
            tick={{ fill: "#ffffff", fontSize: 12, fontWeight: 600 }}
            axisLine={{ stroke: "rgba(255,255,255,0.3)", strokeWidth: 2 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(99, 102, 241, 0.5)",
              borderRadius: "12px",
              boxShadow: "0 8px 32px rgba(99, 102, 241, 0.3)",
              color: "#ffffff",
              padding: "12px",
            }}
            labelStyle={{ color: "#ffffff", fontWeight: 600 }}
          />
          <Area
            type="monotone"
            dataKey="duration"
            stroke="#6366f1"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorDuration)"
            filter="url(#glow)"
          />
        </AreaChart>
      </ResponsiveContainer>

      {showEmailModal && (
        <EmailModal
          onClose={() => setShowEmailModal(false)}
          onSubmit={handleEmailSubmit}
        />
      )}

      {showOverwriteModal && previousData && pendingEmail && (
        <OverwriteModal
          onClose={handleOverwriteCancel}
          onConfirm={handleOverwriteConfirm}
          previousValues={previousData.map((d) => ({
            label: d.time,
            value: d.duration,
          }))}
          chartType="call_duration"
        />
      )}

      {isEditing && (
        <div className="mt-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl">
          <p className="text-sm font-bold text-white mb-5 uppercase tracking-wider flex items-center gap-2">
            <span className="text-xl">📊</span> Edit values:
          </p>
          <div className="space-y-3 mb-6">
            {data.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <label className="w-28 text-sm text-white font-semibold">
                  {item.time}:
                </label>
                <input
                  type="number"
                  value={item.duration}
                  onChange={(e) => {
                    const newData = [...data];
                    newData[index].duration = Number(e.target.value);
                    setData(newData);
                  }}
                  className="flex-1 px-4 py-2.5 bg-white/20 border-2 border-white/30 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 placeholder-white/50 font-medium backdrop-blur-sm transition-all"
                />
              </div>
            ))}
          </div>
          <button
            onClick={() => handleSave(data)}
            className="w-full px-6 py-3.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:scale-95"
          >
            💾 Save Changes
          </button>
        </div>
      )}
      </div>
    </div>
  );
};

export default CallDurationChart;
