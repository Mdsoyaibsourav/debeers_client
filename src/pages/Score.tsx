import { useGetSingleUserQuery } from "@/store/api/user/userApi";

const tiers = [
  { label: "0–19", name: "Restricted", color: "#ef4444" },
  { label: "20–39", name: "Low", color: "#f97316" },
  { label: "40–59", name: "Standard", color: "#fbbf24" },
  { label: "60–79", name: "Trusted", color: "#84cc16" },
  { label: "80–100", name: "Prestige", color: "#22c55e" },
];

const Score = () => {
  const id = localStorage.getItem("userId");
  const userId = id ? parseInt(id) : 0;

  const { data: userData, isLoading } = useGetSingleUserQuery(userId, {
    skip: !userId,
    refetchOnMountOrArgChange: true,
  });

  const score = Math.max(0, Math.min(100, Number(userData?.data?.score || 0)));
  const needleRotation = -90 + (score / 100) * 180;

  const activeTier =
    score >= 80
      ? tiers[4]
      : score >= 60
        ? tiers[3]
        : score >= 40
          ? tiers[2]
          : score >= 20
            ? tiers[1]
            : tiers[0];

  if (isLoading) {
    return (
      <div className="max-w-[500px] mx-auto bg-white min-h-[75vh] flex flex-col items-center justify-center gap-3">
        <div className="w-7 h-7 border border-luxury-border border-t-luxury-ink rounded-full animate-spin" />
        <p className="text-[10px] tracking-[0.22em] uppercase text-luxury-muted">
          Loading Score
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-[500px] mx-auto min-h-screen bg-white text-luxury-ink pb-14">
      {/* Clean White Header */}
      <section className="px-6 pt-10 pb-7 text-center bg-white border-b border-luxury-border">
        <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-2">
          Member Standing
        </p>
        <h1 className="text-[24px] leading-[1.2] tracking-[0.08em] font-light uppercase text-luxury-ink">
          Honor Score
        </h1>
        <p className="text-[12px] text-luxury-muted mt-2 max-w-[290px] mx-auto leading-relaxed">
          Your reputation tier reflects completed curations and timely account
          standing.
        </p>
      </section>

      {/* Current Score Strip */}
      <section className="px-6 py-5 bg-[#FAFAFA] border-b border-luxury-border flex items-center justify-between">
        <div>
          <span className="text-[9.5px] tracking-[0.2em] uppercase text-luxury-muted block">
            Current Standing
          </span>
          <span className="text-[14px] tracking-[0.06em] uppercase font-medium text-luxury-ink mt-0.5 block">
            {activeTier.name}
          </span>
        </div>
        <div className="text-right">
          <span className="text-[26px] leading-none font-normal text-luxury-ink">
            {score}
          </span>
          <span className="text-[12px] text-luxury-muted ml-1">/ 100</span>
        </div>
      </section>

      {/* Gauge Section (Original Colors Restored) */}
      <section className="px-6 pt-9 pb-7 text-center border-b border-luxury-border">
        <div className="relative w-full max-w-[320px] mx-auto">
          <svg viewBox="0 0 220 130" className="w-full overflow-visible">
            {/* Soft background arc track */}
            <path
              d="M 24 112 A 86 86 0 0 1 196 112"
              fill="none"
              stroke="#EFECE7"
              strokeWidth="16"
            />

            {/* 5 Original Vibrant Gauge Segments */}
            <path
              d="M 24 112 A 86 86 0 0 1 40.4 61.5"
              fill="none"
              stroke="#ef4444"
              strokeWidth="16"
            />
            <path
              d="M 41.6 59.9 A 86 86 0 0 1 83.4 30.2"
              fill="none"
              stroke="#f97316"
              strokeWidth="16"
            />
            <path
              d="M 85.3 29.6 A 86 86 0 0 1 134.7 29.6"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="16"
            />
            <path
              d="M 136.6 30.2 A 86 86 0 0 1 178.4 59.9"
              fill="none"
              stroke="#84cc16"
              strokeWidth="16"
            />
            <path
              d="M 179.6 61.5 A 86 86 0 0 1 196 112"
              fill="none"
              stroke="#22c55e"
              strokeWidth="16"
            />

            {/* Animated Needle */}
            <g
              transform={`rotate(${needleRotation}, 110, 112)`}
              style={{ transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
              <polygon points="110,36 106.5,112 113.5,112" fill="#111111" />
            </g>

            {/* Center Pivot */}
            <circle cx="110" cy="112" r="11" fill="#111111" />
            <circle cx="110" cy="112" r="4" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Clean Points Readout */}
        <div
          className="mt-4 inline-flex flex-col items-center px-7 py-3 bg-[#FAFAFA] border-2"
          style={{ borderColor: activeTier.color }}
        >
          <span className="text-[28px] leading-none font-normal text-luxury-ink">
            {score}
          </span>
          <span className="text-[9.5px] tracking-[0.22em] uppercase text-luxury-muted mt-1.5">
            Points
          </span>
        </div>

        {/* Tier Legend */}
        <div className="mt-7 grid grid-cols-5 gap-1.5">
          {tiers.map((tier) => {
            const isActive = tier.name === activeTier.name;
            return (
              <div
                key={tier.label}
                className={`py-2 px-1 border text-center transition-colors ${
                  isActive
                    ? "border-luxury-ink bg-[#FAFAFA]"
                    : "border-transparent"
                }`}
              >
                <span
                  className="block w-full h-[3px] mb-1.5"
                  style={{ backgroundColor: tier.color }}
                />
                <span className="text-[9.5px] font-medium text-luxury-ink block">
                  {tier.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reputation Rules */}
      <section className="px-6 pt-8">
        <div className="mb-4">
          <p className="text-[10px] tracking-[0.22em] uppercase text-luxury-muted mb-1">
            Guidelines
          </p>
          <h2 className="text-[16px] tracking-[0.08em] uppercase font-light text-luxury-ink">
            Reputation Rules
          </h2>
        </div>

        <ul className="divide-y divide-luxury-border border-y border-luxury-border text-[12.5px] text-luxury-muted leading-[1.65]">
          <li className="py-3.5 flex gap-3">
            <span className="text-[10px] tracking-[0.14em] text-luxury-ink font-medium shrink-0 pt-0.5">
              01
            </span>
            <span>
              Each completed 2 rounds of purchase will award 2 Honor Score
              points.
            </span>
          </li>
          <li className="py-3.5 flex gap-3">
            <span className="text-[10px] tracking-[0.14em] text-luxury-ink font-medium shrink-0 pt-0.5">
              02
            </span>
            <span>
              Completing special purchases awards extra commission and bonus
              points.
            </span>
          </li>
          <li className="py-3.5 flex gap-3">
            <span className="text-[10px] tracking-[0.14em] text-luxury-ink font-medium shrink-0 pt-0.5">
              03
            </span>
            <span>
              If a purchase remains uncompleted for too long, your Honor Score
              will decrease.
            </span>
          </li>
          <li className="py-3.5 flex gap-3">
            <span className="text-[10px] tracking-[0.14em] text-luxury-ink font-medium shrink-0 pt-0.5">
              04
            </span>
            <span>
              When membership reaches 100 points, you may apply for a full
              amount Cash Out. Lower points during Cash Out may require Honor
              Score assurance.
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
};

export default Score;
