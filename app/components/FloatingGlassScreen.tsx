"use client";

type FloatingGlassScreenProps = {
  src: string;
  alt: string;
  label?: string;
};

export default function FloatingGlassScreen({
  src,
  alt,
  label,
}: FloatingGlassScreenProps) {
  return (
    <div className="floating-screen-wrap">
      <div className="floating-screen">
        <div className="screen-topbar">
          <div className="screen-dots">
            <span />
            <span />
            <span />
          </div>

          <div className="screen-address">
            {label || "SMG Infrastructure Console"}
          </div>
        </div>

        <img src={src} alt={alt} className="screen-img" />

        <div className="screen-reflection" />
        <div className="screen-glow" />
      </div>
    </div>
  );
}
