const MiniChart = ({ data = [], positive = true }) => {
  if (!data || data.length < 2) return null;

  const max = Math.max(...data);
  const min = Math.min(...data);

  // important fix (NaN avoid)
  const range = max - min === 0 ? 1 : max - min;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = ((max - value) / range) * 24 + 3;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div
      className={`w-[150px] h-[38px] rounded-md px-1 flex items-center
        ${positive ? "bg-green-100" : "bg-red-100"}`}
    >
      <svg
        viewBox="0 0 100 30"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <polyline
          points={points}
          fill="none"
          stroke={positive ? "#16a34a" : "#dc2626"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default MiniChart;
