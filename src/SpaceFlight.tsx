import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const WHITE = '#F4F2FF';
const MUTED = '#A9A9C4';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const fade = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], clamp);

const drift = (frame: number, start: number, end: number, from: number, to: number) =>
  interpolate(frame, [start, end], [from, to], {...clamp, easing: Easing.inOut(Easing.cubic)});

const Starfield: React.FC<{frame: number; density?: number; speed?: number}> = ({
  frame,
  density = 180,
  speed = 1,
}) => {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
      {Array.from({length: density}, (_, i) => {
        const x = random('star-x-' + i) * 1920;
        const y = random('star-y-' + i) * 1080;
        const radius = 0.5 + random('star-r-' + i) * 1.8;
        const phase = random('star-phase-' + i) * Math.PI * 2;
        const opacity = 0.25 + (Math.sin(frame * 0.035 + phase) + 1) * 0.3;
        const offset = (frame * speed * (0.12 + random('star-speed-' + i) * 0.3)) % 1920;
        return (
          <circle
            key={i}
            cx={(x - offset + 1920) % 1920}
            cy={y}
            r={radius}
            fill="#FFFFFF"
            opacity={opacity}
          />
        );
      })}
    </svg>
  );
};

const Nebula: React.FC<{opacity: number; hue?: string; scale?: number}> = ({
  opacity,
  hue = '#6244D8',
  scale = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      width: 1050 * scale,
      height: 650 * scale,
      left: '50%',
      top: '50%',
      transform: 'translate(-50%, -50%)',
      borderRadius: '50%',
      background: `radial-gradient(ellipse, ${hue}55 0%, ${hue}22 35%, transparent 72%)`,
      filter: 'blur(65px)',
      opacity,
    }}
  />
);

const Planet: React.FC<{
  size: number;
  color: string;
  glow: string;
  x: number;
  y: number;
  frame: number;
  ring?: boolean;
}> = ({size, color, glow, x, y, frame, ring = false}) => {
  const rotation = frame * 0.18;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        transform: 'translate(-50%, -50%)',
        borderRadius: '50%',
        background: `radial-gradient(circle at 30% 27%, #FFFFFF 0%, ${color} 18%, ${glow} 57%, #050510 100%)`,
        boxShadow: `0 0 55px ${glow}88, 0 0 150px ${glow}44, inset -25px -18px 45px #000000AA`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '18% -12%',
          border: `2px solid ${glow}88`,
          borderRadius: '50%',
          transform: `rotateX(72deg) rotateZ(${rotation}deg)`,
          opacity: ring ? 0.9 : 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: '8%',
          borderRadius: '50%',
          background: 'linear-gradient(110deg, transparent 35%, #FFFFFF18 50%, transparent 67%)',
          opacity: 0.7,
        }}
      />
    </div>
  );
};

const Label: React.FC<{children: React.ReactNode; top: number; opacity: number}> = ({
  children,
  top,
  opacity,
}) => (
  <div
    style={{
      position: 'absolute',
      top,
      left: 0,
      width: '100%',
      textAlign: 'center',
      color: MUTED,
      fontSize: 18,
      letterSpacing: 9,
      fontWeight: 500,
      opacity,
      textTransform: 'uppercase',
    }}
  >
    {children}
  </div>
);

