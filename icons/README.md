# Iconos de Antigravity Hub

## Diseño del Icono

El icono de Antigravity Hub representa:

**Elementos:**
- 🔊 **Parlante/Altavoz**: Símbolo principal (TTS/reproducción de audio)
- 🌊 **Ondas de sonido**: A la derecha (volumen/salida de audio)
- ⬆️ **Flecha hacia arriba**: Arriba del parlante (concepto "antigravity")
- **"LKM"**: Texto en la parte inferior (Lankamar - tu marca personal)

**Colores:**
- Verde esmeralda (#34d399 / #10b981)
- Azul (#60a5fa / #3b82f6)
- Fondo oscuro (#0f172a → #334155)

## Cómo Generar los PNGs

### Opción 1: Convertir SVG a PNG Online

1. Abre `icon.svg` en un navegador
2. Usa una herramienta online:
   - https://cloudconvert.com/svg-to-png
   - https://svgtopng.com/
3. Genera 3 tamaños:
   - **icon16.png**: 16x16 px
   - **icon48.png**: 48x48 px
   - **icon128.png**: 128x128 px

### Opción 2: Usar Inkscape (Recomendado)

```bash
# Instalar Inkscape
# Windows: https://inkscape.org/release/

# Convertir SVG a PNG
inkscape icon.svg --export-filename=icon16.png --export-width=16 --export-height=16
inkscape icon.svg --export-filename=icon48.png --export-width=48 --export-height=48
inkscape icon.svg --export-filename=icon128.png --export-width=128 --export-height=128
```

### Opción 3: Placeholder Temporal (Para Testing)

Si solo quieres probar la extensión rápidamente, puedes usar iconos de placeholder:

1. Crea 3 archivos PNG simples de colores sólidos:
   - icon16.png (16x16)
   - icon48.png (48x48)
   - icon128.png (128x128)

2. O descarga iconos genéricos de:
   - https://www.flaticon.com/free-icon/microphone_
   - https://icons8.com/icons/set/microphone

## Ubicación de los Iconos

Los iconos deben estar en:
```
extension/icons/
├── icon16.png
├── icon48.png
└── icon128.png
```

## Próximos Pasos

Una vez que tengas los PNGs:
1. Colócalos en `extension/icons/`
2. Recarga la extensión en `chrome://extensions/`
3. El icono debería aparecer en la toolbar
