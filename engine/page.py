"""Fabrique la page HTML d'une mission à partir de son fichier de contenu.

Usage :  python engine/page.py conditions
Lit conditions/mission.js (le contenu : window.MISSION = {...}) et écrit conditions/index.html.
"""
import io
import json
import re
import sys

HEAD = """<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<script src="/engine/commun.js"></script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · GOAT NSI</title>
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" type="image/svg+xml" href="/icons/goat.svg">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<meta name="theme-color" content="{theme}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/engine/boites.css">
</head>
<body>
<script>
{mission}
</script>
<script src="/engine/boites.js"></script>
<script src="/engine/pourquoi.js" data-notion="{notion}"></script>
</body>
</html>
"""

folder = sys.argv[1].strip("/")
src = io.open(f"{folder}/mission.js", encoding="utf-8").read().strip()
title = re.search(r'title:\s*"([^"]+)"', src).group(1)
theme = re.search(r'theme:\s*"([^"]+)"', src).group(1)
key = re.search(r'key:\s*"([^"]+)"', src).group(1)
notion = {"for-boites": "for", "if-boites": "if", "while-boites": "while", "listes-boites": "listes", "tuples-boites": "tuples", "dico-boites": "dico", "fonctions-boites": "fonctions"}.get(key, "")
io.open(f"{folder}/index.html", "w", encoding="utf-8", newline="\n").write(
    HEAD.format(title=title, theme=theme, mission=src, notion=notion))
print("ok", folder)
