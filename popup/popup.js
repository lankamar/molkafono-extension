// popup.js - Molkáfono Premium Logic
console.log("Molkáfono Premium Initialized");

document.addEventListener('DOMContentLoaded', () => {
    const voiceSelect = document.getElementById('voiceSelect');
    const rateInput = document.getElementById('rateInput');
    const promptInput = document.getElementById('promptInput');
    const listenBtn = document.getElementById('listenBtn');
    const speakBtn = document.getElementById('speakBtn');
    const settingsBtn = document.getElementById('settingsBtn');
    const responseBox = document.getElementById('responseBox');
    const responseText = document.getElementById('responseText');
    const modelUsedElem = document.getElementById('modelUsed');
    const closeResponseBtn = document.getElementById('closeResponse');
    const visualizerBar = document.querySelector('.visualizer-bar');
    const clipboardBtn = document.getElementById('clipboardBtn');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileInput = document.getElementById('fileInput');

    let synth = window.speechSynthesis;
    let voices = [];

    // --- Voice Logic (Microsoft First) ---
    function populateVoices() {
        voices = synth.getVoices();

        // Filter and Sort: Spanish first, within Spanish: Microsoft > Google > Others
        voices.sort((a, b) => {
            const tempA = a.lang.startsWith('es') || a.name.includes('Spanish');
            const tempB = b.lang.startsWith('es') || b.name.includes('Spanish');

            if (tempA && !tempB) return -1;
            if (!tempA && tempB) return 1;

            if (tempA && tempB) {
                const aIsMs = a.name.includes('Microsoft');
                const bIsMs = b.name.includes('Microsoft');
                if (aIsMs && !bIsMs) return -1;
                if (!aIsMs && bIsMs) return 1;
            }
            return 0;
        });

        voiceSelect.innerHTML = '';
        voices.forEach((voice) => {
            const option = document.createElement('option');
            option.textContent = `${voice.name} (${voice.lang})`;
            option.value = voice.name;
            voiceSelect.appendChild(option);
        });

        // Load saved voice
        chrome.storage.sync.get(['selectedVoice', 'rate'], (result) => {
            if (result.selectedVoice) {
                let match = Array.from(voiceSelect.options).find(opt => opt.value === result.selectedVoice);
                if (match) {
                    voiceSelect.value = result.selectedVoice;
                } else {
                    const msVoice = Array.from(voiceSelect.options).find(opt => opt.text.includes('Microsoft') && (opt.text.includes('Spanish') || opt.text.includes('es')));
                    if (msVoice) voiceSelect.value = msVoice.value;
                }
            }
            if (result.rate) {
                rateInput.value = result.rate;
            }
        });
    }

    populateVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = populateVoices;
    }

    voiceSelect.addEventListener('change', () => {
        chrome.storage.sync.set({ selectedVoice: voiceSelect.value });
    });

    rateInput.addEventListener('input', () => {
        chrome.storage.sync.set({ rate: rateInput.value });
    });

    // --- Core Functionality ---

    function speak(text) {
        if (synth.speaking) {
            synth.cancel();
        }
        if (text !== '') {
            const utterance = new SpeechSynthesisUtterance(text);
            const selectedOption = voiceSelect.selectedOptions[0]?.value;
            const selectedVoice = voices.find(v => v.name === selectedOption);

            if (selectedVoice) {
                utterance.voice = selectedVoice;
            }

            utterance.rate = parseFloat(rateInput.value) || 1;

            visualizerBar.classList.add('active');
            utterance.onend = () => {
                visualizerBar.classList.remove('active');
            };
            utterance.onerror = () => {
                visualizerBar.classList.remove('active');
            };

            synth.speak(utterance);
        }
    }

    // --- Event Listeners ---

    // Settings
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            if (chrome.runtime.openOptionsPage) {
                chrome.runtime.openOptionsPage();
            } else {
                window.open(chrome.runtime.getURL('options/options.html'));
            }
        });
    }

    // Speak / Reproducir
    if (speakBtn) {
        speakBtn.addEventListener('click', () => {
            const text = promptInput.value.trim();
            if (text) {
                speak(text);
            } else {
                speak("Por favor, escribe algo para leer.");
            }
        });
    }

    // Intercept (Clipboard)
    clipboardBtn.addEventListener('click', async () => {
        try {
            const text = await navigator.clipboard.readText();
            promptInput.value = text;
            promptInput.focus();
        } catch (err) {
            console.error('Error al leer portapapeles:', err);
            speak("No pude acceder al portapapeles.");
        }
    });

    // Decrypt (Upload)
    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            promptInput.value = event.target.result;
        };
        reader.readAsText(file);
    });

    // Transmit (Send to AI)
    listenBtn.addEventListener('click', () => {
        const prompt = promptInput.value.trim();
        if (!prompt) {
            speak("Por favor, introduce o intercepta un mensaje primero.");
            return;
        }

        // CHECK API KEY first
        chrome.storage.sync.get(['openRouterApiKey'], (result) => {
            if (!result.openRouterApiKey) {
                speak("Falta la llave de seguridad. Abriendo configuración.");
                if (chrome.runtime.openOptionsPage) {
                    chrome.runtime.openOptionsPage();
                } else {
                    window.open(chrome.runtime.getURL('options/options.html'));
                }
                return;
            }

            // UI Feedback
            listenBtn.disabled = true;
            listenBtn.querySelector('span').textContent = "PROCESANDO...";
            visualizerBar.classList.add('active');

            speak("Transmitiendo datos a la central.");

            chrome.runtime.sendMessage({ action: "processPrompt", prompt: prompt }, (response) => {
                listenBtn.disabled = false;
                listenBtn.querySelector('span').textContent = "TRANSMITIR";
                visualizerBar.classList.remove('active');

                if (chrome.runtime.lastError) {
                    responseText.innerText = "Error de conexión: " + chrome.runtime.lastError.message;
                    responseBox.classList.add('visible');
                    speak("Error de conexión con la central.");
                    return;
                }

                if (response && response.response) {
                    responseText.innerText = response.response;
                    modelUsedElem.innerText = "Modelo: " + (response.model_used || "Desconocido");
                    responseBox.classList.add('visible');
                    speak(response.response);
                } else if (response && response.error) {
                    responseText.innerText = "Error: " + response.error;
                    responseBox.classList.add('visible');
                    speak("La central reportó un error: " + response.error);
                }
            });
        });
    });

    // Close Response Panel
    closeResponseBtn.addEventListener('click', () => {
        responseBox.classList.remove('visible');
        synth.cancel(); // Stop speaking
        visualizerBar.classList.remove('active');
    });
});
