# 🧪 Guía de Testing - Antigravity Hub Extension

## Paso 1: Cargar la Extensión en Chrome

1. **Abre Chrome Extensions**:
   - Navega a: `chrome://extensions/`
   - O: Menú → Más herramientas → Extensiones

2. **Activa el Modo de Desarrollador**:
   - Toggle en la esquina superior derecha

3. **Carga la Extensión**:
   - Clic en **"Cargar extensión sin empaquetar"**
   - Selecciona la carpeta: `C:\Users\Teresa\.gemini\antigravity\Antigravity-Sync\antigravity-voice-companion\extension`

4. **Verifica que se cargó**:
   - Deberías ver "Antigravity Hub" en la lista
   - El icono con el parlante y "LKM" debería aparecer

## Paso 2: Configurar API Key

⚠️ **IMPORTANTE**: Antes de usar la extensión, necesitas configurar tu OpenRouter API key.

### Opción A: Configuración Manual (Temporal)

Abre el archivo `background.js` y agrega tu API key temporalmente:

```javascript
// Línea ~140 en background.js
const apiKey = result.openRouterApiKey || 'TU_API_KEY_AQUI';
```

### Opción B: Usar Chrome Storage (Recomendado)

Abre la consola del background script:
1. En `chrome://extensions/` → Antigravity Hub → "service worker"
2. En la consola, ejecuta:

```javascript
chrome.storage.sync.set({ 
    openRouterApiKey: 'TU_API_KEY_AQUI' 
}, () => console.log('✅ API Key guardada'));
```

## Paso 3: Probar Funcionalidades

### 🎯 Test 1: Abrir Popup

- **Método 1**: Clic en el icono de la extensión
- **Método 2**: Presiona `Ctrl+Shift+E`
- **Resultado esperado**: Se abre el popup con la interfaz de Antigravity Hub

### 📋 Test 2: Leer Portapapeles

1. Copia texto en el portapapeles (Ctrl+C)
2. Abre el popup
3. Clic en **"Portapapeles"**
4. **Resultado esperado**: El texto se pega en el textarea

### 📂 Test 3: Cargar Archivo

1. Abre el popup
2. Clic en **"Archivo"**
3. Selecciona un archivo `.txt` o `.md`
4. **Resultado esperado**: El contenido aparece en el textarea

### 🎙️ Test 4: Selector de Voz

1. Abre el popup
2. Despliega el selector de voces
3. **Resultado esperado**: Lista de voces disponibles (Google/Microsoft en español primero)

### 🤖 Test 5: Procesar con IA

1. Escribe o pega texto en el textarea
2. Selecciona una voz
3. Clic en **"Procesar y Escuchar"**
4. **Resultado esperado**:
   - Botón cambia a "Procesando..."
   - Aparece respuesta de IA
   - Se reproduce en voz alta
   - Animación de ondas de audio

### 🔊 Test 6: Menú Contextual (Click Derecho)

1. Navega a cualquier página web
2. Selecciona texto
3. Click derecho → **"🔊 Escuchar con Antigravity"**
4. **Resultado esperado**: El texto se lee inmediatamente en voz alta

## Paso 4: Verificar Consola

### Background Script Console

1. `chrome://extensions/` → Antigravity Hub → "service worker"
2. Verifica logs:
   - `✅ Antigravity Hub instalado correctamente`
   - `[🔍] Buscando modelos gratuitos...`
   - `[✅] Encontrados X modelos gratuitos`

### Popup Console

1. Abre el popup
2. Click derecho → Inspeccionar
3. Verifica que no haya errores

## 🐛 Troubleshooting

### La extensión no carga
- ✅ Verifica que el "Modo de desarrollador" esté activado
- ✅ Revisa errores en `chrome://extensions/`
- ✅ Recarga la extensión (icono de refresh)

### No funciona el procesamiento con IA
- ✅ Verifica que configuraste la API key
- ✅ Revisa la consola del background script
- ✅ Verifica conexión a internet

### No se escucha la voz
- ✅ Verifica volumen del sistema
- ✅ Prueba seleccionar otra voz
- ✅ Verifica que Chrome tenga permisos de audio

### El menú contextual no aparece
- ✅ Recarga la extensión
- ✅ Refresca la página web
- ✅ Verifica que seleccionaste texto

## 📊 Checklist de Testing

- [ ] Extensión carga sin errores
- [ ] API key configurada
- [ ] Popup abre correctamente (icono y Ctrl+Shift+E)
- [ ] Botón "Portapapeles" funciona
- [ ] Botón "Archivo" funciona
- [ ] Selector de voces muestra opciones
- [ ] Procesamiento con IA funciona
- [ ] TTS reproduce audio correctamente
- [ ] Animación de ondas aparece
- [ ] Menú contextual aparece al seleccionar texto
- [ ] Click derecho → "Escuchar" reproduce audio
- [ ] No hay errores en consolas

## 🎉 Próximos Pasos

Una vez que todos los tests pasen:

1. **Crear página de opciones** (para configurar API key desde UI)
2. **Empaquetar extensión** para distribución
3. **Publicar en Chrome Web Store** (opcional)

---

**Ubicación del proyecto**: `C:\Users\Teresa\.gemini\antigravity\Antigravity-Sync\antigravity-voice-companion\extension`