export const Cosmos: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const opening = fade(frame, 0, 55) * (1 - fade(frame, 185, 235));
  const titleIn = fade(frame, 50, 100) * (1 - fade(frame, 245, 290));
  const planetIn = fade(frame, 235, 330) * (1 - fade(frame, 510, 570));
  const portalIn = fade(frame, 500, 590) * (1 - fade(frame, 755, 815));
  const finaleIn = fade(frame, 745, 835) * (1 - fade(frame, 1010, 1049));

  const titleY = drift(frame, 45, 120, 570, 470);
  const planetScale = interpolate(frame, [230, 390, 520], [0.45, 1, 1.12], clamp);
  const portalRotation = frame * 0.13;
  const progress = frame / 1049;

  return (
    <AbsoluteFill style={{backgroundColor: '#03030B', overflow: 'hidden', fontFamily: 'Arial, Helvetica, sans-serif'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, #11102A 0%, #070711 45%, #020208 100%)'}} />
      <Nebula opacity={0.9} />
      <Nebula opacity={0.55} hue="#173E83" scale={1.3} />
      <AbsoluteFill style={{opacity: 0.95}}>
        <Starfield frame={frame} density={230} speed={1} />
      </AbsoluteFill>

      {/* Opening: a quiet, distant universe */}
      <AbsoluteFill style={{opacity: opening}}>
        <div style={{position: 'absolute', left: '50%', top: '47%', width: 5, height: 5, borderRadius: '50%', background: '#FFFFFF', boxShadow: '0 0 25px 12px #A9A1FF, 0 0 100px 35px #5D4CCB', transform: 'translate(-50%, -50%)'}} />
        <div style={{position: 'absolute', left: '50%', top: '47%', width: 500, height: 500, border: '1px solid #B7AFFF22', borderRadius: '50%', transform: `translate(-50%, -50%) scale(${interpolate(frame, [0, 200], [0.3, 1.8], clamp)})`}} />
      </AbsoluteFill>

      {/* Main title */}
      <AbsoluteFill style={{opacity: titleIn}}>
        <Label top={355} opacity={titleIn}>A JOURNEY THROUGH THE INFINITE</Label>
        <div style={{position: 'absolute', top: titleY, width: '100%', textAlign: 'center', color: WHITE, fontSize: 112, fontWeight: 700, letterSpacing: 19, textShadow: '0 0 45px #8B7CFF66'}}>
          COSMOS
        </div>
        <div style={{position: 'absolute', top: titleY + 145, width: '100%', textAlign: 'center', color: '#C8C5E8', fontSize: 22, letterSpacing: 13, fontWeight: 300}}>
          BEYOND THE KNOWN
        </div>
        <div style={{position: 'absolute', top: 710, left: '50%', width: 170, height: 1, background: 'linear-gradient(90deg, transparent, #B9AEFF, transparent)', transform: 'translateX(-50%)'}} />
      </AbsoluteFill>

      {/* Planet reveal */}
      <AbsoluteFill style={{opacity: planetIn, transform: `scale(${planetScale})`}}>
        <Nebula opacity={0.9} hue="#2454A8" scale={1.1} />
        <Planet size={420} color="#6FA4C7" glow="#3974B5" x={960} y={540} frame={frame} ring />
        <Planet size={105} color="#C88D68" glow="#C66C46" x={1350 + Math.sin(frame / 35) * 22} y={360} frame={frame} />
        <Planet size={54} color="#B4A0E8" glow="#7861C9" x={520} y={750} frame={frame} />
        <div style={{position: 'absolute', left: '50%', top: 870, width: '100%', textAlign: 'center', transform: 'translateX(-50%)', color: '#E7E4FF', letterSpacing: 8, fontSize: 17}}>
          WORLDS WITHOUT END
        </div>
      </AbsoluteFill>

      {/* Wormhole / orbital portal */}
      <AbsoluteFill style={{opacity: portalIn}}>
        <Nebula opacity={0.85} hue="#8C3FCB" scale={1.4} />
        <div style={{position: 'absolute', left: '50%', top: '49%', width: 570, height: 570, borderRadius: '50%', border: '2px solid #B8A1FF66', boxShadow: '0 0 35px #9C6CFF88, inset 0 0 55px #7B42D966', transform: `translate(-50%, -50%) rotate(${portalRotation}deg) scaleY(.48)`}} />
        <div style={{position: 'absolute', left: '50%', top: '49%', width: 430, height: 430, borderRadius: '50%', border: '1px solid #E0B8FF88', boxShadow: '0 0 60px #A55EFF99', transform: `translate(-50%, -50%) rotate(${-portalRotation * 1.7}deg) scaleY(.48)`}} />
        <div style={{position: 'absolute', left: '50%', top: '49%', width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(circle, #FFFFFF 0%, #BFA2FF 5%, #6C3ACB55 25%, transparent 68%)', filter: 'blur(8px)', transform: 'translate(-50%, -50%)'}} />
        <Label top={850} opacity={portalIn}>THERE ARE NO FINAL FRONTIERS</Label>
      </AbsoluteFill>

      {/* Final cinematic title */}
      <AbsoluteFill style={{opacity: finaleIn}}>
        <Nebula opacity={0.7} hue="#3F328F" scale={1.5} />
        <div style={{position: 'absolute', top: 360, width: '100%', textAlign: 'center', color: WHITE, fontSize: 78, fontWeight: 600, letterSpacing: 12, textShadow: '0 0 45px #8B7CFF77'}}>
          KEEP LOOKING UP.
        </div>
        <div style={{position: 'absolute', top: 480, width: '100%', textAlign: 'center', color: '#B7B2D4', fontSize: 20, letterSpacing: 10}}>
          THE UNIVERSE IS ONLY THE BEGINNING
        </div>
        <div style={{position: 'absolute', top: 600, left: '50%', width: 110, height: 1, background: '#A99CFF', transform: 'translateX(-50%)'}} />
        <div style={{position: 'absolute', top: 650, width: '100%', textAlign: 'center', color: '#77738F', fontSize: 14, letterSpacing: 8}}>
          COSMOS  /  AN EXPERIMENT IN WONDER
        </div>
      </AbsoluteFill>

      {/* Subtle cinematic vignette and film framing */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 42%, #00000055 100%)', pointerEvents: 'none'}} />
      <div style={{position: 'absolute', left: 54, right: 54, top: 42, height: 1, background: '#FFFFFF1C'}} />
      <div style={{position: 'absolute', left: 54, right: 54, bottom: 42, height: 1, background: '#FFFFFF1C'}} />
      <div style={{position: 'absolute', bottom: 54, left: 58, color: '#77758D', fontSize: 11, letterSpacing: 3}}>FIELD NOTES  /  DEEP SPACE</div>
      <div style={{position: 'absolute', bottom: 54, right: 58, color: '#77758D', fontSize: 11, letterSpacing: 3}}>{String(Math.round(progress * 100)).padStart(3, '0')}%</div>
      <div style={{position: 'absolute', bottom: 42, left: 54, height: 2, width: `${progress * 100}%`, maxWidth: 'calc(100% - 108px)', background: 'linear-gradient(90deg, #7064D9, #C6B6FF)', opacity: 0.8}} />
    </AbsoluteFill>
  );
};