import { useMemo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  type Icon as PhosphorIcon,
  CheckSquare,
  NotePencil,
  CalendarDots,
  Target,
  ChartLineUp,
  Lightning,
  Timer,
  Trophy,
} from "@phosphor-icons/react";
import "./Dashboard.css";

/* ── Greeting helper ─────────────────────────────────────────── */
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

/* ── Star particle canvas ────────────────────────────────────── */
interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
}

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const stars: Star[] = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.3,
      alpha: Math.random() * 0.6 + 0.1,
      speed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf: number;
    let t = 0;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      t += 0.016;

      for (const s of stars) {
        const a = s.alpha * (0.5 + 0.5 * Math.sin(t * s.speed * 40 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

/* ── Feature card data ───────────────────────────────────────── */
interface FeatureCardData {
  title: string;
  description: string;
  Icon: PhosphorIcon;
  from: string;
  to: string;
  count: number | string;
  countLabel: string;
}

const FEATURE_CARDS: FeatureCardData[] = [
  {
    title: "Todo Tasks",
    description: "Track and manage your daily tasks efficiently",
    Icon: CheckSquare,
    from: "#7C3AED",
    to: "#A855F7",
    count: 0,
    countLabel: "tasks today",
  },
  {
    title: "Quick Notes",
    description: "Capture your ideas and thoughts in seconds",
    Icon: NotePencil,
    from: "#0EA5E9",
    to: "#38BDF8",
    count: 0,
    countLabel: "notes saved",
  },
  {
    title: "Calendar",
    description: "View upcoming events and plan your week ahead",
    Icon: CalendarDots,
    from: "#10B981",
    to: "#34D399",
    count: 0,
    countLabel: "events this week",
  },
  {
    title: "Focus Mode",
    description: "Boost your productivity with timed sessions",
    Icon: Lightning,
    from: "#F59E0B",
    to: "#FBBF24",
    count: 0,
    countLabel: "sessions done",
  },
  {
    title: "Goals",
    description: "Set milestones and track long-term objectives",
    Icon: Target,
    from: "#EF4444",
    to: "#F87171",
    count: 0,
    countLabel: "goals in progress",
  },
  {
    title: "Statistics",
    description: "Visualize your productivity trends over time",
    Icon: ChartLineUp,
    from: "#6366F1",
    to: "#818CF8",
    count: 0,
    countLabel: "this week",
  },
  {
    title: "Time Tracker",
    description: "Log hours spent on projects and activities",
    Icon: Timer,
    from: "#EC4899",
    to: "#F472B6",
    count: "0h",
    countLabel: "logged today",
  },
  {
    title: "Achievements",
    description: "Celebrate milestones and unlock new badges",
    Icon: Trophy,
    from: "#14B8A6",
    to: "#2DD4BF",
    count: 0,
    countLabel: "badges earned",
  },
];

/* ── Feature card component ──────────────────────────────────── */
function FeatureCard({
  title,
  description,
  Icon,
  from,
  to,
  count,
  countLabel,
}: FeatureCardData) {
  return (
    <div
      className="feature-card"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      <div className="feature-card__circle-1" />
      <div className="feature-card__circle-2" />

      <div className="feature-card__body">
        <div className="feature-card__top">
          <div className="feature-card__icon-wrap">
            <Icon size={18} weight="duotone" className="text-white" />
          </div>
          <div className="text-right">
            <p className="feature-card__count">{count}</p>
            <p className="feature-card__count-label">{countLabel}</p>
          </div>
        </div>
        <h3 className="feature-card__title">{title}</h3>
        <p className="feature-card__desc">{description}</p>
      </div>
    </div>
  );
}

/* ================================================================
   Dashboard page
   ================================================================ */
export default function Dashboard() {
  const greeting = useMemo(() => getGreeting(), []);

  return (
    <div className="dashboard">
      <StarField />
      <div className="dashboard__content">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="dashboard__greeting"
        >
          <h2 className="dashboard__greeting-title">{greeting} 🌌</h2>
          <p className="dashboard__greeting-sub">
            Welcome to your Cosmos — pick a feature to dive in.
          </p>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
        >
          <h3 className="dashboard__section-label">Your Cosmos</h3>
          <div className="feature-grid">
            {FEATURE_CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.12 + i * 0.06,
                  ease: "easeOut",
                }}
              >
                <FeatureCard {...card} />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
