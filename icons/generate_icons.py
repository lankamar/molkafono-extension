"""
Script para generar iconos PNG simples usando Pillow
"""
try:
    from PIL import Image, ImageDraw, ImageFont
    HAS_PIL = True
except ImportError:
    HAS_PIL = False
    print("⚠️ Pillow no está instalado. Instalando...")
    import subprocess
    import sys
    subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
    from PIL import Image, ImageDraw, ImageFont
    HAS_PIL = True

import os

# Colores del diseño
BG_COLOR = (15, 23, 42)  # #0f172a
ACCENT_COLOR = (52, 211, 153)  # #34d399
BLUE_COLOR = (96, 165, 250)  # #60a5fa

# Tamaños requeridos
SIZES = [16, 48, 128]

print("🎨 Generando iconos PNG con Pillow...")

for size in SIZES:
    # Crear imagen con fondo
    img = Image.new('RGB', (size, size), BG_COLOR)
    draw = ImageDraw.Draw(img)
    
    # Calcular proporciones
    center_x = size // 2
    center_y = size // 2
    
    if size == 128:
        # Icono grande - más detalles
        # Parlante (triángulo + rectángulo)
        speaker_points = [
            (center_x - 20, center_y - 16),
            (center_x - 8, center_y - 16),
            (center_x + 8, center_y - 24),
            (center_x + 8, center_y + 24),
            (center_x - 8, center_y + 16),
            (center_x - 20, center_y + 16)
        ]
        draw.polygon(speaker_points, fill=ACCENT_COLOR)
        
        # Ondas de sonido (3 arcos)
        for i, offset in enumerate([16, 22, 28]):
            arc_size = 8 + i * 6
            draw.arc(
                [center_x + offset - arc_size, center_y - arc_size,
                 center_x + offset + arc_size, center_y + arc_size],
                start=-90, end=90, fill=BLUE_COLOR, width=2 + i
            )
        
        # Flecha arriba
        arrow_points = [
            (center_x, center_y - 36),
            (center_x - 5, center_y - 28),
            (center_x + 5, center_y - 28)
        ]
        draw.polygon(arrow_points, fill=ACCENT_COLOR)
        
        # Texto "LKM"
        try:
            font = ImageFont.truetype("arial.ttf", 14)
        except:
            font = ImageFont.load_default()
        draw.text((center_x - 18, center_y + 30), "LKM", fill=ACCENT_COLOR, font=font)
        
    elif size == 48:
        # Icono mediano - simplificado
        speaker_points = [
            (center_x - 8, center_y - 6),
            (center_x - 3, center_y - 6),
            (center_x + 3, center_y - 10),
            (center_x + 3, center_y + 10),
            (center_x - 3, center_y + 6),
            (center_x - 8, center_y + 6)
        ]
        draw.polygon(speaker_points, fill=ACCENT_COLOR)
        
        # 2 ondas
        for i, offset in enumerate([6, 10]):
            arc_size = 4 + i * 3
            draw.arc(
                [center_x + offset - arc_size, center_y - arc_size,
                 center_x + offset + arc_size, center_y + arc_size],
                start=-90, end=90, fill=BLUE_COLOR, width=2
            )
        
        # Flecha
        arrow_points = [
            (center_x, center_y - 14),
            (center_x - 3, center_y - 10),
            (center_x + 3, center_y - 10)
        ]
        draw.polygon(arrow_points, fill=ACCENT_COLOR)
        
    else:  # 16x16
        # Icono pequeño - muy simple
        # Solo parlante básico
        speaker_points = [
            (center_x - 3, center_y - 2),
            (center_x - 1, center_y - 2),
            (center_x + 2, center_y - 4),
            (center_x + 2, center_y + 4),
            (center_x - 1, center_y + 2),
            (center_x - 3, center_y + 2)
        ]
        draw.polygon(speaker_points, fill=ACCENT_COLOR)
        
        # 1 onda
        draw.arc(
            [center_x + 3, center_y - 3,
             center_x + 7, center_y + 3],
            start=-90, end=90, fill=BLUE_COLOR, width=1
        )
    
    # Guardar
    output_path = f"icon{size}.png"
    img.save(output_path)
    print(f"✅ Creado: {output_path} ({size}x{size})")

print("\n🎉 ¡Iconos generados exitosamente!")
print("\nArchivos creados:")
for size in SIZES:
    print(f"  - icon{size}.png")
