# Molkáfono

Extensión de Chrome que **lee en voz alta** cualquier texto: lo que seleccionás en una página, lo que pegás del portapapeles o el contenido de un archivo de texto. Opcionalmente, antes de leerlo, se lo pasa a un **modelo de IA gratuito de OpenRouter**, para que lo resuma o lo responda, y lee la respuesta.

> Pese a la descripción anterior del repositorio, **no hace dictado**: no usa el micrófono ni transcribe voz. Es lectura en voz alta (texto a voz).

## El problema

Escuchar en lugar de leer descansa la vista y permite seguir un texto largo mientras se hace otra cosa. Molkáfono lo resuelve en dos clics, con las voces que ya trae el sistema y sin pagar ningún servicio.

## Qué hace (v1.2.0)

- **Clic derecho → «Escuchar con Antigravity»** sobre un texto seleccionado: lo lee con las voces del sistema (`chrome.tts`), con la voz y la velocidad elegidas en el popup.
- **Popup:**
  - **Interceptar** pega el portapapeles;
  - **Desencriptar** carga un archivo `.txt`, `.md`, `.log`, `.json`, `.js` o `.py`;
  - **REPRODUCIR** lee el texto tal cual, sin IA;
  - **TRANSMITIR** lo envía a OpenRouter y lee la respuesta.
- **IA gratuita:** busca en OpenRouter los modelos marcados `:free` con precio 0 (prioriza los de Google) y prueba uno por uno hasta que alguno responda.
- **Atajo:** `Ctrl+Shift+E` abre el popup.

## Privacidad

- **REPRODUCIR** y el menú contextual no envían nada a internet: usan las voces instaladas en tu equipo.
- **TRANSMITIR envía el texto a OpenRouter** y al proveedor del modelo que responda. Los modelos gratuitos pueden usar lo enviado según sus propias condiciones: no transmitas datos de pacientes ni información personal.
- La clave de OpenRouter se guarda en el almacenamiento sincronizado de Chrome (`chrome.storage.sync`), asociada a tu cuenta de Chrome.

## Instalación

1. Descargá el repositorio y descomprimilo.
2. En `chrome://extensions`, activá el modo de desarrollador, tocá «Cargar descomprimida» y elegí la carpeta raíz del repositorio (la que tiene `manifest.json`).
3. Para usar TRANSMITIR, entrá a ⚙️ (opciones) y pegá tu clave de [OpenRouter](https://openrouter.ai/keys). Para leer sin IA no hace falta clave.

Pruebas manuales paso a paso: [`TESTING.md`](TESTING.md).

## Estado y límites

- Experimental, de uso personal. Las voces disponibles dependen del sistema operativo.
- La lista de modelos gratuitos de OpenRouter cambia seguido: si ninguno responde, TRANSMITIR muestra el error.
- El botón TRANSMITIR muestra un ícono de micrófono, pero no graba: es solo decorativo.

## Historial

- **1.2.0 (13/12/2026):**
  - El menú contextual respeta la voz y la velocidad elegidas (antes recortaba el nombre de la voz y fijaba la velocidad en 1).
  - Se valida la respuesta del modelo.
  - Se quitaron el permiso `activeTab` y un script que se inyectaba en todas las páginas sin usarse.
  - Se quitó una ruta personal de `TESTING.md` y se agregaron la licencia MIT y una verificación automática.
- **1.1.0:** primera versión publicada.

---

*Investigación de Marcelo, basada en evidencia y a la espera de la revisión de sus pares.*
