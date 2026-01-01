/**
 * Sad Path Analysis Chart Component.
 *
 * Displays a donut chart showing reasons for negative outcomes.
 * Users can edit the data after providing their email.
 */

import { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { supabase } from "../lib/supabase";
import EmailModal from "./EmailModal";
import OverwriteModal from "./OverwriteModal";
import { SadPathData } from "../types/charts";

// Default dummy data matching the image description
const defaultData: SadPathData[] = [
  { label: "Verbal Aggression", value: 5, color: "#86efac" },
  { label: "Customer Hostility", value: 12, color: "#1e40af" },
  { label: "Language Not Supported", value: 15, color: "#1e40af" },
  { label: "Unsupported Language", value: 25, color: "#1e40af" },
  { label: "Incorrect Identity", value: 22, color: "#60a5fa" },
  { label: "Caller ID Issue", value: 4, color: "#60a5fa" },
  { label: "Identity Confirmation Refused", value: 3, color: "#60a5fa" },
];

interface SadPathChartProps {
  onEdit?: () => void;
}

const SadPathChart = ({ onEdit }: SadPathChartProps) => {
  const [data, setData] = useState<SadPathData[]>(defaultData);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showOverwriteModal, setShowOverwriteModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [previousData, setPreviousData] = useState<SadPathData[] | null>(null);

  // Load user's previous data on mount
  useEffect(() => {
    const loadUserData = async () => {
      const email = localStorage.getItem("user_email");
      if (email) {
        const { data: savedData } = await supabase
          .from("user_chart_data")
          .select("*")
          .eq("email", email)
          .eq("chart_type", "sad_path")
          .single();

        if (savedData) {
          setData(savedData.data as SadPathData[]);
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
      .eq("chart_type", "sad_path")
      .single();

    if (previousDataResult) {
      // Show overwrite modal with previous values
      setPreviousData(previousDataResult.data as SadPathData[]);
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

  const handleSave = async (newData: SadPathData[]) => {
    if (!userEmail) return;

    try {
      // Upsert with conflict resolution on unique constraint
      const { error } = await supabase.from("user_chart_data").upsert(
        {
          email: userEmail,
          chart_type: "sad_path",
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
              Sad Path Analysis
            </h2>
            <p className="text-sm text-white/80 font-medium">
              Common failure points and negative outcomes
            </p>
          </div>
          <button
            onClick={handleEdit}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all text-sm font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 active:scale-95"
          >
            {isEditing ? "✏️ Editing..." : "✏️ Edit Values"}
          </button>
        </div>

        <ResponsiveContainer width="100%" height={450}>
          <PieChart margin={{ top: 30, right: 50, bottom: 30, left: 50 }}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={true}
              outerRadius={120}
              innerRadius={70}
              fill="#8884d8"
              dataKey="value"
              stroke="#fff"
              strokeWidth={3}
              label={({
                label,
                percent,
                value,
                cx,
                cy,
                midAngle,
                outerRadius,
              }) => {
                if (percent < 0.03) return null;
                const RADIAN = Math.PI / 180;
                // Position labels outside the donut
                const radius = outerRadius + 20;
                const x = cx + radius * Math.cos(-midAngle * RADIAN);
                const y = cy + radius * Math.sin(-midAngle * RADIAN);

                return (
                  <text
                    x={x}
                    y={y}
                    fill="#ffffff"
                    textAnchor={x > cx ? "start" : "end"}
                    dominantBaseline="central"
                    fontSize={12}
                    fontWeight={600}
                    style={{ pointerEvents: "none" }}
                  >
                    {`${label}: ${value} (${(percent * 100).toFixed(1)}%)`}
                  </text>
                );
              }}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(59, 130, 246, 0.5)",
                borderRadius: "12px",
                boxShadow: "0 8px 32px rgba(59, 130, 246, 0.3)",
                padding: "12px",
                color: "#ffffff",
              }}
              labelStyle={{ color: "#ffffff", fontWeight: 600 }}
              formatter={(value: number, name: string) => [value, name]}
            />
            <Legend
              verticalAlign="bottom"
              height={80}
              wrapperStyle={{ paddingTop: "30px" }}
              iconType="circle"
              formatter={(value) => (
                <span
                  style={{
                    color: "#ffffff",
                    fontSize: "12px",
                    fontWeight: 600,
                  }}
                >
                  {value}
                </span>
              )}
            />
          </PieChart>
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
              label: d.label,
              value: d.value,
            }))}
            chartType="sad_path"
          />
        )}

        {isEditing && (
          <div className="mt-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl">
            <p className="text-sm font-bold text-white mb-5 uppercase tracking-wider flex items-center gap-2">
              <span className="text-xl">📊</span> Edit values:
            </p>
            <div className="space-y-3 max-h-64 overflow-y-auto mb-6 pr-2 custom-scrollbar">
              {data.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <label className="w-48 text-sm text-white font-semibold truncate">
                    {item.label}:
                  </label>
                  <input
                    type="number"
                    value={item.value}
                    onChange={(e) => {
                      const newData = [...data];
                      newData[index].value = Number(e.target.value);
                      setData(newData);
                    }}
                    className="flex-1 px-4 py-2.5 bg-white/20 border-2 border-white/30 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 placeholder-white/50 font-medium backdrop-blur-sm transition-all"
                    min="0"
                  />
                  <div
                    className="w-8 h-8 rounded-lg border-2 border-white/30 shadow-md"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => handleSave(data)}
                className="flex-1 px-6 py-3.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:scale-95"
              >
                💾 Save Changes
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setData(defaultData);
                }}
                className="flex-1 px-6 py-3.5 bg-white/20 border-2 border-white/30 text-white rounded-xl hover:bg-white/30 transition-all font-bold shadow-lg hover:shadow-xl backdrop-blur-sm"
              >
                ✕ Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SadPathChart;
