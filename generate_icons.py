from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, output_path):
    # Create a new image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Draw a circle with a gradient
    for i in range(size // 2, 0, -1):
        alpha = int(200 * (i / (size / 2)))
        color = (41, 121, 255, alpha)  # Blue color with varying alpha
        draw.ellipse(
            [(size//2 - i, size//2 - i), (size//2 + i, size//2 + i)],
            outline=color,
            width=2
        )
    
    # Add 'M' text in the center
    try:
        font_size = size // 2
        font = ImageFont.truetype("arial.ttf", font_size)
    except:
        font = ImageFont.load_default()
    
    text = "M"
    text_bbox = draw.textbbox((0, 0), text, font=font)
    text_width = text_bbox[2] - text_bbox[0]
    text_height = text_bbox[3] - text_bbox[1]
    
    draw.text(
        ((size - text_width) // 2, (size - text_height) // 2),
        text,
        fill=(41, 121, 255),
        font=font
    )
    
    img.save(output_path, 'PNG')

# Create icons directory if it doesn't exist
os.makedirs('icons', exist_ok=True)

# Generate icons in different sizes
sizes = [16, 48, 128]
for size in sizes:
    create_icon(size, f'icons/icon{size}.png')

print("Icons generated successfully!")
