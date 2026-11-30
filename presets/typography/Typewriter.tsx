import React from 'react';
import { useCurrentFrame } from 'remotion';

export interface TypewriterProps {
  text: string;
  delay?: number;
  charsPerFrame?: number;
  showCursor?: boolean;
  cursorChar?: string;
  cursorBlinkSpeed?: number;
  style?: React.CSSProperties;
}

export const Typewriter: React.FC<TypewriterProps> = ({
  text,
  delay = 0,
  charsPerFrame = 0.5,
  showCursor = true,
  cursorChar = '▋',
  cursorBlinkSpeed = 16,
  style,
}) => {
  const frame = useCurrentFrame();
  const activeFrame = Math.max(0, frame - delay);

  const visibleCharCount = Math.min(text.length, Math.floor(activeFrame * charsPerFrame));
  const visibleText = text.slice(0, visibleCharCount);

  const isBlinkingOn = Math.floor(activeFrame / cursorBlinkSpeed) % 2 === 0;
  const isTypingComplete = visibleCharCount >= text.length;

  return (
    <span style={{ fontFamily: 'monospace', ...style }}>
      {visibleText}
      {showCursor && (isBlinkingOn || !isTypingComplete) && (
        <span style={{ color: '#38BDF8', marginLeft: '2px' }}>{cursorChar}</span>
      )}
    </span>
  );
};
