// content.js - Content Script
// Inyectado en todas las páginas para capturar selección de texto

// Este script es simple porque el menú contextual se maneja en background.js
// Solo necesitamos estar presente para que el menú contextual funcione

console.log('✅ Antigravity Hub content script cargado');

// Listener para mensajes desde background (si es necesario en el futuro)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getSelection') {
        const selectedText = window.getSelection().toString();
        sendResponse({ text: selectedText });
    }
    return true;
});
