<p align="center"><img src="assets/demo.gif" alt="ARA 141 Geografia Viva em ação: destaque percorrendo os biomas no mapa" width="820"></p>

<p align="center"><img src="assets/logo.svg" alt="Logo do ARA 141" width="110"></p>

<h1 align="center">ARA 141 · Geografia Viva</h1>

<p align="center"><b>Mapas, clima e territórios explicados.</b><br>
Um atlas local dos seis biomas brasileiros: clique no mapa, filtre por clima,
compare territórios e classifique qualquer lugar pela temperatura e pela chuva —
tudo offline, na sua máquina.</p>

<p align="center"><img src="assets/print.png" alt="Print do dashboard azul-petróleo com o mapa dos biomas" width="820"></p>

## O que ele faz

- **Mapa estilizado clicável** dos seis biomas (Amazônia, Cerrado, Mata
  Atlântica, Caatinga, Pampa e Pantanal), cada um com cor própria.
- **Cartões de detalhe** com área do território, temperatura média, chuva
  anual, paisagem, importância e principal ameaça.
- **Filtro por clima** em pílulas: equatorial úmido, tropical sazonal,
  semiárido, subtropical…
- **Classificador de clima**: informe temperatura média e chuva anual de um
  lugar e descubra o tipo de clima e os biomas mais parecidos.
- **Comparações** entre biomas (diferença de chuva, de temperatura e razão
  de área) e ranking de chuva.
- **CLI + API JSON** locais, sem conta, sem nuvem, sem telemetria.

> Os valores (área, temperatura, chuva) são ordens de grandeza educativas,
> no espírito do material escolar baseado em IBGE/MMA. Para pesquisa ou
> trabalho técnico, confira a fonte oficial.

## Demonstração

Saída real de `./bin/ara141 demo` (determinística, offline):

```text
ARA 141 · Geografia Viva — demonstração (dados fictícios de referência, 2026-12-16)
Biomas no atlas: 6 · somam ~100% do território
Mais chuvoso: Amazônia · mais seco: Caatinga · maior: Amazônia · menor: Pantanal

Chuva média anual por bioma (mm/ano, aproximado):
  1. Amazônia         2300 mm  (equatorial úmido)
  2. Mata Atlântica   1800 mm  (tropical úmido)
  3. Cerrado          1500 mm  (tropical sazonal)
  4. Pampa            1400 mm  (subtropical)
  5. Pantanal         1200 mm  (tropical sazonal)
  6. Caatinga          700 mm  (semiárido)

Clima tropical sazonal: Cerrado, Pantanal
Amazônia × Caatinga: 1600 mm de diferença de chuva, 1 °C de temperatura, área 5× maior (Amazônia)
Ponto de exemplo (cidade fictícia a 27 °C e 650 mm/ano): clima semiárido, parecido com Caatinga, Pantanal, Cerrado
```

<p align="center"><img src="assets/grafico.svg" alt="Gráfico de chuva média anual por bioma, gerado pelo próprio código" width="820"></p>

## Como rodar

Requer Node 22+ (type stripping nativo). Zero dependências.

```sh
./bin/ara141 demo                          # demonstração
./bin/ara141 explorar exemplo/consulta.json  # classifica 27 °C / 650 mm
./bin/ara141 grafico assets/grafico.svg    # regenera o gráfico
./bin/ara141 serve                         # http://127.0.0.1:1410/
make check                                 # testes + gráfico byte a byte
```

A consulta aceita três formas de JSON: `{"clima": "semiárido"}`,
`{"bioma": "pampa"}` ou `{"temperatura": 26, "chuva": 1800}`.

## API local (127.0.0.1:1410)

| Rota | Descrição |
| --- | --- |
| `GET /` | página do atlas |
| `GET /api/health` | `{"ok":true,"agente":"ara141","porta":1410}` |
| `GET /api/demo` | demonstração em JSON |
| `GET /api/biomas` | os seis biomas com todos os campos |
| `POST /api/explorar` | mesma consulta do CLI, em JSON |

## Testes

```sh
node --test tests/*.test.ts   # 17 testes: núcleo, demo/grafico e servidor
```

## Privacidade

Servidor só em `127.0.0.1`, sem rede externa, sem CDN, sem telemetria.
Nenhum dado sai desta máquina.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
