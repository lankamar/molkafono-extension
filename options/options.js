// options.js
document.addEventListener('DOMContentLoaded', () => {
    const apiKeyInput = document.getElementById('apiKey');
    const saveBtn = document.getElementById('saveBtn');
    const toggleVisibleBtn = document.getElementById('toggleVisible');
    const status = document.getElementById('status');

    // Load saved key
    chrome.storage.sync.get(['openRouterApiKey'], (result) => {
        if (result.openRouterApiKey) {
            apiKeyInput.value = result.openRouterApiKey;
        }
    });

    // Save key
    saveBtn.addEventListener('click', () => {
        const key = apiKeyInput.value.trim();
        chrome.storage.sync.set({ openRouterApiKey: key }, () => {
            status.textContent = '✅ Configuración guardada.';
            setTimeout(() => { status.textContent = ''; }, 2000);
        });
    });

    // Toggle visibility
    toggleVisibleBtn.addEventListener('click', () => {
        if (apiKeyInput.type === 'password') {
            apiKeyInput.type = 'text';
            toggleVisibleBtn.textContent = '🔒';
        } else {
            apiKeyInput.type = 'password';
            toggleVisibleBtn.textContent = '👁️';
        }
    });
});
