export function GlowMark({ size = 120 }: { size?: number }) {
  return (
    <div
      className="gold-mirror sheen relative grid place-items-center rounded-full shadow-[0_25px_60px_-15px_rgba(80,55,10,0.6)] ring-4 ring-white/50 select-none"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span
        className="font-display italic text-white drop-shadow"
        style={{ fontSize: size * 0.72, lineHeight: 1, marginTop: -size * 0.06 }}
      >
        g
      </span>
      <svg
        className="absolute"
        style={{ right: size * 0.12, bottom: size * 0.2, width: size * 0.2 }}
        viewBox="0 0 24 24"
        fill="white"
      >
        <path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0z" />
      </svg>
    </div>
  );
}
