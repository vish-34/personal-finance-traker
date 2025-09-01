import React, { useEffect, useState } from "react";
import { prepareIncomeBarChartData } from "../../Utils/helper"; // you can create this helper similar to expense one
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

const COLORS = ["#10B981", "#34D399"]; // alternating green shades for income

const Last30DaysIncome = ({ data }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (data && data.length > 0) {
      const result = prepareIncomeBarChartData(data);
      setChartData(result);
    }
  }, [data]);

  // fallback message for empty data
  if (!data || data.length === 0) {
    return (
      <div className="card col-span-1 p-4 shadow-md rounded-lg text-center text-gray-400">
        No income data available.
      </div>
    );
  }

  return (
    <div className="card col-span-1 p-4 shadow-md rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-lg font-semibold">Last 30 Days Income</h5>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="source" tick={{ fontSize: 12, fill: "#555" }} />
          <YAxis tick={{ fontSize: 12, fill: "#555" }} />
          <Tooltip formatter={(value) => [`₹${value}`, "Amount"]} cursor={{ fill: "rgba(0,0,0,0.05)" }} />
          <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Last30DaysIncome;
