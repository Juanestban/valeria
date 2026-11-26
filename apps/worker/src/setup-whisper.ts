import { downloadWhisperModel, installWhisperCpp } from '@remotion/install-whisper-cpp';
import { WHISPER_DIR, WHISPER_MODEL, WHISPER_VERSION } from '@valeria/core';

// Instala whisper.cpp dentro del proyecto (tools/whisper, fuera de git) y baja el modelo.
await installWhisperCpp({ to: WHISPER_DIR, version: WHISPER_VERSION });
await downloadWhisperModel({ model: WHISPER_MODEL, folder: WHISPER_DIR });
console.log(`whisper.cpp ${WHISPER_VERSION} + ${WHISPER_MODEL} listos en ${WHISPER_DIR}`);
