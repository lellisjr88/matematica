# ELNY Matemática

Grátis, do básico à álgebra. Para escola, ENEM e concursos.

App gratuito para aprender e praticar Matemática, com correção passo a passo.
Começou como um treino de tabuada e agora cresce em módulos.

**Acesse:** https://lellisjr88.github.io/tabuada/

## Como funciona

- Os exercícios são **gerados pelo código**, com números sorteados: a prática não acaba e nada é copiado de apostila.
- Quando você erra, o app mostra o **passo a passo** daquela conta.
- Cada módulo tem três modos: **Aprender** (explicação curta + exemplo que se revela passo a passo), **Praticar** (lista de exercícios com correção) e **Desafio** (10 contas misturadas, com cronômetro e recorde).
- O progresso fica salvo no próprio navegador (localStorage), sem cadastro.

## Módulos

| Módulo | Situação |
|---|---|
| 1. Operações básicas (tabuada, 4 operações, divisão com resto, decimais, regra de sinais, expressões) | ✅ |
| 2. Divisibilidade e frações (critérios, primos com crivo clicável, fatoração, divisores, MMC e MDC, situações-problema, frações, números mistos, dízimas) | ✅ |
| 3. Proporção e porcentagem (razão, proporção, direta ou inversa, divisão proporcional, regra de três simples e composta com montador de tabela, porcentagem, aumentos e descontos, variações sucessivas) | ✅ |
| 4. Potências e raízes (potências, propriedades, expoente negativo e fracionário, notação científica com a vírgula que anda, raízes, simplificação com formação de pares, contas com radicais, racionalização) | ✅ |
| 5. Álgebra (valor numérico, polinômios, produtos notáveis, equação e inequação do 1º grau com a balança da equação, sistemas por adição e substituição, equação do 2º grau com Bhaskara passo a passo, soma e produto) | ✅ |

## Estrutura

```
index.html        página inicial
modulo1.html      Módulo 1
modulo2.html      Módulo 2
modulo3.html      Módulo 3
modulo4.html      Módulo 4
modulo5.html      Módulo 5
css/app.css       visual compartilhado
js/motor.js       motor de exercícios (lista, correção, passo a passo, desafio, progresso)
js/modulo1.js     geradores e textos do Módulo 1
js/modulo2.js     geradores e textos do Módulo 2
js/modulo3.js     geradores e textos do Módulo 3
js/modulo4.js     geradores e textos do Módulo 4
js/modulo5.js     geradores e textos do Módulo 5
```

Site estático: não precisa de instalação nem servidor. Para testar no computador, abra o `index.html` no navegador.

## Regra de conteúdo
O rodapé de cada aula mostra os nomes das **fontes oficiais** usadas na conferência; os endereços ficam neste arquivo. Conteúdo básico sem fonte anotada fica sem rodapé e só sai se estiver errado. O que precisa de comprovação e não tem fonte não entra.

## Fontes de conferência dos Módulos 1 a 4 (28/12/2026)
Os textos e exercícios foram escritos para o app. As regras foram comparadas com o material gratuito da OBMEP (IMPA):

**Módulo 1**
- Operações básicas (página do módulo: multiplicação e divisão de decimais): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=60
- Operações com números na forma decimal: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/bxw5mu8obz4kg.pdf
- Números Inteiros e Operações: https://portaldaobmep.impa.br/uploads/material_teorico/qfne9kwjjzns.pdf

**Módulo 2**
- Critérios de Divisibilidade: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/gfuewdw2kdcg4.pdf
- Números primos: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/4zbwjixya9kwk.pdf
- Quantidade de divisores (inclui a fatoração): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/c9bwn0qjoagww.pdf
- MDC e MMC, parte 1: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/8ex39lt2qn8kw.pdf
- MDC e MMC, parte 2: https://portaldaobmep.impa.br/uploads/material_teorico/7tnfwbrlgyo0s.pdf
- Frações, o Primeiro Contato (página do módulo): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=28
- Frações e suas Operações, parte 1: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/3y0j4wybcp44k.pdf
- Clubes de Matemática da OBMEP, soma de frações com MMC: https://clubes.obmep.org.br/blog/malabarismos-aritmeticos-e-algebricos-sala-1/
- Notação Científica e Dízimas Periódicas: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/1qtwjeaa5f7s.pdf

**Módulo 3**
- Razões e Proporções (página do módulo: escala e velocidade média): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=57
- Proporções e Conceitos Relacionados: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/4otxo8876ayo0.pdf
- Proporção e Conceitos Relacionados, exercícios (divisão proporcional): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material/rlsles28o5k.pdf
- Regra de Três Simples e Composta: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/cerygqoxg9w04.pdf
- Clubes de Matemática da OBMEP, grandezas proporcionais: https://clubes.obmep.org.br/blog/sala-de-estudo-grandezas-proporcionais-regras-de-tres-e-aplicacoes/
- Frações como Porcentagem, parte 2: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/t2b4k2gc56ows.pdf

**Módulo 4**
- Potenciação (potências, raízes e expoente fracionário): https://portaldaobmep.impa.br/uploads/material_teorico/hjcyue2k9jww8.pdf
- Notação Científica e Dízimas Periódicas: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/1qtwjeaa5f7s.pdf
- Potenciação (página do módulo): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=1059

## Fontes de conferência do Módulo 5

Os textos e exercícios foram escritos para o app. Os assuntos e as regras foram conferidos nos módulos gratuitos do Portal da OBMEP (IMPA):

- Produtos notáveis e fatoração: https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=14
- Equações e inequações do 1º grau: https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=44
- Material teórico da OBMEP, equações do 1º grau (prof. Francisco Bruno Holanda), conferido em 26/12/2026: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/5w5mm3k6nicko.pdf
- Sistemas de equações do 1º grau: https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=24
- Equações do 2º grau (fórmula resolvente, soma e produto): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=25
