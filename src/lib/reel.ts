export type ReelShot = {
  src: string;
  duration: number;
  lower: string;
  sub: string;
};

/** Fictional night-shift package. The stills are the tape; the lower thirds are burned on screen. */
export const NIGHT_CLAIM: ReelShot[] = [
  {
    src: "/desk/shot-lot.jpg",
    duration: 9,
    lower: "Riverbend Fulfillment",
    sub: "Night shift · 2:14 a.m.",
  },
  {
    src: "/desk/shot-dock.jpg",
    duration: 9,
    lower: "Dock 4",
    sub: "The pallet that went over",
  },
  {
    src: "/desk/shot-claim.jpg",
    duration: 12,
    lower: "Claim denied",
    sub: "Stamped pre-existing. No exam in the file.",
  },
  {
    src: "/desk/shot-hearing.jpg",
    duration: 9,
    lower: "The hearing",
    sub: "Eleven minutes. Nobody from the company sat down.",
  },
  {
    src: "/desk/shot-porch.jpg",
    duration: 9,
    lower: "Home",
    sub: "He is still on the night list.",
  },
];

export const REEL_TOTAL = NIGHT_CLAIM.reduce((n, s) => n + s.duration, 0);

export function shotIndexAt(time: number): number {
  let acc = 0;
  for (let i = 0; i < NIGHT_CLAIM.length; i++) {
    acc += NIGHT_CLAIM[i].duration;
    if (time < acc) return i;
  }
  return NIGHT_CLAIM.length - 1;
}

export function shotStart(index: number): number {
  let acc = 0;
  for (let i = 0; i < index; i++) acc += NIGHT_CLAIM[i].duration;
  return acc;
}

export const DEFAULT_ISSUE =
  "Night-shift injury at a warehouse. The claim was stamped pre-existing, with no exam in the file. Was that a finding, or a way to close it?";
