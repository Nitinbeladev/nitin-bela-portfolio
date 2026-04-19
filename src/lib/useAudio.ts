"use client";

import useSound from "use-sound";

// Base64 encoded tiny 10ms click/tick sound to avoid external asset loading delays
const TICK_SOUND = "data:audio/mp3;base64,//NExAAAAANIAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NExEAAANIAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq";

export function useInteractionSounds() {
  const [playTick] = useSound(TICK_SOUND, { volume: 0.15, interrupt: true });
  
  return { playTick };
}
