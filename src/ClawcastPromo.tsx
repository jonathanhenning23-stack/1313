import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  spring,
} from "remotion";

// Color scheme
const COLORS = {
  background: "#0a0a0a",
  backgroundAlt: "#111111",
  red: "#dc2626",
  redGlow: "#ef4444",
  white: "#ffffff",
  gray: "#9ca3af",
};

// Logo/Brand component
const ClawcastLogo: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const glowIntensity = interpolate(
    Math.sin(frame / 10),
    [-1, 1],
    [0.5, 1]
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20 * scale,
        transform: `scale(${scale})`,
      }}
    >
      {/* Claw Icon */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 16,
          background: `linear-gradient(135deg, ${COLORS.red} 0%, ${COLORS.redGlow} 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 ${30 * glowIntensity}px ${COLORS.red}`,
        }}
      >
        <svg
          width="50"
          height="50"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Claw marks */}
          <path d="M4 4 L8 12" />
          <path d="M8 4 L10 12" />
          <path d="M12 4 L12 12" />
          <path d="M16 4 L14 12" />
          <path d="M20 4 L16 12" />
          {/* Base arc */}
          <path d="M6 16 Q12 22 18 16" />
        </svg>
      </div>
      <span
        style={{
          fontSize: 56,
          fontWeight: 800,
          color: COLORS.white,
          fontFamily: "system-ui, sans-serif",
          letterSpacing: "-2px",
        }}
      >
        clawcast
      </span>
    </div>
  );
};

