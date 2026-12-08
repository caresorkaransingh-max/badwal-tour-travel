"use client";
import { useEffect, useRef, useState } from "react";

export default function ScrollLitText({
  children,
  className = "",
  as: Tag = "div",
}) {
  const ref = useRef(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{
        opacity: lit ? 1 : 0.35,
        transform: lit ? "translateY(0px)" : "translateY(14px)",
        filter: lit ? "brightness(1)" : "brightness(0.75)",
        transition:
          "opacity 650ms ease-out, transform 650ms cubic-bezier(0.22, 1, 0.36, 1), filter 650ms ease-out",
      }}
      className={className}
    >
      {children}
    </Tag>
  );
}