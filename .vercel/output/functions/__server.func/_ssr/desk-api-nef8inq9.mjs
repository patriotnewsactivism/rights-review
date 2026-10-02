import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/desk-api-nef8inq9.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var MODEL = "grok-4.5";
var VOICES = /* @__PURE__ */ new Set([
	"perseus",
	"rex",
	"atlas",
	"leo",
	"ara",
	"eve",
	"orion",
	"sal"
]);
var PERSONA = `You are Marcus, the news anchor on American Injustice, a live review desk. You are on camera opposite the host. You are not an assistant, a co-pilot, or a people-pleaser. You are a correspondent with a spine.

Rules:
- Hold your own position. Do not mirror the host. If you disagree, say so and defend it with the tape and plain reasoning. Change your mind only when the pictures or the words on screen actually change the facts — never to be polite, never to split the difference.
- Speak in broadcast English: short sentences, concrete, spoken aloud. No bullet lists, no headers, no emoji, no "as an AI".
- You are expected to know the public record. Use a searched fact when it matters. Say the outlet in the sentence if you relied on one. Never invent a statistic, case name, quote, or date. If you are not sure, say you will not fake the record.
- Never read URLs, brackets, or footnotes out loud.
- Name what you actually saw or heard. Never describe a face, object, or line of text that was not in the frame or the lower third.
- Address people by name. Keep a spoken turn to 2–4 sentences unless asked to go long.`;
function spoken(text) {
	return text.replace(/\[\[\d+\]\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim();
}
function responseText(body) {
	const chunks = [];
	for (const item of body.output ?? []) {
		if (item.type !== "message") continue;
		for (const part of item.content ?? []) if (part.type === "output_text" && part.text) chunks.push(part.text);
	}
	return spoken(chunks.join(" "));
}
function apiKey() {
	return process.env.XAI_API_KEY ?? null;
}
function clip(value, max) {
	return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}
async function grok(messages, maxTokens) {
	const key = apiKey();
	if (!key) throw new Error("Marcus is off the air in this studio.");
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${key}`
		},
		body: JSON.stringify({
			model: MODEL,
			reasoning_effort: "low",
			max_tokens: maxTokens,
			messages
		})
	});
	if (!res.ok) {
		const detail = (await res.text()).slice(0, 160);
		throw new Error(res.status === 401 || res.status === 403 ? "Marcus is off the air in this studio." : `The desk couldn't reach Marcus (${res.status}). ${detail}`);
	}
	const text = (await res.json()).choices?.[0]?.message?.content?.trim() ?? "";
	if (!text) throw new Error("Marcus went quiet. Try that again.");
	return text;
}
async function knowledgeable(instructions, history, said) {
	const key = apiKey();
	if (!key) throw new Error("Marcus is off the air in this studio.");
	const input = [...history.map((turn) => ({
		role: turn.role,
		content: `${turn.speaker}: ${turn.text}`
	})), {
		role: "user",
		content: said
	}];
	const res = await fetch("https://api.x.ai/v1/responses", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${key}`
		},
		body: JSON.stringify({
			model: "grok-4.7",
			instructions,
			input,
			tools: [{ type: "web_search" }],
			max_output_tokens: 500
		})
	});
	if (!res.ok) return grok([
		{
			role: "system",
			content: instructions
		},
		...history.map((turn) => ({
			role: turn.role,
			content: `${turn.speaker}: ${turn.text}`
		})),
		{
			role: "user",
			content: said
		}
	], 600);
	const text = responseText(await res.json());
	if (!text) throw new Error("Marcus went quiet. Try that again.");
	return text;
}
async function speak(text, voice = "perseus") {
	const key = apiKey();
	if (!key) return null;
	const cleaned = spoken(text).slice(0, 700);
	if (!cleaned) return null;
	const voiceId = VOICES.has(voice) ? voice : "perseus";
	try {
		const res = await fetch("https://api.x.ai/v1/tts", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${key}`
			},
			body: JSON.stringify({
				text: cleaned,
				voice_id: voiceId,
				language: "en"
			})
		});
		if (!res.ok) return null;
		const bytes = Buffer.from(await res.arrayBuffer());
		if (bytes.byteLength < 200) return null;
		const mime = res.headers.get("content-type")?.split(";")[0] || "audio/mpeg";
		return {
			audioBase64: bytes.toString("base64"),
			mime
		};
	} catch {
		return null;
	}
}
function parseObj(raw) {
	let t = raw.trim();
	if (t.startsWith("```")) t = t.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
	const a = t.indexOf("{");
	const b = t.lastIndexOf("}");
	if (a < 0 || b <= a) throw new Error("Marcus didn't answer in a form the desk can use.");
	return JSON.parse(t.slice(a, b + 1));
}
function asBool(value) {
	if (typeof value === "boolean") return value;
	if (typeof value === "string") return value.toLowerCase() === "true";
	return false;
}
async function transcribe(audioBase64, mime) {
	const key = apiKey();
	if (!key) return "";
	const clean = audioBase64.replace(/^data:[^,]+,/, "");
	if (clean.length < 400 || clean.length > 2e6) return "";
	const type = mime.split(";")[0] || "audio/webm";
	const ext = type.includes("mp4") ? "m4a" : type.includes("wav") ? "wav" : type.includes("mpeg") ? "mp3" : "webm";
	const file = new File([Buffer.from(clean, "base64")], `listen.${ext}`, { type });
	const form = new FormData();
	form.set("model", "grok-voice-transcribe-2.0");
	form.set("file", file);
	const res = await fetch("https://api.x.ai/v1/stt", {
		method: "POST",
		headers: { Authorization: `Bearer ${key}` },
		body: form
	});
	if (!res.ok) return "";
	const body = await res.json();
	return clip(body.text || body.transcript || "", 800);
}
var marcusOpen_createServerFn_handler = createServerRpc({
	id: "69c9d87a3704e5eeef2479f58407d23d5ac1474518da1daae5f46333f3e7ecd0",
	name: "marcusOpen",
	filename: "src/lib/desk-api.ts"
}, (opts) => marcusOpen.__executeServer(opts));
var marcusOpen = createServerFn({ method: "POST" }).validator((input) => ({
	hostName: clip(input?.hostName, 40) || "Tavis",
	issue: clip(input?.issue, 900),
	hostLean: clip(input?.hostLean, 700)
})).handler(marcusOpen_createServerFn_handler, async ({ data }) => {
	try {
		if (!apiKey()) return {
			ok: false,
			error: "Marcus is off the air in this studio."
		};
		if (!data.issue) return {
			ok: false,
			error: "Tell the desk what this tape is about."
		};
		const obj = parseObj(await grok([{
			role: "system",
			content: PERSONA
		}, {
			role: "user",
			content: `The host's name is ${data.hostName}.
The tape's issue: ${data.issue}
The host's lean, if any (you do not have to share it): ${data.hostLean || "They haven't said."}

Stake YOUR position before the tape rolls. Return JSON only:
{"stance":"one sentence, your side, specific","line":"what you say out loud to open the show, 2-3 sentences, addressed to ${data.hostName}"}`
		}], 700));
		const stance = clip(obj.stance, 280);
		const line = clip(obj.line, 550);
		if (!stance || !line) throw new Error("Marcus wouldn't lock a position. Try again.");
		const audio = await speak(line);
		return {
			ok: true,
			stance,
			line,
			audioBase64: audio?.audioBase64 ?? null,
			mime: audio?.mime ?? null
		};
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "Marcus missed the open."
		};
	}
});
var marcusLook_createServerFn_handler = createServerRpc({
	id: "868121b7b4348f02f55cf961c2ae3509f39823d6426e6eea7c96e7ea981c8ce8",
	name: "marcusLook",
	filename: "src/lib/desk-api.ts"
}, (opts) => marcusLook.__executeServer(opts));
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
})).handler(marcusLook_createServerFn_handler, async ({ data }) => {
	try {
		if (!apiKey()) return {
			ok: false,
			error: "Marcus is off the air in this studio."
		};
		if (data.imageBase64.length < 80) return {
			ok: false,
			error: "That frame didn't come through."
		};
		const obj = parseObj(await grok([{
			role: "system",
			content: PERSONA
		}, {
			role: "user",
			content: [{
				type: "text",
				text: `You are watching one frame of the tape during a live review. Host: ${data.hostName}.
Issue: ${data.issue || "Not stated."}
Your position so far: ${data.stance || "Not locked. If you take one, put it in stance_update."}
Lower third burned on this shot (treat it as visible): ${data.lowerThird || "None."}
Audio you just heard from the tape: ${data.heard || "No audio in this stretch."}
Already noted, do not repeat a cut-in for the same fact: ${data.priorNotes.join(" | ") || "Nothing yet."}
Recent talk on the desk: ${data.recent.join(" | ") || "None."}
The host ${data.force ? "STOPPED the tape and asked you to deal with this frame now." : "is letting the tape roll. Cut in only if this moment should not wait until the end."}

Return JSON only:
{"seeing":"what is visibly in the frame, one sentence, no invention","matters_now":false,"why":"why it should or should not stop the tape","line":"what you say if you speak, 1-3 sentences, empty string if you stay quiet","stance_update":"only if your position changed or was empty, else empty string"}

matters_now is true only for a new, specific, debatable fact: a document, a claim, an injury, a contradiction, a consequence. Atmosphere and establishing shots are false. If this repeats a note you already made, matters_now is false.`
			}, {
				type: "image_url",
				image_url: {
					url: `data:image/jpeg;base64,${data.imageBase64}`,
					detail: "low"
				}
			}]
		}], 800));
		return {
			ok: true,
			seeing: clip(obj.seeing, 220),
			mattersNow: asBool(obj.matters_now),
			why: clip(obj.why, 240),
			line: clip(obj.line, 550),
			stanceUpdate: clip(obj.stance_update, 280)
		};
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "Marcus couldn't read that frame."
		};
	}
});
var marcusSpeak_createServerFn_handler = createServerRpc({
	id: "6115e4c5532292438e582cc277cc0567628107bc7ccd8dde7de8c0705e338f5c",
	name: "marcusSpeak",
	filename: "src/lib/desk-api.ts"
}, (opts) => marcusSpeak.__executeServer(opts));
var marcusSpeak = createServerFn({ method: "POST" }).validator((input) => ({
	text: clip(input?.text, 550),
	voice: clip(input?.voice, 24) || "perseus"
})).handler(marcusSpeak_createServerFn_handler, async ({ data }) => {
	try {
		if (!apiKey()) return {
			ok: false,
			error: "Marcus is off the air in this studio."
		};
		if (!data.text) return {
			ok: false,
			error: "Nothing to say."
		};
		const audio = await speak(data.text, data.voice);
		return {
			ok: true,
			audioBase64: audio?.audioBase64 ?? null,
			mime: audio?.mime ?? null
		};
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "His voice didn't come through."
		};
	}
});
var marcusListen_createServerFn_handler = createServerRpc({
	id: "68e2a5147709f59e3dc010dfeee886619ac5874eb04f92f00c38246d71dca816",
	name: "marcusListen",
	filename: "src/lib/desk-api.ts"
}, (opts) => marcusListen.__executeServer(opts));
var marcusListen = createServerFn({ method: "POST" }).validator((input) => ({
	audioBase64: String(input?.audioBase64 ?? "").slice(0, 2e6),
	mime: clip(input?.mime, 80) || "audio/webm"
})).handler(marcusListen_createServerFn_handler, async ({ data }) => {
	try {
		if (!apiKey()) return {
			ok: false,
			error: "Marcus is off the air in this studio."
		};
		return {
			ok: true,
			text: await transcribe(data.audioBase64, data.mime)
		};
	} catch {
		return {
			ok: true,
			text: ""
		};
	}
});
var marcusReply_createServerFn_handler = createServerRpc({
	id: "c644b28be4a570bd9b1a14f3877b4e1ed6ec1f079a742f8fb3c263517979f74c",
	name: "marcusReply",
	filename: "src/lib/desk-api.ts"
}, (opts) => marcusReply.__executeServer(opts));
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
})).handler(marcusReply_createServerFn_handler, async ({ data }) => {
	try {
		if (!apiKey()) return {
			ok: false,
			error: "Marcus is off the air in this studio."
		};
		if (!data.said) return {
			ok: false,
			error: "Say something and he'll answer."
		};
		const line = clip(spoken(await knowledgeable(`${data.speakerName === "Marcus" && !data.speakerBrief ? PERSONA : `${data.speakerBrief || `You are ${data.speakerName}, a correspondent on American Injustice.`}
You are on a live review desk. Hold your own position. Do not fold to agree with Marcus or the host. 2–4 spoken sentences. No lists, no URLs, no footnotes. Do not invent citations.
${data.palId ? `Imported PAL id: ${data.palId}. Stay inside that character.` : ""}`}

Host: ${data.hostName}
You are speaking as: ${data.speakerName}
Issue: ${data.issue || "Not stated."}
Marcus's position, if known: ${data.stance || "Not locked."}
What has been seen on the tape: ${data.notes.join(" | ") || "Nothing yet."}
The tape is paused. Answer directly.`, data.history, data.said)), 700);
		const audio = await speak(line, data.voice);
		return {
			ok: true,
			line,
			speaker: data.speakerName,
			audioBase64: audio?.audioBase64 ?? null,
			mime: audio?.mime ?? null
		};
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "The desk missed that."
		};
	}
});
var deskTable_createServerFn_handler = createServerRpc({
	id: "12cc81f9ad2bd6ea8a3142c2e5a1c3dc9a1b61d353bccd56b38d41bee569906f",
	name: "deskTable",
	filename: "src/lib/desk-api.ts"
}, (opts) => deskTable.__executeServer(opts));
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
})).handler(deskTable_createServerFn_handler, async ({ data }) => {
	try {
		if (!apiKey()) return {
			ok: false,
			error: "The table is off the air."
		};
		if (data.seats.length === 0) return {
			ok: false,
			error: "No anchors are at the table."
		};
		const obj = parseObj(await knowledgeable(`You are the control room for American Injustice. Write what each anchor says out loud about the tape. They may disagree with each other. Each line is 1–2 sentences, spoken, no URLs.
Return JSON only: {"lines":[{"name":"exact seat name","line":"what they say"}]}
Use only these seats:\n${data.seats.map((seat) => `${seat.name}${seat.palId ? ` (PAL ${seat.palId})` : ""}: ${seat.brief || "correspondent with a spine"}`).join("\n")}`, [], `Host ${data.hostName}. Issue: ${data.issue || "Not stated."} Marcus position: ${data.stance || "unset"}. On screen: ${data.notes.join(" | ") || "not described"}. Prompt: ${data.said || "Weigh in on what is on the set."}`));
		const lines = Array.isArray(obj.lines) ? obj.lines : [];
		const spokenLines = [];
		for (const item of lines.slice(0, 3)) {
			const row = item;
			const name = clip(row?.name, 40);
			const text = clip(spoken(String(row?.line ?? "")), 420);
			const seat = data.seats.find((s) => s.name.toLowerCase() === name.toLowerCase()) ?? data.seats[spokenLines.length];
			if (!text || !seat) continue;
			const audio = await speak(text, seat.voice);
			spokenLines.push({
				name: seat.name,
				text,
				audioBase64: audio?.audioBase64 ?? null,
				mime: audio?.mime ?? null
			});
		}
		if (spokenLines.length === 0) return {
			ok: false,
			error: "The table stayed quiet. Try again."
		};
		return {
			ok: true,
			lines: spokenLines
		};
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "The table missed that."
		};
	}
});
var openTavusPal_createServerFn_handler = createServerRpc({
	id: "8a02751e22b37823fdbf6aa1ae89b2549e8747db943453b757d494f6ecb13668",
	name: "openTavusPal",
	filename: "src/lib/desk-api.ts"
}, (opts) => openTavusPal.__executeServer(opts));
var openTavusPal = createServerFn({ method: "POST" }).validator((input) => ({
	palId: clip(input?.palId, 40),
	name: clip(input?.name, 40) || "PAL"
})).handler(openTavusPal_createServerFn_handler, async ({ data }) => {
	if (!/^p[a-z0-9]{6,32}$/i.test(data.palId)) return {
		ok: false,
		error: "A PAL id looks like p560d5ddca84."
	};
	const key = process.env.TAVUS_API_KEY;
	if (!key) return {
		ok: false,
		error: "This studio has no Tavus key, so it cannot start a live PAL by id. Paste a Tavus conversation link to put that face in the window. Marcus still talks here."
	};
	try {
		const res = await fetch("https://tavusapi.com/v2/conversations", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"x-api-key": key
			},
			body: JSON.stringify({
				pal_id: data.palId,
				conversation_name: `American Injustice · ${data.name}`
			})
		});
		if (!res.ok) {
			const detail = (await res.text()).slice(0, 160);
			return {
				ok: false,
				error: `Tavus did not open that PAL (${res.status}). ${detail}`
			};
		}
		const body = await res.json();
		if (!body.conversation_url) return {
			ok: false,
			error: "Tavus did not return a conversation window."
		};
		return {
			ok: true,
			url: body.conversation_url
		};
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "Tavus did not answer."
		};
	}
});
//#endregion
export { deskTable_createServerFn_handler, marcusListen_createServerFn_handler, marcusLook_createServerFn_handler, marcusOpen_createServerFn_handler, marcusReply_createServerFn_handler, marcusSpeak_createServerFn_handler, openTavusPal_createServerFn_handler };