// Scene 1: Intro with logo reveal
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  const subtitleY = interpolate(frame, [30, 50], [30, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 50%, ${COLORS.backgroundAlt} 0%, ${COLORS.background} 70%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Animated background particles */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          overflow: "hidden",
        }}
      >
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: COLORS.red,
              opacity: 0.3,
              left: `${(i * 5) % 100}%`,
              top: `${(i * 7 + frame * 0.5) % 100}%`,
              boxShadow: `0 0 10px ${COLORS.red}`,
            }}
          />
        ))}
      </div>

      <div
        style={{
          opacity,
          transform: `scale(${logoScale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
        }}
      >
        <ClawcastLogo scale={1.5} />
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            fontSize: 32,
            color: COLORS.gray,
            fontFamily: "system-ui, sans-serif",
            fontWeight: 500,
          }}
        >
          Your podcast experience, unleashed
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 2: Feature highlights
const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const features = [
    { icon: "🎧", text: "Premium Audio Quality" },
    { icon: "📱", text: "Seamless Sync Across Devices" },
    { icon: "🔍", text: "Smart Discovery" },
    { icon: "⚡", text: "Lightning Fast" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Red accent lines */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: 2,
          background: `linear-gradient(90deg, transparent 0%, ${COLORS.red} 50%, transparent 100%)`,
          top: "20%",
          opacity: 0.5,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: 2,
          background: `linear-gradient(90deg, transparent 0%, ${COLORS.red} 50%, transparent 100%)`,
          bottom: "20%",
          opacity: 0.5,
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
          padding: 80,
        }}
      >
        {features.map((feature, index) => {
          const delay = index * 10;
          const featureOpacity = interpolate(
            frame,
            [delay, delay + 20],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const featureX = interpolate(
            frame,
            [delay, delay + 20],
            [index % 2 === 0 ? -50 : 50, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          return (
            <div
              key={index}
              style={{
                opacity: featureOpacity,
                transform: `translateX(${featureX}px)`,
                display: "flex",
                alignItems: "center",
                gap: 24,
                background: COLORS.backgroundAlt,
                padding: "30px 40px",
                borderRadius: 16,
                border: `1px solid ${COLORS.red}33`,
                boxShadow: `0 4px 30px rgba(0,0,0,0.5)`,
              }}
            >
              <span style={{ fontSize: 48 }}>{feature.icon}</span>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 600,
                  color: COLORS.white,
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                {feature.text}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Scene 3: App mockup showcase
const AppShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const phoneRotation = interpolate(frame, [0, 120], [-5, 5]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${COLORS.background} 0%, #1a0a0a 100%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Glowing background circle */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.red}22 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />

      {/* Phone mockup */}
      <div
        style={{
          transform: `scale(${phoneScale}) rotate(${phoneRotation}deg)`,
          width: 320,
          height: 640,
          background: COLORS.backgroundAlt,
          borderRadius: 40,
          border: `3px solid ${COLORS.red}`,
          boxShadow: `0 0 60px ${COLORS.red}44, 0 20px 60px rgba(0,0,0,0.8)`,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Status bar */}
        <div
          style={{
            height: 44,
            background: COLORS.background,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 80,
              height: 24,
              background: COLORS.background,
              borderRadius: 12,
            }}
          />
        </div>

        {/* App content */}
        <div style={{ flex: 1, padding: 20 }}>
          {/* Now Playing */}
          <div
            style={{
              background: COLORS.background,
              borderRadius: 16,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                width: "100%",
                height: 200,
                background: `linear-gradient(135deg, ${COLORS.red} 0%, ${COLORS.redGlow} 100%)`,
                borderRadius: 12,
                marginBottom: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  background: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: "20px solid #0a0a0a",
                    borderTop: "12px solid transparent",
                    borderBottom: "12px solid transparent",
                    marginLeft: 6,
                  }}
                />
              </div>
            </div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: COLORS.white,
                fontFamily: "system-ui, sans-serif",
              }}
            >
              The Tech Hour
            </div>
            <div
              style={{
                fontSize: 14,
                color: COLORS.gray,
                fontFamily: "system-ui, sans-serif",
              }}
            >
              Episode 142
            </div>
          </div>

          {/* Playlist items */}
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 0",
                borderBottom: `1px solid ${COLORS.backgroundAlt}`,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  background: i === 1 ? COLORS.red : COLORS.backgroundAlt,
                  borderRadius: 8,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    height: 12,
                    width: "80%",
                    background: COLORS.gray,
                    borderRadius: 4,
                    marginBottom: 6,
                    opacity: 0.3,
                  }}
                />
                <div
                  style={{
                    height: 10,
                    width: "50%",
                    background: COLORS.gray,
                    borderRadius: 4,
                    opacity: 0.2,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Side text */}
      <div
        style={{
          position: "absolute",
          right: 100,
          textAlign: "left",
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: COLORS.white,
            fontFamily: "system-ui, sans-serif",
            marginBottom: 16,
          }}
        >
          Beautiful
          <br />
          <span style={{ color: COLORS.red }}>Interface</span>
        </div>
        <div
          style={{
            fontSize: 24,
            color: COLORS.gray,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          Designed for podcast lovers
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 4: Call to action
const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 100 },
  });

  const buttonScale = spring({
    frame: frame - 30,
    fps,
    config: { damping: 8, stiffness: 120 },
  });

  const pulseScale = interpolate(
    Math.sin(frame / 8),
    [-1, 1],
    [1, 1.05]
  );

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 100%, ${COLORS.red}22 0%, ${COLORS.background} 50%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Animated ring */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          border: `2px solid ${COLORS.red}33`,
          borderRadius: "50%",
          transform: `scale(${pulseScale})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          border: `2px solid ${COLORS.red}22`,
          borderRadius: "50%",
          transform: `scale(${pulseScale * 1.1})`,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 50,
          transform: `scale(${logoScale})`,
        }}
      >
        <ClawcastLogo scale={1.8} />

        <div
          style={{
            transform: `scale(${Math.max(0, buttonScale)})`,
            background: `linear-gradient(135deg, ${COLORS.red} 0%, ${COLORS.redGlow} 100%)`,
            padding: "24px 64px",
            borderRadius: 100,
            boxShadow: `0 0 40px ${COLORS.red}66`,
          }}
        >
          <span
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: COLORS.white,
              fontFamily: "system-ui, sans-serif",
            }}
          >
            Start Listening Today
          </span>
        </div>

        <div
          style={{
            fontSize: 28,
            color: COLORS.gray,
            fontFamily: "system-ui, sans-serif",
            opacity: interpolate(frame, [50, 70], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          clawcast.app
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Main composition
export const ClawcastPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLORS.background }}>
      {/* Scene 1: Intro (0-4 seconds) */}
      <Sequence from={0} durationInFrames={120}>
        <IntroScene />
      </Sequence>

      {/* Scene 2: Features (4-8 seconds) */}
      <Sequence from={120} durationInFrames={120}>
        <FeaturesScene />
      </Sequence>

      {/* Scene 3: App Showcase (8-12 seconds) */}
      <Sequence from={240} durationInFrames={120}>
        <AppShowcaseScene />
      </Sequence>

      {/* Scene 4: CTA (12-15 seconds) */}
      <Sequence from={360} durationInFrames={90}>
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
