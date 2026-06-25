import { useContext } from "react";
import { BookContext } from "../Global_Context_Cloud/BookContext";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const getPath = (x, y, width, height) => {
  return `M${x},${y + height}
          C${x + width / 3},${y + height} ${x + width / 2},${y + height / 1.5} ${x + width / 2},${y}
          C${x + width / 2},${y + height / 1.5} ${x + (2 * width) / 3},${y + height} ${x + width},${y + height}
          Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

export default function PagesToReadChart() {
  const { readList } = useContext(BookContext);

  // Colors mapping exactly to the 5 peaks in your screenshot
  const colors = ["#008BF8", "#00C592", "#F9B713", "#FF7E40", "#FF0015"];

  if (!readList || readList.length === 0) {
    return (
      <div className="max-w-6xl mx-auto p-12 text-center text-gray-400 font-medium">
        No data available. Please mark books as "Read" first to populate this
        analytical chart view!
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-8 font-sans">
      <div className="bg-[#fcfdfd] border-2 border-[#52a7ef] rounded-3xl p-12 h-137.5 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={readList}
            margin={{ top: 30, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E5E7EB"
            />

            <XAxis
              dataKey="bookName"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#A0AEC0", fontSize: 13 }}
              dy={15}
            />

            <YAxis
              axisLine={false}
              c
              tickLine={false}
              tick={{ fill: "#A0AEC0", fontSize: 13 }}
              domain={[0, "dataMax + 60"]}
              dx={-10}
            />

            <Bar
              dataKey="totalPages"
              shape={<TriangleBar />}
              label={{
                position: "top",
                fill: "#4b5563",
                fontSize: 14,
                fontWeight: "bold",
                dy: -10,
              }}
            >
              {readList.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
