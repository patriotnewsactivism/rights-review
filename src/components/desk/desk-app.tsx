import { useEffect, useRef, useState } from "react";
import { Circle, Eye, EyeOff, Lock, LockOpen, Mic, Pause, Play, Square, Upload, Users } from "lucide-react";
import { deskTable, marcusListen, marcusLook, marcusOpen, marcusReply, marcusSpeak, openTavusPal } from "@/lib/desk-api";
import { DEFAULT_ISSUE, NIGHT_CLAIM, REEL_TOTAL, shotIndexAt, shotStart } from "@/lib/reel";
import { cn } from "@/lib/cn";

type Turn = { id: string; who: "host" | "marcus" | "guest"; name: string; text: string; cutIn?: boolean; tc?: string };
type Phase = "ready" | "opening" | "looking" | "replying" | "speaking";
type GuestMode = "human" | "ai";
type GuestSeat = {
  id: "g1" | "g2";
  open: boolean;
  mode: GuestMode;
  name: string;
  palId: string;
  brief: string;
  voice: string;
  joinUrl: string;
  liveUrl: string;
};

const VOICE_CHOICES = ["perseus", "rex", "atlas", "leo", "ara", "eve"] as const;

const DEFAULT_SEATS: GuestSeat[] = [
  {
    id: "g1",
    open: false,
    mode: "human",
    name: "Guest",
    palId: "",
    brief: "",
    voice: "rex",
    joinUrl: "",
    liveUrl: "",
  },
  {
    id: "g2",
    open: false,
    mode: "ai",
    name: "Ada",
    palId: "",
    brief: "Skeptical correspondent. You argue from the record and you do not defer to Marcus.",
    voice: "ara",
    joinUrl: "",
    liveUrl: "",
  },
];

function safeJoinUrl(raw: string): string | null {
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase();
    const allowed = host === "tavus.daily.co" || host.endsWith(".daily.co") || host === "tavus.io" || host.endsWith(".tavus.io");
    return allowed ? url.toString() : null;
  } catch {
    return null;
  }
}

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

const LOOK_CAP = 12;
const CUT_COOLDOWN_MS = 22_000;

