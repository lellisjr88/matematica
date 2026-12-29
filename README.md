# ELNY Matemática

Grátis, do básico à álgebra. Para escola, ENEM e concursos.

App gratuito para aprender e praticar Matemática, com correção passo a passo.
Começou como um treino de tabuada e agora cresce em módulos.

**Acesse:** https://elnyeducacao.com.br/matematica/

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

Site estático: não precisa de instalação nem servidor. Para testar no computador, use um servidor local (as aulas têm endereço próprio e não abrem direto do arquivo).

## Páginas de aula e Google
Cada aula tem uma página própria, como `/matematica/fracoes/`, com o texto já escrito nela, para aparecer nas buscas. Essas pastas, o `js/enderecos.js` e o `sitemap.xml` são **gerados**: não edite à mão.

Sempre que criar ou mudar uma aula, ou aumentar o `?v=`, rode na raiz do repositório e publique tudo junto:

```
node ferramentas/gerar-paginas.js
```

Um endereço publicado não muda, mesmo que o nome da aula mude. Os links antigos, com `#`, continuam funcionando.

## Regra de conteúdo
O rodapé de cada aula mostra os nomes das **fontes oficiais** usadas na conferência; os endereços ficam neste arquivo. Conteúdo básico sem fonte anotada fica sem rodapé e só sai se estiver errado. O que precisa de comprovação e não tem fonte não entra.

## Fontes de conferência dos Módulos 1 a 4 (28/12/2026)
Os textos e exercícios foram escritos para o app. As regras foram comparadas com o material gratuito da OBMEP (IMPA):

**Módulo 1**
- Operações básicas (página do módulo: multiplicação e divisão de decimais): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=60
- Operações com números na forma decimal: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/bxw5mu8obz4kg.pdf
- Números Inteiros e Operações: https://portaldaobmep.impa.br/uploads/material_teorico/qfne9kwjjzns.pdf
- Frações e suas Operações, parte 5 (ordem das operações: parênteses, colchetes, chaves; potências, × e ÷, + e −): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/648eh69lj7488.pdf
- Iniciação à Aritmética, apostila 1 da OBMEP, capítulo 3 (subtração como soma do oposto e sinais na multiplicação): https://www.obmep.org.br/docs/apostila1.pdf
- Secretaria da Educação de Goiás, 7º ano, atividade 6 (sinais na multiplicação e na divisão): https://portal.educacao.go.gov.br/wp-content/uploads/2021/03/Atividade-6-7o-ano-MAT-Conjunto-Numeros-inteiros-associacao-com-pontos-da-reta-numerica-e-operacoes.pdf

**Módulo 2**
- Critérios de Divisibilidade: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/gfuewdw2kdcg4.pdf
- Números primos: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/4zbwjixya9kwk.pdf
- Quantidade de divisores (inclui a fatoração): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/c9bwn0qjoagww.pdf
- MDC e MMC, parte 1: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/8ex39lt2qn8kw.pdf
- MDC e MMC, parte 2: https://portaldaobmep.impa.br/uploads/material_teorico/7tnfwbrlgyo0s.pdf
- MDC e MMC, exercícios resolvidos (MDC pela tabela de divisões): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material/8bkltnn1wtwcs.pdf
- Frações, o Primeiro Contato (página do módulo): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=28
- Frações e suas Operações, parte 1: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/3y0j4wybcp44k.pdf
- Secretaria da Educação de São Paulo, 6º ano, Fração da forma mista I (nome "fração imprópria" e conversão): https://acervocmsp.educacao.sp.gov.br/97699/549912.pdf
- Clubes de Matemática da OBMEP, soma de frações com MMC: https://clubes.obmep.org.br/blog/malabarismos-aritmeticos-e-algebricos-sala-1/
- Notação Científica e Dízimas Periódicas: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/1qtwjeaa5f7s.pdf

**Módulo 3**
- Razões e Proporções (página do módulo: escala e velocidade média): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=57
- Proporções e Conceitos Relacionados: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/4otxo8876ayo0.pdf
- Proporção e Conceitos Relacionados, exercícios (divisão proporcional): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material/rlsles28o5k.pdf
- Números Diretamente e Inversamente Proporcionais: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/c89zmw0n6cgks.pdf
- Secretaria de Educação do Pará, Caderno do Estudante, 3º ano do Ensino Médio (divisão direta e inversa ao mesmo tempo): https://www.seduc.pa.gov.br/site/public/upload/arquivo/saeb/Matematica%20-%203%C2%BAano%20EM%20-%20Caderno%20do%20Estudante-2f165.pdf
- Regra de Três Simples e Composta: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/cerygqoxg9w04.pdf
- Clubes de Matemática da OBMEP, grandezas proporcionais: https://clubes.obmep.org.br/blog/sala-de-estudo-grandezas-proporcionais-regras-de-tres-e-aplicacoes/
- Frações como Porcentagem, parte 2: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/t2b4k2gc56ows.pdf
- Porcentagem (achar o total, exemplo 6): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/cfea7ykbmvscc.pdf
- Introdução à Porcentagem, 7º ano (parte, total e porcentagens multiplicadas; consulta em 28/12/2026): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/5h3krwas7mo0o.pdf
- Introdução à Porcentagem (voltar ao valor de antes): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/ddyecs8bh1s8w.pdf

**Módulo 4**
- Universidade Federal de Sergipe, Geologia Geral, aula 2 (distância da Terra ao Sol, cerca de 150 milhões de km; consulta em 28/12/2026): https://cesad.ufs.br/ORBI/public/uploadCatalago/09483515082017Geologia_Geral_Aula_2.pdf
- Potenciação (potências, raízes e expoente fracionário): https://portaldaobmep.impa.br/uploads/material_teorico/hjcyue2k9jww8.pdf
- Notação Científica e Dízimas Periódicas: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/1qtwjeaa5f7s.pdf
- Potenciação (página do módulo): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=1059
- Potências de Base 10 e Notação Científica (multiplicar, dividir e ajustar): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/10szni9ei1zk88.pdf
- Expressões Numéricas, exercícios (soma de radicais e raiz no denominador): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material/expressoes2.pdf
- Números Complexos, forma algébrica, observação 4 (racionalizar denominador com soma): https://portaldaobmep.impa.br/uploads/material_teorico/czmvz5lka1448.pdf

## Fontes de conferência do Módulo 5

Os textos e exercícios foram escritos para o app. As aulas foram comparadas ponto a ponto com o texto dos materiais da OBMEP (IMPA) em 28/12/2026:

- Expressões Algébricas e Polinômios, parte 1 (valor numérico, termos semelhantes, soma, subtração e multiplicação): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/obzaw9ix44ggk.pdf
- Produtos Notáveis, parte 1: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/hdiff1twchwg8.pdf
- Produtos notáveis e fatoração (página do módulo): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=14
- Equações do 1º grau (prof. Francisco Bruno Holanda): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/5w5mm3k6nicko.pdf
- Inequações: https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/8c5r7fybe0kcc.pdf
- Equações e inequações do 1º grau (página do módulo): https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=44
- Sistemas de Equações do 1º grau (adição e substituição): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/ddxv6wgo91k40.pdf
- Equações do 2º grau, Resultados Básicos, parte 1 (x² = c, produto igual a zero): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/hdbg5325ylw8o.pdf
- Equações do 2º grau, Resultados Básicos, parte 2 (fórmula de Bhaskara e Δ): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/8inqvr0zk4so0.pdf
- Relações entre Coeficientes e Raízes, parte 1 (soma e produto): https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/4zs9olz7ab4sw.pdf
