"use client";

const BUBBLES = [
  { left: "6%", size: 10, duration: "9s", delay: "0s", opacity: 0.25 },
  { left: "14%", size: 16, duration: "12s", delay: "1.5s", opacity: 0.2 },
  { left: "22%", size: 8, duration: "8s", delay: "0.8s", opacity: 0.3 },
  { left: "31%", size: 14, duration: "11s", delay: "2.2s", opacity: 0.18 },
  { left: "40%", size: 12, duration: "10s", delay: "0.4s", opacity: 0.25 },
  { left: "49%", size: 18, duration: "13s", delay: "3s", opacity: 0.16 },
  { left: "58%", size: 9, duration: "8.5s", delay: "1.2s", opacity: 0.28 },
  { left: "67%", size: 15, duration: "11.5s", delay: "2.5s", opacity: 0.2 },
  { left: "76%", size: 11, duration: "9.5s", delay: "0.6s", opacity: 0.24 },
  { left: "85%", size: 17, duration: "12.5s", delay: "1.9s", opacity: 0.18 },
  { left: "92%", size: 10, duration: "9s", delay: "2.8s", opacity: 0.26 },
];

export default function BubbleAnimation() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
    >
      <style jsx>{`
        @keyframes heroBubbleFloat {
          0% {
            transform: translateY(110%) translateX(0px) scale(0.9);
            opacity: 0;
          }
          15% {
            opacity: var(--bubble-opacity, 0.25);
          }
          50% {
            transform: translateY(45%) translateX(12px) scale(1);
          }
          85% {
            opacity: var(--bubble-opacity, 0.25);
          }
          100% {
            transform: translateY(-20%) translateX(-10px) scale(1.05);
            opacity: 0;
          }
        }

        .hero-bubble {
          position: absolute;
          bottom: -24px;
          border-radius: 9999px;
          background: radial-gradient(
            circle at 30% 30%,
            rgba(255, 255, 255, 0.85),
            rgba(250, 204, 21, 0.25) 60%,
            rgba(255, 255, 255, 0.05) 100%
          );
          box-shadow: 0 0 12px rgba(255, 255, 255, 0.2);
          animation-name: heroBubbleFloat;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
      `}</style>

      {BUBBLES.map((b, idx) => (
        <span
          key={idx}
          className="hero-bubble"
          style={{
            left: b.left,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDuration: b.duration,
            animationDelay: b.delay,
            ["--bubble-opacity"]: b.opacity,
          }}
        />
      ))}
    </div>
  );
}