function tc(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

async function blobToBase64(blob: Blob): Promise<string> {
  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let binary = "";
  const size = 0x8000;
  for (let i = 0; i < bytes.length; i += size) {
    binary += String.fromCharCode(...bytes.subarray(i, i + size));
  }
  return btoa(binary);
}

function drawToJpeg(source: CanvasImageSource, width: number, height: number): string | null {
  if (!width || !height) return null;
  const max = 768;
  const scale = Math.min(1, max / width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(2, Math.round(width * scale));
  canvas.height = Math.max(2, Math.round(height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  const url = canvas.toDataURL("image/jpeg", 0.62);
  return url.split(",")[1] ?? null;
}

async function frameFromImage(src: string): Promise<string | null> {
  const img = new Image();
  img.src = src;
  await img.decode();
  return drawToJpeg(img, img.naturalWidth, img.naturalHeight);
}

function frameFromVideo(video: HTMLVideoElement): string | null {
  return drawToJpeg(video, video.videoWidth, video.videoHeight);
}

function grabAudio(video: HTMLVideoElement, ms: number): Promise<{ b64: string; mime: string } | null> {
  const withCapture = video as HTMLVideoElement & { captureStream?: () => MediaStream };
  const stream = withCapture.captureStream?.();
  const tracks = stream?.getAudioTracks() ?? [];
  if (!tracks.length || typeof MediaRecorder === "undefined") return Promise.resolve(null);
  const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : "audio/webm";
  let rec: MediaRecorder;
  try {
    rec = new MediaRecorder(new MediaStream(tracks), { mimeType: mime });
  } catch {
    return Promise.resolve(null);
  }
  const chunks: Blob[] = [];
  return new Promise((resolve) => {
    rec.ondataavailable = (event) => {
      if (event.data.size) chunks.push(event.data);
    };
    rec.onstop = async () => {
      const blob = new Blob(chunks, { type: mime });
      if (blob.size < 900) {
        resolve(null);
        return;
      }
      resolve({ b64: await blobToBase64(blob), mime });
    };
    rec.start();
    window.setTimeout(() => {
      if (rec.state === "recording") rec.stop();
    }, ms);
  });
}

function primePlayer(player: HTMLAudioElement) {
  if (player.getAttribute("data-primed") === "1") return;
  player.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
  void player.play().then(
    () => {
      player.setAttribute("data-primed", "1");
    },
    () => undefined,
  );
}

export function DeskApp() {
  const [hostName, setHostName] = useState("Tavis");
  const [issue, setIssue] = useState(DEFAULT_ISSUE);
  const [hostLean, setHostLean] = useState("");
  const [stance, setStance] = useState("");
  const [armed, setArmed] = useState(true);
  const [eyes, setEyes] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [reelTime, setReelTime] = useState(0);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [recording, setRecording] = useState(false);
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [notes, setNotes] = useState<string[]>([]);
  const [phase, setPhase] = useState<Phase>("ready");
  const [status, setStatus] = useState("The set is in the middle. You and Marcus watch the same picture, then you argue.");
  const [cutIn, setCutIn] = useState(false);
  const [fileClock, setFileClock] = useState(0);
  const [fileDuration, setFileDuration] = useState(0);
  const [seats, setSeats] = useState<GuestSeat[]>(DEFAULT_SEATS);
  const [marcusPal, setMarcusPal] = useState("p560d5ddca84");
  const [marcusLink, setMarcusLink] = useState("");
  const [marcusLive, setMarcusLive] = useState("");
  const [answerTo, setAnswerTo] = useState<"marcus" | "g1" | "g2" | "table">("marcus");
  const [deskNotes, setDeskNotes] = useState("");
  const [showNotes, setShowNotes] = useState(false);
  const [showPals, setShowPals] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [guestCam, setGuestCam] = useState<Record<string, boolean>>({});
  const [onMic, setOnMic] = useState("");

  const videoRef = useRef<HTMLVideoElement>(null);
  const camRef = useRef<HTMLVideoElement>(null);
  const camStream = useRef<MediaStream | null>(null);
  const playerRef = useRef<HTMLAudioElement | null>(null);
  const recRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const transcriptRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const seatsRef = useRef(seats);
  const answerToRef = useRef(answerTo);
  const marcusPalRef = useRef(marcusPal);
  const mixRef = useRef<{ ctx: AudioContext; dest: MediaStreamAudioDestinationNode; mic?: MediaStream } | null>(null);
  const captureRef = useRef<MediaRecorder | null>(null);
  const captureChunks = useRef<Blob[]>([]);
  const guestStreams = useRef<Record<string, MediaStream>>({});

  const armedRef = useRef(armed);
  const eyesRef = useRef(eyes);
  const stanceRef = useRef(stance);
  const issueRef = useRef(issue);
  const hostRef = useRef(hostName);
  const notesRef = useRef(notes);
  const turnsRef = useRef(turns);
  const playingRef = useRef(playing);
  const fileUrlRef = useRef(fileUrl);
  const reelTimeRef = useRef(reelTime);
  const lookedShot = useRef<number | null>(null);
  const looks = useRef(0);
  const inFlight = useRef(false);
  const flightGen = useRef(0);
  const speakGen = useRef(0);
  const cooldownUntil = useRef(0);
  const recordingRef = useRef(false);

  armedRef.current = armed;
  eyesRef.current = eyes;
  stanceRef.current = stance;
  issueRef.current = issue;
  hostRef.current = hostName;
  notesRef.current = notes;
  turnsRef.current = turns;
  playingRef.current = playing;
  fileUrlRef.current = fileUrl;
  reelTimeRef.current = reelTime;
  recordingRef.current = recording;
  seatsRef.current = seats;
  answerToRef.current = answerTo;
  marcusPalRef.current = marcusPal;

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ai-desk-host");
      if (saved) setHostName(saved.slice(0, 40));
      const savedArm = localStorage.getItem("ai-desk-arm");
      if (savedArm === "0") setArmed(false);
      const pal = localStorage.getItem("ai-desk-pal");
      if (pal) setMarcusPal(pal.slice(0, 40));
      const savedNotes = localStorage.getItem("ai-desk-notes");
      if (savedNotes) setDeskNotes(savedNotes);
      const savedSeats = localStorage.getItem("ai-desk-seats");
      if (savedSeats) {
        const parsed = JSON.parse(savedSeats) as GuestSeat[];
        if (Array.isArray(parsed) && parsed.length === 2) {
          setSeats(
            parsed.map((seat, index) => {
              const base = DEFAULT_SEATS.find((item) => item.id === seat.id) ?? DEFAULT_SEATS[index];
              return {
                ...base,
                ...seat,
                id: base.id,
                mode: seat.mode === "ai" ? "ai" : "human",
                open: Boolean(seat.open),
                liveUrl: "",
              };
            }),
          );
        }
      }
    } catch {
      /* private mode */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("ai-desk-pal", marcusPal);
      localStorage.setItem("ai-desk-notes", deskNotes);
      localStorage.setItem("ai-desk-seats", JSON.stringify(seats.map((seat) => ({ ...seat, liveUrl: "" }))));
    } catch {
      /* private mode */
    }
  }, [marcusPal, deskNotes, seats]);

  useEffect(() => {
    const el = camRef.current;
    const stream = camStream.current;
    if (!cameraOn || !el || !stream) return;
    el.srcObject = stream;
    void el.play().catch(() => setCameraError("Camera stayed off. You're still on the desk — talk or type."));
  }, [cameraOn]);

  useEffect(() => {
    transcriptRef.current?.scrollTo({ top: transcriptRef.current.scrollHeight });
  }, [turns, notes]);

  useEffect(() => {
    if (!playing || fileUrl) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = Math.min(0.25, (now - last) / 1000);
      last = now;
      setReelTime((t) => {
        const next = t + delta;
        if (next >= REEL_TOTAL) {
          setPlaying(false);
          return REEL_TOTAL - 0.05;
        }
        return next;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, fileUrl]);

  useEffect(() => {
    if (!playing || !fileUrl) return;
    const id = window.setInterval(() => {
      const video = videoRef.current;
      if (video) setFileClock(video.currentTime || 0);
    }, 250);
    return () => window.clearInterval(id);
  }, [playing, fileUrl]);

  const shot = shotIndexAt(reelTime);
  const currentShot = NIGHT_CLAIM[shot];

  const clock = () => (fileUrlRef.current ? tc(videoRef.current?.currentTime || fileClock) : tc(reelTimeRef.current));

  function player() {
    if (!playerRef.current) {
      const el = new Audio();
      playerRef.current = el;
      const ctx = new AudioContext();
      const dest = ctx.createMediaStreamDestination();
      const source = ctx.createMediaElementSource(el);
      source.connect(ctx.destination);
      source.connect(dest);
      mixRef.current = { ctx, dest };
    }
    return playerRef.current;
  }

  function stopVoice() {
    speakGen.current += 1;
    playerRef.current?.pause();
  }

  async function playVoice(b64: string | null, mime: string | null, speaker = "Marcus") {
    if (!b64) return false;
    const token = speakGen.current;
    const el = player();
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const url = URL.createObjectURL(new Blob([bytes], { type: mime || "audio/mpeg" }));
    el.src = url;
    setOnMic(speaker);
    setPhase("speaking");
    try {
      await el.play();
      if (el.paused || el.ended) return token === speakGen.current;
      await new Promise<void>((resolve) => {
        el.onended = () => resolve();
        el.onerror = () => resolve();
        el.onpause = () => resolve();
      });
      return token === speakGen.current;
    } catch {
      if (token === speakGen.current) setStatus("His line is on the record. The speaker stayed shut.");
      return false;
    } finally {
      URL.revokeObjectURL(url);
      if (token === speakGen.current) {
        setPhase("ready");
        setOnMic("");
      }
    }
  }

  function pushTurn(turn: Omit<Turn, "id">) {
    setTurns((prev) => [...prev, { ...turn, id: uid() }]);
  }

  function pauseTape() {
    setPlaying(false);
    videoRef.current?.pause();
  }

  async function performLook(force: boolean) {
    if (inFlight.current || recordingRef.current) {
      if (!force) {
        window.setTimeout(() => {
          if (playingRef.current && eyesRef.current && !recordingRef.current) void lookRef.current(false);
        }, 1200);
      }
      return;
    }
    if (!force && !eyesRef.current) return;
    if (!fileUrlRef.current && !force) {
      const idx = shotIndexAt(reelTimeRef.current);
      if (lookedShot.current === idx) return;
      lookedShot.current = idx;
    }
    if (!force && looks.current >= LOOK_CAP) {
      setEyes(false);
      setStatus("Marcus stepped off the tape so this doesn't run all night. Turn his eyes back on to continue.");
      return;
    }
    const flight = ++flightGen.current;
    inFlight.current = true;
    if (!force) looks.current += 1;
    setPhase("looking");
    setStatus(force ? "Marcus is on this frame." : "Marcus is watching.");
    try {
      let image: string | null = null;
      let lower = "";
      let heard = "";
      if (fileUrlRef.current && videoRef.current) {
        const video = videoRef.current;
        image = frameFromVideo(video);
        lower = fileName || "Uploaded tape";
        if (!force && playingRef.current) {
          const snippet = await grabAudio(video, 3500);
          if (snippet) {
            const heardRes = await marcusListen({ data: { audioBase64: snippet.b64, mime: snippet.mime } });
            if (heardRes.ok && heardRes.text) heard = heardRes.text;
          }
        }
      } else {
        const liveShot = NIGHT_CLAIM[shotIndexAt(reelTimeRef.current)];
        image = await frameFromImage(liveShot.src);
        lower = `${liveShot.lower}. ${liveShot.sub}`;
      }
      if (!image) {
        setStatus("That frame didn't come through.");
        return;
      }
      const res = await marcusLook({
        data: {
          imageBase64: image,
          lowerThird: lower,
          issue: issueRef.current,
          stance: stanceRef.current,
          hostName: hostRef.current,
          priorNotes: notesRef.current,
          recent: turnsRef.current.slice(-4).map((t) => `${t.name}: ${t.text}`),
          heard,
          force,
        },
      });
      if (!res.ok) {
        setStatus(res.error);
        return;
      }
      if (res.seeing) {
        setNotes((prev) => [...prev.slice(-7), res.seeing]);
      }
      if (res.stanceUpdate && !stanceRef.current) setStance(res.stanceUpdate);
      const speakNow =
        Boolean(res.line) &&
        (force || (armedRef.current && res.mattersNow && Date.now() > cooldownUntil.current));
      if (!speakNow) {
        if (force) pauseTape();
        setStatus(
          force
            ? res.seeing || "He looked, and he let this one pass."
            : armedRef.current
              ? res.seeing || "Marcus let the tape keep rolling."
              : "Eyes on. Cut-in is locked, so he cannot stop the tape.",
        );
        return;
      }
      if (recordingRef.current) return;
      pauseTape();
      setCutIn(true);
      cooldownUntil.current = Date.now() + CUT_COOLDOWN_MS;
      pushTurn({ who: "marcus", name: "Marcus", text: res.line, cutIn: !force, tc: clock() });
      setStatus(force ? "You stopped it. Marcus is on the record." : "Marcus stopped the tape.");
      const voice = await marcusSpeak({ data: { text: res.line } });
      if (flight === flightGen.current) inFlight.current = false;
      if (!voice.ok) {
        setStatus(voice.error);
        return;
      }
      if (voice.audioBase64) await playVoice(voice.audioBase64, voice.mime, "Marcus");
      else setStatus("His words are on the record. Audio didn't come back.");
    } finally {
      if (flight === flightGen.current) inFlight.current = false;
      setPhase((p) => (p === "looking" ? "ready" : p));
      window.setTimeout(() => setCutIn(false), 2400);
    }
  }

  const lookRef = useRef(performLook);
  lookRef.current = performLook;

  useEffect(() => {
    if (!playing || fileUrl || !eyes) return;
    if (lookedShot.current === shot) return;
    void lookRef.current(false);
  }, [playing, fileUrl, eyes, shot]);

  useEffect(() => {
    if (!playing || !fileUrl || !eyes) return;
    const first = window.setTimeout(() => void lookRef.current(false), 1500);
    const id = window.setInterval(() => void lookRef.current(false), 14000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [playing, fileUrl, eyes]);

  async function openShow() {
    primePlayer(player());
    if (inFlight.current) return;
    const flight = ++flightGen.current;
    inFlight.current = true;
    setPhase("opening");
    setStatus("Marcus is locking his position.");
    try {
      const res = await marcusOpen({ data: { hostName, issue, hostLean } });
      if (!res.ok) {
        setStatus(res.error);
        return;
      }
      setStance(res.stance);
      pushTurn({ who: "marcus", name: "Marcus", text: res.line, tc: clock() });
      setStatus(res.stance);
      if (flight === flightGen.current) inFlight.current = false;
      if (res.audioBase64) await playVoice(res.audioBase64, res.mime, "Marcus");
      else setStatus(`${res.stance} Audio didn't come back — his open is still on the record.`);
    } finally {
      if (flight === flightGen.current) {
        inFlight.current = false;
        setPhase((p) => (p === "opening" ? "ready" : p));
      }
    }
  }

  function togglePlay() {
    primePlayer(player());
    if (fileUrl && videoRef.current) {
      const video = videoRef.current;
      if (video.paused) {
        void video.play();
        setPlaying(true);
      } else {
        video.pause();
        setPlaying(false);
      }
      return;
    }
    if (!playing && reelTime >= REEL_TOTAL - 0.2) {
      setReelTime(0);
      lookedShot.current = null;
    }
    setPlaying((v) => !v);
  }

  async function enableCamera() {
    primePlayer(player());
    setCameraError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      camStream.current = stream;
      if (camRef.current) {
        camRef.current.srcObject = stream;
        await camRef.current.play();
      }
      setCameraOn(true);
    } catch {
      setCameraOn(false);
      setCameraError("Camera stayed off. You're still on the desk — talk or type.");
    }
  }

  function disableCamera() {
    camStream.current?.getTracks().forEach((track) => track.stop());
    camStream.current = null;
    if (camRef.current) camRef.current.srcObject = null;
    setCameraOn(false);
  }

  async function startTalk() {
    primePlayer(player());
    stopVoice();
    pauseTape();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : "";
      const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      chunksRef.current = [];
      rec.ondataavailable = (event) => {
        if (event.data.size) chunksRef.current.push(event.data);
      };
      rec.start();
      recRef.current = rec;
      setRecording(true);
      setStatus("He's listening. Tap send when you've made the point.");
    } catch {
      setStatus("No microphone. Type it in the line under the tape.");
    }
  }

  async function finishTalk(send: boolean) {
    const rec = recRef.current;
    setRecording(false);
    if (!rec) return;
    const blob = await new Promise<Blob>((resolve) => {
      rec.onstop = () => resolve(new Blob(chunksRef.current, { type: rec.mimeType || "audio/webm" }));
      if (rec.state !== "inactive") rec.stop();
      else resolve(new Blob(chunksRef.current, { type: rec.mimeType || "audio/webm" }));
    });
    rec.stream.getTracks().forEach((track) => track.stop());
    recRef.current = null;
    if (!send || blob.size < 800) {
      setStatus(send ? "That was too short to hear." : "Scratched.");
      return;
    }
    setPhase("replying");
    setStatus("Marcus is taking that in.");
    try {
      const audioBase64 = await blobToBase64(blob);
      const heard = await marcusListen({ data: { audioBase64, mime: blob.type || "audio/webm" } });
      const said = heard.ok ? heard.text : "";
      if (!said) {
        setStatus("He didn't catch the words. Type the point and send it.");
        return;
      }
      await answer(said);
    } finally {
      setPhase((p) => (p === "replying" ? "ready" : p));
    }
  }

  async function answer(said: string) {
    const clean = said.trim();
    if (!clean) return;
    if (inFlight.current) {
      setStatus("Let him finish this one.");
      return;
    }
    const flight = ++flightGen.current;
    inFlight.current = true;
    pauseTape();
    stopVoice();
    pushTurn({ who: "host", name: hostRef.current || "You", text: clean, tc: clock() });
    setDraft("");
    setPhase("replying");
    const target = answerToRef.current;
    const seat =
      target === "g1" || target === "g2"
        ? seatsRef.current.find((item) => item.id === target && item.open && item.mode === "ai")
        : null;
    if (target === "table" || (seat && seat.mode === "ai")) {
      setStatus(target === "table" ? "The table is checking the record." : `${seat?.name || "Guest"} is checking the record.`);
    } else {
      setStatus("Marcus is checking the record. He does not have to agree.");
    }
    try {
      if (target === "table") {
        await runTable(clean);
        return;
      }
      const speakerName = seat?.mode === "ai" ? seat.name : "Marcus";
      const res = await marcusReply({
        data: {
          hostName: hostRef.current,
          issue: issueRef.current,
          stance: stanceRef.current,
          notes: notesRef.current,
          history: turnsRef.current.map((t) => ({ who: t.who === "host" ? "host" : "marcus", speaker: t.name, text: t.text })),
          said: clean,
          speakerName,
          speakerBrief: seat?.mode === "ai" ? seat.brief : "",
          voice: seat?.mode === "ai" ? seat.voice : "perseus",
          palId: speakerName === "Marcus" ? marcusPalRef.current : seat?.palId || "",
        },
      });
      if (!res.ok) {
        setStatus(res.error);
        return;
      }
      pushTurn({
        who: speakerName === "Marcus" ? "marcus" : "guest",
        name: res.speaker || speakerName,
        text: res.line,
        tc: clock(),
      });
      if (flight === flightGen.current) inFlight.current = false;
      if (res.audioBase64) await playVoice(res.audioBase64, res.mime, res.speaker || speakerName);
      else setStatus("On the record. The voice didn't come back.");
    } finally {
      if (flight === flightGen.current) {
        inFlight.current = false;
        setPhase((p) => (p === "replying" ? "ready" : p));
      }
    }
  }

  async function runTable(prompt: string) {
    const aiSeats = [
      { name: "Marcus", brief: stanceRef.current || "Lead anchor. He holds his position.", voice: "perseus", palId: marcusPalRef.current },
      ...seatsRef.current
        .filter((seat) => seat.open && seat.mode === "ai")
        .map((seat) => ({ name: seat.name, brief: seat.brief, voice: seat.voice, palId: seat.palId })),
    ].slice(0, 3);
    const res = await deskTable({
      data: {
        hostName: hostRef.current,
        issue: issueRef.current,
        stance: stanceRef.current,
        notes: notesRef.current,
        said: prompt,
        seats: aiSeats,
      },
    });
    if (!res.ok) {
      setStatus(res.error);
      return;
    }
    for (const line of res.lines) {
      pushTurn({ who: line.name === "Marcus" ? "marcus" : "guest", name: line.name, text: line.text, tc: clock() });
      if (line.audioBase64) await playVoice(line.audioBase64, line.mime, line.name);
    }
    setStatus("The table is on the record.");
  }

  async function askTable() {
    primePlayer(player());
    if (inFlight.current) {
      setStatus("Let him finish this one.");
      return;
    }
    const flight = ++flightGen.current;
    inFlight.current = true;
    pauseTape();
    setPhase("replying");
    setStatus("The table is checking the record.");
    try {
      await runTable("Weigh in on what is on the set. Disagree if you should.");
    } finally {
      if (flight === flightGen.current) {
        inFlight.current = false;
        setPhase((p) => (p === "replying" ? "ready" : p));
      }
    }
  }

  async function connectPal(which: "marcus" | "g1" | "g2") {
    const seat = which === "marcus" ? null : seatsRef.current.find((item) => item.id === which);
    const link = which === "marcus" ? marcusLink : seat?.joinUrl || "";
    const pasted = safeJoinUrl(link);
    if (link.trim() && !pasted) {
      setStatus("Use a Tavus conversation link, the https address Tavus gives you when a PAL joins.");
      return;
    }
    if (pasted) {
      if (which === "marcus") setMarcusLive(pasted);
      else setSeats((prev) => prev.map((item) => (item.id === which ? { ...item, open: true, liveUrl: pasted } : item)));
      setStatus("PAL window is open. Allow the camera and microphone if the browser asks.");
      return;
    }
    const palId = which === "marcus" ? marcusPalRef.current : seat?.palId || "";
    setStatus("Asking Tavus to open that PAL.");
    const res = await openTavusPal({ data: { palId, name: which === "marcus" ? "Marcus" : seat?.name || "PAL" } });
    if (!res.ok) {
      setStatus(res.error);
      return;
    }
    if (which === "marcus") setMarcusLive(res.url);
    else setSeats((prev) => prev.map((item) => (item.id === which ? { ...item, open: true, liveUrl: res.url } : item)));
    setStatus("PAL window is open.");
  }

  async function toggleGuestCam(id: "g1" | "g2") {
    const existing = guestStreams.current[id];
    if (existing) {
      existing.getTracks().forEach((track) => track.stop());
      delete guestStreams.current[id];
      setGuestCam((prev) => ({ ...prev, [id]: false }));
      return;
    }
    try {
      guestStreams.current[id] = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      setGuestCam((prev) => ({ ...prev, [id]: true }));
    } catch {
      setStatus("No extra camera for that guest. They can still sit as a name on the desk.");
    }
  }

  async function startCapture() {
    primePlayer(player());
    const mix = mixRef.current;
    if (!mix) return;
    await mix.ctx.resume();
    try {
      const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
      mix.mic = mic;
      mix.ctx.createMediaStreamSource(mic).connect(mix.dest);
    } catch {
      setStatus("Recording the anchors. The microphone stayed off.");
    }
    const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : "audio/webm";
    const rec = new MediaRecorder(mix.dest.stream, { mimeType: mime });
    captureChunks.current = [];
    rec.ondataavailable = (event) => {
      if (event.data.size) captureChunks.current.push(event.data);
    };
    rec.start();
    captureRef.current = rec;
    setCapturing(true);
    setStatus("Recording. Stop to download the audio. The transcript stays on the desk.");
  }

  async function stopCapture() {
    const rec = captureRef.current;
    if (!rec) return;
    const blob = await new Promise<Blob>((resolve) => {
      rec.onstop = () => resolve(new Blob(captureChunks.current, { type: rec.mimeType || "audio/webm" }));
      if (rec.state !== "inactive") rec.stop();
      else resolve(new Blob(captureChunks.current, { type: "audio/webm" }));
    });
    mixRef.current?.mic?.getTracks().forEach((track) => track.stop());
    if (mixRef.current) mixRef.current.mic = undefined;
    captureRef.current = null;
    setCapturing(false);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "american-injustice-desk.webm";
    link.click();
    URL.revokeObjectURL(link.href);
    setStatus("Recording downloaded. Save the transcript if you want the words beside it.");
  }

  function saveTranscript() {
    const body = turnsRef.current
      .map((turn) => `${turn.tc ? `[${turn.tc}] ` : ""}${turn.name}: ${turn.text}`)
      .join("\n");
    const notesBlock = deskNotes.trim() ? `\n\nNotes\n${deskNotes.trim()}` : "";
    downloadText("american-injustice-transcript.txt", `${body || "No one has spoken yet."}${notesBlock}\n`);
    setStatus("Transcript saved.");
  }

  function onFile(file: File | undefined) {
    if (!file) return;
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    const url = URL.createObjectURL(file);
    setFileUrl(url);
    setFileName(file.name);
    setFileDuration(0);
    setPlaying(false);
    setFileClock(0);
    looks.current = 0;
    setNotes([]);
    setStatus("Your tape is on the desk. It stays on this device — Marcus only gets stills and short listens.");
  }

  function backToPackage() {
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    setFileUrl(null);
    setFileName("");
    setPlaying(false);
    setReelTime(0);
    lookedShot.current = null;
    looks.current = 0;
  }

  function seekReel(ratio: number) {
    const next = Math.min(REEL_TOTAL - 0.05, Math.max(0, ratio * REEL_TOTAL));
    setReelTime(next);
    lookedShot.current = null;
  }

  function seekFile(ratio: number) {
    const video = videoRef.current;
    if (!video || !Number.isFinite(fileDuration) || fileDuration <= 0) return;
    video.currentTime = Math.max(0, Math.min(fileDuration - 0.05, ratio * fileDuration));
  }

  const busy = phase === "opening" || phase === "looking" || phase === "replying";
  const packageLabel = fileUrl ? fileName || "Your tape" : "Night claim";
  const progress = fileUrl ? (fileDuration > 0 ? fileClock / fileDuration : 0) : reelTime / REEL_TOTAL;
  const marcusTalking = phase === "speaking" && (onMic === "" || onMic === "Marcus");
  const answerChoices = seats.filter((seat) => seat.open && seat.mode === "ai");
  const whoAnswers =
    answerTo === "table" || answerTo === "marcus" || answerChoices.some((seat) => seat.id === answerTo) ? answerTo : "marcus";

  return (
    <main className="flex min-h-dvh flex-col bg-ink pb-40 text-cream lg:h-dvh lg:overflow-hidden lg:pb-0">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-3 py-2 lg:items-end lg:px-4 lg:py-3">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-widest text-brass uppercase">Template</p>
          <h1 className="font-serif text-xl leading-none font-medium text-cream sm:text-2xl lg:text-3xl">American Injustice</h1>
        </div>
        <p className="hidden font-serif text-lg text-cream italic lg:block">Same set. Then you argue.</p>
        <div className="flex shrink-0 items-center gap-2 text-xs tracking-widest text-live uppercase">
          <span className="tally inline-block size-2 rounded-full bg-live" aria-hidden />
          On air
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-12">
        <section className="order-1 flex min-h-0 items-center justify-center bg-ink px-2 py-2 lg:col-span-6 lg:col-start-4 lg:row-start-1 lg:px-3 lg:py-3">
          <div className="flex w-full flex-col items-center">
            <div className="w-full border-4 border-panel-2 bg-ink lg:border-8">
              <div className="flex items-center justify-between px-2 py-1">
                <span className="text-xs tracking-widest text-mute uppercase">The set</span>
                <span className="tally inline-block size-2 rounded-full bg-live" aria-hidden />
              </div>
              <div className="relative aspect-video w-full overflow-hidden bg-panel">
            {fileUrl ? (
              <video
                ref={videoRef}
                src={fileUrl}
                className="h-full w-full bg-ink object-contain"
                playsInline
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onLoadedMetadata={(event) => setFileDuration(event.currentTarget.duration || 0)}
                onTimeUpdate={(event) => setFileClock(event.currentTarget.currentTime)}
              />
            ) : (
              <img src={currentShot.src} alt="" className="h-full w-full object-cover" />
            )}
            <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 bg-ink/80 px-2 py-1 text-xs tracking-widest text-cream uppercase">
              <span className="text-brass">{packageLabel}</span>
              <span className="tabular-nums text-mute">{fileUrl ? tc(fileClock) : tc(reelTime)}</span>
            </div>
            {cutIn && (
              <div className="absolute top-3 right-3 bg-live px-2 py-1 text-xs tracking-widest text-cream uppercase">Cut in</div>
            )}
            {!fileUrl && (
              <div className="pointer-events-none absolute right-0 bottom-8 left-0 bg-ink/80 px-3 py-2">
                <p className="font-serif text-lg leading-tight text-cream lg:text-xl">{currentShot.lower}</p>
                <p className="text-sm text-brass">{currentShot.sub}</p>
              </div>
            )}
            <button
              type="button"
              aria-label="Seek the tape"
              className="absolute right-0 bottom-0 left-0 h-8"
              onClick={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const ratio = (event.clientX - rect.left) / rect.width;
                if (fileUrl) seekFile(ratio);
                else seekReel(ratio);
              }}
            >
              <span className="absolute right-0 bottom-0 left-0 h-1 bg-line" />
              <span className="absolute bottom-0 left-0 h-1 bg-brass" style={{ width: `${Math.min(100, progress * 100)}%` }} />
            </button>
              </div>
            </div>
            <div className="hidden h-3 w-16 bg-panel-2 lg:block" />
            <div className="hidden h-1 w-28 bg-line lg:block" />
          </div>
        </section>

        <div className="order-2 grid grid-cols-2 lg:contents">
          <section className="relative h-36 overflow-hidden border-t border-line bg-panel lg:col-span-3 lg:col-start-1 lg:row-start-1 lg:h-full lg:border-t-0 lg:border-r">
            {cameraOn ? (
              <video ref={camRef} className="mirror h-full w-full object-cover" autoPlay muted playsInline />
            ) : (
              <div className="flex h-full flex-col justify-between bg-panel p-3 pb-16 lg:p-4 lg:pb-24">
                <p className="hidden text-xs tracking-widest text-mute uppercase lg:block">Your chair</p>
                <p className="hidden max-w-xs text-sm text-pretty text-mute lg:block">
                  {cameraError || "Your camera fills this chair. You and Marcus are both watching the set."}
                </p>
              </div>
            )}
            <div className="absolute right-0 bottom-0 left-0 bg-ink/80 px-3 py-2">
              <label className="block text-xs tracking-widest text-brass uppercase" htmlFor="host-name">
                On camera
              </label>
              <input
                id="host-name"
                value={hostName}
                maxLength={40}
                aria-label="Your name on the desk"
                onChange={(event) => {
                  const next = event.target.value;
                  setHostName(next);
                  try {
                    localStorage.setItem("ai-desk-host", next);
                  } catch {
                    /* ignore */
                  }
                }}
                className="w-full bg-transparent font-serif text-xl text-cream outline-none lg:text-2xl"
              />
            </div>
            <button
              type="button"
              onClick={() => (cameraOn ? disableCamera() : void enableCamera())}
              className="absolute top-3 right-3 h-11 bg-ink/80 px-3 text-xs tracking-widest text-cream uppercase"
            >
              {cameraOn ? "Camera off" : "Camera on"}
            </button>
          </section>

          <section className="relative h-36 overflow-hidden border-t border-l border-line bg-panel lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:h-full lg:border-t-0 lg:border-l lg:border-line">
            <video
              key={marcusTalking ? "talk" : "idle"}
              src={marcusTalking ? "/desk/marcus-talk.mp4" : "/desk/marcus-idle.mp4"}
              poster="/desk/marcus.jpg"
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover object-top"
              aria-label="Marcus, news anchor, on camera"
            />
            {marcusLive && (
              <iframe
                title="Marcus conversational PAL"
                src={marcusLive}
                allow="camera; microphone; fullscreen; display-capture; autoplay"
                className="absolute inset-0 h-full w-full bg-ink"
              />
            )}
            <div className="absolute top-3 left-3 flex items-center gap-2 bg-ink/80 px-2 py-1 text-xs tracking-widest uppercase">
              {armed ? <LockOpen className="size-3.5 text-live" aria-hidden /> : <Lock className="size-3.5 text-mute" aria-hidden />}
              <span className={cn("hidden sm:inline", armed ? "text-live" : "text-mute")}>{armed ? "Can stop the tape" : "Cut-in locked"}</span>
            </div>
            {marcusLive && (
              <button
                type="button"
                onClick={() => setMarcusLive("")}
                className="absolute top-3 right-3 z-10 h-11 bg-ink/80 px-3 text-xs tracking-widest text-cream uppercase"
              >
                Close PAL
              </button>
            )}
            <div className="absolute right-0 bottom-0 left-0 bg-ink/80 px-3 py-2">
              <p className="text-xs tracking-widest text-brass uppercase">Marcus · Anchor</p>
              <p className="hidden font-serif text-lg leading-snug text-pretty text-cream lg:block">
                {stance || "He hasn't taken his side yet."}
              </p>
            </div>
          </section>
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 shrink flex-col overflow-y-auto lg:max-h-[46%]">
      {seats.some((seat) => seat.open) && (
        <div className="flex min-w-0 gap-2 overflow-x-auto border-t border-line p-2 lg:grid lg:grid-cols-2 lg:gap-0 lg:overflow-visible lg:p-0">
          {seats.filter((seat) => seat.open).map((seat) => (
            <section key={seat.id} className="relative h-40 w-72 shrink-0 overflow-hidden border border-line bg-panel lg:h-48 lg:w-auto lg:border-0 lg:border-r">
              {seat.liveUrl ? (
                <iframe
                  title={`${seat.name} conversational PAL`}
                  src={seat.liveUrl}
                  allow="camera; microphone; fullscreen; display-capture; autoplay"
                  className="h-full w-full bg-ink"
                />
              ) : guestCam[seat.id] ? (
                <video
                  className="mirror h-full w-full object-cover"
                  autoPlay
                  muted
                  playsInline
                  ref={(node) => {
                    const stream = guestStreams.current[seat.id];
                    if (node && stream && node.srcObject !== stream) node.srcObject = stream;
                  }}
                />
              ) : (
                <div className="flex h-full flex-col justify-end p-4">
                  <p className="text-xs tracking-widest text-brass uppercase">{seat.mode === "ai" ? "AI pal" : "Guest"}</p>
                  <p className="font-serif text-3xl text-cream">{seat.name}</p>
                </div>
              )}
              <div className="absolute top-3 right-3 z-10 flex gap-2">
                {onMic === seat.name && (
                  <span className="inline-flex h-11 items-center bg-live px-3 text-xs tracking-widest text-cream uppercase">Speaking</span>
                )}
                {seat.mode === "human" && (
                  <button type="button" onClick={() => void toggleGuestCam(seat.id)} className="h-11 bg-ink/80 px-3 text-xs tracking-widest text-cream uppercase">
                    {guestCam[seat.id] ? "Camera off" : "Camera"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSeats((prev) => prev.map((item) => (item.id === seat.id ? { ...item, open: false, liveUrl: "" } : item)))}
                  className="h-11 bg-ink/80 px-3 text-xs tracking-widest text-cream uppercase"
                >
                  Close
                </button>
              </div>
            </section>
          ))}
        </div>
      )}

      <section ref={transcriptRef} className="max-h-24 shrink-0 overflow-y-auto border-t border-line px-3 py-2 lg:max-h-36 lg:px-4" aria-live="polite">
        {turns.length === 0 && notes.length === 0 ? (
          <p className="text-sm text-pretty text-mute">
            Roll the night-claim package or bring your own video. It plays on the set in the middle. Marcus watches it with you, then you argue. He can stop it when a moment shouldn't wait — unless you lock him out.
          </p>
        ) : (
          <ol className="flex flex-col gap-2">
            {notes.slice(-2).map((note) => (
              <li key={note} className="text-xs text-mute">
                On the tape — {note}
              </li>
            ))}
            {turns.slice(-6).map((turn) => (
              <li key={turn.id} className="text-sm text-pretty">
                <span className={cn("mr-2 text-xs tracking-widest uppercase", turn.who === "host" ? "text-cream" : "text-brass")}>
                  {turn.name}
                  {turn.cutIn ? " · cut in" : ""}
                  {turn.tc ? ` · ${turn.tc}` : ""}
                </span>
                <span className="font-serif text-base text-cream">{turn.text}</span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <footer className="shrink-0 border-t border-line px-3 py-3">
        <details className="mb-3 border border-line bg-panel px-3 py-2 lg:hidden">
          <summary className="cursor-pointer text-xs tracking-widest text-mute uppercase">The brief</summary>
          <label className="mt-2 block text-xs tracking-widest text-mute uppercase">
            The issue
            <textarea
              value={issue}
              rows={2}
              onChange={(event) => setIssue(event.target.value)}
              className="mt-1 w-full resize-none border border-line bg-ink px-3 py-2 text-sm text-cream outline-none"
            />
          </label>
          <label className="mt-2 block text-xs tracking-widest text-mute uppercase">
            Your lean — he can reject it
            <textarea
              value={hostLean}
              rows={2}
              placeholder="Optional. Where you stand."
              onChange={(event) => setHostLean(event.target.value)}
              className="mt-1 w-full resize-none border border-line bg-ink px-3 py-2 text-sm text-cream outline-none placeholder:text-mute"
            />
          </label>
        </details>
        <div className="mb-3 hidden gap-2 lg:grid lg:grid-cols-2">
          <label className="block text-xs tracking-widest text-mute uppercase">
            The issue
            <textarea
              value={issue}
              rows={2}
              onChange={(event) => setIssue(event.target.value)}
              className="mt-1 w-full resize-none border border-line bg-panel px-3 py-2 text-sm text-cream outline-none"
            />
          </label>
          <label className="block text-xs tracking-widest text-mute uppercase">
            Your lean — he can reject it
            <textarea
              value={hostLean}
              rows={2}
              placeholder="Optional. Where you stand."
              onChange={(event) => setHostLean(event.target.value)}
              className="mt-1 w-full resize-none border border-line bg-panel px-3 py-2 text-sm text-cream outline-none placeholder:text-mute"
            />
          </label>
        </div>
        <div className="tool-row">
          <button
            type="button"
            onClick={togglePlay}
            className="hidden h-11 items-center gap-2 bg-cream px-4 text-sm font-medium text-ink lg:inline-flex"
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            {playing ? "Pause" : "Play tape"}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => void openShow()}
            className="inline-flex h-11 items-center bg-brass px-4 text-sm font-medium text-ink disabled:opacity-50"
          >
            {phase === "opening" ? "Taking his side…" : stance ? "Restate his side" : "Marcus, open"}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              primePlayer(player());
              pauseTape();
              void performLook(true);
            }}
            className="inline-flex h-11 items-center border border-line bg-panel-2 px-4 text-sm text-cream disabled:opacity-50"
          >
            {phase === "looking" ? "Reading the frame…" : "Stop on this frame"}
          </button>
          {recording ? (
            <>
              <button
                type="button"
                onClick={() => void finishTalk(true)}
                className="inline-flex h-11 items-center gap-2 bg-live px-4 text-sm font-medium text-cream max-lg:hidden"
              >
                <Mic className="size-4" />
                Send
              </button>
              <button
                type="button"
                onClick={() => void finishTalk(false)}
                className="inline-flex h-11 items-center border border-line px-4 text-sm text-mute max-lg:hidden"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={() => void startTalk()}
              className="inline-flex h-11 items-center gap-2 border border-line bg-panel-2 px-4 text-sm text-cream disabled:opacity-50 max-lg:hidden"
            >
              <Mic className="size-4" />
              Talk
            </button>
          )}
          <button
            type="button"
            aria-pressed={armed}
            onClick={() => {
              setArmed((value) => {
                const next = !value;
                try {
                  localStorage.setItem("ai-desk-arm", next ? "1" : "0");
                } catch {
                  /* ignore */
                }
                setStatus(next ? "Cut-in is armed. Marcus can stop the tape." : "Cut-in is locked. He can watch, but he cannot stop it.");
                return next;
              });
            }}
            className="inline-flex h-11 items-center gap-2 border border-line px-4 text-sm text-cream"
          >
            {armed ? <LockOpen className="size-4 text-live" /> : <Lock className="size-4" />}
            {armed ? "He can jump in" : "He can't jump in"}
          </button>
          <button
            type="button"
            aria-pressed={eyes}
            onClick={() => {
              setEyes((value) => !value);
              if (!eyes) looks.current = Math.min(looks.current, LOOK_CAP - 1);
            }}
            className="inline-flex h-11 items-center gap-2 border border-line px-4 text-sm text-cream"
          >
            {eyes ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
            {eyes ? "Eyes on" : "Eyes off"}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => void askTable()}
            className="inline-flex h-11 items-center gap-2 border border-line px-4 text-sm text-cream disabled:opacity-50"
          >
            <Users className="size-4" />
            Ask the table
          </button>
          <button
            type="button"
            onClick={() => (capturing ? void stopCapture() : void startCapture())}
            className="inline-flex h-11 items-center gap-2 border border-line px-4 text-sm text-cream"
          >
            {capturing ? <Square className="size-4 text-live" /> : <Circle className="size-4 text-live" />}
            {capturing ? "Stop recording" : "Record"}
          </button>
          <button type="button" onClick={saveTranscript} className="inline-flex h-11 items-center border border-line px-4 text-sm text-cream">
            Transcript
          </button>
          <button type="button" onClick={() => setShowNotes((value) => !value)} className="inline-flex h-11 items-center border border-line px-4 text-sm text-cream">
            Notes
          </button>
          <button type="button" onClick={() => setShowPals((value) => !value)} className="inline-flex h-11 items-center border border-line px-4 text-sm text-cream">
            Guests / PALs
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-11 items-center gap-2 border border-line px-4 text-sm text-cream"
          >
            <Upload className="size-4" />
            Your video
          </button>
          {fileUrl && (
            <button type="button" onClick={backToPackage} className="inline-flex h-11 items-center px-3 text-sm text-mute">
              Night claim
            </button>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={(event) => {
              onFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </div>
        {showNotes && (
          <label className="mt-3 block text-xs tracking-widest text-mute uppercase">
            Desk notes
            <textarea
              value={deskNotes}
              rows={3}
              onChange={(event) => setDeskNotes(event.target.value)}
              placeholder="Private notes for this review. They save on this device and ride along with the transcript."
              className="mt-1 w-full resize-none border border-line bg-panel px-3 py-2 text-sm text-cream outline-none placeholder:text-mute"
            />
          </label>
        )}
        {showPals && (
          <div className="mt-3 grid gap-3 border border-line bg-panel p-3 lg:grid-cols-3">
            <div className="flex flex-col gap-2">
              <p className="text-xs tracking-widest text-brass uppercase">Marcus · PAL</p>
              <input
                value={marcusPal}
                onChange={(event) => setMarcusPal(event.target.value.trim())}
                aria-label="Marcus PAL id"
                placeholder="PAL id"
                className="h-11 border border-line bg-ink px-3 text-sm text-cream outline-none"
              />
              <input
                value={marcusLink}
                onChange={(event) => setMarcusLink(event.target.value)}
                aria-label="Marcus conversation link"
                placeholder="Tavus conversation link"
                className="h-11 border border-line bg-ink px-3 text-sm text-cream outline-none"
              />
              <button type="button" onClick={() => void connectPal("marcus")} className="h-11 bg-brass text-sm font-medium text-ink">
                Open PAL window
              </button>
            </div>
            {seats.map((seat) => (
              <div key={seat.id} className="flex flex-col gap-2">
                <p className="text-xs tracking-widest text-mute uppercase">{seat.id === "g1" ? "Guest 2" : "Guest 3"}</p>
                <input
                  value={seat.name}
                  onChange={(event) => setSeats((prev) => prev.map((item) => (item.id === seat.id ? { ...item, name: event.target.value.slice(0, 40) } : item)))}
                  aria-label="Guest name"
                  className="h-11 border border-line bg-ink px-3 text-sm text-cream outline-none"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSeats((prev) => prev.map((item) => (item.id === seat.id ? { ...item, mode: "human", open: true } : item)))}
                    className={cn("h-11 flex-1 text-sm", seat.mode === "human" ? "bg-cream text-ink" : "border border-line text-cream")}
                  >
                    Person
                  </button>
                  <button
                    type="button"
                    onClick={() => setSeats((prev) => prev.map((item) => (item.id === seat.id ? { ...item, mode: "ai", open: true } : item)))}
                    className={cn("h-11 flex-1 text-sm", seat.mode === "ai" ? "bg-brass text-ink" : "border border-line text-cream")}
                  >
                    AI pal
                  </button>
                </div>
                {seat.mode === "ai" && (
                  <>
                    <input
                      value={seat.palId}
                      onChange={(event) => setSeats((prev) => prev.map((item) => (item.id === seat.id ? { ...item, palId: event.target.value.trim() } : item)))}
                      aria-label="Guest PAL id"
                      placeholder="Import PAL id"
                      className="h-11 border border-line bg-ink px-3 text-sm text-cream outline-none"
                    />
                    <textarea
                      value={seat.brief}
                      rows={2}
                      onChange={(event) => setSeats((prev) => prev.map((item) => (item.id === seat.id ? { ...item, brief: event.target.value.slice(0, 400) } : item)))}
                      aria-label="What this PAL believes"
                      placeholder="What they will defend"
                      className="resize-none border border-line bg-ink px-3 py-2 text-sm text-cream outline-none"
                    />
                    <select
                      value={seat.voice}
                      onChange={(event) => setSeats((prev) => prev.map((item) => (item.id === seat.id ? { ...item, voice: event.target.value } : item)))}
                      aria-label="Voice"
                      className="h-11 border border-line bg-ink px-3 text-sm text-cream"
                    >
                      {VOICE_CHOICES.map((voice) => (
                        <option key={voice} value={voice}>
                          {voice}
                        </option>
                      ))}
                    </select>
                    <input
                      value={seat.joinUrl}
                      onChange={(event) => setSeats((prev) => prev.map((item) => (item.id === seat.id ? { ...item, joinUrl: event.target.value } : item)))}
                      aria-label="Guest conversation link"
                      placeholder="Tavus conversation link"
                      className="h-11 border border-line bg-ink px-3 text-sm text-cream outline-none"
                    />
                    <button type="button" onClick={() => void connectPal(seat.id)} className="h-11 border border-line text-sm text-cream">
                      Open PAL window
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setSeats((prev) => prev.map((item) => (item.id === seat.id ? { ...item, open: !item.open } : item)))}
                  className="h-11 border border-line text-sm text-cream"
                >
                  {seat.open ? "Hide chair" : "Seat them"}
                </button>
              </div>
            ))}
            <p className="text-xs text-pretty text-mute lg:col-span-3">
              You, plus two guests, plus Marcus. A guest can be a person or an AI pal. Paste a Tavus conversation link to put a live face in the window. A PAL id alone needs a Tavus key on the studio. Until then that pal still speaks on the desk.
            </p>
          </div>
        )}
        <form
          className="mt-2 hidden gap-2 lg:flex"
          onSubmit={(event) => {
            event.preventDefault();
            primePlayer(player());
            void answer(draft);
          }}
        >
          <label className="flex h-11 shrink-0 items-center gap-2 border border-line bg-panel px-3 text-xs tracking-widest text-mute uppercase">
            Answers
            <select
              value={whoAnswers}
              aria-label="Who answers"
              onChange={(event) => setAnswerTo(event.target.value as "marcus" | "g1" | "g2" | "table")}
              className="scheme-dark bg-transparent text-sm tracking-normal text-cream normal-case outline-none"
            >
              <option value="marcus">Marcus</option>
              {answerChoices.map((seat) => (
                <option key={seat.id} value={seat.id}>
                  {seat.name || "Guest"}
                </option>
              ))}
              <option value="table">The table</option>
            </select>
          </label>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={
              whoAnswers === "table"
                ? "Put it to the table."
                : whoAnswers === "marcus"
                  ? `Or type it, ${hostName || "host"}. Marcus answers on camera.`
                  : `Ask ${answerChoices.find((seat) => seat.id === whoAnswers)?.name || "them"}.`
            }
            className="h-11 min-w-0 flex-1 border border-line bg-panel px-3 text-sm text-cream outline-none placeholder:text-mute"
          />
          <button
            type="submit"
            disabled={busy || !draft.trim()}
            className="h-11 bg-panel-2 px-4 text-sm text-cream disabled:opacity-50"
          >
            Send
          </button>
        </form>
        <p className="mt-2 hidden text-xs text-pretty text-mute lg:block" role="status">
          {status}
        </p>
      </footer>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink px-3 pt-2 pb-3 lg:hidden">
        <p className="mb-2 line-clamp-2 text-xs text-pretty text-mute" role="status">
          {status}
        </p>
        <div className="mb-2 flex gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 bg-cream px-3 text-sm font-medium text-ink"
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            {playing ? "Pause" : "Play"}
          </button>
          {recording ? (
            <>
              <button
                type="button"
                onClick={() => void finishTalk(true)}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 bg-live px-3 text-sm font-medium text-cream"
              >
                <Mic className="size-4" />
                Send
              </button>
              <button
                type="button"
                onClick={() => void finishTalk(false)}
                className="inline-flex h-11 items-center border border-line px-3 text-sm text-mute"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={() => void startTalk()}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 border border-line bg-panel-2 px-3 text-sm text-cream disabled:opacity-50"
            >
              <Mic className="size-4" />
              Talk
            </button>
          )}
        </div>
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            primePlayer(player());
            void answer(draft);
          }}
        >
          <select
            value={whoAnswers}
            aria-label="Who answers"
            onChange={(event) => setAnswerTo(event.target.value as "marcus" | "g1" | "g2" | "table")}
            className="scheme-dark h-11 w-28 shrink-0 border border-line bg-panel px-2 text-sm text-cream"
          >
            <option value="marcus">Marcus</option>
            {answerChoices.map((seat) => (
              <option key={seat.id} value={seat.id}>
                {seat.name || "Guest"}
              </option>
            ))}
            <option value="table">Table</option>
          </select>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type a line"
            aria-label="Your line"
            className="h-11 min-w-0 flex-1 border border-line bg-panel px-3 text-sm text-cream outline-none placeholder:text-mute"
          />
          <button type="submit" disabled={busy || !draft.trim()} className="h-11 shrink-0 bg-brass px-3 text-sm font-medium text-ink disabled:opacity-50">
            Send
          </button>
        </form>
      </div>
    </main>
  );
}
