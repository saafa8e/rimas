import os
import re
import random

images = [
    '/images/3.jpeg',
    '/images/4.jpeg',
    '/images/6.jpeg',
    '/images/BJK.jpeg',
    '/images/BN.jpeg',
    '/images/FGHJ.jpeg',
    '/images/GHJ.jpeg',
    '/images/J.jpeg',
    '/images/JH.jpeg',
    '/images/WhatsApp Image 2026-05-13 at 2.53.58 PM.jpeg',
    '/images/WhatsApp Image 2026-05-13 at 2.54.15 PM.jpeg',
    '/images/WhatsApp Image 2026-05-13 at 2.54.16 PM.jpeg'
]

targets = [
    'src/pages/Home.tsx',
    'src/pages/Admin/AdminProducts.tsx',
    'src/pages/Admin/AdminCategories.tsx',
    'src/pages/About.tsx',
]

def replace_unsplash(content):
    def repl(m):
        return \"'\" + random.choice(images) + \"'\"
    content = re.sub(r\"'https://images\.unsplash\.com/[^']+'\", repl, content)
    def repl_double(m):
        return '\"' + random.choice(images) + '\"'
    content = re.sub(r'\"https://images\.unsplash\.com/[^\"]+\"', repl_double, content)
    return content

for t in targets:
    with open(t, 'r', encoding='utf-8') as f:
        c = f.read()
    c = replace_unsplash(c)
    with open(t, 'w', encoding='utf-8') as f:
        f.write(c)

print('Done replacing images in TSX')
