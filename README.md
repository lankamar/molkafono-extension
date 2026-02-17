# Antigravity Hub - Chrome Extension

## 📋 Descripción

**Antigravity Hub** es tu centro de comunicación y análisis con IA directamente en el navegador. Escucha respuestas, lee portapapeles, analiza archivos y más, todo sin salir de Chrome.

## ✨ Funcionalidades

### 1. **Popup Completo** (`Ctrl+Shift+E`)
- 📋 **Leer Portapapeles**: Pega automáticamente el contenido del portapapeles
- 📂 **Cargar Archivo**: Soporta `.txt`, `.md`, `.log`, `.json`, `.js`, `.py`
- 🎙️ **Selector de Voz**: Elige entre voces de Google/Microsoft en español
- 🤖 **Procesar con IA**: Envía tu texto a OpenRouter para análisis
- 🔊 **Text-to-Speech**: Escucha las respuestas en voz alta

### 2. **Menú Contextual** (Click Derecho) 🆕
- Selecciona cualquier texto en una página web
- Click derecho → **"🔊 Escuchar con Antigravity"**
- Lectura directa instantánea (sin procesamiento de IA)

## 🚀 Instalación

### Modo Desarrollador (Recomendado para testing)

1. **Abre Chrome Extensions**:
   - Navega a `chrome://extensions/`
   - Activa el **"Modo de desarrollador"** (esquina superior derecha)

2. **Carga la extensión**:
   - Clic en **"Cargar extensión sin empaquetar"**
   - Selecciona la carpeta `extension/`

3. **Configura tu API Key**:
   - Abre la extensión (clic en el icono o `Ctrl+Shift+E`)
   - Ve a opciones y agrega tu **OpenRouter API Key**
   - Obtén una gratis en: https://openrouter.ai/

## ⚙️ Configuración

### API Key de OpenRouter

La extensión requiere una API key de OpenRouter para funcionar. Puedes obtener una gratis:

1. Regístrate en https://openrouter.ai/
2. Ve a **Settings** → **API Keys**
3. Crea una nueva key
4. Copia la key en las opciones de la extensión

### Modelos Gratuitos

La extensión usa automáticamente modelos gratuitos de OpenRouter:
- Google Gemini 2.0 Flash Lite
- Mistral 7B Instruct
- Y otros modelos gratuitos disponibles

## 🎯 Uso

### Popup Principal

1. Presiona `Ctrl+Shift+E` o clic en el icono
2. Opciones:
   - **Leer Portapapeles**: Copia texto desde Antigravity Chat u otra fuente
   - **Cargar Archivo**: Arrastra o selecciona un archivo de texto
   - **Escribir manualmente**: Escribe tu pregunta directamente
3. Selecciona la voz deseada
4. Clic en **"Procesar y Escuchar"**

### Click Derecho (Lectura Rápida)

1. Selecciona texto en cualquier página
2. Click derecho → **"🔊 Escuchar con Antigravity"**
3. El texto se lee instantáneamente con la voz configurada

## 🔧 Estructura del Proyecto

```
extension/
├── manifest.json          # Configuración Manifest V3
├── popup/
│   ├── popup.html        # Interfaz del popup
│   ├── popup.css         # Estilos
│   └── popup.js          # Lógica del popup
├── background.js         # Service worker (API + menú contextual)
├── content.js            # Script inyectado en páginas
└── icons/                # Iconos de la extensión
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## 📝 Permisos

La extensión requiere los siguientes permisos:

- **contextMenus**: Para el menú de click derecho
- **activeTab**: Para leer contenido de la página activa
- **storage**: Para guardar preferencias (voz, API key)
- **clipboardRead**: Para leer el portapapeles
- **tts**: Para Text-to-Speech
- **host_permissions** (openrouter.ai): Para llamadas a la API

## 🐛 Troubleshooting

### La extensión no carga
- Verifica que el "Modo de desarrollador" esté activado
- Revisa la consola de errores en `chrome://extensions/`

### No funciona el procesamiento con IA
- Verifica que hayas configurado tu API key de OpenRouter
- Revisa la consola del background script (clic en "service worker" en chrome://extensions/)

### No se escucha la voz
- Verifica que tengas voces instaladas en tu sistema
- Prueba seleccionar otra voz en el dropdown

## 📦 Empaquetado para Distribución

```bash
# Desde la raíz del proyecto
cd extension
zip -r antigravity-hub.zip *
```

## 🔗 Links

- **GitHub**: https://github.com/lankamar/antigravity-voice-companion
- **OpenRouter**: https://openrouter.ai/
- **Documentación Chrome Extensions**: https://developer.chrome.com/docs/extensions/

## 📄 Licencia

MIT License - Ver archivo LICENSE para más detalles

---

**Desarrollado con ❤️ por el equipo de Antigravity**
