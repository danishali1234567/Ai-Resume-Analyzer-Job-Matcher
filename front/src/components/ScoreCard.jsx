
const ScoreCard = ({ title, score, color = "purple" }) => {
  const safeScore = Math.max(
    0,
    Math.min(100, Number(score) || 0)
  );

  return (
    <div className="score-card">
      <div className={`score-circle ${color}`}>
        <svg viewBox="0 0 120 120">
          <circle
            className="circle-bg"
            cx="60"
            cy="60"
            r="48"
          />

          <circle
            className="circle-progress"
            cx="60"
            cy="60"
            r="48"
            style={{
              strokeDasharray: `${safeScore * 3.02} 302`
            }}
          />
        </svg>

        <strong>{safeScore}%</strong>
      </div>

      <h4>{title}</h4>
    </div>
  );
};

export default ScoreCard;
