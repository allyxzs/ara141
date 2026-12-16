#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif do ARA 141 (PIL, determinístico).

Cena: o dashboard azul-petróleo real — mapa estilizado dos biomas à
esquerda, cartão de vidro com números grandes à direita; no GIF, o
destaque percorre os biomas e a barra de chuva cresce.
"""
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ASSETS = os.path.join(RAIZ, "assets")
W, H = 1280, 800
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANS_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

FUNDO = (3, 24, 31)
VIDRO = (10, 52, 66)
BORDA = (34, 110, 130)
TEXTO = (232, 251, 255)
SUAVE = (143, 199, 212)
CIANO = (34, 211, 238)

# nome, cor, chuva mm, polígono no mapa (x, y)
BIOMAS = [
    ("Amazônia", (46, 230, 168), 2300,
     [(90, 170), (430, 130), (510, 220), (470, 350), (300, 390), (130, 360), (80, 250)]),
    ("Cerrado", (255, 209, 102), 1500,
     [(300, 390), (470, 350), (550, 420), (510, 570), (370, 610), (300, 500)]),
    ("Caatinga", (255, 159, 110), 700,
     [(510, 220), (660, 200), (720, 300), (630, 390), (550, 420), (470, 350)]),
    ("Mata Atlântica", (76, 201, 240), 1800,
     [(630, 390), (720, 300), (735, 430), (660, 590), (580, 650), (510, 570), (550, 420)]),
    ("Pantanal", (123, 241, 211), 1200,
     [(190, 440), (300, 500), (370, 610), (290, 680), (180, 620), (160, 510)]),
    ("Pampa", (184, 242, 109), 1400,
     [(370, 610), (510, 570), (580, 650), (500, 740), (350, 720), (290, 680)]),
]


def fonte(tamanho, negrito=False):
    return ImageFont.truetype(SANS_B if negrito else SANS, tamanho)


def cartao(d, caixa):
    d.rounded_rectangle(caixa, radius=24, fill=VIDRO, outline=BORDA, width=2)


def cena(destaque=0, fracao=1.0):
    img = Image.new("RGB", (W, H), FUNDO)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([820, -260, 1500, 300], fill=(10, 74, 94, 90))
    d.text((48, 40), "141", font=fonte(54, True), fill=CIANO)
    d.text((170, 48), "Geografia Viva", font=fonte(34, True), fill=TEXTO)
    d.text((172, 92), "Mapas, clima e territórios explicados", font=fonte(18), fill=SUAVE)
    for i, rotulo in enumerate(["todos", "equatorial úmido", "semiárido", "subtropical"]):
        x = 760 + i * 128
        ativo = i == 0
        d.rounded_rectangle([x, 52, x + 118, 92], radius=20,
                            fill=CIANO if ativo else (8, 47, 60), outline=BORDA)
        d.text((x + 59, 72), rotulo, font=fonte(13, ativo),
               fill=(3, 34, 43) if ativo else (201, 242, 251), anchor="mm")
    cartao(d, [40, 140, 780, 760])
    d.text((70, 162), "MAPA DOS BIOMAS", font=fonte(15, True), fill=(103, 232, 249))
    for i, (nome, cor, _chuva, poli) in enumerate(BIOMAS):
        alfa = 235 if i == destaque else 120
        d.polygon(poli, fill=cor + (alfa,), outline=(4, 34, 43), width=3)
        cx = sum(p[0] for p in poli) // len(poli)
        cy = sum(p[1] for p in poli) // len(poli)
        d.text((cx, cy), nome, font=fonte(17, True), fill=TEXTO, anchor="mm")
    nome, cor, chuva, _ = BIOMAS[destaque]
    cartao(d, [810, 140, 1240, 760])
    d.text((845, 175), nome.upper(), font=fonte(30, True), fill=TEXTO)
    d.text((845, 222), "chuva média anual", font=fonte(16), fill=SUAVE)
    d.text((845, 250), f"{chuva} mm", font=fonte(64, True), fill=cor)
    d.rounded_rectangle([845, 345, 1205, 367], radius=11, fill=(255, 255, 255, 30))
    d.rounded_rectangle([845, 345, 845 + int(360 * chuva / 2300 * fracao), 367],
                        radius=11, fill=cor)
    linhas = ["Clique num bioma do mapa,", "filtre por clima nas pílulas",
              "ou classifique um lugar pelos", "controles de temperatura e chuva."]
    for i, linha in enumerate(linhas):
        d.text((845, 420 + i * 34), linha, font=fonte(19), fill=(215, 243, 250))
    d.rounded_rectangle([845, 600, 1205, 700], radius=18,
                        fill=(3, 24, 31), outline=BORDA)
    d.text((870, 625), "27 °C · 650 mm → semiárido", font=fonte(20, True), fill=CIANO)
    d.text((870, 660), "parecido com: Caatinga", font=fonte(17), fill=SUAVE)
    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    cena(0).save(os.path.join(ASSETS, "print.png"))
    quadros = []
    for i in range(18):
        destaque = (i // 3) % len(BIOMAS)
        fracao = ((i % 3) + 1) / 3
        quadros.append(cena(destaque, fracao).resize((820, 513)))
    quadros[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=140, loop=0)
    print("assets gerados: print.png, demo.gif")


if __name__ == "__main__":
    main()
