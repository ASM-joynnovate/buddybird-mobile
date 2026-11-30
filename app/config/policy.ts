import { DAY, GIB, HOUR, MIB, MINUTE, SECOND } from '@/config/units';

export const API_TIMEOUT_MS = 30 * SECOND;
export const MAX_RETRIES = 2;

export const DEFAULT_STALE_TIME_MS = 30 * SECOND;

export const HEARTBEAT_INTERVAL_MS = 10 * SECOND;
export const SESSION_INFO_HIDE_MS = 10 * SECOND;
export const SESSION_INFO_FADE_MS = 2 * SECOND;

export const PETCAM_MAX_ZOOM = 3;
export const PETCAM_ZOOM_HINT_MS = 4 * SECOND;
export const PETCAM_VIDEO = { facingMode: 'environment', width: 1280, height: 720, frameRate: 15 } as const;
export const PETCAM_VIDEO_MAX_BITRATE = 1_000_000;
export const PETCAM_AUDIO_MAX_BITRATE = 32_000;
export const PETCAM_CONNECT_TIMEOUT_MS = 30 * SECOND;
export const PETCAM_CAMERA_REQUEST_TIMEOUT_MS = 5 * SECOND;
export const PETCAM_STATS_INTERVAL_MS = 30 * SECOND;
export const PETCAM_AUDIO_LEVEL_INTERVAL_MS = 100;
export const PETCAM_ICE_SERVERS = [{ urls: 'stun:stun.l.google.com:19302' }] as const;
export const PETCAM_VIDEO_UPLOAD_TIMEOUT_MS = 5 * MINUTE;

export const PARROT_CHECK = {
	intervalMs: MINUTE,
	scoreThreshold: 0.3,
	undetectedCount: 5,
	minBrightness: 16,
	photoQuality: 80,
} as const;
export const PARROT_VIDEO = {
	beforeMs: 90 * SECOND,
	afterMs: 90 * SECOND,
	width: 1280,
	height: 720,
	frameRate: 15,
	bitrate: 1_000_000,
} as const;
export const PARROT_NIGHT_CORRECTION = { startBrightness: 80, frameRate: 5, mergeMs: 2 * SECOND } as const;
export const PARROT_MOTION = { motionlessCount: 30, iouThreshold: 0.7 } as const;
export const PERSON_MASK = { scoreThreshold: 0.2, margin: 0.15, intervalMs: SECOND, mergeMs: 3 * SECOND } as const;

export const SESSION_DURATION_PRESETS = [
	{ id: 'short', ms: HOUR },
	{ id: 'long', ms: 8 * HOUR },
] as const;
export const CUSTOM_SESSION_DEFAULT_MS = 25 * MINUTE;
export const MAX_SESSION_MS = 7 * DAY;

export const LEARNING_TICK_MS = SECOND;
export const WORD_REPLAY_DELAY_FACTOR = 3;

export const VAD = {
	sampleRate: 16000,
	frameMs: 100,
	dbFloor: -60,
	dbCeil: -10,
	threshold: 0.35,
	minSoundMs: 300,
	minSilenceMs: 500,
	padBeforeMs: 500,
	ignoreAfterPlaybackMs: 200,
	maxSegmentMs: 10 * SECOND,
} as const;

export const UPLOAD_POLL_INTERVAL_MS = SECOND;
export const UPLOAD_POLL_MAX_INTERVAL_MS = 10 * SECOND;
export const RECORDING_MAX_MS = 60 * SECOND;

export const MAX_UPLOAD_BYTES = 5 * MIB;
export const LOW_PERFORMANCE_MEMORY_BYTES = 3 * GIB;
export const PHOTO_MIME_TYPES = ['image/jpeg', 'image/png'];
export const PHOTO_QUALITY = 0.85;

export const MAX_RECORDINGS = 5;
export const RECOMMENDED_RECORDINGS = 3;

export const NICKNAME_PATTERN = /^[\p{L}\p{N}_ ]{2,20}$/u;
export const NICKNAME_MAX_LENGTH = 20;
export const AUTO_NICKNAME_MAX_ATTEMPTS = 5;
export const AUTO_NICKNAME_NUMBER_MAX = 999;
export const PARROT_NAME_LIMIT = 20;
export const PARROT_MAX_AGE_YEARS = 100;
export const WORD_NAME_LIMIT = 50;
export const FEEDBACK_MESSAGE_LIMIT = 1000;
export const ABUSE_REPORT_DESCRIPTION_LIMIT = 1000;

export const FEEDBACK_PROMPT_THRESHOLDS = [3, 5, 7, 10] as const;

export const MIN_SUPPORTED_VERSION = '0.0.0';
export const REMOTE_CONFIG_MIN_FETCH_INTERVAL_MS = HOUR;

export const DEVICE_ACTIVITY_INTERVAL_MS = HOUR;
export const MAX_DEVICE_MODEL_LENGTH = 100;
export const MAX_DEVICE_OS_VERSION_LENGTH = 20;

export const AD_EVENT_FLUSH_AT = 20;
export const AD_EVENT_MAX_BATCH_SIZE = 500;
export const AD_AUTO_SLIDE_MS = 4 * SECOND;

export const PHASE_CYCLE = [
	{ phase: 'learning', durationMs: 10 * MINUTE },
	{ phase: 'rest', durationMs: 5 * MINUTE },
	{ phase: 'stress_care', durationMs: 5 * MINUTE },
] as const;

export const LEADERBOARD_RANK_LIMIT = 10;
export const LEADERBOARD_PODIUM_RANK_COUNT = 3;
