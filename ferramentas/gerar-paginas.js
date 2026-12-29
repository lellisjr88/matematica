/* Gera as páginas de aula, o js/enderecos.js e o sitemap.xml desta matéria.
   Rode na raiz do repositório, sempre que criar ou mudar uma aula, ou aumentar o ?v= :
     node ferramentas/gerar-paginas.js
   As pastas de aula são geradas: não edite à mão. O texto vem de js/moduloN.js.
   Um endereço já publicado nunca muda, mesmo que o nome da aula mude (o Google e os links guardados dependem dele). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.join(__dirname, '..'), le = f => fs.readFileSync(path.join(raiz, f), 'utf8'), grava = (f, t) => { fs.mkdirSync(path.dirname(path.join(raiz, f)), { recursive: true }); fs.writeFileSync(path.join(raiz, f), t); };
const PASTA = 'matematica', MATERIA = 'ELNY Matemática', BASE = '/' + PASTA + '/', SITE = 'https://elnyeducacao.com.br';
// nomes de endereço melhores que o nome curto da aula
const ESPECIAIS = {
  situacoes: 'problemas-de-mmc-e-mdc', grandezas: 'grandezas-diretas-e-inversas', propriedades: 'propriedades-das-potencias', opradicais: 'operacoes-com-radicais', girard: 'soma-e-produto-das-raizes', segundo: 'equacao-do-2-grau', equacao1: 'equacao-do-1-grau', inequacao: 'inequacao-do-1-grau', variacao: 'aumentos-e-descontos-porcentagem', valor: 'valor-numerico-expressao-algebrica'
};

// ---------- lê as aulas ----------
const roda = (arqs, fim) => { const c = vm.createContext({ console, window: {}, document: { addEventListener() {} } }); vm.runInContext(arqs.map(le).join('\n;\n') + '\n;globalThis.SAIDA = ' + fim, c); return c.SAIDA; };
const scripts = html => [...html.matchAll(/<script src="(js\/[^?"]+)/g)].map(x => x[1]).filter(x => !/enderecos|app\.js/.test(x));
const paginas = fs.readdirSync(raiz).filter(f => /^modulo\d+\.html$/.test(f)).sort((a, b) => a.match(/\d+/)[0] - b.match(/\d+/)[0]);
const NUMERAR = false, EXTRAS = paginas;
const modulos = paginas.map(f => { const modelo = le(f), n = f.match(/\d+/)[0]; return { nome: modelo.match(/<h1>.*? · (.*?)<\/h1>/)[1], topicos: roda(scripts(modelo), `Mod${n}.TOPICOS`), modelo }; });
// o texto da aula já vai escrito na página; ao abrir, o script do módulo assume e acrescenta os recursos interativos
const corpo = (h, m, lista, texto) => { h = troca(h, '<div class="chips" id="topicos"></div>', `<div class="chips" id="topicos">${lista}</div>`);
  h = troca(h, '<div class="nivel" id="nivel-box">', '<div class="nivel" id="nivel-box" hidden>');
  h = troca(h, 'data-modo="aprender" aria-selected="false"', 'data-modo="aprender" aria-selected="true"'); h = troca(h, 'data-modo="praticar" aria-selected="true"', 'data-modo="praticar" aria-selected="false"');
  return troca(h, /(<section class="card texto[^"]*" id="texto") hidden><\/section>/, h.match(/<section class="card texto[^"]*" id="texto"/)[0] + `>${texto}</section>`); };

// ---------- endereços ----------
const antigos = fs.existsSync(path.join(raiz, 'js/enderecos.js')) ? roda(['js/enderecos.js'], 'ENDERECOS') : {};
const simples = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const END = {};
modulos.forEach(m => m.topicos.forEach(t => {
  const e = antigos[t.id] || ESPECIAIS[t.id] || simples(t.nome);
  if (Object.values(END).includes(e) || ['js', 'css', 'ferramentas'].includes(e)) throw new Error('Endereço repetido: ' + e);
  END[t.id] = e;
}));
grava('js/enderecos.js', `// Gerado por ferramentas/gerar-paginas.js. Um endereço publicado não muda mais.\n'use strict';\nconst ENDERECOS = {\n${Object.entries(END).map(([k, v]) => `  ${k}: '${v}'`).join(',\n')}\n};\n`);

// ---------- páginas ----------
const esc = s => s.replace(/&(?!\w+;|#\d+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function resumo(t) { // começo da aula, sem títulos, tabelas nem figuras
  const x = t.texto.replace(/<(h3|table|svg|figure|ol|ul)\b[\s\S]*?<\/\1>/g, ' ').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const ini = `${t.nome}, passo a passo e grátis. `, sobra = 158 - ini.length;
  return ini + (x.length <= sobra ? x : x.slice(0, sobra).replace(/[\s,;:.(“"]*\s\S*$/, '') + '…');
}
const troca = (h, a, b) => { if (!(a instanceof RegExp ? a.test(h) : h.includes(a))) throw new Error('Não achei no modelo: ' + a); return h.replace(a, () => b); };
const fontes = t => t.fontes && t.fontes.length ? `<p class="fontes"><b>Fontes oficiais:</b> ${t.fontes.join('; ')}.</p>` : '';
const feitas = new Set(Object.values(END));
modulos.forEach(m => m.topicos.forEach(t => {
  const titulo = esc(`${t.nome} | ${m.nome} | ${MATERIA}`), desc = esc(resumo(t)), url = SITE + BASE + END[t.id] + '/';
  let h = m.modelo;
  h = troca(h, /<title>.*?<\/title>/, `<title>${titulo}</title>`);
  h = h.replace(/<meta name="claude:search".*\n/, '');
  h = troca(h, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${desc}">`);
  h = troca(h, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  h = troca(h, /(<meta property="og:title" content=")[^"]*">/, `<meta property="og:title" content="${titulo}">`);
  h = troca(h, /(<meta property="og:description" content=")[^"]*">/, `<meta property="og:description" content="${desc}">`);
  h = troca(h, /(<meta property="og:url" content=")[^"]*">/, `<meta property="og:url" content="${url}">`);
  h = h.replace(/(href|src)="(css|js)\//g, `$1="${BASE}$2/`);
  const lista = m.topicos.map((x, i) => `<a href="${BASE}${END[x.id]}/"${x === t ? ' aria-current="page"' : ''}>${NUMERAR ? i + 1 + '. ' : ''}${x.nome}</a>`).join('');
  const texto = `<h2>${t.nome}</h2>${t.texto}${fontes(t)}`;
  h = corpo(h, m, lista, texto);
  grava(END[t.id] + '/index.html', troca(h, '<head>', '<head>\n<!-- Página gerada por ferramentas/gerar-paginas.js: não edite aqui -->'));
}));

// ---------- mapa do site ----------
const urls = ['', ...EXTRAS, ...[...feitas].map(e => e + '/')];
grava('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${BASE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${feitas.size} aulas geradas em ${BASE}`);
