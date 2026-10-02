import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as Play, c as Lock, d as EyeOff, f as Circle, i as Square, l as LockOpen, n as Upload, o as Pause, s as Mic, t as Users, u as Eye } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BPyj5KiC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function clip(value, max) {
	return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}
var marcusOpen = createServerFn({ method: "POST" }).validator((input) => ({
	hostName: clip(input?.hostName, 40) || "Tavis",
	issue: clip(input?.issue, 900),
	hostLean: clip(input?.hostLean, 700)
})).handler(createSsrRpc("69c9d87a3704e5eeef2479f58407d23d5ac1474518da1daae5f46333f3e7ecd0"));
var marcusLook = createServerFn({ method: "POST" }).validator((input) => ({
	imageBase64: String(input?.imageBase64 ?? "").replace(/^data:[^,]+,/, "").slice(0, 12e5),
	lowerThird: clip(input?.lowerThird, 240),
	issue: clip(input?.issue, 900),
	stance: clip(input?.stance, 320),
	hostName: clip(input?.hostName, 40) || "Tavis",
	priorNotes: Array.isArray(input?.priorNotes) ? input.priorNotes.slice(-6).map((n) => clip(n, 180)) : [],
	recent: Array.isArray(input?.recent) ? input.recent.slice(-4).map((n) => clip(n, 220)) : [],
	heard: clip(input?.heard, 800),
	force: Boolean(input?.force)
})).handler(createSsrRpc("868121b7b4348f02f55cf961c2ae3509f39823d6426e6eea7c96e7ea981c8ce8"));
var marcusSpeak = createServerFn({ method: "POST" }).validator((input) => ({
	text: clip(input?.text, 550),
	voice: clip(input?.voice, 24) || "perseus"
})).handler(createSsrRpc("6115e4c5532292438e582cc277cc0567628107bc7ccd8dde7de8c0705e338f5c"));
var marcusListen = createServerFn({ method: "POST" }).validator((input) => ({
	audioBase64: String(input?.audioBase64 ?? "").slice(0, 2e6),
	mime: clip(input?.mime, 80) || "audio/webm"
})).handler(createSsrRpc("68e2a5147709f59e3dc010dfeee886619ac5874eb04f92f00c38246d71dca816"));
var marcusReply = createServerFn({ method: "POST" }).validator((input) => ({
	hostName: clip(input?.hostName, 40) || "Tavis",
	issue: clip(input?.issue, 900),
	stance: clip(input?.stance, 320),
	notes: Array.isArray(input?.notes) ? input.notes.slice(-6).map((n) => clip(n, 180)) : [],
	history: Array.isArray(input?.history) ? input.history.slice(-8).map((turn) => {
		return {
			speaker: clip(turn?.speaker || (turn?.who === "host" ? "Host" : "Marcus"), 40),
			role: turn?.who === "host" ? "user" : "assistant",
			text: clip(turn?.text, 600)
		};
	}) : [],
	said: clip(input?.said, 800),
	speakerName: clip(input?.speakerName, 40) || "Marcus",
	speakerBrief: clip(input?.speakerBrief, 700),
	voice: clip(input?.voice, 24) || "perseus",
	palId: clip(input?.palId, 40)
})).handler(createSsrRpc("c644b28be4a570bd9b1a14f3877b4e1ed6ec1f079a742f8fb3c263517979f74c"));
var deskTable = createServerFn({ method: "POST" }).validator((input) => ({
	hostName: clip(input?.hostName, 40) || "Tavis",
	issue: clip(input?.issue, 900),
	stance: clip(input?.stance, 320),
	notes: Array.isArray(input?.notes) ? input.notes.slice(-4).map((n) => clip(n, 160)) : [],
	said: clip(input?.said, 500),
	seats: Array.isArray(input?.seats) ? input.seats.slice(0, 3).map((seat) => ({
		name: clip(seat?.name, 40) || "Anchor",
		brief: clip(seat?.brief, 400),
		voice: clip(seat?.voice, 24) || "perseus",
		palId: clip(seat?.palId, 40)
	})) : []
})).handler(createSsrRpc("12cc81f9ad2bd6ea8a3142c2e5a1c3dc9a1b61d353bccd56b38d41bee569906f"));
var openTavusPal = createServerFn({ method: "POST" }).validator((input) => ({
	palId: clip(input?.palId, 40),
	name: clip(input?.name, 40) || "PAL"
})).handler(createSsrRpc("8a02751e22b37823fdbf6aa1ae89b2549e8747db943453b757d494f6ecb13668"));
/** Fictional night-shift package. The stills are the tape; the lower thirds are burned on screen. */
var NIGHT_CLAIM = [
	{
		src: "/desk/shot-lot.jpg",
		duration: 9,
		lower: "Riverbend Fulfillment",
		sub: "Night shift · 2:14 a.m."
	},
	{
		src: "/desk/shot-dock.jpg",
		duration: 9,
		lower: "Dock 4",
		sub: "The pallet that went over"
	},
	{
		src: "/desk/shot-claim.jpg",
		duration: 12,
		lower: "Claim denied",
		sub: "Stamped pre-existing. No exam in the file."
	},
	{
		src: "/desk/shot-hearing.jpg",
		duration: 9,
		lower: "The hearing",
		sub: "Eleven minutes. Nobody from the company sat down."
	},
	{
		src: "/desk/shot-porch.jpg",
		duration: 9,
		lower: "Home",
		sub: "He is still on the night list."
	}
];
var REEL_TOTAL = NIGHT_CLAIM.reduce((n, s) => n + s.duration, 0);
function shotIndexAt(time) {
	let acc = 0;
	for (let i = 0; i < NIGHT_CLAIM.length; i++) {
		acc += NIGHT_CLAIM[i].duration;
		if (time < acc) return i;
	}
	return NIGHT_CLAIM.length - 1;
}
var DEFAULT_ISSUE = "Night-shift injury at a warehouse. The claim was stamped pre-existing, with no exam in the file. Was that a finding, or a way to close it?";
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var VOICE_CHOICES = [
	"perseus",
	"rex",
	"atlas",
	"leo",
	"ara",
	"eve"
];
var DEFAULT_SEATS = [{
	id: "g1",
	open: false,
	mode: "human",
	name: "Guest",
	palId: "",
	brief: "",
	voice: "rex",
	joinUrl: "",
	liveUrl: ""
}, {
	id: "g2",
	open: false,
	mode: "ai",
	name: "Ada",
	palId: "",
	brief: "Skeptical correspondent. You argue from the record and you do not defer to Marcus.",
	voice: "ara",
	joinUrl: "",
	liveUrl: ""
}];
function safeJoinUrl(raw) {
	try {
		const url = new URL(raw.trim());
		if (url.protocol !== "https:") return null;
		const host = url.hostname.toLowerCase();
		return host === "tavus.daily.co" || host.endsWith(".daily.co") || host === "tavus.io" || host.endsWith(".tavus.io") ? url.toString() : null;
	} catch {
		return null;
	}
}
function downloadText(filename, text) {
	const blob = new Blob([text], { type: "text/plain" });
	const link = document.createElement("a");
	link.href = URL.createObjectURL(blob);
	link.download = filename;
	link.click();
	URL.revokeObjectURL(link.href);
}
var LOOK_CAP = 12;
var CUT_COOLDOWN_MS = 22e3;
function tc(seconds) {
	const s = Math.max(0, Math.floor(seconds));
	return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function uid() {
	return Math.random().toString(36).slice(2, 9);
}
async function blobToBase64(blob) {
	const buf = await blob.arrayBuffer();
	const bytes = new Uint8Array(buf);
	let binary = "";
	const size = 32768;
	for (let i = 0; i < bytes.length; i += size) binary += String.fromCharCode(...bytes.subarray(i, i + size));
	return btoa(binary);
}
function drawToJpeg(source, width, height) {
	if (!width || !height) return null;
	const scale = Math.min(1, 768 / width);
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(2, Math.round(width * scale));
	canvas.height = Math.max(2, Math.round(height * scale));
	const ctx = canvas.getContext("2d");
	if (!ctx) return null;
	ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
	return canvas.toDataURL("image/jpeg", .62).split(",")[1] ?? null;
}
async function frameFromImage(src) {
	const img = new Image();
	img.src = src;
	await img.decode();
	return drawToJpeg(img, img.naturalWidth, img.naturalHeight);
}
function frameFromVideo(video) {
	return drawToJpeg(video, video.videoWidth, video.videoHeight);
}
function grabAudio(video, ms) {
	const tracks = (video.captureStream?.())?.getAudioTracks() ?? [];
	if (!tracks.length || typeof MediaRecorder === "undefined") return Promise.resolve(null);
	const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : "audio/webm";
	let rec;
	try {
		rec = new MediaRecorder(new MediaStream(tracks), { mimeType: mime });
	} catch {
		return Promise.resolve(null);
	}
	const chunks = [];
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
			resolve({
				b64: await blobToBase64(blob),
				mime
			});
		};
		rec.start();
		window.setTimeout(() => {
			if (rec.state === "recording") rec.stop();
		}, ms);
	});
}
function primePlayer(player) {
	if (player.getAttribute("data-primed") === "1") return;
	player.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
	player.play().then(() => {
		player.setAttribute("data-primed", "1");
	}, () => void 0);
}
function DeskApp() {
	const [hostName, setHostName] = (0, import_react.useState)("Tavis");
	const [issue, setIssue] = (0, import_react.useState)(DEFAULT_ISSUE);
	const [hostLean, setHostLean] = (0, import_react.useState)("");
	const [stance, setStance] = (0, import_react.useState)("");
	const [armed, setArmed] = (0, import_react.useState)(true);
	const [eyes, setEyes] = (0, import_react.useState)(true);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [reelTime, setReelTime] = (0, import_react.useState)(0);
	const [fileUrl, setFileUrl] = (0, import_react.useState)(null);
	const [fileName, setFileName] = (0, import_react.useState)("");
	const [cameraOn, setCameraOn] = (0, import_react.useState)(false);
	const [cameraError, setCameraError] = (0, import_react.useState)("");
	const [recording, setRecording] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [turns, setTurns] = (0, import_react.useState)([]);
	const [notes, setNotes] = (0, import_react.useState)([]);
	const [phase, setPhase] = (0, import_react.useState)("ready");
	const [status, setStatus] = (0, import_react.useState)("The set is in the middle. You and Marcus watch the same picture, then you argue.");
	const [cutIn, setCutIn] = (0, import_react.useState)(false);
	const [fileClock, setFileClock] = (0, import_react.useState)(0);
	const [fileDuration, setFileDuration] = (0, import_react.useState)(0);
	const [seats, setSeats] = (0, import_react.useState)(DEFAULT_SEATS);
	const [marcusPal, setMarcusPal] = (0, import_react.useState)("p560d5ddca84");
	const [marcusLink, setMarcusLink] = (0, import_react.useState)("");
	const [marcusLive, setMarcusLive] = (0, import_react.useState)("");
	const [answerTo, setAnswerTo] = (0, import_react.useState)("marcus");
	const [deskNotes, setDeskNotes] = (0, import_react.useState)("");
	const [showNotes, setShowNotes] = (0, import_react.useState)(false);
	const [showPals, setShowPals] = (0, import_react.useState)(false);
	const [capturing, setCapturing] = (0, import_react.useState)(false);
	const [guestCam, setGuestCam] = (0, import_react.useState)({});
	const [onMic, setOnMic] = (0, import_react.useState)("");
	const videoRef = (0, import_react.useRef)(null);
	const camRef = (0, import_react.useRef)(null);
	const camStream = (0, import_react.useRef)(null);
	const playerRef = (0, import_react.useRef)(null);
	const recRef = (0, import_react.useRef)(null);
	const chunksRef = (0, import_react.useRef)([]);
	const transcriptRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const seatsRef = (0, import_react.useRef)(seats);
	const answerToRef = (0, import_react.useRef)(answerTo);
	const marcusPalRef = (0, import_react.useRef)(marcusPal);
	const mixRef = (0, import_react.useRef)(null);
	const captureRef = (0, import_react.useRef)(null);
	const captureChunks = (0, import_react.useRef)([]);
	const guestStreams = (0, import_react.useRef)({});
	const armedRef = (0, import_react.useRef)(armed);
	const eyesRef = (0, import_react.useRef)(eyes);
	const stanceRef = (0, import_react.useRef)(stance);
	const issueRef = (0, import_react.useRef)(issue);
	const hostRef = (0, import_react.useRef)(hostName);
	const notesRef = (0, import_react.useRef)(notes);
	const turnsRef = (0, import_react.useRef)(turns);
	const playingRef = (0, import_react.useRef)(playing);
	const fileUrlRef = (0, import_react.useRef)(fileUrl);
	const reelTimeRef = (0, import_react.useRef)(reelTime);
	const lookedShot = (0, import_react.useRef)(null);
	const looks = (0, import_react.useRef)(0);
	const inFlight = (0, import_react.useRef)(false);
	const flightGen = (0, import_react.useRef)(0);
	const speakGen = (0, import_react.useRef)(0);
	const cooldownUntil = (0, import_react.useRef)(0);
	const recordingRef = (0, import_react.useRef)(false);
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
	(0, import_react.useEffect)(() => {
		try {
			const saved = localStorage.getItem("ai-desk-host");
			if (saved) setHostName(saved.slice(0, 40));
			if (localStorage.getItem("ai-desk-arm") === "0") setArmed(false);
			const pal = localStorage.getItem("ai-desk-pal");
			if (pal) setMarcusPal(pal.slice(0, 40));
			const savedNotes = localStorage.getItem("ai-desk-notes");
			if (savedNotes) setDeskNotes(savedNotes);
			const savedSeats = localStorage.getItem("ai-desk-seats");
			if (savedSeats) {
				const parsed = JSON.parse(savedSeats);
				if (Array.isArray(parsed) && parsed.length === 2) setSeats(parsed.map((seat, index) => {
					const base = DEFAULT_SEATS.find((item) => item.id === seat.id) ?? DEFAULT_SEATS[index];
					return {
						...base,
						...seat,
						id: base.id,
						mode: seat.mode === "ai" ? "ai" : "human",
						open: Boolean(seat.open),
						liveUrl: ""
					};
				}));
			}
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem("ai-desk-pal", marcusPal);
			localStorage.setItem("ai-desk-notes", deskNotes);
			localStorage.setItem("ai-desk-seats", JSON.stringify(seats.map((seat) => ({
				...seat,
				liveUrl: ""
			}))));
		} catch {}
	}, [
		marcusPal,
		deskNotes,
		seats
	]);
	(0, import_react.useEffect)(() => {
		const el = camRef.current;
		const stream = camStream.current;
		if (!cameraOn || !el || !stream) return;
		el.srcObject = stream;
		el.play().catch(() => setCameraError("Camera stayed off. You're still on the desk — talk or type."));
	}, [cameraOn]);
	(0, import_react.useEffect)(() => {
		transcriptRef.current?.scrollTo({ top: transcriptRef.current.scrollHeight });
	}, [turns, notes]);
	(0, import_react.useEffect)(() => {
		if (!playing || fileUrl) return;
		let frame = 0;
		let last = performance.now();
		const tick = (now) => {
			const delta = Math.min(.25, (now - last) / 1e3);
			last = now;
			setReelTime((t) => {
				const next = t + delta;
				if (next >= REEL_TOTAL) {
					setPlaying(false);
					return REEL_TOTAL - .05;
				}
				return next;
			});
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [playing, fileUrl]);
	(0, import_react.useEffect)(() => {
		if (!playing || !fileUrl) return;
		const id = window.setInterval(() => {
			const video = videoRef.current;
			if (video) setFileClock(video.currentTime || 0);
		}, 250);
		return () => window.clearInterval(id);
	}, [playing, fileUrl]);
	const shot = shotIndexAt(reelTime);
	const currentShot = NIGHT_CLAIM[shot];
	const clock = () => fileUrlRef.current ? tc(videoRef.current?.currentTime || fileClock) : tc(reelTimeRef.current);
	function player() {
		if (!playerRef.current) {
			const el = new Audio();
			playerRef.current = el;
			const ctx = new AudioContext();
			const dest = ctx.createMediaStreamDestination();
			const source = ctx.createMediaElementSource(el);
			source.connect(ctx.destination);
			source.connect(dest);
			mixRef.current = {
				ctx,
				dest
			};
		}
		return playerRef.current;
	}
	function stopVoice() {
		speakGen.current += 1;
		playerRef.current?.pause();
	}
	async function playVoice(b64, mime, speaker = "Marcus") {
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
			await new Promise((resolve) => {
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
	function pushTurn(turn) {
		setTurns((prev) => [...prev, {
			...turn,
			id: uid()
		}]);
	}
	function pauseTape() {
		setPlaying(false);
		videoRef.current?.pause();
	}
	async function performLook(force) {
		if (inFlight.current || recordingRef.current) {
			if (!force) window.setTimeout(() => {
				if (playingRef.current && eyesRef.current && !recordingRef.current) lookRef.current(false);
			}, 1200);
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
			let image = null;
			let lower = "";
			let heard = "";
			if (fileUrlRef.current && videoRef.current) {
				const video = videoRef.current;
				image = frameFromVideo(video);
				lower = fileName || "Uploaded tape";
				if (!force && playingRef.current) {
					const snippet = await grabAudio(video, 3500);
					if (snippet) {
						const heardRes = await marcusListen({ data: {
							audioBase64: snippet.b64,
							mime: snippet.mime
						} });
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
			const res = await marcusLook({ data: {
				imageBase64: image,
				lowerThird: lower,
				issue: issueRef.current,
				stance: stanceRef.current,
				hostName: hostRef.current,
				priorNotes: notesRef.current,
				recent: turnsRef.current.slice(-4).map((t) => `${t.name}: ${t.text}`),
				heard,
				force
			} });
			if (!res.ok) {
				setStatus(res.error);
				return;
			}
			if (res.seeing) setNotes((prev) => [...prev.slice(-7), res.seeing]);
			if (res.stanceUpdate && !stanceRef.current) setStance(res.stanceUpdate);
			if (!(Boolean(res.line) && (force || armedRef.current && res.mattersNow && Date.now() > cooldownUntil.current))) {
				if (force) pauseTape();
				setStatus(force ? res.seeing || "He looked, and he let this one pass." : armedRef.current ? res.seeing || "Marcus let the tape keep rolling." : "Eyes on. Cut-in is locked, so he cannot stop the tape.");
				return;
			}
			if (recordingRef.current) return;
			pauseTape();
			setCutIn(true);
			cooldownUntil.current = Date.now() + CUT_COOLDOWN_MS;
			pushTurn({
				who: "marcus",
				name: "Marcus",
				text: res.line,
				cutIn: !force,
				tc: clock()
			});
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
			setPhase((p) => p === "looking" ? "ready" : p);
			window.setTimeout(() => setCutIn(false), 2400);
		}
	}
	const lookRef = (0, import_react.useRef)(performLook);
	lookRef.current = performLook;
	(0, import_react.useEffect)(() => {
		if (!playing || fileUrl || !eyes) return;
		if (lookedShot.current === shot) return;
		lookRef.current(false);
	}, [
		playing,
		fileUrl,
		eyes,
		shot
	]);
	(0, import_react.useEffect)(() => {
		if (!playing || !fileUrl || !eyes) return;
		const first = window.setTimeout(() => void lookRef.current(false), 1500);
		const id = window.setInterval(() => void lookRef.current(false), 14e3);
		return () => {
			window.clearTimeout(first);
			window.clearInterval(id);
		};
	}, [
		playing,
		fileUrl,
		eyes
	]);
	async function openShow() {
		primePlayer(player());
		if (inFlight.current) return;
		const flight = ++flightGen.current;
		inFlight.current = true;
		setPhase("opening");
		setStatus("Marcus is locking his position.");
		try {
			const res = await marcusOpen({ data: {
				hostName,
				issue,
				hostLean
			} });
			if (!res.ok) {
				setStatus(res.error);
				return;
			}
			setStance(res.stance);
			pushTurn({
				who: "marcus",
				name: "Marcus",
				text: res.line,
				tc: clock()
			});
			setStatus(res.stance);
			if (flight === flightGen.current) inFlight.current = false;
			if (res.audioBase64) await playVoice(res.audioBase64, res.mime, "Marcus");
			else setStatus(`${res.stance} Audio didn't come back — his open is still on the record.`);
		} finally {
			if (flight === flightGen.current) {
				inFlight.current = false;
				setPhase((p) => p === "opening" ? "ready" : p);
			}
		}
	}
	function togglePlay() {
		primePlayer(player());
		if (fileUrl && videoRef.current) {
			const video = videoRef.current;
			if (video.paused) {
				video.play();
				setPlaying(true);
			} else {
				video.pause();
				setPlaying(false);
			}
			return;
		}
		if (!playing && reelTime >= REEL_TOTAL - .2) {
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
				video: {
					facingMode: "user",
					width: { ideal: 1280 },
					height: { ideal: 720 }
				},
				audio: false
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
			const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : void 0);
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
	async function finishTalk(send) {
		const rec = recRef.current;
		setRecording(false);
		if (!rec) return;
		const blob = await new Promise((resolve) => {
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
			const heard = await marcusListen({ data: {
				audioBase64: await blobToBase64(blob),
				mime: blob.type || "audio/webm"
			} });
			const said = heard.ok ? heard.text : "";
			if (!said) {
				setStatus("He didn't catch the words. Type the point and send it.");
				return;
			}
			await answer(said);
		} finally {
			setPhase((p) => p === "replying" ? "ready" : p);
		}
	}
	async function answer(said) {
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
		pushTurn({
			who: "host",
			name: hostRef.current || "You",
			text: clean,
			tc: clock()
		});
		setDraft("");
		setPhase("replying");
		const target = answerToRef.current;
		const seat = target === "g1" || target === "g2" ? seatsRef.current.find((item) => item.id === target && item.open && item.mode === "ai") : null;
		if (target === "table" || seat && seat.mode === "ai") setStatus(target === "table" ? "The table is checking the record." : `${seat?.name || "Guest"} is checking the record.`);
		else setStatus("Marcus is checking the record. He does not have to agree.");
		try {
			if (target === "table") {
				await runTable(clean);
				return;
			}
			const speakerName = seat?.mode === "ai" ? seat.name : "Marcus";
			const res = await marcusReply({ data: {
				hostName: hostRef.current,
				issue: issueRef.current,
				stance: stanceRef.current,
				notes: notesRef.current,
				history: turnsRef.current.map((t) => ({
					who: t.who === "host" ? "host" : "marcus",
					speaker: t.name,
					text: t.text
				})),
				said: clean,
				speakerName,
				speakerBrief: seat?.mode === "ai" ? seat.brief : "",
				voice: seat?.mode === "ai" ? seat.voice : "perseus",
				palId: speakerName === "Marcus" ? marcusPalRef.current : seat?.palId || ""
			} });
			if (!res.ok) {
				setStatus(res.error);
				return;
			}
			pushTurn({
				who: speakerName === "Marcus" ? "marcus" : "guest",
				name: res.speaker || speakerName,
				text: res.line,
				tc: clock()
			});
			if (flight === flightGen.current) inFlight.current = false;
			if (res.audioBase64) await playVoice(res.audioBase64, res.mime, res.speaker || speakerName);
			else setStatus("On the record. The voice didn't come back.");
		} finally {
			if (flight === flightGen.current) {
				inFlight.current = false;
				setPhase((p) => p === "replying" ? "ready" : p);
			}
		}
	}
	async function runTable(prompt) {
		const aiSeats = [{
			name: "Marcus",
			brief: stanceRef.current || "Lead anchor. He holds his position.",
			voice: "perseus",
			palId: marcusPalRef.current
		}, ...seatsRef.current.filter((seat) => seat.open && seat.mode === "ai").map((seat) => ({
			name: seat.name,
			brief: seat.brief,
			voice: seat.voice,
			palId: seat.palId
		}))].slice(0, 3);
		const res = await deskTable({ data: {
			hostName: hostRef.current,
			issue: issueRef.current,
			stance: stanceRef.current,
			notes: notesRef.current,
			said: prompt,
			seats: aiSeats
		} });
		if (!res.ok) {
			setStatus(res.error);
			return;
		}
		for (const line of res.lines) {
			pushTurn({
				who: line.name === "Marcus" ? "marcus" : "guest",
				name: line.name,
				text: line.text,
				tc: clock()
			});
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
				setPhase((p) => p === "replying" ? "ready" : p);
			}
		}
	}
	async function connectPal(which) {
		const seat = which === "marcus" ? null : seatsRef.current.find((item) => item.id === which);
		const link = which === "marcus" ? marcusLink : seat?.joinUrl || "";
		const pasted = safeJoinUrl(link);
		if (link.trim() && !pasted) {
			setStatus("Use a Tavus conversation link, the https address Tavus gives you when a PAL joins.");
			return;
		}
		if (pasted) {
			if (which === "marcus") setMarcusLive(pasted);
			else setSeats((prev) => prev.map((item) => item.id === which ? {
				...item,
				open: true,
				liveUrl: pasted
			} : item));
			setStatus("PAL window is open. Allow the camera and microphone if the browser asks.");
			return;
		}
		const palId = which === "marcus" ? marcusPalRef.current : seat?.palId || "";
		setStatus("Asking Tavus to open that PAL.");
		const res = await openTavusPal({ data: {
			palId,
			name: which === "marcus" ? "Marcus" : seat?.name || "PAL"
		} });
		if (!res.ok) {
			setStatus(res.error);
			return;
		}
		if (which === "marcus") setMarcusLive(res.url);
		else setSeats((prev) => prev.map((item) => item.id === which ? {
			...item,
			open: true,
			liveUrl: res.url
		} : item));
		setStatus("PAL window is open.");
	}
	async function toggleGuestCam(id) {
		const existing = guestStreams.current[id];
		if (existing) {
			existing.getTracks().forEach((track) => track.stop());
			delete guestStreams.current[id];
			setGuestCam((prev) => ({
				...prev,
				[id]: false
			}));
			return;
		}
		try {
			guestStreams.current[id] = await navigator.mediaDevices.getUserMedia({
				video: { facingMode: "user" },
				audio: false
			});
			setGuestCam((prev) => ({
				...prev,
				[id]: true
			}));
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
		const blob = await new Promise((resolve) => {
			rec.onstop = () => resolve(new Blob(captureChunks.current, { type: rec.mimeType || "audio/webm" }));
			if (rec.state !== "inactive") rec.stop();
			else resolve(new Blob(captureChunks.current, { type: "audio/webm" }));
		});
		mixRef.current?.mic?.getTracks().forEach((track) => track.stop());
		if (mixRef.current) mixRef.current.mic = void 0;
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
		const body = turnsRef.current.map((turn) => `${turn.tc ? `[${turn.tc}] ` : ""}${turn.name}: ${turn.text}`).join("\n");
		const notesBlock = deskNotes.trim() ? `\n\nNotes\n${deskNotes.trim()}` : "";
		downloadText("american-injustice-transcript.txt", `${body || "No one has spoken yet."}${notesBlock}\n`);
		setStatus("Transcript saved.");
	}
	function onFile(file) {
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
	function seekReel(ratio) {
		const next = Math.min(REEL_TOTAL - .05, Math.max(0, ratio * REEL_TOTAL));
		setReelTime(next);
		lookedShot.current = null;
	}
	function seekFile(ratio) {
		const video = videoRef.current;
		if (!video || !Number.isFinite(fileDuration) || fileDuration <= 0) return;
		video.currentTime = Math.max(0, Math.min(fileDuration - .05, ratio * fileDuration));
	}
	const busy = phase === "opening" || phase === "looking" || phase === "replying";
	const packageLabel = fileUrl ? fileName || "Your tape" : "Night claim";
	const progress = fileUrl ? fileDuration > 0 ? fileClock / fileDuration : 0 : reelTime / REEL_TOTAL;
	const marcusTalking = phase === "speaking" && (onMic === "" || onMic === "Marcus");
	const answerChoices = seats.filter((seat) => seat.open && seat.mode === "ai");
	const whoAnswers = answerTo === "table" || answerTo === "marcus" || answerChoices.some((seat) => seat.id === answerTo) ? answerTo : "marcus";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-dvh flex-col bg-ink pb-40 text-cream lg:h-dvh lg:overflow-hidden lg:pb-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex shrink-0 items-center justify-between gap-3 border-b border-line px-3 py-2 lg:items-end lg:px-4 lg:py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium tracking-widest text-brass uppercase",
							children: "Template"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-serif text-xl leading-none font-medium text-cream sm:text-2xl lg:text-3xl",
							children: "American Injustice"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden font-serif text-lg text-cream italic lg:block",
						children: "Same set. Then you argue."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 items-center gap-2 text-xs tracking-widest text-live uppercase",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tally inline-block size-2 rounded-full bg-live",
							"aria-hidden": true
						}), "On air"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "order-1 flex min-h-0 items-center justify-center bg-ink px-2 py-2 lg:col-span-6 lg:col-start-4 lg:row-start-1 lg:px-3 lg:py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex w-full flex-col items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full border-4 border-panel-2 bg-ink lg:border-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between px-2 py-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs tracking-widest text-mute uppercase",
										children: "The set"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tally inline-block size-2 rounded-full bg-live",
										"aria-hidden": true
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative aspect-video w-full overflow-hidden bg-panel",
									children: [
										fileUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
											ref: videoRef,
											src: fileUrl,
											className: "h-full w-full bg-ink object-contain",
											playsInline: true,
											onPlay: () => setPlaying(true),
											onPause: () => setPlaying(false),
											onEnded: () => setPlaying(false),
											onLoadedMetadata: (event) => setFileDuration(event.currentTarget.duration || 0),
											onTimeUpdate: (event) => setFileClock(event.currentTarget.currentTime)
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: currentShot.src,
											alt: "",
											className: "h-full w-full object-cover"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pointer-events-none absolute top-3 left-3 flex items-center gap-2 bg-ink/80 px-2 py-1 text-xs tracking-widest text-cream uppercase",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-brass",
												children: packageLabel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "tabular-nums text-mute",
												children: fileUrl ? tc(fileClock) : tc(reelTime)
											})]
										}),
										cutIn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-3 right-3 bg-live px-2 py-1 text-xs tracking-widest text-cream uppercase",
											children: "Cut in"
										}),
										!fileUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pointer-events-none absolute right-0 bottom-8 left-0 bg-ink/80 px-3 py-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-serif text-lg leading-tight text-cream lg:text-xl",
												children: currentShot.lower
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-brass",
												children: currentShot.sub
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-label": "Seek the tape",
											className: "absolute right-0 bottom-0 left-0 h-8",
											onClick: (event) => {
												const rect = event.currentTarget.getBoundingClientRect();
												const ratio = (event.clientX - rect.left) / rect.width;
												if (fileUrl) seekFile(ratio);
												else seekReel(ratio);
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-0 bottom-0 left-0 h-1 bg-line" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute bottom-0 left-0 h-1 bg-brass",
												style: { width: `${Math.min(100, progress * 100)}%` }
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden h-3 w-16 bg-panel-2 lg:block" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden h-1 w-28 bg-line lg:block" })
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "order-2 grid grid-cols-2 lg:contents",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative h-36 overflow-hidden border-t border-line bg-panel lg:col-span-3 lg:col-start-1 lg:row-start-1 lg:h-full lg:border-t-0 lg:border-r",
						children: [
							cameraOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								ref: camRef,
								className: "mirror h-full w-full object-cover",
								autoPlay: true,
								muted: true,
								playsInline: true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex h-full flex-col justify-between bg-panel p-3 pb-16 lg:p-4 lg:pb-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hidden text-xs tracking-widest text-mute uppercase lg:block",
									children: "Your chair"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hidden max-w-xs text-sm text-pretty text-mute lg:block",
									children: cameraError || "Your camera fills this chair. You and Marcus are both watching the set."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-0 bottom-0 left-0 bg-ink/80 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs tracking-widest text-brass uppercase",
									htmlFor: "host-name",
									children: "On camera"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "host-name",
									value: hostName,
									maxLength: 40,
									"aria-label": "Your name on the desk",
									onChange: (event) => {
										const next = event.target.value;
										setHostName(next);
										try {
											localStorage.setItem("ai-desk-host", next);
										} catch {}
									},
									className: "w-full bg-transparent font-serif text-xl text-cream outline-none lg:text-2xl"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => cameraOn ? disableCamera() : void enableCamera(),
								className: "absolute top-3 right-3 h-11 bg-ink/80 px-3 text-xs tracking-widest text-cream uppercase",
								children: cameraOn ? "Camera off" : "Camera on"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative h-36 overflow-hidden border-t border-l border-line bg-panel lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:h-full lg:border-t-0 lg:border-l lg:border-line",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: marcusTalking ? "/desk/marcus-talk.mp4" : "/desk/marcus-idle.mp4",
								poster: "/desk/marcus.jpg",
								autoPlay: true,
								loop: true,
								muted: true,
								playsInline: true,
								className: "h-full w-full object-cover object-top",
								"aria-label": "Marcus, news anchor, on camera"
							}, marcusTalking ? "talk" : "idle"),
							marcusLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
								title: "Marcus conversational PAL",
								src: marcusLive,
								allow: "camera; microphone; fullscreen; display-capture; autoplay",
								className: "absolute inset-0 h-full w-full bg-ink"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute top-3 left-3 flex items-center gap-2 bg-ink/80 px-2 py-1 text-xs tracking-widest uppercase",
								children: [armed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, {
									className: "size-3.5 text-live",
									"aria-hidden": true
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									className: "size-3.5 text-mute",
									"aria-hidden": true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("hidden sm:inline", armed ? "text-live" : "text-mute"),
									children: armed ? "Can stop the tape" : "Cut-in locked"
								})]
							}),
							marcusLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMarcusLive(""),
								className: "absolute top-3 right-3 z-10 h-11 bg-ink/80 px-3 text-xs tracking-widest text-cream uppercase",
								children: "Close PAL"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-0 bottom-0 left-0 bg-ink/80 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-widest text-brass uppercase",
									children: "Marcus · Anchor"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hidden font-serif text-lg leading-snug text-pretty text-cream lg:block",
									children: stance || "He hasn't taken his side yet."
								})]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 min-w-0 shrink flex-col overflow-y-auto lg:max-h-[46%]",
				children: [
					seats.some((seat) => seat.open) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex min-w-0 gap-2 overflow-x-auto border-t border-line p-2 lg:grid lg:grid-cols-2 lg:gap-0 lg:overflow-visible lg:p-0",
						children: seats.filter((seat) => seat.open).map((seat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "relative h-40 w-72 shrink-0 overflow-hidden border border-line bg-panel lg:h-48 lg:w-auto lg:border-0 lg:border-r",
							children: [seat.liveUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
								title: `${seat.name} conversational PAL`,
								src: seat.liveUrl,
								allow: "camera; microphone; fullscreen; display-capture; autoplay",
								className: "h-full w-full bg-ink"
							}) : guestCam[seat.id] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								className: "mirror h-full w-full object-cover",
								autoPlay: true,
								muted: true,
								playsInline: true,
								ref: (node) => {
									const stream = guestStreams.current[seat.id];
									if (node && stream && node.srcObject !== stream) node.srcObject = stream;
								}
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex h-full flex-col justify-end p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-widest text-brass uppercase",
									children: seat.mode === "ai" ? "AI pal" : "Guest"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-serif text-3xl text-cream",
									children: seat.name
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute top-3 right-3 z-10 flex gap-2",
								children: [
									onMic === seat.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex h-11 items-center bg-live px-3 text-xs tracking-widest text-cream uppercase",
										children: "Speaking"
									}),
									seat.mode === "human" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void toggleGuestCam(seat.id),
										className: "h-11 bg-ink/80 px-3 text-xs tracking-widest text-cream uppercase",
										children: guestCam[seat.id] ? "Camera off" : "Camera"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSeats((prev) => prev.map((item) => item.id === seat.id ? {
											...item,
											open: false,
											liveUrl: ""
										} : item)),
										className: "h-11 bg-ink/80 px-3 text-xs tracking-widest text-cream uppercase",
										children: "Close"
									})
								]
							})]
						}, seat.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						ref: transcriptRef,
						className: "max-h-24 shrink-0 overflow-y-auto border-t border-line px-3 py-2 lg:max-h-36 lg:px-4",
						"aria-live": "polite",
						children: turns.length === 0 && notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-pretty text-mute",
							children: "Roll the night-claim package or bring your own video. It plays on the set in the middle. Marcus watches it with you, then you argue. He can stop it when a moment shouldn't wait — unless you lock him out."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "flex flex-col gap-2",
							children: [notes.slice(-2).map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "text-xs text-mute",
								children: ["On the tape — ", note]
							}, note)), turns.slice(-6).map((turn) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "text-sm text-pretty",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: cn("mr-2 text-xs tracking-widest uppercase", turn.who === "host" ? "text-cream" : "text-brass"),
									children: [
										turn.name,
										turn.cutIn ? " · cut in" : "",
										turn.tc ? ` · ${turn.tc}` : ""
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-serif text-base text-cream",
									children: turn.text
								})]
							}, turn.id))]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "shrink-0 border-t border-line px-3 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "mb-3 border border-line bg-panel px-3 py-2 lg:hidden",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "cursor-pointer text-xs tracking-widest text-mute uppercase",
										children: "The brief"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "mt-2 block text-xs tracking-widest text-mute uppercase",
										children: ["The issue", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: issue,
											rows: 2,
											onChange: (event) => setIssue(event.target.value),
											className: "mt-1 w-full resize-none border border-line bg-ink px-3 py-2 text-sm text-cream outline-none"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "mt-2 block text-xs tracking-widest text-mute uppercase",
										children: ["Your lean — he can reject it", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: hostLean,
											rows: 2,
											placeholder: "Optional. Where you stand.",
											onChange: (event) => setHostLean(event.target.value),
											className: "mt-1 w-full resize-none border border-line bg-ink px-3 py-2 text-sm text-cream outline-none placeholder:text-mute"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3 hidden gap-2 lg:grid lg:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs tracking-widest text-mute uppercase",
									children: ["The issue", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: issue,
										rows: 2,
										onChange: (event) => setIssue(event.target.value),
										className: "mt-1 w-full resize-none border border-line bg-panel px-3 py-2 text-sm text-cream outline-none"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs tracking-widest text-mute uppercase",
									children: ["Your lean — he can reject it", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: hostLean,
										rows: 2,
										placeholder: "Optional. Where you stand.",
										onChange: (event) => setHostLean(event.target.value),
										className: "mt-1 w-full resize-none border border-line bg-panel px-3 py-2 text-sm text-cream outline-none placeholder:text-mute"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "tool-row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: togglePlay,
										className: "hidden h-11 items-center gap-2 bg-cream px-4 text-sm font-medium text-ink lg:inline-flex",
										children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }), playing ? "Pause" : "Play tape"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => void openShow(),
										className: "inline-flex h-11 items-center bg-brass px-4 text-sm font-medium text-ink disabled:opacity-50",
										children: phase === "opening" ? "Taking his side…" : stance ? "Restate his side" : "Marcus, open"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => {
											primePlayer(player());
											pauseTape();
											performLook(true);
										},
										className: "inline-flex h-11 items-center border border-line bg-panel-2 px-4 text-sm text-cream disabled:opacity-50",
										children: phase === "looking" ? "Reading the frame…" : "Stop on this frame"
									}),
									recording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void finishTalk(true),
										className: "inline-flex h-11 items-center gap-2 bg-live px-4 text-sm font-medium text-cream max-lg:hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4" }), "Send"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void finishTalk(false),
										className: "inline-flex h-11 items-center border border-line px-4 text-sm text-mute max-lg:hidden",
										children: "Cancel"
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: busy,
										onClick: () => void startTalk(),
										className: "inline-flex h-11 items-center gap-2 border border-line bg-panel-2 px-4 text-sm text-cream disabled:opacity-50 max-lg:hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4" }), "Talk"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": armed,
										onClick: () => {
											setArmed((value) => {
												const next = !value;
												try {
													localStorage.setItem("ai-desk-arm", next ? "1" : "0");
												} catch {}
												setStatus(next ? "Cut-in is armed. Marcus can stop the tape." : "Cut-in is locked. He can watch, but he cannot stop it.");
												return next;
											});
										},
										className: "inline-flex h-11 items-center gap-2 border border-line px-4 text-sm text-cream",
										children: [armed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "size-4 text-live" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4" }), armed ? "He can jump in" : "He can't jump in"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": eyes,
										onClick: () => {
											setEyes((value) => !value);
											if (!eyes) looks.current = Math.min(looks.current, 11);
										},
										className: "inline-flex h-11 items-center gap-2 border border-line px-4 text-sm text-cream",
										children: [eyes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }), eyes ? "Eyes on" : "Eyes off"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: busy,
										onClick: () => void askTable(),
										className: "inline-flex h-11 items-center gap-2 border border-line px-4 text-sm text-cream disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4" }), "Ask the table"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => capturing ? void stopCapture() : void startCapture(),
										className: "inline-flex h-11 items-center gap-2 border border-line px-4 text-sm text-cream",
										children: [capturing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4 text-live" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-4 text-live" }), capturing ? "Stop recording" : "Record"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: saveTranscript,
										className: "inline-flex h-11 items-center border border-line px-4 text-sm text-cream",
										children: "Transcript"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowNotes((value) => !value),
										className: "inline-flex h-11 items-center border border-line px-4 text-sm text-cream",
										children: "Notes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPals((value) => !value),
										className: "inline-flex h-11 items-center border border-line px-4 text-sm text-cream",
										children: "Guests / PALs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => fileInputRef.current?.click(),
										className: "inline-flex h-11 items-center gap-2 border border-line px-4 text-sm text-cream",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), "Your video"]
									}),
									fileUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: backToPackage,
										className: "inline-flex h-11 items-center px-3 text-sm text-mute",
										children: "Night claim"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										ref: fileInputRef,
										type: "file",
										accept: "video/*",
										className: "hidden",
										onChange: (event) => {
											onFile(event.target.files?.[0]);
											event.target.value = "";
										}
									})
								]
							}),
							showNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-3 block text-xs tracking-widest text-mute uppercase",
								children: ["Desk notes", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: deskNotes,
									rows: 3,
									onChange: (event) => setDeskNotes(event.target.value),
									placeholder: "Private notes for this review. They save on this device and ride along with the transcript.",
									className: "mt-1 w-full resize-none border border-line bg-panel px-3 py-2 text-sm text-cream outline-none placeholder:text-mute"
								})]
							}),
							showPals && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid gap-3 border border-line bg-panel p-3 lg:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs tracking-widest text-brass uppercase",
												children: "Marcus · PAL"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: marcusPal,
												onChange: (event) => setMarcusPal(event.target.value.trim()),
												"aria-label": "Marcus PAL id",
												placeholder: "PAL id",
												className: "h-11 border border-line bg-ink px-3 text-sm text-cream outline-none"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: marcusLink,
												onChange: (event) => setMarcusLink(event.target.value),
												"aria-label": "Marcus conversation link",
												placeholder: "Tavus conversation link",
												className: "h-11 border border-line bg-ink px-3 text-sm text-cream outline-none"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void connectPal("marcus"),
												className: "h-11 bg-brass text-sm font-medium text-ink",
												children: "Open PAL window"
											})
										]
									}),
									seats.map((seat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs tracking-widest text-mute uppercase",
												children: seat.id === "g1" ? "Guest 2" : "Guest 3"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: seat.name,
												onChange: (event) => setSeats((prev) => prev.map((item) => item.id === seat.id ? {
													...item,
													name: event.target.value.slice(0, 40)
												} : item)),
												"aria-label": "Guest name",
												className: "h-11 border border-line bg-ink px-3 text-sm text-cream outline-none"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setSeats((prev) => prev.map((item) => item.id === seat.id ? {
														...item,
														mode: "human",
														open: true
													} : item)),
													className: cn("h-11 flex-1 text-sm", seat.mode === "human" ? "bg-cream text-ink" : "border border-line text-cream"),
													children: "Person"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setSeats((prev) => prev.map((item) => item.id === seat.id ? {
														...item,
														mode: "ai",
														open: true
													} : item)),
													className: cn("h-11 flex-1 text-sm", seat.mode === "ai" ? "bg-brass text-ink" : "border border-line text-cream"),
													children: "AI pal"
												})]
											}),
											seat.mode === "ai" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: seat.palId,
													onChange: (event) => setSeats((prev) => prev.map((item) => item.id === seat.id ? {
														...item,
														palId: event.target.value.trim()
													} : item)),
													"aria-label": "Guest PAL id",
													placeholder: "Import PAL id",
													className: "h-11 border border-line bg-ink px-3 text-sm text-cream outline-none"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													value: seat.brief,
													rows: 2,
													onChange: (event) => setSeats((prev) => prev.map((item) => item.id === seat.id ? {
														...item,
														brief: event.target.value.slice(0, 400)
													} : item)),
													"aria-label": "What this PAL believes",
													placeholder: "What they will defend",
													className: "resize-none border border-line bg-ink px-3 py-2 text-sm text-cream outline-none"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													value: seat.voice,
													onChange: (event) => setSeats((prev) => prev.map((item) => item.id === seat.id ? {
														...item,
														voice: event.target.value
													} : item)),
													"aria-label": "Voice",
													className: "h-11 border border-line bg-ink px-3 text-sm text-cream",
													children: VOICE_CHOICES.map((voice) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: voice,
														children: voice
													}, voice))
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: seat.joinUrl,
													onChange: (event) => setSeats((prev) => prev.map((item) => item.id === seat.id ? {
														...item,
														joinUrl: event.target.value
													} : item)),
													"aria-label": "Guest conversation link",
													placeholder: "Tavus conversation link",
													className: "h-11 border border-line bg-ink px-3 text-sm text-cream outline-none"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => void connectPal(seat.id),
													className: "h-11 border border-line text-sm text-cream",
													children: "Open PAL window"
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setSeats((prev) => prev.map((item) => item.id === seat.id ? {
													...item,
													open: !item.open
												} : item)),
												className: "h-11 border border-line text-sm text-cream",
												children: seat.open ? "Hide chair" : "Seat them"
											})
										]
									}, seat.id)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-pretty text-mute lg:col-span-3",
										children: "You, plus two guests, plus Marcus. A guest can be a person or an AI pal. Paste a Tavus conversation link to put a live face in the window. A PAL id alone needs a Tavus key on the studio. Until then that pal still speaks on the desk."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "mt-2 hidden gap-2 lg:flex",
								onSubmit: (event) => {
									event.preventDefault();
									primePlayer(player());
									answer(draft);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex h-11 shrink-0 items-center gap-2 border border-line bg-panel px-3 text-xs tracking-widest text-mute uppercase",
										children: ["Answers", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: whoAnswers,
											"aria-label": "Who answers",
											onChange: (event) => setAnswerTo(event.target.value),
											className: "scheme-dark bg-transparent text-sm tracking-normal text-cream normal-case outline-none",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "marcus",
													children: "Marcus"
												}),
												answerChoices.map((seat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: seat.id,
													children: seat.name || "Guest"
												}, seat.id)),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "table",
													children: "The table"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: draft,
										onChange: (event) => setDraft(event.target.value),
										placeholder: whoAnswers === "table" ? "Put it to the table." : whoAnswers === "marcus" ? `Or type it, ${hostName || "host"}. Marcus answers on camera.` : `Ask ${answerChoices.find((seat) => seat.id === whoAnswers)?.name || "them"}.`,
										className: "h-11 min-w-0 flex-1 border border-line bg-panel px-3 text-sm text-cream outline-none placeholder:text-mute"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: busy || !draft.trim(),
										className: "h-11 bg-panel-2 px-4 text-sm text-cream disabled:opacity-50",
										children: "Send"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 hidden text-xs text-pretty text-mute lg:block",
								role: "status",
								children: status
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink px-3 pt-2 pb-3 lg:hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 line-clamp-2 text-xs text-pretty text-mute",
						role: "status",
						children: status
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: togglePlay,
							className: "inline-flex h-11 flex-1 items-center justify-center gap-2 bg-cream px-3 text-sm font-medium text-ink",
							children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }), playing ? "Pause" : "Play"]
						}), recording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void finishTalk(true),
							className: "inline-flex h-11 flex-1 items-center justify-center gap-2 bg-live px-3 text-sm font-medium text-cream",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4" }), "Send"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void finishTalk(false),
							className: "inline-flex h-11 items-center border border-line px-3 text-sm text-mute",
							children: "Cancel"
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: busy,
							onClick: () => void startTalk(),
							className: "inline-flex h-11 flex-1 items-center justify-center gap-2 border border-line bg-panel-2 px-3 text-sm text-cream disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4" }), "Talk"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "flex gap-2",
						onSubmit: (event) => {
							event.preventDefault();
							primePlayer(player());
							answer(draft);
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: whoAnswers,
								"aria-label": "Who answers",
								onChange: (event) => setAnswerTo(event.target.value),
								className: "scheme-dark h-11 w-28 shrink-0 border border-line bg-panel px-2 text-sm text-cream",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "marcus",
										children: "Marcus"
									}),
									answerChoices.map((seat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: seat.id,
										children: seat.name || "Guest"
									}, seat.id)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "table",
										children: "Table"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: draft,
								onChange: (event) => setDraft(event.target.value),
								placeholder: "Type a line",
								"aria-label": "Your line",
								className: "h-11 min-w-0 flex-1 border border-line bg-panel px-3 text-sm text-cream outline-none placeholder:text-mute"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: busy || !draft.trim(),
								className: "h-11 shrink-0 bg-brass px-3 text-sm font-medium text-ink disabled:opacity-50",
								children: "Send"
							})
						]
					})
				]
			})
		]
	});
}
var SplitComponent = DeskApp;
//#endregion
export { SplitComponent as component };
