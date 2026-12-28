/* Módulo 3 — Proporção e porcentagem
   Geradores de exercícios + textos do modo Aprender (escritos para este app). */
'use strict';
const Mod3 = (() => {
  const { rnd, pick, embaralhar, fmt, ler, igual } = typeof M !== 'undefined' ? M : require('./motor.js');
  const { abre, pontos, blocos, faixa, malha } = (typeof M !== 'undefined' ? M : require('./motor.js')).aula;
  const b = x => `<b>${x}</b>`;

  // ================= AJUDANTES =================
  const mdc2 = (a, c) => { while (c) [a, c] = [c, a % c]; return a; };
  const mdc = (...v) => v.reduce(mdc2);
  const mmc = (...v) => v.reduce((a, c) => a / mdc2(a, c) * c);
  const simp = (n, d) => { const g = mdc(n, d); return [n / g, d / g]; };
  const lista = v => v.length < 2 ? String(v[0]) : v.slice(0, -1).join(', ') + ' e ' + v[v.length - 1];
  const sorteia = (faz, vale) => { for (let i = 0; i < 50000; i++) { const x = faz(); if (vale(x)) return x; } throw new Error('sorteio sem solução'); };
  const limpa = n => Math.round(n * 1e6) / 1e6;           // tira a sujeira do ponto flutuante
  const inteiro = n => igual(n, Math.round(n));
  const centavos = n => igual(limpa(n * 100), Math.round(n * 100));
  const rs = n => { n = limpa(n); return 'R$ ' + (Number.isInteger(n) ? fmt(n) : n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })); };
  const fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const prob = t => `<span class="prob">${t}</span>`;
  const soma = v => v.reduce((x, y) => x + y, 0);

  const NOTA = 'Responda com a razão simplificada.';
  const itemRazao = (enunciado, n, d, passos, falado) => ({
    enunciado, campos: [{ chave: 'n', rotulo: 'em cima' }, { chave: 'd', rotulo: 'embaixo' }], resposta: { n, d }, mostrar: fr(n, d), passos, falado, teclado: 'numeric', nota: NOTA,
    quase: v => v.d && v.n * d === v.d * n ? 'O valor está certo, mas falta simplificar' : v.n === d && v.d === n ? 'Você inverteu a ordem da razão' : ''
  });
  const passoSimp = (n, d) => { const g = mdc(n, d); return g === 1 ? `Já está simplificada: ${b(fr(n, d))}` : `Simplifique, dividindo os dois por ${g}: ${fr(n, d)} = ${b(fr(n / g, d / g))}`; };

  // ================= RAZÃO =================
  const GRUPOS = [
    ['Uma turma tem', 'homens', 'mulheres', 'pessoas'], ['Um estojo tem', 'canetas azuis', 'canetas pretas', 'canetas'],
    ['Um laboratório tem', 'notebooks', 'computadores de mesa', 'máquinas'], ['Um estacionamento tem', 'carros', 'motos', 'veículos'],
    ['Uma biblioteca recebeu', 'romances', 'livros técnicos', 'livros']
  ];
  function razao(nivel, tipo = pick({ 1: ['grupo', 'grupo', 'velocidade'], 2: ['total', 'velocidade', 'escala', 'cada'], 3: ['total', 'escala', 'cada', 'escalaInv'] }[nivel])) {
    if (tipo === 'grupo' || tipo === 'total') {
      const g = pick(GRUPOS), k = rnd(2, nivel === 1 ? 6 : 15);
      const [x, y] = sorteia(() => [rnd(1, 9), rnd(2, 9)], ([x, y]) => x !== y && mdc(x, y) === 1), A = x * k, B = y * k;
      const abre = `${g[0]} ${A} ${g[1]} e ${B} ${g[2]}.`;
      if (tipo === 'grupo') return itemRazao(prob(`${abre} Qual é a razão entre o número de ${g[1]} e o de ${g[2]}?`), x, y,
        [`A ordem da pergunta manda: ${g[1]} em cima, ${g[2]} embaixo: ${fr(A, B)}`, passoSimp(A, B)], `razão de ${A} para ${B}`);
      const T = A + B, [n, d] = simp(A, T), it = itemRazao(prob(`${abre} Qual é a razão entre o número de ${g[1]} e o <b>total</b> de ${g[3]}?`), n, d,
        [`O total não foi dado. Some: ${A} + ${B} = ${T} ${g[3]}`, `Coloque ${g[1]} em cima e o total embaixo: ${fr(A, T)}`, passoSimp(A, T)], `razão de ${A} para o total`);
      const q = it.quase; it.quase = v => q(v) || (v.n * B === v.d * A && v.d ? 'Você comparou com o outro grupo, e não com o total' : '');
      return it;
    }
    if (tipo === 'velocidade') {
      const t = rnd(2, nivel === 1 ? 5 : 8), v = 5 * rnd(10, nivel === 1 ? 18 : 22), d = v * t;
      return {
        enunciado: prob(`Um carro percorreu ${fmt(d)} km em ${t} horas. Qual foi a velocidade média?`), campos: [{ chave: 'r', depois: 'km/h' }], resposta: { r: v }, mostrar: `${v} km/h`, falado: 'velocidade média', teclado: 'numeric',
        passos: ['Velocidade média é a razão entre a distância e o tempo', `${fr(fmt(d) + ' km', t + ' h')} = ${fmt(d)} ÷ ${t} = ${b(v + ' km/h')}`]
      };
    }
    if (tipo === 'escala') {
      const E = pick(nivel === 2 ? [100, 200, 500, 1000] : [2000, 5000, 25000, 50000, 100000]), cm = rnd(2, 18), real = cm * E;
      const km = E >= 25000, r = limpa(real / (km ? 100000 : 100)), un = km ? 'km' : 'm';
      return {
        enunciado: prob(`Em ${km ? 'um mapa' : 'uma planta'} na escala 1 : ${fmt(E)}, uma distância mede ${cm} cm. Qual é a distância real, em ${km ? 'quilômetros' : 'metros'}?`),
        campos: [{ chave: 'r', depois: un }], resposta: { r }, mostrar: `${fmt(r)} ${un}`, falado: `distância real em ${un}`,
        passos: [`Escala 1 : ${fmt(E)} quer dizer: 1 cm no desenho vale ${fmt(E)} cm de verdade`, `${cm} × ${fmt(E)} = ${fmt(real)} cm`,
          km ? `1 km = 100.000 cm. Divida: ${fmt(real)} ÷ 100.000 = ${b(fmt(r) + ' km')}` : `1 m = 100 cm. Divida: ${fmt(real)} ÷ 100 = ${b(fmt(r) + ' m')}`],
        quase: v => v.r === real ? 'Esse valor está em centímetros' : ''
      };
    }
    if (tipo === 'escalaInv') {
      const E = pick([100, 200, 250, 500, 1000]), cm = rnd(3, 30), m = cm * E / 100;
      const D = `${fmt(m)} m = ${fmt(m * 100)} cm`;
      return {
        enunciado: prob(`Um corredor de ${fmt(m)} metros foi desenhado com ${cm} cm em uma planta. A escala é 1 para quanto?`), campos: [{ chave: 'r', rotulo: '1 :' }], resposta: { r: E }, mostrar: `1 : ${fmt(E)}`, falado: 'escala da planta', teclado: 'numeric',
        passos: [`Escala é a razão entre o desenho e o real, na <b>mesma unidade</b>: ${D}`, `${fr(cm, fmt(m * 100))}: divida os dois por ${cm}`, `${fmt(m * 100)} ÷ ${cm} = ${fmt(E)}. Escala ${b('1 : ' + fmt(E))}`]
      };
    }
    // "de cada d, n": acha o total ou a parte que falta
    const [n, d] = sorteia(() => { const d = rnd(3, 12); return [rnd(1, d - 1), d]; }, ([n, d]) => mdc(n, d) === 1), k = rnd(3, nivel === 2 ? 20 : 45), A = n * k, T = d * k, nao = nivel === 3 && Math.random() < .5, r = nao ? T - A : T;
    return {
      enunciado: prob(`Em um concurso, a razão entre aprovados e inscritos foi ${fr(n, d)}. Foram ${fmt(A)} aprovados. ${nao ? 'Quantos inscritos <b>não</b> foram aprovados?' : 'Quantas pessoas se inscreveram?'}`),
      campos: [{ chave: 'r', depois: 'pessoas' }], resposta: { r }, mostrar: fmt(r), falado: 'do problema', teclado: 'numeric',
      passos: [`A razão diz: para cada ${d} inscritos, ${n} aprovado${n > 1 ? 's' : ''}`, `Descubra quantos grupos são: ${fmt(A)} ÷ ${n} = ${k}`, `Inscritos: ${k} × ${d} = ${nao ? fmt(T) : b(fmt(T))}`, ...(nao ? [`Não aprovados: ${fmt(T)} − ${fmt(A)} = ${b(fmt(r))}`] : [])],
      quase: v => nao && v.r === T ? 'Esse é o total de inscritos; falta tirar os aprovados' : ''
    };
  }

  // ================= PROPORÇÃO =================
  function proporcao(nivel, tipo = pick({ 1: ['x'], 2: ['x', 'x', 'soma'], 3: ['x', 'soma', 'diferenca'] }[nivel])) {
    if (tipo === 'x') {
      const max = { 1: 9, 2: 15, 3: 24 }[nivel];
      const [p, q, k, j] = sorteia(() => [rnd(1, max), rnd(2, max), rnd(2, nivel === 1 ? 6 : 12), rnd(1, nivel === 1 ? 1 : 5)], ([p, q, k, j]) => p !== q && mdc(p, q) === 1 && k !== j);
      const v = [p * j, q * j, p * k, q * k], pos = rnd(nivel === 1 ? 2 : 0, 3), r = v[pos];   // a/b = c/d
      const s = v.map((x, i) => i === pos ? 'x' : x);
      const par = [3, 2, 1, 0][pos], [m1, m2] = [0, 1, 2, 3].filter(i => i !== pos && i !== par), prod = v[m1] * v[m2];
      return {
        enunciado: `${fr(s[0], s[1])} = ${fr(s[2], s[3])}`, campos: [{ chave: 'r', rotulo: 'x =' }], resposta: { r }, mostrar: `x = ${r}`, falado: `x na proporção ${s[0]} sobre ${s[1]} igual a ${s[2]} sobre ${s[3]}`, teclado: 'numeric',
        passos: [`Multiplique em cruz: x × ${v[par]} = ${v[m1]} × ${v[m2]}`, ...(v[par] === 1 ? [`x = ${b(r)}`] : [`${v[par]}x = ${fmt(prod)}`, `Divida por ${v[par]}: x = ${fmt(prod)} ÷ ${v[par]} = ${b(r)}`]), `Confira: ${fr(v[0], v[1])} e ${fr(v[2], v[3])} são ${fr(...simp(v[0], v[1]))} ✓`]
      };
    }
    const dif = tipo === 'diferenca', [p, q] = sorteia(() => [rnd(1, 9), rnd(2, 11)], ([p, q]) => p < q && mdc(p, q) === 1), k = rnd(3, nivel === 2 ? 9 : 20), A = p * k, B = q * k;
    const partes = dif ? q - p : p + q, total = dif ? B - A : A + B, maior = Math.random() < .5, r = maior ? B : A;
    const ctx = pick([
      ['A razão entre as idades de Pedro e de sua mãe', 'anos', `A ${dif ? 'diferença' : 'soma'} das idades é ${total} anos.`, ['Qual é a idade de Pedro?', 'Qual é a idade da mãe?']],
      ['A razão entre o número de computadores novos e o de antigos em um setor', '', dif ? `Há ${total} antigos a mais que novos.` : `Ao todo são ${total} computadores.`, ['Quantos são os novos?', 'Quantos são os antigos?']],
      ['A razão entre dois números', '', `A ${dif ? 'diferença' : 'soma'} deles é ${total}.`, ['Qual é o menor?', 'Qual é o maior?']]
    ].filter((c, i) => i || (B - A >= 16 && B - A <= 45 && B <= 90)));
    return {
      enunciado: prob(`${ctx[0]} é ${fr(p, q)}. ${ctx[2]} ${ctx[3][maior ? 1 : 0]}`), campos: [{ chave: 'r', depois: ctx[1] }], resposta: { r }, mostrar: `${r}${ctx[1] ? ' ' + ctx[1] : ''}`, falado: 'do problema', teclado: 'numeric',
      passos: [`Pense em partes iguais: um tem ${p} parte${p > 1 ? 's' : ''} e o outro, ${q}`, `${dif ? `A diferença é de ${q} − ${p}` : `Ao todo são ${p} + ${q}`} = ${partes} parte${partes > 1 ? 's' : ''}, que vale${partes > 1 ? 'm' : ''} ${total}`,
        `Cada parte: ${total} ÷ ${partes} = ${k}`, `A pergunta quer o ${maior ? 'maior' : 'menor'}: ${maior ? q : p} × ${k} = ${b(r)}`, `Confira: ${B} ${dif ? '−' : '+'} ${A} = ${total} ✓`],
      quase: v => v.r === (maior ? A : B) ? 'Esse é o outro valor; releia a pergunta' : ''
    };
  }

  // ================= DIRETA OU INVERSA? =================
  const REL = [{ v: 1, t: 'Direta' }, { v: 2, t: 'Inversa' }, { v: 3, t: 'Nenhuma' }];
  const PARES = [
    ['a quantidade de litros de gasolina e o valor pago', 1, 'O dobro de litros custa o dobro'],
    ['o número de páginas e o tempo de impressão, na mesma impressora', 1, 'O dobro de páginas leva o dobro do tempo'],
    ['o tamanho de um arquivo e o tempo de download, na mesma velocidade', 1, 'Um arquivo com o dobro do tamanho leva o dobro do tempo'],
    ['as horas trabalhadas e o valor recebido por um diarista que cobra por hora', 1, 'O dobro de horas rende o dobro do valor'],
    ['a distância no mapa e a distância real', 1, 'O dobro no mapa é o dobro de verdade'],
    ['o número de pães e a quantidade de farinha da receita', 1, 'O dobro de pães pede o dobro de farinha'],
    ['o número de pedreiros e os dias para levantar o mesmo muro', 2, 'Com o dobro de pedreiros, a obra leva metade do tempo'],
    ['a velocidade do carro e o tempo da mesma viagem', 2, 'Com o dobro da velocidade, a viagem leva metade do tempo'],
    ['a velocidade da internet e o tempo para baixar o mesmo arquivo', 2, 'Com o dobro da velocidade, o download leva metade do tempo'],
    ['o número de torneiras iguais abertas e o tempo para encher o mesmo tanque', 2, 'Com o dobro de torneiras, enche em metade do tempo'],
    ['o número de ganhadores e o valor que cada um recebe do mesmo prêmio', 2, 'Com o dobro de ganhadores, cada um fica com metade'],
    ['o número de animais e os dias que o mesmo estoque de ração dura', 2, 'Com o dobro de animais, a ração dura metade do tempo'],
    ['a idade de uma pessoa e a sua altura', 3, 'A pessoa cresce, mas não dobra de altura quando dobra de idade. E chega uma hora em que para de crescer'],
    ['o lado de um quadrado e a sua área', 3, 'Se o lado dobra, a área fica 4 vezes maior, e não 2. Aumentam juntos, mas não na mesma proporção'],
    ['o valor de uma corrida de táxi com bandeirada fixa e a distância', 3, 'A bandeirada é cobrada uma vez só: o dobro da distância não custa o dobro'],
    ['o número da camisa de um jogador e os gols que ele faz', 3, 'Uma coisa não depende da outra']
  ];
  function grandezas(nivel) {
    if (Math.random() < { 1: 0, 2: .4, 3: .7 }[nivel]) {
      const rel = rnd(1, 3), T = v => `<table class="tr3"><tbody>${['A', 'B'].map((n, i) => `<tr><th>${n}</th>${v[i].map(x => `<td>${fmt(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      const mult = pick([[1, 2, 4], [1, 2, 3], [1, 3, 6], [2, 3, 6]]), m = rnd(2, 6), A = mult.map(x => x * m), L = mmc(...mult) * rnd(1, 4), k = rnd(2, 7);
      const B = rel === 1 ? A.map(x => x * k) : rel === 2 ? mult.map(x => L / x * 2) : (c => A.map(x => x * k + c))(rnd(1, 9));
      return {
        enunciado: prob(`As grandezas A e B variam assim. A relação entre elas é:${T([A, B])}`), campos: [{ chave: 'r', opcoes: REL }], resposta: { r: rel }, mostrar: REL[rel - 1].t, falado: `relação entre A (${A.join(', ')}) e B (${B.join(', ')})`,
        passos: [`Teste da direta: a <b>divisão</b> B ÷ A tem que dar sempre o mesmo. ${A.map((x, i) => fr(B[i], x)).join(' ; ')} → ${rel === 1 ? `sempre ${k}: é ${b('direta')}` : 'os valores mudam: não é direta'}`,
          ...(rel === 1 ? [] : [`Teste da inversa: a <b>multiplicação</b> A × B tem que dar sempre o mesmo. ${A.map((x, i) => `${x} × ${B[i]} = ${fmt(x * B[i])}`).join('; ')} → ${rel === 2 ? `é ${b('inversa')}` : 'os valores mudam: também não é inversa'}`]),
          ...(rel === 3 ? [`B aumenta junto com A, mas isso não basta. Resposta: ${b('nenhuma')}`] : [])]
      };
    }
    const [t, rel, pq] = pick(nivel === 1 ? PARES.slice(0, 12) : PARES);
    return {
      enunciado: prob(`Qual é a relação entre ${t}?`), campos: [{ chave: 'r', opcoes: nivel === 1 ? REL.slice(0, 2) : REL }], resposta: { r: rel }, mostrar: REL[rel - 1].t, falado: `relação entre ${t}`,
      passos: ['Pergunte: se uma <b>dobrar</b>, o que acontece com a outra?', `${pq}`, rel === 1 ? `As duas dobram juntas: ${b('direta')}` : rel === 2 ? `Uma dobra e a outra cai pela metade: ${b('inversa')}` : `Não dobra nem cai pela metade: ${b('nenhuma')} das duas`]
    };
  }

  // ================= DIVISÃO PROPORCIONAL =================
  const NOMES = ['Ana', 'Bruno', 'Carla'];
  function divprop(nivel, tipo = pick({ 1: ['d'], 2: ['d', 'i'], 3: ['i', 'm', 'm'] }[nivel])) {
    const n = tipo === 'd' ? (nivel === 1 ? 2 : 3) : tipo === 'i' ? (nivel === 2 ? 2 : 3) : 2;
    const [P, F, w] = sorteia(() => {
      const P = Array.from({ length: n }, () => rnd(tipo === 'd' ? 1 : 2, tipo === 'd' ? 9 : 8)), F = Array.from({ length: n }, () => rnd(2, 6));
      const K = mmc(...(tipo === 'i' ? P : F));
      const w = tipo === 'd' ? P : P.map((p, i) => tipo === 'i' ? K / p : K / F[i] * p), g = mdc(...w);
      return [P, F, w.map(x => x / g)];
    }, ([P, F, w]) => new Set(P).size === n && new Set(w).size === n && soma(w) <= 40 && (tipo !== 'm' || F[0] !== F[1]) && (tipo !== 'd' || P.every((x, i) => i === 0 || P[i - 1] < x)));
    const S = soma(w), k = 10 * rnd(nivel === 1 ? 2 : 5, nivel === 1 ? 20 : 60), T = S * k, R = w.map(x => x * k), nomes = NOMES.slice(0, n);
    const txt = {
      d: `diretamente proporcionais ao tempo de serviço de cada um: ${lista(P)} anos, respectivamente`,
      i: `inversamente proporcionais ao número de faltas de cada um: ${lista(P)}, respectivamente`,
      m: `diretamente proporcionais ao tempo de serviço (${lista(P)} anos) e inversamente proporcionais ao número de faltas (${lista(F)}), respectivamente`
    }[tipo];
    const p = [];
    if (tipo === 'd') { p.push(`Direta: os pesos são os próprios números: ${lista(P)}`); if (mdc(...P) > 1) p.push(`Dá para simplificar por ${mdc(...P)}: ${lista(w)}`); }
    else {
      const den = tipo === 'i' ? P : F, num = P.map(x => tipo === 'i' ? 1 : x), K = mmc(...den), cru = den.map((d, i) => K / d * num[i]), g = mdc(...cru);
      p.push(tipo === 'i' ? `Inversa: troque cada número pelo seu inverso: ${den.map(d => fr(1, d)).join(' ; ')}` : `O que é direto fica em cima; o que é inverso, embaixo: ${den.map((d, i) => fr(num[i], d)).join(' ; ')}`,
        `Deixe o mesmo denominador. MMC = ${K}: ${cru.map(c => fr(c, K)).join(' ; ')}`, `Fique só com os de cima, que são os pesos: ${lista(cru)}${g > 1 ? `. Simplificando por ${g}: ${lista(w)}` : ''}`);
    }
    p.push(`Some os pesos: ${w.join(' + ')} = ${S}`, `Cada parte vale ${fmt(T)} ÷ ${S} = ${fmt(k)}`, `Multiplique cada peso: ${w.map((x, i) => `${nomes[i]} ${x} × ${fmt(k)} = ${b(fmt(R[i]))}`).join('; ')}`, `Confira: ${R.map(fmt).join(' + ')} = ${fmt(T)} ✓`);
    const CH = 'abc', resposta = {}; R.forEach((x, i) => resposta[CH[i]] = x);
    return {
      enunciado: prob(`Uma gratificação de ${rs(T)} será dividida entre ${lista(nomes)} em partes ${txt}. Quanto cada um recebe?`),
      campos: nomes.map((x, i) => ({ chave: CH[i], rotulo: x, falado: `parte de ${x}` })), resposta, mostrar: nomes.map((x, i) => `${x} ${fmt(R[i])}`).join(', '), passos: p, falado: 'da divisão', teclado: 'numeric',
      quase: v => {
        if (tipo === 'd') return '';
        if (n === 2 && v.a === R[1] && v.b === R[0]) return 'Você trocou as partes';
        const s = soma(P); return P.every((x, i) => Math.abs(v[CH[i]] - T * x / s) < .01) ? (tipo === 'i' ? 'Você dividiu como direta, mas é inversa' : 'Faltou usar as faltas') : '';
      }
    };
  }

  // ================= REGRA DE TRÊS (simples e composta) =================
  // col: [nome no cabeçalho, nome na frase, 'd' ou 'i', de, até, passo]. alvo: [cabeçalho, frase, de, até, passo, unidade na resposta]
  // t(a, B, z): a = 1ª linha, B = 2ª linha, z = valor conhecido da grandeza perguntada
  const SIMPLES = [
    { c: [['Minutos', 'minutos', 'd', 2, 30, 1]], alvo: ['Páginas', 'páginas', 20, 600, 10], t: ([a], [B], z) => `Uma impressora imprime ${z} páginas em ${a} minutos. No mesmo ritmo, quantas páginas ela imprime em ${B} minutos?` },
    { c: [['Resmas', 'resmas', 'd', 2, 20, 1]], alvo: ['Preço (R$)', 'reais', 30, 600, 5], t: ([a], [B], z) => `${a} resmas de papel custam R$ ${z}. Quanto custam ${B} resmas do mesmo papel?` },
    { c: [['MB', 'megabytes', 'd', 40, 900, 10]], alvo: ['Segundos', 'segundos', 5, 120, 1], t: ([a], [B], z) => `Um arquivo de ${a} MB é baixado em ${z} segundos. Na mesma velocidade, quantos segundos leva um arquivo de ${B} MB?` },
    { c: [['Km', 'quilômetros', 'd', 60, 720, 12]], alvo: ['Litros', 'litros', 5, 60, 1], t: ([a], [B], z) => `Um carro gasta ${z} litros para rodar ${a} km. Mantendo o consumo, quantos litros gasta em ${B} km?` },
    { c: [['Técnicos', 'técnicos', 'i', 2, 15, 1]], alvo: ['Dias', 'dias', 3, 40, 1], t: ([a], [B], z) => `${a} técnicos instalam a rede de uma escola em ${z} dias. No mesmo ritmo, em quantos dias ${B} técnicos fariam esse serviço?`, mais: ([a], n, z) => `${a} técnicos instalam a rede de uma escola em ${z} dias. Se a equipe receber <b>mais ${n}</b> técnicos desde o início, em quantos dias o serviço fica pronto?` },
    { c: [['Torneiras', 'torneiras', 'i', 2, 12, 1]], alvo: ['Minutos', 'minutos', 10, 180, 2], t: ([a], [B], z) => `${a} torneiras iguais enchem um tanque em ${z} minutos. Em quantos minutos ${B} dessas torneiras enchem o mesmo tanque?`, mais: ([a], n, z) => `${a} torneiras iguais enchem um tanque em ${z} minutos. Abrindo <b>mais ${n}</b> torneiras iguais, em quantos minutos o tanque enche?` },
    { c: [['Km/h', 'velocidade', 'i', 40, 120, 10]], alvo: ['Minutos', 'minutos', 20, 240, 5], t: ([a], [B], z) => `A ${a} km/h, uma viagem leva ${z} minutos. Quantos minutos ela leva a ${B} km/h?` },
    { c: [['Cães', 'cães', 'i', 3, 30, 1]], alvo: ['Dias', 'dias', 5, 60, 1], t: ([a], [B], z) => `O estoque de ração de um canil alimenta ${a} cães por ${z} dias. Por quantos dias alimentaria ${B} cães?`, mais: ([a], n, z) => `O estoque de ração de um canil alimenta ${a} cães por ${z} dias. Se chegarem <b>mais ${n}</b> cães, por quantos dias o estoque vai durar?` },
    { c: [['Linhas por página', 'linhas por página', 'i', 20, 50, 2]], alvo: ['Páginas', 'páginas', 30, 300, 5], t: ([a], [B], z) => `Um relatório tem ${z} páginas, com ${a} linhas em cada uma. Se tivesse ${B} linhas por página, quantas páginas teria?` }
  ];
  const DUAS = [
    { c: [['Máquinas', 'máquinas', 'd', 2, 12, 1], ['Horas', 'horas', 'd', 2, 12, 1]], alvo: ['Peças', 'peças', 40, 900, 10], t: (a, B, z) => `${a[0]} máquinas iguais produzem ${z} peças em ${a[1]} horas. Quantas peças ${B[0]} dessas máquinas produzem em ${B[1]} horas?` },
    { c: [['Impressoras', 'impressoras', 'i', 2, 10, 1], ['Páginas', 'páginas', 'd', 100, 900, 50]], alvo: ['Minutos', 'minutos', 4, 60, 1], t: (a, B, z) => `${a[0]} impressoras iguais imprimem ${a[1]} páginas em ${z} minutos. Em quantos minutos ${B[0]} dessas impressoras imprimem ${B[1]} páginas?` },
    { c: [['Técnicos', 'técnicos', 'i', 2, 12, 1], ['Horas por dia', 'horas por dia', 'i', 4, 10, 1]], alvo: ['Dias', 'dias', 3, 40, 1], t: (a, B, z) => `${a[0]} técnicos, trabalhando ${a[1]} horas por dia, atualizam os computadores de uma prefeitura em ${z} dias. Quantos dias levariam ${B[0]} técnicos, trabalhando ${B[1]} horas por dia?` },
    { c: [['Páginas', 'páginas', 'd', 100, 900, 50], ['Dias', 'dias', 'i', 2, 15, 1]], alvo: ['Digitadores', 'digitadores', 2, 20, 1], t: (a, B, z) => `${z} digitadores passam a limpo ${a[0]} páginas em ${a[1]} dias. Quantos digitadores são necessários para ${B[0]} páginas em ${B[1]} dias, no mesmo ritmo?` }
  ];
  const TRES = [
    { c: [['Operários', 'operários', 'i', 3, 15, 1], ['Horas por dia', 'horas por dia', 'i', 4, 10, 1], ['Metros', 'metros', 'd', 20, 300, 10]], alvo: ['Dias', 'dias', 3, 40, 1], t: (a, B, z) => `${a[0]} operários, trabalhando ${a[1]} horas por dia, constroem ${a[2]} metros de muro em ${z} dias. Em quantos dias ${B[0]} operários, trabalhando ${B[1]} horas por dia, constroem ${B[2]} metros?` },
    { c: [['Metros', 'metros', 'd', 20, 300, 10], ['Dias', 'dias', 'i', 3, 20, 1], ['Horas por dia', 'horas por dia', 'i', 4, 10, 1]], alvo: ['Operários', 'operários', 3, 24, 1], t: (a, B, z) => `${z} operários asfaltam ${a[0]} metros de rua em ${a[1]} dias, trabalhando ${a[2]} horas por dia. Quantos operários são necessários para asfaltar ${B[0]} metros em ${B[1]} dias, trabalhando ${B[2]} horas por dia?` },
    { c: [['Costureiras', 'costureiras', 'd', 2, 12, 1], ['Dias', 'dias', 'd', 2, 12, 1], ['Horas por dia', 'horas por dia', 'd', 4, 10, 1]], alvo: ['Uniformes', 'uniformes', 40, 600, 10], t: (a, B, z) => `${a[0]} costureiras fazem ${z} uniformes em ${a[1]} dias, trabalhando ${a[2]} horas por dia. Quantos uniformes ${B[0]} costureiras fazem em ${B[1]} dias, trabalhando ${B[2]} horas por dia?` }
  ];
  // tabela da regra de três; setas: mostra ↑ ou ↓ em cada coluna
  function tabR3(q, setas) {
    const s = q.cols.map(c => c.rel === 'd' ? '↑' : '↓');
    return `<table class="tr3"><thead><tr>${[...q.cols.map(c => c.nome), q.alvo.nome].map(n => `<th>${n}</th>`).join('')}</tr></thead><tbody>
      <tr>${q.cols.map(c => `<td>${fmt(c.a)}</td>`).join('')}<td>${fmt(q.alvo.a)}</td></tr><tr>${q.cols.map(c => `<td>${fmt(c.b)}</td>`).join('')}<td><b>x</b></td></tr>
      ${setas ? `<tr class="st3">${s.map((x, i) => `<td class="${q.cols[i].rel}">${x}</td>`).join('')}<td class="d">↑</td></tr>` : ''}</tbody></table>`;
  }
  const frase = (c, q) => c.rel === 'd' ? `Mais ${c.un}, <b>mais</b> ${q.alvo.un}: direta ↑↑` : `Mais ${c.un}, <b>menos</b> ${q.alvo.un}: inversa ↑↓`;
  // a/x = produto das razões (a inversa entra virada)
  const razoes = q => q.cols.map(c => c.rel === 'd' ? [c.a, c.b] : [c.b, c.a]);
  function equacao(q) {
    const R = razoes(q);
    return `${fr(fmt(q.alvo.a), 'x')} = ${R.map(([n, d], i) => q.cols[i].rel === 'i' ? `<mark>${fr(fmt(n), fmt(d))}</mark>` : fr(fmt(n), fmt(d))).join(' × ')}`;
  }
  function contaR3(q) {
    const R = razoes(q), N = R.reduce((x, y) => x * y[0], 1), D = R.reduce((x, y) => x * y[1], 1), [n, d] = simp(N, D), p = [], a = q.alvo.a;
    if (R.length > 1) p.push(`Multiplique as frações e simplifique: ${fr(fmt(N), fmt(D))}${n !== N ? ` = ${fr(fmt(n), fmt(d))}` : ''}`);
    else if (n !== N) p.push(`Simplifique para facilitar: ${fr(fmt(N), fmt(D))} = ${fr(fmt(n), fmt(d))}`);
    p.push(`Multiplique em cruz: ${n === 1 ? '' : fmt(n)}x = ${fmt(a)} × ${fmt(d)} = ${n === 1 ? b(fmt(a * d)) : fmt(a * d)}`);
    if (n !== 1) p.push(`Divida: x = ${fmt(a * d)} ÷ ${fmt(n)} = ${b(fmt(q.r))}`);
    return p;
  }
  function sorteiaR3(ctxs, { limite = 1, maxR = 900, mais = false } = {}) {
    if (mais) ctxs = ctxs.filter(c => c.mais);
    for (;;) {
      const ctx = pick(ctxs), num = (de, ate, passo) => de + passo * rnd(0, Math.floor(Math.floor((ate - de) / passo) * limite));
      for (let t = 0; t < 400; t++) {
        const cols = ctx.c.map(([nome, un, rel, de, ate, ps]) => ({ nome, un, rel, a: num(de, ate, ps), b: num(de, ate, ps) }));
        const [nome, un, de, ate, ps] = ctx.alvo, z = num(de, ate, ps);
        const r = cols.reduce((x, c) => c.rel === 'd' ? x * c.b / c.a : x * c.a / c.b, z);
        if (!inteiro(r) || Math.round(r) === z || r < 2 || r < de / 3 || r > Math.min(maxR, ate * 1.6)) continue;
        if (cols.some(c => c.a === c.b) || (mais && cols[0].b <= cols[0].a + 1)) continue;
        const A = cols.map(c => c.a), B = cols.map(c => c.b), q = { cols, alvo: { nome, un, a: z }, r: Math.round(r), n: mais ? B[0] - A[0] : 0 };
        q.texto = mais ? ctx.mais(A, q.n, fmt(z)) : ctx.t(A, B, fmt(z));
        return q;
      }
    }
  }
  function itemR3(q) {
    const din = q.alvo.un === 'reais', um = q.cols.length === 1, c = q.cols[0];
    const errada = um ? (c.rel === 'd' ? q.alvo.a * c.a / c.b : q.alvo.a * c.b / c.a) : q.cols.reduce((x, c) => x * c.b / c.a, q.alvo.a);
    return {
      q3: q, enunciado: prob(q.texto), campos: [{ chave: 'r', rotulo: din ? 'R$' : '', depois: din ? '' : q.alvo.un }], resposta: { r: q.r }, mostrar: din ? rs(q.r) : `${fmt(q.r)} ${q.alvo.un}`, falado: 'do problema', teclado: 'decimal',
      passos: [...(q.n ? [`Cuidado: são <b>mais</b> ${q.n}. O total passa a ser ${c.a} + ${q.n} = ${c.b}`] : []), `Monte a tabela, com x no que a pergunta quer:${tabR3(q)}`,
        ...q.cols.map(c => frase(c, q)), `Monte a proporção, com o x sozinho de um lado${q.cols.some(c => c.rel === 'i') ? '. A razão <mark>inversa</mark> entra virada' : ''}: ${equacao(q)}`, ...contaR3(q)],
      quase: v => {
        if (q.n && igual(v.r, limpa(q.alvo.a * c.a / q.n))) return `Você usou ${q.n}, mas são mais ${q.n}`;
        if (igual(q.r, errada) || !(Math.abs(v.r - errada) <= .01)) return '';
        return um ? (c.rel === 'i' ? 'Você fez como direta, mas é inversa' : 'Você fez como inversa, mas é direta') : 'Você tratou tudo como direta';
      }
    };
  }
  const regra3 = nivel => itemR3(nivel === 3 && Math.random() < .4 ? sorteiaR3(SIMPLES, { mais: true }) : sorteiaR3(SIMPLES, { limite: { 1: .4, 2: .8, 3: 1 }[nivel] }));
  const composta = nivel => itemR3(sorteiaR3(nivel === 3 ? TRES : DUAS, { limite: { 1: .5, 2: 1, 3: 1 }[nivel] }));

  // Montador: a pessoa preenche a tabela, escolhe as setas e só então faz a conta
  const montador = gerar => el => {
    let q, fase, setas, msg, tom, vals;
    const novo = foco => { q = gerar().q3; fase = 0; setas = q.cols.map(() => ''); vals = {}; tom = ''; msg = 'Copie os números do problema para a tabela. No que a pergunta quer descobrir, escreva <b>x</b>.'; desenha(foco); };
    const certo = (l, i) => i === q.cols.length ? (l ? 'x' : q.alvo.a) : q.cols[i][l ? 'b' : 'a'];
    const bate = (l, i) => { const v = (vals[l + '-' + i] || '').trim().toLowerCase(), c = certo(l, i); return c === 'x' ? v === 'x' || v === '?' : igual(ler(v), c); };
    const nomes = () => [...q.cols.map(c => c.nome), q.alvo.nome];
    function desenha(foco, erros = []) {
      const N = q.cols.length + 1;
      const cel = (l, i) => fase ? `<td>${certo(l, i) === 'x' ? '<b>x</b>' : fmt(certo(l, i))}</td>`
        : `<td><input data-c="${l}-${i}" value="${(vals[l + '-' + i] || '').replace(/[&"<]/g, '')}" maxlength="7" autocapitalize="off" autocomplete="off"${erros.includes(l + '-' + i) ? ' class="ruim" aria-invalid="true"' : ''} aria-label="${nomes()[i]}, ${l ? '2ª' : '1ª'} linha"></td>`;
      const linha = l => `<tr>${Array.from({ length: N }, (_, i) => cel(l, i)).join('')}</tr>`;
      el.innerHTML = `<h2>Monte você: tabela e setas</h2><p class="prob3">${q.texto}</p>
        <form class="mont" novalidate><div class="rola"><table class="tr3"><thead><tr>${nomes().map(n => `<th>${n}</th>`).join('')}</tr></thead><tbody>${linha(0)}${linha(1)}
        ${fase ? `<tr class="st3">${q.cols.map((c, i) => `<td class="${setas[i]}">${setas[i] ? setas[i] === 'd' ? '↑' : '↓' : '?'}</td>`).join('')}<td class="d">↑</td></tr>` : ''}</tbody></table></div>
        ${fase === 1 ? q.cols.map((c, i) => `<div class="perg3"><span>Mais ${c.un}${q.cols.length > 1 ? ', com o resto igual' : ''}:</span><div class="chips">${[['d', '↑ mais'], ['i', '↓ menos']].map(([k, t]) => `<button type="button" data-s="${i}-${k}" aria-pressed="${setas[i] === k}">${t} ${q.alvo.un}</button>`).join('')}</div></div>`).join('') : ''}
        ${fase >= 2 ? `<p class="eq3">${equacao(q)}</p>` : ''}
        ${fase === 2 ? `<label class="campo"><span>x =</span><input id="mx" inputmode="decimal" maxlength="12" autocomplete="off" aria-label="valor de x"></label>` : ''}
        <p class="msg3 ${tom}" aria-live="polite">${msg}</p>
        ${fase === 3 ? `<ol class="pp">${contaR3(q).map(p => `<li>${p}</li>`).join('')}</ol>` : ''}
        <div class="acts">${fase < 3 ? `<button type="submit" class="go">${['Conferir tabela', 'Conferir setas', 'Conferir resposta'][fase]}</button><button type="button" class="mostra">Mostrar esta etapa</button>` : ''}<button type="button" class="outro">Outro problema</button></div></form>`;
      el.querySelector('form').onsubmit = e => { e.preventDefault(); confere(); };
      el.querySelector('.outro').onclick = () => novo(true);
      const mo = el.querySelector('.mostra'); if (mo) mo.onclick = () => avanca(true);
      el.querySelectorAll('[data-c]').forEach(x => x.oninput = () => { vals[x.dataset.c] = x.value; });
      el.querySelectorAll('[data-s]').forEach(x => x.onclick = () => { const [i, k] = x.dataset.s.split('-'); setas[i] = k; desenha(`[data-s="${i}-${k}"]`); });
      if (foco) { const f = el.querySelector(foco === true ? '.ruim, [data-c], [data-s], #mx, .outro' : foco); if (f) f.focus({ preventScroll: true }); }
    }
    function avanca(ajuda) {
      tom = ajuda ? '' : 'bom'; const ok = ajuda ? '' : '✓ ';
      if (fase === 0) msg = `${ok}${ajuda ? 'A tabela fica assim.' : 'Tabela certa!'} Agora as setas: a do x aponta para cima. Se a outra grandeza <b>aumentar</b>, o que acontece com ${q.alvo.un}?`;
      if (fase === 1) { setas = q.cols.map(c => c.rel); msg = `${ok}${q.cols.map(c => frase(c, q)).join('. ')}. ${q.cols.some(c => c.rel === 'i') ? 'A razão com seta contrária entra <mark>virada</mark>.' : 'Nenhuma razão precisa virar.'} Agora calcule o x.`; }
      if (fase === 2) msg = `${ok}${ajuda ? 'Resposta' : 'Isso mesmo'}: x = <b>${fmt(q.r)}</b> ${q.alvo.un}. Veja a conta:`;
      fase++; desenha(true);
    }
    function confere() {
      const nao = (t, erros, foco = true) => { msg = t; tom = 'mau'; desenha(foco, erros); };
      if (fase === 0) {
        const er = []; for (const l of [0, 1]) for (let i = 0; i <= q.cols.length; i++) if (!bate(l, i)) er.push(l + '-' + i);
        if (!er.length) return avanca();
        return nao(`Confira ${er.length > 1 ? `os ${er.length} campos marcados` : 'o campo marcado'}. A 1ª linha é a situação que já aconteceu; a 2ª é a da pergunta.${q.n ? ` E atenção: a questão diz “mais ${q.n}”.` : ''}`, er);
      }
      if (fase === 1) {
        if (setas.includes('')) return nao('Falta escolher uma seta.');
        const i = q.cols.findIndex((c, j) => c.rel !== setas[j]);
        if (i < 0) return avanca();
        const c = q.cols[i];
        return nao(`Olhe de novo “${c.nome}”: imagine o dobro de ${c.un}, sem mudar mais nada. Seriam precisos o dobro ou a metade de ${q.alvo.un}?`, [], `[data-s="${i}-d"]`);
      }
      const v = ler(el.querySelector('#mx').value);
      if (igual(v, q.r)) return avanca();
      nao(isNaN(v) ? 'Digite o valor de x.' : `Ainda não é ${fmt(v)}. Multiplique em cruz e depois divida.`);
    }
    novo();
  };

  // ================= PORCENTAGEM =================
  const dec = p => fmt(limpa(p / 100));
  function passosPct(p, V, r, f = fmt) {
    const s = [`${fmt(p)}% quer dizer ${fmt(p)} em cada 100: ${fr(fmt(p), 100)} = ${dec(p)}`, `Multiplique: ${dec(p)} × ${fmt(V)} = ${b(f(r))}`];
    const at = { 50: ['a metade', 2], 25: ['a quarta parte', 4], 20: ['a quinta parte', 5], 10: ['a décima parte', 10], 5: ['a metade de 10%', 20] }[p];
    if (at) s.push(`Atalho: ${p}% é ${at[0]}. ${fmt(V)} ÷ ${at[1]} = ${f(r)} ✓`);
    else if (p % 10 === 0 && p < 100) s.push(`Atalho: 10% de ${fmt(V)} é ${fmt(limpa(V / 10))}. Vezes ${p / 10} = ${f(r)} ✓`);
    return s;
  }
  function porcentagem(nivel, tipo = pick({ 1: ['de', 'de', 'dec'], 2: ['de', 'qual', 'probDe', 'probQual'], 3: ['qual', 'total', 'probTotal', 'probNao', 'pp'] }[nivel])) {
    if (tipo === 'dec') {
      const p = pick([rnd(1, 99), rnd(1, 9), 10 * rnd(1, 9), rnd(101, 180)]), r = limpa(p / 100);
      return {
        enunciado: `${p}% em decimal =`, resposta: { r }, mostrar: fmt(r), falado: `${p} por cento em decimal`,
        passos: [`Porcentagem é uma divisão por 100: ${fr(p, 100)}`, `Dividir por 100 é andar a vírgula duas casas para a esquerda: ${p} → ${b(fmt(r))}`, ...(p < 10 ? [`Cuidado com o zero: ${p}% é ${fmt(r)}, e não ${fmt(p / 10)}, que seria ${p * 10}%`] : [])],
        quase: v => v.r === p / 10 ? 'Faltou uma casa: a vírgula anda duas' : ''
      };
    }
    if (tipo === 'de' || tipo === 'probDe' || tipo === 'probNao') {
      const [p, V] = sorteia(() => [nivel === 1 ? pick([10, 20, 25, 50, 5, 30, 75]) : pick([5 * rnd(1, 19), rnd(2, 98)]), nivel === 1 ? 20 * rnd(1, 30) : 10 * rnd(4, 120)], ([p, V]) => inteiro(p * V / 100)), r = p * V / 100;
      if (tipo === 'de') return { enunciado: `${p}% de ${fmt(V)} =`, resposta: { r }, mostrar: fmt(r), passos: passosPct(p, V, r), falado: `${p} por cento de ${V}` };
      const nao = tipo === 'probNao', [t, q1, q2, un] = pick([
        [`Uma câmara municipal tem ${fmt(V)} servidores, e ${p}% deles trabalham no atendimento ao público.`, 'Quantos trabalham no atendimento?', 'Quantos <b>não</b> trabalham no atendimento?', 'servidores'],
        [`De ${fmt(V)} candidatos inscritos, ${p}% faltaram à prova.`, 'Quantos faltaram?', 'Quantos <b>fizeram</b> a prova?', 'candidatos'],
        [`Um disco de ${fmt(V)} GB está com ${p}% do espaço ocupado.`, 'Quantos GB estão ocupados?', 'Quantos GB estão <b>livres</b>?', 'GB']
      ]), R = nao ? V - r : r;
      return {
        enunciado: prob(`${t} ${nao ? q2 : q1}`), campos: [{ chave: 'r', depois: un }], resposta: { r: R }, mostrar: `${fmt(R)} ${un}`, falado: 'do problema',
        passos: nao ? [`A pergunta quer o <b>resto</b>. O total é 100%: 100% − ${p}% = ${100 - p}%`, ...passosPct(100 - p, V, R)] : passosPct(p, V, r),
        quase: v => nao && v.r !== R && igual(v.r, r) ? 'Você achou a outra parte; releia a pergunta' : ''
      };
    }
    if (tipo === 'qual' || tipo === 'probQual') {
      const [V, p] = sorteia(() => [nivel === 2 ? pick([20, 25, 40, 50, 60, 80, 120, 150, 200, 300, 400]) : pick([16, 32, 40, 48, 64, 80, 120, 160, 240, 250, 320, 400]), nivel === 2 ? 5 * rnd(1, 19) : 2.5 * rnd(1, 39)], ([V, p]) => inteiro(V * p / 100) && V * p >= 200), A = Math.round(V * p / 100);
      const t = tipo === 'qual' ? `${A} é quantos por cento de ${V}?` : pick([`Em uma prova de ${V} questões, Paula acertou ${A}. Qual foi a porcentagem de acertos?`, `De ${V} chamados abertos no suporte, ${A} já foram resolvidos. Que porcentagem foi resolvida?`, `Em um lote de ${V} teclados, ${A} vieram com defeito. Qual é a porcentagem com defeito?`]);
      return {
        enunciado: prob(t), campos: [{ chave: 'r', depois: '%' }], resposta: { r: p }, mostrar: `${fmt(p)}%`, falado: 'porcentagem',
        passos: [`Parte em cima, total embaixo: ${fr(A, V)}`, `Divida: ${A} ÷ ${V} = ${fmt(limpa(A / V))}`, `Multiplique por 100 para virar porcentagem: ${b(fmt(p) + '%')}`],
        quase: v => igual(v.r, limpa(A / V)) ? 'Falta multiplicar por 100' : ''
      };
    }
    if (tipo === 'pp') {
      const [p, q] = sorteia(() => [5 * rnd(2, 18), 5 * rnd(2, 18)], ([p, q]) => inteiro(p * q / 10)), r = p * q / 100;
      return {
        enunciado: prob(`Em uma empresa, ${q}% dos funcionários são da área de TI. Desses, ${p}% trabalham de casa. Que porcentagem de <b>todos</b> os funcionários é de TI e trabalha de casa?`),
        campos: [{ chave: 'r', depois: '%' }], resposta: { r }, mostrar: `${fmt(r)}%`, falado: 'porcentagem',
        passos: [`É uma porcentagem de outra: ${p}% <b>de</b> ${q}%. O “de” vira multiplicação`, `${dec(p)} × ${dec(q)} = ${fmt(limpa(r / 100))}`, `Em porcentagem: ${b(fmt(r) + '%')}`, `Confira com 100 funcionários: ${q} são de TI, e ${p}% de ${q} = ${fmt(r)} ✓`]
      };
    }
    // acha o todo a partir da parte
    const [p, T] = sorteia(() => [5 * rnd(1, 19), 10 * rnd(4, 150)], ([p, T]) => inteiro(p * T / 100) && p !== 50), A = p * T / 100;
    const t = tipo === 'total' ? `${p}% de um número é ${fmt(A)}. Qual é o número?` : pick([`Já foram digitalizados ${fmt(A)} processos, o que representa ${p}% do total. Quantos processos existem ao todo?`, `Em uma cidade, ${fmt(A)} alunos usam o transporte escolar, ou seja, ${p}% dos alunos. Quantos alunos há ao todo?`]);
    return {
      enunciado: prob(t), resposta: { r: T }, mostrar: fmt(T), falado: 'valor total',
      passos: [`${fmt(A)} é a <b>parte</b>, e a pergunta quer o total, que é 100%`, `${dec(p)} × total = ${fmt(A)}. O ${dec(p)} está multiplicando, então passa dividindo: total = ${fmt(A)} ÷ ${dec(p)} = ${b(fmt(T))}`, `Outro jeito: ache 1% e multiplique por 100. ${fmt(A)} ÷ ${p} = ${fmt(limpa(A / p))}; vezes 100 = ${fmt(T)} ✓`],
      quase: v => igual(v.r, limpa(p * A / 100)) ? `Você calculou ${p}% da parte, mas ela já é os ${p}%` : ''
    };
  }

  // ----- aula de porcentagem: conta comentada, desenhos e recurso interativo -----
  const conta = l => `<ol class="pas">${l.map(([e, p]) => `<li><span class="expr">${e}</span><span class="por">${p}</span></li>`).join('')}</ol>`;
  const cem = p => `<div class="cem" role="img" aria-label="100 quadradinhos, ${p} pintados">${'<i class="on"></i>'.repeat(p)}${'<i></i>'.repeat(100 - p)}</div>`;
  const barra = (n, v, fala) => `<div class="dez" role="img" aria-label="${fala}">${Array.from({ length: 10 }, (_, i) => `<i${i < n ? ' class="on"' : ''}>${v}</i>`).join('')}</div>`;
  function mudaPct(el) {
    let n = 3, V = 40;
    const desenha = foco => {
      const p = n * 10, A = n * V / 10, d = n === 10 ? '1' : `0,${n}0`;
      el.innerHTML = `<h2>Mude a porcentagem e veja</h2><p>Cada quadro é um grupo com 10% da turma. Troque os valores e compare as três contas.</p>
        <div class="chips" role="group" aria-label="Tamanho da turma">${[40, 80, 200].map(x => `<button type="button" data-k="v${x}" aria-pressed="${x === V}">${x} alunos</button>`).join('')}</div>
        <div class="acts mov"><button type="button" data-k="menos"${n === 1 ? ' disabled' : ''}>− 10%</button><button type="button" data-k="mais"${n === 10 ? ' disabled' : ''}>+ 10%</button></div>
        ${barra(n, V / 10, `${n} de 10 grupos pintados`)}
        <div class="msg3" role="status"><b>${p}% de ${V} alunos = ${A} alunos</b><br>Falta a parte: ${d} × ${V} = <b>${A}</b><br>Falta a porcentagem: ${A} ÷ ${V} = ${d} = <b>${p}%</b><br>Falta o total: ${A} ÷ ${d} = <b>${V}</b></div>`;
      el.querySelectorAll('[data-k]').forEach(x => x.onclick = () => {
        const k = x.dataset.k;
        if (k === 'mais') n++; else if (k === 'menos') n--; else V = +k.slice(1);
        desenha(k);
      });
      if (foco) (el.querySelector(`[data-k="${foco}"]:not([disabled])`) || el.querySelector('.mov button:not([disabled])')).focus({ preventScroll: true });
    };
    desenha();
  }

  // ================= AUMENTOS E DESCONTOS =================
  const COISAS = ['Um monitor', 'Uma impressora', 'Uma cadeira de escritório', 'Um roteador', 'Um curso on-line', 'Uma mochila'];
  const fator = (p, sobe) => limpa(1 + (sobe ? p : -p) / 100);
  const passoFator = (p, sobe) => `${sobe ? `Aumento de ${fmt(p)}%: fica 100% + ${fmt(p)}% = ${fmt(100 + p)}%` : `Desconto de ${fmt(p)}%: fica 100% − ${fmt(p)}% = ${fmt(100 - p)}%`}. Fator: ${b(fmt(fator(p, sobe)))}`;
  function variacao(nivel, tipo = pick({ 1: ['final'], 2: ['final', 'taxa', 'taxa'], 3: ['taxa', 'antes', 'antes'] }[nivel])) {
    const sobe = Math.random() < .5, c = pick(COISAS), ps = nivel === 1 ? [5, 10, 20, 25, 30, 50] : [4, 5, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40, 60];
    const [p, V] = sorteia(() => [pick(ps), nivel === 1 ? 20 * rnd(2, 40) : 5 * rnd(8, 240)], ([p, V]) => tipo === 'final' && nivel > 1 ? inteiro(V * p / 10) : inteiro(V * p / 100));
    const F = limpa(V * fator(p, sobe)), dif = limpa(V * p / 100);
    if (tipo === 'final') return {
      enunciado: prob(`${c} custa ${rs(V)}. ${sobe ? `O preço vai subir ${p}%. Qual será o novo preço?` : `À vista, há desconto de ${p}%. Qual é o preço à vista?`}`), campos: [{ chave: 'r', rotulo: 'R$' }], resposta: { r: F }, mostrar: rs(F), falado: 'preço final em reais',
      passos: [passoFator(p, sobe), `Multiplique pelo fator: ${fmt(V)} × ${fmt(fator(p, sobe))} = ${b(rs(F))}`, `Confira pelo outro caminho: ${p}% de ${fmt(V)} = ${rs(dif)}, e ${rs(V)} ${sobe ? '+' : '−'} ${rs(dif)} = ${rs(F)} ✓`],
      quase: v => v.r !== F && igual(v.r, dif) ? `Esse é só o valor do ${sobe ? 'aumento' : 'desconto'}` : ''
    };
    if (tipo === 'taxa') return {
      enunciado: prob(`${c} passou de ${rs(V)} para ${rs(F)}. Qual foi a porcentagem de ${sobe ? 'aumento' : 'desconto'}?`), campos: [{ chave: 'r', depois: '%' }], resposta: { r: p }, mostrar: `${p}%`, falado: 'porcentagem da variação',
      passos: [`Quanto mudou: ${sobe ? `${fmt(F)} − ${fmt(V)}` : `${fmt(V)} − ${fmt(F)}`} = ${fmt(dif)}`, `Compare com o valor <b>de antes</b>: ${fr(fmt(dif), fmt(V))} = ${dec(p)}`, `Em porcentagem: ${b(p + '%')}`],
      quase: v => Math.abs(v.r - dif / F * 100) < .06 ? 'Você comparou com o preço novo; use o de antes' : igual(v.r, sobe ? 100 + p : 100 - p) && v.r !== p ? 'Falta comparar com 100%' : ''
    };
    return {
      enunciado: prob(`Depois de um ${sobe ? 'aumento' : 'desconto'} de ${p}%, ${c.toLowerCase()} passou a custar ${rs(F)}. Quanto custava antes?`), campos: [{ chave: 'r', rotulo: 'R$' }], resposta: { r: V }, mostrar: rs(V), falado: 'preço anterior em reais',
      passos: [passoFator(p, sobe), `Preço antigo × ${fmt(fator(p, sobe))} = ${fmt(F)}`, `Para voltar, <b>divida</b> pelo fator: ${fmt(F)} ÷ ${fmt(fator(p, sobe))} = ${b(rs(V))}`, `Pegadinha: ${sobe ? 'tirar' : 'somar'} ${p}% de ${fmt(F)} daria ${rs(Math.round(F * fator(p, !sobe) * 100) / 100)}, que está errado. Os ${p}% foram calculados sobre o preço antigo`],
      quase: v => Math.abs(v.r - F * fator(p, !sobe)) < .011 ? `Você calculou os ${p}% sobre o preço novo` : ''
    };
  }

  // ================= VARIAÇÕES SUCESSIVAS =================
  const SENT = [{ v: 1, t: 'Aumento' }, { v: 2, t: 'Desconto' }];
  function sucessivos(nivel, tipo = pick({ 1: ['valor'], 2: ['taxa', 'taxa', 'valor'], 3: ['taxa3', 'taxa', 'volta', 'antes'] }[nivel])) {
    if (tipo === 'volta') { // aumento p -> desconto que devolve o preço, e o contrário
      const [p, r] = pick([[25, 20], [100, 50], [60, 37.5]]), sobe = p === 100 || p === 60 || Math.random() < .5, [x, y] = sobe ? [p, r] : [r, p];
      const f = fator(x, sobe), g = limpa(100 * f);
      return {
        enunciado: prob(`O preço de um produto ${sobe ? 'subiu' : 'caiu'} ${fmt(x)}%. Que porcentagem de ${sobe ? 'desconto' : 'aumento'} faz o preço voltar ao valor de antes?`), campos: [{ chave: 'r', depois: '%' }], resposta: { r: y }, mostrar: `${fmt(y)}%`, falado: 'porcentagem para voltar ao preço',
        passos: [`Escolha um preço fácil: ${rs(100)}. Depois ${sobe ? 'do aumento' : 'do desconto'}, fica ${rs(g)}`, `Para voltar a R$ 100, precisa ${sobe ? 'cair' : 'subir'} ${rs(x)}. Mas agora a comparação é com ${fmt(g)}: ${fr(fmt(x), fmt(g))} = ${fmt(limpa(x / g))}`, `Resposta: ${b(fmt(y) + '%')}`],
        quase: v => igual(v.r, x) ? 'Não é a mesma porcentagem: a base mudou' : ''
      };
    }
    const n = tipo === 'taxa3' ? 3 : 2, ps = nivel === 1 ? [10, 20, 50] : [5, 10, 15, 20, 25, 30, 40, 50];
    const [P, S] = sorteia(() => [Array.from({ length: n }, () => pick(ps)), Array.from({ length: n }, () => Math.random() < .5)], ([P, S]) => { const f = P.reduce((x, p, i) => x * fator(p, S[i]), 1); return !igual(limpa(f), 1) && centavos(limpa(f * 10)); });
    const fs = P.map((p, i) => fator(p, S[i])), f = limpa(fs.reduce((x, y) => x * y, 1)), nome = i => `${S[i] ? 'aumento' : 'desconto'} de ${P[i]}%`;
    const seq = P.map((_, i) => nome(i)), hist = n === 2 && S[0] === S[1] ? `dois ${S[0] ? 'aumentos' : 'descontos'} seguidos, de ${P[0]}% e ${P[1]}%` : `${seq.slice(0, -1).join(', ')} e, depois, ${seq[n - 1]}`;
    const fatores = [...P.map((p, i) => passoFator(p, S[i])), `Multiplique os fatores: ${fs.map(fmt).join(' × ')} = ${b(fmt(f))}`];
    if (tipo === 'valor' || tipo === 'antes') {
      const V = sorteia(() => (nivel === 1 ? 100 : 20) * rnd(1, nivel === 1 ? 8 : 60), V => inteiro(limpa(V * f * (tipo === 'valor' ? 10 : 1)))), F = limpa(V * f), c = pick(COISAS), somado = limpa(1 + soma(P.map((p, i) => S[i] ? p : -p)) / 100);
      if (tipo === 'valor') {
        let v = V; const passo = P.map((p, i) => { const a = v; v = limpa(v * fs[i]); return `${rs(a)} → ${rs(v)}`; });
        return {
          enunciado: prob(`${c} de ${rs(V)} teve ${hist}. Qual é o preço final?`), campos: [{ chave: 'r', rotulo: 'R$' }], resposta: { r: F }, mostrar: rs(F), falado: 'preço final em reais',
          passos: [...fatores, `Preço final: ${fmt(V)} × ${fmt(f)} = ${b(rs(F))}`, `Uma de cada vez: ${passo.join('; ')} ✓`],
          quase: v => igual(v.r, limpa(V * somado)) ? 'Você juntou as porcentagens; a 2ª é sobre o novo preço' : ''
        };
      }
      return {
        enunciado: prob(`Após ${hist}, ${c.toLowerCase()} passou a custar ${rs(F)}. Quanto custava no começo?`), campos: [{ chave: 'r', rotulo: 'R$' }], resposta: { r: V }, mostrar: rs(V), falado: 'preço inicial em reais',
        passos: [...fatores, `Preço do começo × ${fmt(f)} = ${fmt(F)}. Divida: ${fmt(F)} ÷ ${fmt(f)} = ${b(rs(V))}`]
      };
    }
    const r = limpa(Math.abs(f - 1) * 100), sobe = f > 1, bruto = Math.abs(soma(P.map((p, i) => S[i] ? p : -p)));
    return {
      enunciado: prob(`Um produto teve ${hist}. Isso equivale a uma única variação de quanto?`), campos: [{ chave: 'q', opcoes: SENT, falado: 'aumento ou desconto' }, { chave: 'r', depois: '%' }], resposta: { q: sobe ? 1 : 2, r }, mostrar: `${sobe ? 'aumento' : 'desconto'} de ${fmt(r)}%`, falado: 'da variação única',
      passos: [...fatores, sobe ? `${fmt(f)} é ${fmt(limpa(f * 100))}%, ou seja, passou de 100%: ${b(`aumento de ${fmt(r)}%`)}` : `${fmt(f)} é ${fmt(limpa(f * 100))}%. Para 100% faltam ${fmt(r)}%: ${b(`desconto de ${fmt(r)}%`)}`],
      quase: v => v.r === bruto && bruto !== r ? 'Você juntou as porcentagens; multiplique os fatores' : igual(v.r, r) ? 'O número está certo, mas o sentido não' : ''
    };
  }

  // ================= TEXTOS DO MODO APRENDER =================
  const exemploR3 = { cols: [{ nome: 'Pintores', un: 'pintores', rel: 'i', a: 4, b: 6 }], alvo: { nome: 'Dias', un: 'dias', a: 9 }, r: 6 };
  const TOPICOS = [
    {
      id: 'razao', nome: 'Razão', gerar: n => razao(n), n: 8, dica: 'Quando a resposta for uma razão, simplifique.',
      texto: `${abre(`Uma <b>razão</b> é uma pergunta: <b>para cada tantos de um, quantos há do outro?</b>`, `Um estacionamento tem 10 carros e 15 motos. Junte em grupos iguais, com carros em azul e motos em laranja:`, pontos([[2, 3], [2, 3], [2, 3], [2, 3], [2, 3]], '5 grupos, cada um com 2 carros e 3 motos'), `${fr(10, 15)} = ${fr(2, 3)}`, `Para cada 2 carros, há 3 motos. A razão é essa comparação, feita por divisão.`)}
      <h3>O que observar</h3>
      <ul><li><b>A ordem importa:</b> o que vem primeiro na pergunta fica em cima. De motos para carros, seria ${fr(3, 2)}.</li>
      <li><b>Velocidade média</b> é a razão entre distância e tempo: 180 km em 2 h dão 90 km/h.</li>
      <li><b>Escala</b> é a razão entre o desenho e o real, na mesma unidade. Em 1 : 200, cada 1 cm do desenho vale 200 cm, que são 2 m.</li></ul>
      <div class="regra">Pegadinha comum: comparar com o <b>total</b>. A razão entre carros e o total de veículos é ${fr(10, 25)} = ${fr(2, 5)}, e não ${fr(2, 3)}.</div>`
    },
    {
      id: 'proporcao', nome: 'Proporção', gerar: n => proporcao(n), n: 8,
      texto: `${abre(`Uma <b>proporção</b> é uma pergunta: <b>se um número aumenta, quanto o outro precisa aumentar para manter a mesma relação?</b>`, `Uma receita usa 2 ovos para 3 pessoas. Para 12 pessoas, quantos ovos são? Repita a receita até chegar a 12 (ovos em azul, pessoas em laranja):`, pontos([[2, 3], [2, 3], [2, 3], [2, 3]], '4 grupos, cada um com 2 ovos e 3 pessoas'), `${fr(2, 3)} = ${fr(8, 12)}`, `São 8 ovos. As duas razões são iguais, e essa igualdade é a proporção.`)}
      <h3>A multiplicação em cruz</h3>
      <p>Em uma proporção, a <b>multiplicação em cruz</b> dá o mesmo resultado: 2 × 12 = 3 × 8 = 24.</p>
      <p>É ela que acha o número que falta:</p>
      ${conta([[`${fr(5, 8)} = ${fr('x', 24)}`, 'a proporção'], ['8 × x = 5 × 24', 'multipliquei em cruz'], ['8x = 120', 'fiz a conta'], ['x = 120 ÷ 8', 'o 8 está multiplicando: passa dividindo'], [b('x = 15'), 'o número que faltava']])}
      <h3>Quando a questão dá a soma</h3>
      <p>Pense em partes. Dois números estão na razão ${fr(2, 3)} e somam 40: são 2 + 3 = 5 partes, e cada uma vale 40 ÷ 5 = 8. Os números são 2 × 8 = 16 e 3 × 8 = 24.</p>
      <div class="regra">Se a questão der a <b>diferença</b>, subtraia as partes em vez de somar: 3 − 2 = 1 parte.</div>`
    },
    {
      id: 'grandezas', nome: 'Direta ou inversa?', gerar: grandezas, n: 8, dica: 'Pergunte sempre: se uma dobrar, o que acontece com a outra?',
      texto: `${abre(`Grandeza é algo que se mede, como tempo, preço ou distância. A pergunta é: <b>se uma dobra, o que acontece com a outra?</b>`, `2 litros de suco custam R$ 12. E 4 litros?`, blocos([['2 litros', 'R$ 12'], ['4 litros', 'R$ 24']], '→', '2 litros por 12 reais, 4 litros por 24 reais'), `dobrou → dobrou`, `As duas dobraram: a relação é <b>direta</b>.`)}
      <p>Agora, 2 pedreiros fazem um muro em 12 dias. E 4 pedreiros, no mesmo ritmo?</p>
      ${blocos([['2 pedreiros', '12 dias'], ['4 pedreiros', '6 dias']], '→', '2 pedreiros em 12 dias, 4 pedreiros em 6 dias')}
      <p class="eq3">dobrou → caiu pela metade</p>
      <p>Com mais gente, menos dias: a relação é <b>inversa</b>.</p>
      <h3>As duas, lado a lado</h3>
      <table><tr><th></th><th>se uma dobra…</th><th>não muda</th></tr><tr><td>Direta ↑↑</td><td>a outra dobra</td><td>a divisão</td></tr><tr><td>Inversa ↑↓</td><td>a outra cai pela metade</td><td>a multiplicação</td></tr></table>
      <p><b>Direta:</b> no suco, a divisão dá sempre o mesmo: 12 ÷ 2 = 24 ÷ 4 = 6.</p>
      <p><b>Inversa:</b> no muro, a multiplicação dá sempre o mesmo: 2 × 12 = 4 × 6 = 24.</p>
      <div class="regra">“Aumentam juntas” <b>não basta</b> para ser direta. O lado e a área do quadrado crescem juntos, mas o dobro do lado dá 4 vezes a área.</div>`
    },
    {
      id: 'divprop', nome: 'Divisão proporcional', gerar: n => divprop(n), n: 5, dica: 'Digite quanto cada pessoa recebe.',
      texto: `${abre(`<b>Divisão proporcional</b> é uma pergunta: <b>como repartir quando cada um tem direito a uma quantidade diferente?</b>`, `Ana trabalhou 2 horas e Bia, 3 horas. Juntas, receberam R$ 500. Quanto cabe a cada uma? São 5 horas, então divida em 5 partes (as de Ana estão pintadas):`, faixa(2, 5, '100', '5 partes de 100 reais: 2 de Ana e 3 de Bia'), `200 + 300 = 500`, `Ana recebe R$ 200 e Bia, R$ 300. Os números 2 e 3 são os <b>pesos</b>.`)}
      <h3>Direta: peso maior, parte maior</h3>
      ${conta([['2 + 3 = 5', 'somei os pesos: são 5 partes'], ['500 ÷ 5 = 100', 'cada parte vale R$ 100'], ['2 × 100 = <b>200</b>', 'Ana, que tem 2 partes'], ['3 × 100 = <b>300</b>', 'Bia, que tem 3 partes']])}
      <h3>Inversa: número maior, parte menor</h3>
      <p>É o caso de repartir um prêmio conforme as faltas: quem tem o número maior recebe menos. Troque cada número pelo inverso: 2 e 3 viram ${fr(1, 2)} e ${fr(1, 3)}, ou seja, ${fr(3, 6)} e ${fr(2, 6)}. Os pesos são <b>3 e 2</b>. Daí em diante, é igual à direta.</p>
      <h3>Mista</h3>
      <p>O que é direto vai em cima e o que é inverso vai embaixo. Com 4 anos de serviço e 3 faltas, o peso é ${fr(4, 3)}.</p>
      <div class="regra">Confira sempre: a soma das partes tem que dar o valor total.</div>`
    },
    {
      id: 'regra3', nome: 'Regra de três simples', gerar: regra3, n: 6, extra: montador(() => regra3(2)),
      texto: `${abre(`A <b>regra de três</b> é uma pergunta: <b>conheço três números; qual é o quarto?</b>`, `4 pintores pintam um prédio em 9 dias. No mesmo ritmo, em quantos dias 6 pintores fazem o serviço?`, blocos([['4 pintores', '9 dias'], ['6 pintores', 'x dias']], '→', '4 pintores em 9 dias, 6 pintores em x dias'), `6 × x = 4 × 9`, `Com mais pintores, o serviço acaba antes. Então o x tem que ser <b>menor que 9</b>. Veja como chegar nessa conta:`)}
      <h3>Passo a passo</h3>
      <ol><li><b>Monte a tabela</b>, com x no que a pergunta quer.</li><li><b>Decida a relação.</b> Mais pintores, menos dias: inversa. Setas contrárias.</li><li><b>Monte a proporção.</b> Se for direta, copie como está. Se for inversa, <b>vire</b> a outra razão.</li><li><b>Multiplique em cruz.</b></li></ol>
      ${tabR3(exemploR3, true)}
      <p>${equacao(exemploR3)}, então 6x = 9 × 4 = 36 e x = <b>6 dias</b>.</p>
      <div class="regra">Antes de marcar, veja se faz sentido: com mais pintores, a resposta tinha que ser <b>menor</b> que 9. Se desse 13,5, seria sinal de que faltou virar.</div>`
    },
    {
      id: 'composta', nome: 'Regra de três composta', gerar: composta, n: 4, extra: montador(() => composta(pick([2, 2, 3]))),
      texto: `${abre(`Na <b>regra de três composta</b>, a pergunta é a mesma, mas <b>mais de uma coisa muda ao mesmo tempo</b>.`, `3 impressoras imprimem 600 páginas em 10 minutos. Em quantos minutos 5 impressoras iguais imprimem 1.500 páginas?`, blocos([['10 min', '3 impressoras, 600 páginas'], ['x min', '5 impressoras, 1.500 páginas']], '→', '3 impressoras, 600 páginas, 10 minutos; 5 impressoras, 1500 páginas, x minutos'), `10 min → x min`, `Mudaram as impressoras e as páginas. O segredo é comparar <b>uma de cada vez com o x</b>, imaginando que a outra não mudou.`)}
      <h3>Passo a passo</h3>
      ${tabR3({ cols: [{ nome: 'Impressoras', rel: 'i', a: 3, b: 5 }, { nome: 'Páginas', rel: 'd', a: 600, b: 1500 }], alvo: { nome: 'Minutos', a: 10 } }, true)}
      <ul><li>Mais impressoras, menos minutos: inversa. Essa razão vira: ${fr(5, 3)}.</li><li>Mais páginas, mais minutos: direta. Fica como está: ${fr(600, '1.500')} = ${fr(2, 5)}.</li></ul>
      <p>${fr(10, 'x')} = ${fr(5, 3)} × ${fr(2, 5)} = ${fr(2, 3)}, então 2x = 30 e x = <b>15 minutos</b>.</p>
      <div class="regra">Não compare as grandezas entre si, como impressoras com páginas. A comparação é sempre com a coluna do <b>x</b>.</div>`
    },
    {
      id: 'porcentagem', nome: 'Porcentagem', gerar: n => porcentagem(n), extra: mudaPct,
      // os três primeiros exemplos seguem a ordem da aula
      exemplo: k => k < 3 ? porcentagem(k ? 2 : 1, ['de', 'qual', 'total'][k]) : porcentagem(2),
      texto: `<div class="aula">${abre(`<b>Porcentagem</b> é uma pergunta: <b>de cada 100, quantos?</b>`, `Uma turma tem 40 alunos, e 30% deles vão de ônibus. Quantos são? Divida a turma em 10 grupos iguais. Cada grupo tem 4 alunos e vale 10% da turma:`, faixa(3, 10, '4', '10 grupos de 4 alunos; 3 grupos pintados são 30%, ou 12 alunos'), `30% de 40 = 12`, `São 3 grupos de 4: <b>12 alunos</b>.`)}
      <h3>O que é 30%?</h3>
      <p><b>Por cento</b> quer dizer <b>em cada 100</b>. Então 30% são 30 em cada 100. Veja 100 quadradinhos, com 30 pintados:</p>
      ${cem(30)}
      <p>O <b>100%</b> é tudo: os 100 quadradinhos. <b>50%</b> é a metade deles.</p>

      <h3>Como escrever 30% para fazer conta</h3>
      <p>O sinal % é um jeito curto de dizer “dividido por 100”. Para dividir por 100, ande a vírgula duas casas para a esquerda:</p>
      <table><tr><th>porcentagem</th><th>divisão</th><th>decimal</th></tr><tr><td>30%</td><td>30 ÷ 100</td><td>0,30</td></tr><tr><td>5%</td><td>5 ÷ 100</td><td>0,05</td></tr><tr><td>100%</td><td>100 ÷ 100</td><td>1</td></tr></table>
      <p>O zero no fim não muda o valor: 0,30 é o mesmo que 0,3. Já o zero depois da vírgula muda: 5% é <b>0,05</b>. Se você escrever 0,5, estará usando 50%.</p>

      <h3>Os três números da história</h3>
      <ul><li>o <b>total</b>: 40 alunos, a turma inteira (100%);</li><li>a <b>porcentagem</b>: 30%;</li><li>a <b>parte</b>: 12 alunos, os que vão de ônibus.</li></ul>
      <p>As questões costumam dar dois desses números e pedir o terceiro. Por isso são três tipos de pergunta.</p>

      <h3>1. Falta a parte</h3>
      <p>“A turma tem 40 alunos e 30% vão de ônibus. Quantos vão de ônibus?”</p>
      ${conta([['30% de 40', 'o que a pergunta quer'], ['0,30 × 40', 'escrevi 30% em decimal; o “de” vira vezes'], [b('12 alunos'), 'são os 3 grupos pintados: 4 + 4 + 4']])}

      <h3>2. Falta a porcentagem</h3>
      <p>“De 40 alunos, 12 vão de ônibus. Qual é a porcentagem?”</p>
      ${conta([['12 ÷ 40', 'a parte dividida pelo total'], ['0,30', 'o resultado sai em decimal'], ['0,30 × 100', 'para voltar à porcentagem, multiplique por 100'], [b('30%'), '12 alunos são 30% da turma']])}
      <p>Quem vem depois de “de” costuma ser o total: 12 <b>de 40</b>. É por ele que você divide.</p>

      <h3>3. Falta o total</h3>
      <p>“12 alunos vão de ônibus, e eles são 30% da turma. Quantos alunos a turma tem?”</p>
      ${conta([['0,30 × total = 12', 'é a conta do tipo 1, mas sem saber o total'], ['total = 12 ÷ 0,30', 'o 0,30 está multiplicando, então passa dividindo'], [b('40 alunos'), 'a turma inteira']])}
      <p>Também dá para pensar pelos grupos: 30% são 12 alunos, então 10% são 4 (12 ÷ 3). A turma inteira são 10 grupos: 10 × 4 = 40.</p>
      <p>Para dividir por 0,30, ande a vírgula duas casas nos dois números: 12 ÷ 0,30 é o mesmo que 1.200 ÷ 30 = 40.</p>

      <h3>Como saber qual é o tipo</h3>
      <p>Procure o que a questão <b>não</b> informou:</p>
      <table><tr><th>falta</th><th>conta</th><th>na turma</th></tr><tr><td>a parte</td><td>porcentagem × total</td><td>0,30 × 40 = 12</td></tr><tr><td>a porcentagem</td><td>parte ÷ total</td><td>12 ÷ 40 = 0,30</td></tr><tr><td>o total</td><td>parte ÷ porcentagem</td><td>12 ÷ 0,30 = 40</td></tr></table>
      <p>Nessas contas, a porcentagem entra sempre em decimal.</p>

      <h3>De cabeça, a partir dos 10%</h3>
      <p>Para achar 10%, basta dividir por 10. Com esse valor você monta os outros. Quanto é 35% de 200?</p>
      ${conta([['10% de 200 = 20', '200 ÷ 10'], ['30% de 200 = 60', '30% são três vezes 10%: 3 × 20'], ['5% de 200 = 10', '5% é a metade de 10%: 20 ÷ 2'], [b('35% de 200 = 70'), 'juntei 30% e 5%: 60 + 10']])}

      <h3>Quando a pergunta quer o resto</h3>
      <p>“30% dos 40 alunos vão de ônibus. Quantos <b>não</b> vão?” O total é 100%, então o resto é 100% − 30% = <b>70%</b>. Agora é o tipo 1: 0,70 × 40 = <b>28 alunos</b>.</p>

      <h3>Porcentagem de outra porcentagem</h3>
      <p>“Em uma empresa, 50% dos funcionários são mulheres. Dessas mulheres, 20% são chefes. As mulheres chefes são quantos por cento da empresa?”</p>
      <p>Imagine que a empresa tem 100 funcionários:</p>
      ${conta([['50% de 100 = 50', 'são 50 mulheres'], ['20% de 50 = 10', 'os 20% são só das mulheres, não da empresa toda'], [b('10 em 100 = 10%'), 'as mulheres chefes são 10% da empresa']])}
      <p>O caminho direto é multiplicar as duas: 0,20 × 0,50 = 0,10 = 10%. Não some 20% com 50%, porque cada porcentagem foi tirada de um total diferente.</p>

      <div class="regra"><b>Em resumo:</b> descubra quem é o total, quem é a parte e o que falta. Para achar a parte, multiplique. Para achar a porcentagem, divida a parte pelo total. Para achar o total, divida a parte pela porcentagem em decimal.</div></div>`
    },
    {
      id: 'variacao', nome: 'Aumentos e descontos', gerar: n => variacao(n), n: 8,
      texto: `${abre(`Aumento e desconto são uma pergunta: <b>depois da mudança, quantos por cento do preço eu pago?</b>`, `Uma mochila de R$ 150 está com 20% de desconto. Quanto você paga? Divida o preço em 10 partes de 10%. O desconto tira 2 delas:`, faixa(8, 10, '15', '10 partes de 15 reais, 8 pintadas'), `150 × 0,80 = 120`, `De 100% saíram 20%, e ficaram <b>80%</b>. Você paga 80% de R$ 150, que são R$ 120.`)}
      <h3>O fator</h3>
      <p>O 0,80 da conta se chama <b>fator</b>: é a porcentagem que você paga, em decimal. No desconto, tire de 100%. No aumento, some a 100%:</p>
      <table><tr><th>variação</th><th>você paga</th><th>fator</th></tr><tr><td>− 20%</td><td>100% − 20% = 80%</td><td>0,80</td></tr><tr><td>+ 20%</td><td>100% + 20% = 120%</td><td>1,20</td></tr><tr><td>+ 5%</td><td>100% + 5% = 105%</td><td>1,05</td></tr></table>
      <h3>1. Falta o preço novo</h3>
      <p>“A mochila custava R$ 150 e teve 20% de desconto. Quanto custa agora?”</p>
      ${conta([['100% − 20% = 80%', 'a porcentagem que se paga'], ['150 × 0,80', 'preço antigo vezes o fator'], [b('R$ 120'), 'o preço novo']])}
      <h3>2. Falta o preço antigo</h3>
      <p>“Com 20% de desconto, a mochila sai por R$ 120. Quanto custava antes?”</p>
      ${conta([['antigo × 0,80 = 120', 'é a mesma conta, sem saber o antigo'], ['antigo = 120 ÷ 0,80', 'o 0,80 está multiplicando: passa dividindo'], [b('R$ 150'), 'o preço antes do desconto']])}
      <h3>3. Falta a porcentagem</h3>
      <p>“A mochila passou de R$ 150 para R$ 120. Qual foi o desconto?”</p>
      ${conta([['150 − 120 = 30', 'quanto mudou, em reais'], ['30 ÷ 150 = 0,20', 'divida pelo preço de <b>antes</b>'], [b('20%'), 'o desconto em porcentagem']])}
      <div class="regra"><b>Cuidado na volta:</b> para voltar de R$ 120 a R$ 150, não basta aumentar 20%. Vinte por cento de 120 são 24, e daria só R$ 144. A porcentagem agora é tirada de outro valor.</div>`
    },
    {
      id: 'sucessivos', nome: 'Variações sucessivas', gerar: n => sucessivos(n), n: 6, dica: 'Não some as porcentagens: multiplique os fatores.',
      texto: `${abre(`São mudanças de preço <b>uma depois da outra</b>. A pergunta é: <b>no fim, quanto mudou ao todo?</b>`, `Um tênis de R$ 100 teve 20% de desconto. Depois, mais 10% sobre o preço já baixado. Quanto custa agora?`, blocos([['R$ 100', 'no começo'], ['R$ 80', 'depois dos 20%'], ['R$ 72', 'depois dos 10%']], '→', 'De 100 para 80 e de 80 para 72 reais'), `100 × 0,80 × 0,90 = 72`, `De R$ 100 para R$ 72, o desconto total foi de <b>28%</b>, e não de 30%.`)}
      <h3>Por que não são 30%?</h3>
      <p>Porque o segundo desconto não é tirado dos R$ 100. Ele é tirado dos R$ 80 que sobraram: 10% de 80 são R$ 8, e não R$ 10.</p>
      <h3>O caminho direto: multiplique os fatores</h3>
      <p>Dá para achar o total mesmo sem saber o preço:</p>
      ${conta([['0,80 e 0,90', 'os fatores: 100% − 20% e 100% − 10%'], ['0,80 × 0,90 = 0,72', 'multipliquei os dois'], ['72%', 'a parte do preço que se paga'], [b('100% − 72% = 28%'), 'o desconto total']])}
      <p>Com aumentos é igual, usando fatores maiores que 1. Dois aumentos de 10%: 1,10 × 1,10 = 1,21, ou seja, 21% ao todo.</p>
      <div class="regra">Subir 10% e depois cair 10% <b>não</b> volta ao começo: 1,10 × 0,90 = 0,99. O preço fica 1% menor.</div>`
    }
  ];

  // ================= FONTES (nomes no rodapé da aula; endereços no README) =================
  // assunto sem fonte não entra aqui e fica sem rodapé
  const FONTES = {
    razao: ['Portal da OBMEP (IMPA): Razões e Proporções', 'Proporções e Conceitos Relacionados'],
    proporcao: ['Portal da OBMEP (IMPA): Proporções e Conceitos Relacionados'],
    grandezas: ['Portal da OBMEP (IMPA): Regra de Três Simples e Composta', 'Clubes de Matemática da OBMEP: Grandezas proporcionais'],
    divprop: ['Portal da OBMEP (IMPA): Proporção e Conceitos Relacionados (exercícios)', 'Números Diretamente e Inversamente Proporcionais', 'Secretaria de Educação do Pará: Caderno do Estudante (3º ano do Ensino Médio)'],
    regra3: ['Portal da OBMEP (IMPA): Regra de Três Simples e Composta'],
    composta: ['Portal da OBMEP (IMPA): Regra de Três Simples e Composta'],
    porcentagem: ['Portal da OBMEP (IMPA): Frações como Porcentagem', 'Porcentagem', 'Introdução à Porcentagem'],
    variacao: ['Portal da OBMEP (IMPA): Frações como Porcentagem', 'Introdução à Porcentagem'],
    sucessivos: ['Portal da OBMEP (IMPA): Frações como Porcentagem']
  };
  TOPICOS.forEach(t => { if (FONTES[t.id]) t.fontes = FONTES[t.id]; });

  return { TOPICOS, itemR3, razao, proporcao, divprop, porcentagem, variacao, sucessivos };
})();
if (typeof module !== 'undefined') module.exports = Mod3;
