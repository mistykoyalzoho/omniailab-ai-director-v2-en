// ---
// name: omniailab-motion-demo-carousel3-d
// description: Circular Carousel — 3D Carousel gallery (motion-lab finalized design converted to native Remotion)
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// Circular Carousel — 3D Carousel gallery (motion-lab finalized design converted to native Remotion)
// 8 cards arranged in a circle using sin/cos and rotating uniformly as a full ring; each card only revolves around the Y axis and billboards outward,
// with front and back double-sided identical textures + backface-visibility:hidden, ensuring cards are upright and never inverted at any time;
// Camera is fixed throughout (shallow high-angle close-up), formula angle=i*360/n+frame*speed.
// Design coordinates 480×270 (DesignStage proportionally scaled), parameter table values calibrated to this coordinate system.
import React from 'react';
import { DesignStage, useT } from '../../_fixtures/Motion';

export const CAROUSEL_3D_DURATION = 168; // 5600ms @30fps

const N = 8;
const RADIUS = 190;
const ICONS = ['◆', '●', '▲', '■', '✦', '◗', '⬢', '◉'];

export const Carousel3D: React.FC = () => {
  const t = useT();
  const spin = t * 360; // Entire shot completes exactly 1 revolution for looping
  return (
    <DesignStage bg="#0a0b10">
      {/* 3D Scene: perspective 950px + radial gradient night sky */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          perspective: '950px',
          background: 'radial-gradient(ellipse at 50% 55%,#131120 0%,#0a0b10 75%)',
        }}
      >
        {/* Camera fixed throughout: shallow high-angle close-up, no dolly zoom or angle change */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 0,
            height: 0,
            transformStyle: 'preserve-3d',
            willChange: 'transform',
            transform: 'translateZ(-90px) rotateX(-8deg) translateY(-10px)',
          }}
        >
          {/* Ring carrier: the only per-frame variable, entire ring rotates uniformly around the Y axis */}
          <div
            style={{
              position: 'absolute',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
              transform: `rotateY(${spin}deg)`,
            }}
          >
            {Array.from({ length: N }, (_, i) => {
              const hue = 200 + i * 22;
              // Front and back double-sided identical textures + backface-visibility:hidden:
              // Viewed from outside/inside the ring, it is always the same upright, unmirrored card
              const faceStyle: React.CSSProperties = {
                position: 'absolute',
                inset: 0,
                borderRadius: 9,
                boxSizing: 'border-box',
                padding: 10,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background: `linear-gradient(160deg,hsl(${hue},60%,42%),hsl(${hue + 28},70%,20%))`,
                border: `1px solid hsla(${hue},80%,75%,.5)`,
                boxShadow: `0 12px 34px rgba(0,0,0,.5), inset 0 1px 0 hsla(${hue},80%,85%,.35)`,
                fontFamily: '-apple-system,system-ui,sans-serif',
                color: '#f2f5fb',
              };
              const face = (
                <>
                  <div style={{ fontSize: 24 }}>{ICONS[i]}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, marginTop: 34 }}>
                    CARD 0{i + 1}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      height: 4,
                      width: '70%',
                      borderRadius: 2,
                      background: 'rgba(255,255,255,.4)',
                    }}
                  />
                  <div
                    style={{
                      marginTop: 4,
                      height: 4,
                      width: '45%',
                      borderRadius: 2,
                      background: 'rgba(255,255,255,.22)',
                    }}
                  />
                </>
              );
              return (
                // Card container only handles positioning on the ring (Y-axis revolution + outward billboard),
                // never rotates around X/Z, card is always upright
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: -46,
                    top: -62,
                    width: 92,
                    height: 124,
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${(i * 360) / N}deg) translateZ(${RADIUS}px)`,
                  }}
                >
                  <div style={faceStyle}>{face}</div>
                  <div style={{ ...faceStyle, transform: 'rotateY(180deg)' }}>{face}</div>
                </div>
              );
            })}
          </div>
          {/* Ground reflection disc */}
          <div
            style={{
              position: 'absolute',
              left: -230,
              top: 70,
              width: 460,
              height: 460,
              borderRadius: '50%',
              transform: 'rotateX(90deg)',
              background: 'radial-gradient(circle,rgba(110,140,255,.14) 0%,transparent 62%)',
            }}
          />
        </div>
      </div>
    </DesignStage>
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or redistribution is strictly prohibited.
