import type { PixelIconName } from "@/components/pixel-icon";

/* Content for the home-page sections. Everything here is plain data so
   it can be edited without touching the components. */

/** Lab: research and side builds. Each entry points at a project in projects.ts. */
export interface LabEntry {
  slug: string;
  title: string;
  tools: string;
  note: string;
}

export const lab: LabEntry[] = [
  {
    slug: "dynamic-traffic-control",
    title: "Adaptive traffic control",
    tools: "TensorFlow, Raspberry Pi, ESP32",
    note: "Vehicle recognition from live cameras drives signal timing, with instant priority for emergency vehicles. Published in Springer and funded with ₹90,000 by the KSV SSIP Cell.",
  },
  {
    slug: "skychords",
    title: "SkyChords",
    tools: "PyTorch, Flask, React Native",
    note: "A melody generator that follows chord progressions and rhythm, streaming MIDI to a mobile app for playback.",
  },
  {
    slug: "computer-vision-suite",
    title: "Vision Suite",
    tools: "YOLOv8, MediaPipe, OpenCV",
    note: "Detection, tracking, pose estimation and exercise feedback in one real-time pipeline, INT8-quantised for 10–15% faster inference.",
  },
];

/**
 * Skills and !skills: trading cards. `rating` is out of 5.
 * The ratings and the !skills are self-assessments; edit them freely.
 */
export interface SkillCard {
  kind: "skill" | "!skill";
  name: string;
  rating: number;
  caption: string;
  icon: PixelIconName;
}

export const skillCards: SkillCard[] = [
  { kind: "skill", name: "Python", rating: 5, caption: "Daily driver", icon: "terminal" },
  { kind: "skill", name: "LLMs & RAG", rating: 5, caption: "Where I live", icon: "neuron" },
  { kind: "skill", name: "Computer vision", rating: 4, caption: "YOLO to OCR", icon: "spark" },
  { kind: "skill", name: "FastAPI", rating: 5, caption: "APIs that ship", icon: "chip" },
  { kind: "skill", name: "React", rating: 3, caption: "Enough to ship the UI", icon: "layers" },
  { kind: "!skill", name: "Naming things", rating: 1, caption: "final_v2_really_final.py", icon: "terminal" },
  { kind: "!skill", name: "Sleeping pre-deploy", rating: 1, caption: "One more test run", icon: "spark" },
];

/** Time zones: where I'm based and where my remote teams sat (from experience in team.ts). */
export interface Zone {
  city: string;
  region: string;
  tz: string;
  role: "based" | "remote";
  note: string;
}

export const zones: Zone[] = [
  { city: "Ahmedabad", region: "India", tz: "Asia/Kolkata", role: "based", note: "Home base" },
  { city: "California", region: "USA", tz: "America/Los_Angeles", role: "remote", note: "Persist Ventures" },
  { city: "Ontario", region: "Canada", tz: "America/Toronto", role: "remote", note: "CloudSpikes" },
];
