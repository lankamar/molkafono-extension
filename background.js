// background.js - Chrome Extension Service Worker
// Handles context menu, OpenRouter API calls, and TTS for selected text

const API_BASE = 'https://openrouter.ai/api/v1';
let availableFreeModels = [];
let lastModelCheck = 0;

// --- 1. Crear menú contextual al instalar ---
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "listenText",
        title: "🔊 Escuchar con Antigravity",
        contexts: ["selection"]
    });

    console.log('✅ Antigravity Hub instalado correctamente');
});

// --- 2. Manejar click en menú contextual ---
chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "listenText" && info.selectionText) {
        // Lectura directa del texto seleccionado (sin IA)
        speakText(info.selectionText);
    }
});

// --- 3. Función de TTS (Text-to-Speech) ---
function speakText(text) {
    // Obtener voz configurada
    chrome.storage.sync.get(['selectedVoice', 'rate'], (result) => {
        // El popup guarda el nombre completo de la voz (voice.name): se usa tal cual.
        const opciones = {
            rate: Math.min(Math.max(parseFloat(result.rate) || 1.0, 0.1), 10),
            ...(result.selectedVoice ? { voiceName: result.selectedVoice } : {}),
            onEvent: (event) => {
                if (event.type === 'start') {
                    console.log('🔊 Reproduciendo texto seleccionado');
                }
                if (event.type === 'end') {
                    console.log('✅ Reproducción completada');
                }
                if (event.type === 'error') {
                    console.error('❌ Error en TTS:', event.errorMessage);
                }
            }
        };
        chrome.tts.speak(text, opciones);
    });
}

// --- 4. Buscar modelos gratuitos en OpenRouter ---
async function getFreeModels() {
    const now = Date.now();
    // Cache por 5 minutos
    if (availableFreeModels.length > 0 && (now - lastModelCheck) < 300000) {
        return availableFreeModels;
    }

    try {
        console.log('[🔍] Buscando modelos gratuitos en OpenRouter...');
        const response = await fetch(`${API_BASE}/models`);

        if (!response.ok) throw new Error('Falló listado de modelos');

        const data = await response.json();
        const allModels = data.data;

        // Filtrar modelos gratis
        const freeModels = allModels.filter(m => {
            const pricing = m.pricing;
            const inputPrice = parseFloat(pricing?.prompt ?? pricing?.input ?? -1);
            return inputPrice === 0 && m.id.includes(':free');
        });

        // Priorizar Google/Gemini
        availableFreeModels = freeModels.sort((a, b) => {
            const scoreA = (a.id.includes('google') ? 2 : 0) + (a.id.includes('gemini') ? 1 : 0);
            const scoreB = (b.id.includes('google') ? 2 : 0) + (b.id.includes('gemini') ? 1 : 0);
            return scoreB - scoreA;
        }).map(m => m.id);

        console.log(`[✅] Encontrados ${availableFreeModels.length} modelos gratuitos`);
        lastModelCheck = now;
        return availableFreeModels;

    } catch (e) {
        console.error('[⚠️] Error buscando modelos:', e.message);
        // Fallback
        return ['google/gemini-2.0-flash-lite-preview-02-05:free', 'mistralai/mistral-7b-instruct:free'];
    }
}

// --- 5. Intentar chat con un modelo ---
async function tryChat(model, prompt, apiKey) {
    try {
        console.log(`[☁️] Intentando: ${model}...`);

        const response = await fetch(`${API_BASE}/chat/completions`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "chrome-extension://antigravity-hub"
            },
            body: JSON.stringify({
                model: model,
                messages: [{ role: "user", content: prompt }]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${JSON.stringify(data.error)}`);
        }

        const aiResponse = data?.choices?.[0]?.message?.content;
        if (!aiResponse) throw new Error('Respuesta vacía del modelo');
        console.log(`[✅] ${model} respondió correctamente`);

        return {
            response: aiResponse,
            model_used: model
        };

    } catch (error) {
        console.log(`[❌] ${model} falló: ${error.message}`);
        throw error;
    }
}

// --- 6. Procesar prompt desde popup ---
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'processPrompt') {
        (async () => {
            try {
                // Obtener API key del storage
                const result = await chrome.storage.sync.get(['openRouterApiKey']);
                const apiKey = result.openRouterApiKey;

                if (!apiKey) {
                    sendResponse({
                        error: 'No se encontró API key. Configúrala en las opciones de la extensión.'
                    });
                    return;
                }

                // Obtener modelos gratuitos
                const freeModels = await getFreeModels();

                // Intentar con cada modelo hasta que uno funcione
                for (const model of freeModels) {
                    try {
                        const result = await tryChat(model, request.prompt, apiKey);
                        sendResponse(result);
                        return;
                    } catch (error) {
                        // Continuar con el siguiente modelo
                        continue;
                    }
                }

                // Si ninguno funcionó
                sendResponse({
                    error: 'Todos los modelos gratuitos fallaron. Intenta más tarde.'
                });

            } catch (error) {
                sendResponse({ error: error.message });
            }
        })();

        // Importante: return true para indicar respuesta asíncrona
        return true;
    }
});
