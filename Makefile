# ARA 141 — Geografia Viva
.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara141 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara141 demo

grafico:
	./bin/ara141 grafico assets/grafico.svg

serve:
	./bin/ara141 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara141 grafico /tmp/ara141-grafico-check.svg
	diff assets/grafico.svg /tmp/ara141-grafico-check.svg
	./bin/ara141 demo > /dev/null
	./bin/ara141 explorar exemplo/consulta.json > /dev/null

clean:
	rm -rf node_modules dist
