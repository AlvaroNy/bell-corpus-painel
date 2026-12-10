// ─────────────────────────────────────────────────────────────
// CONFIGURAÇÃO
// ─────────────────────────────────────────────────────────────

// Cole aqui a URL do Google Sheets publicado como CSV.
// Como publicar: Arquivo → Compartilhar → Publicar na web → CSV
// Deixe vazio ('') para usar os dados embutidos abaixo.
const SHEETS_URL = '';

// Fórmula do preço de venda ideal (calculado sobre o preço da DÚZIA).
// Exemplos:
//   preco_dz => preco_dz * 1.5          (50% de margem sobre custo)
//   preco_dz => preco_dz + 20           (markup fixo de R$20)
//   preco_dz => preco_dz / 0.65         (margem de 35% sobre venda)
// Deixe null até definir.
const FORMULA_VENDA_IDEAL = null;

// ─────────────────────────────────────────────────────────────
// DADOS EMBUTIDOS — Tabela Bell Corpus Abr/2026
// ─────────────────────────────────────────────────────────────
const DADOS = [
  // Bababell
  { nome: 'Sabonete Íntimo Bababell (Tutti-Frutti, Uva e Melancia) 200ml',              preco_dz: 36.20, cat: 'Bababell' },
  { nome: 'Sabonete Íntimo (Aroeira, Barbatimão, Morango, Menta, Ice-Black, Bell-Man) 200ml', preco_dz: 36.20, cat: 'Bababell' },
  { nome: 'Hidratante Corporal Bababell T.Frutti / Pistache / Pitaya / Tangerina 200g', preco_dz: 59.30, cat: 'Bababell' },
  { nome: 'Shampoo Bababell 380ml',                                                      preco_dz: 47.90, cat: 'Bababell' },
  { nome: 'Condicionador Bababell 380ml',                                                preco_dz: 47.90, cat: 'Bababell' },
  { nome: 'Máscara Bababell 500ml',                                                      preco_dz: 47.90, cat: 'Bababell' },
  { nome: 'Mousse Micelar Bababell T.Frutti e Rosa Mosqueta 150ml',                     preco_dz: 126.50, cat: 'Bababell' },
  { nome: 'Gel / Creme Aromatizante Morango e Menta 250g',                              preco_dz: 85.80, cat: 'Bababell' },
  { nome: 'Gelatina Bababell T.Frutti e I Love Cachos 500g',                            preco_dz: 103.40, cat: 'Bababell' },
  { nome: 'Óleo Reparador Bababell T.Frutti 60ml',                                      preco_dz: 88.00, cat: 'Bababell' },

  // Fruit Bell
  { nome: 'Água Micelar com Ácido Hialurônico 200ml',                                   preco_dz: 52.30,  cat: 'Fruit Bell' },
  { nome: 'Body Splash Fruit Bell 200ml (Ameixa, Arabian, Dubay, Passione, Vanilla Dreams)', preco_dz: 102.90, cat: 'Fruit Bell' },
  { nome: 'Body Splash Gliter Fruit Bell 200ml (Secrets Night / Secret Summer)',         preco_dz: 118.70, cat: 'Fruit Bell' },
  { nome: 'Esfoliante Fruit Bell 300ml (Ameixa, Melancia, T.Frutti, Tangerina)',        preco_dz: 79.20,  cat: 'Fruit Bell' },
  { nome: 'Hidratante Fruit Bell 200ml (Ameixa, Melancia, T.Frutti, Tangerina)',        preco_dz: 63.80,  cat: 'Fruit Bell' },
  { nome: 'Sabonete Líquido Corpo e Rosto Fruit Bell 200ml',                            preco_dz: 63.80,  cat: 'Fruit Bell' },
  { nome: 'Sabonete Líquido 500ml (Alfazema / Aroeira / Erva Doce)',                    preco_dz: 64.90,  cat: 'Fruit Bell' },

  // Géis & Pomadas
  { nome: 'Gel (Preto, Branco, Black, Azul, Copaíba, 17E, 27E) 200–240g',              preco_dz: 36.20, cat: 'Géis & Pomadas' },
  { nome: 'Gel 30 Ervas 300g',                                                           preco_dz: 72.10, cat: 'Géis & Pomadas' },
  { nome: 'Gel Alecrim Super Refrescante 100g',                                          preco_dz: 64.90, cat: 'Géis & Pomadas' },
  { nome: 'Natgel Bisnaga 150g / Pomada Super Premium Bisnaga 150g',                    preco_dz: 71.50, cat: 'Géis & Pomadas' },
  { nome: 'Gel Redutor de Medidas 200g',                                                 preco_dz: 67.70, cat: 'Géis & Pomadas' },
  { nome: 'Pomada Canela de Velho 150g Bisnaga / Pomada Fortbell 150g Bisnaga',         preco_dz: 46.20, cat: 'Géis & Pomadas' },
  { nome: 'Gel Canela de Velho 250g Pote',                                               preco_dz: 47.30, cat: 'Géis & Pomadas' },
  { nome: 'Natgel Spray 120ml / Gel 30 Ervas Spray 120ml',                              preco_dz: 69.30, cat: 'Géis & Pomadas' },

  // Corpo & Saúde
  { nome: 'Castanha da Índia 250g — Creme para as Pernas',                              preco_dz: 42.40, cat: 'Corpo & Saúde' },
  { nome: 'Cartilagem de Tubarão 240g',                                                  preco_dz: 39.00, cat: 'Corpo & Saúde' },
  { nome: 'Esfoliante Hidratapé 200g',                                                   preco_dz: 69.90, cat: 'Corpo & Saúde' },
  { nome: 'Hidratante Corporal (Amêndoas, Aveia e Mel, Elastina, Frutas Vermelhas, Rosa Mosqueta, Talco, Vit.E) 200g', preco_dz: 59.30, cat: 'Corpo & Saúde' },
  { nome: 'Sebo de Carneiro Bisnaga 200g / Pote 240g',                                  preco_dz: 48.40, cat: 'Corpo & Saúde' },
  { nome: 'Gotinha Milagrosa — Loção Hidratante para Pés 30ml',                         preco_dz: 35.80, cat: 'Corpo & Saúde' },
  { nome: 'Bell Creme',                                                                   preco_dz: 39.60, cat: 'Corpo & Saúde' },
  { nome: 'Creme de Ureia',                                                               preco_dz: 63.80, cat: 'Corpo & Saúde' },

  // Cabelos
  { nome: 'Shampoo 380ml — Demais Fragrâncias',                                          preco_dz: 47.90, cat: 'Cabelos' },
  { nome: 'Condicionador 380ml — Demais Fragrâncias',                                   preco_dz: 47.90, cat: 'Cabelos' },
  { nome: 'Máscara 500ml — Demais Fragrâncias',                                          preco_dz: 47.90, cat: 'Cabelos' },
  { nome: 'Shampoo / Condicionador Bell Man Anticaspa',                                  preco_dz: 47.90, cat: 'Cabelos' },
  { nome: 'Leave-In Finalizador 200ml — Todas as Fragrâncias',                          preco_dz: 63.80, cat: 'Cabelos' },
  { nome: 'Leite Siliconizado Sem Enxague 400g',                                         preco_dz: 57.80, cat: 'Cabelos' },
  { nome: 'Kit Piolho c/ Pente Fino (Shampoo + Condicionador + Pente)',                 preco_dz: 150.00, cat: 'Cabelos' },
  { nome: 'Spray Cachos Perfeitos / Liso Imediato',                                      preco_dz: 110.00, cat: 'Cabelos' },
  { nome: 'Óleo de Mamona Spray 60ml',                                                   preco_dz: 69.30, cat: 'Cabelos' },
  { nome: 'Óleo Reparador Argan, Coco e Rícino 60ml',                                   preco_dz: 90.80, cat: 'Cabelos' },
  { nome: 'Óleo de Menta 10ml (caixa com 3 dúzias)',                                    preco_dz: 35.20, cat: 'Cabelos' },
  { nome: 'Shampoo / Condicionador 1 Litro — Liso e Bomba',                             preco_dz: 180.00, cat: 'Cabelos' },
  { nome: 'Máscara 1kg — Liso e Bomba',                                                  preco_dz: 180.00, cat: 'Cabelos' },
  { nome: 'Spray Finalizador (Cavalo Preto / Banho Brilhante / Liso / Penteia Cabelo)', preco_dz: 75.00, cat: 'Cabelos' },
];

// ─────────────────────────────────────────────────────────────
// UTILITÁRIOS
// ─────────────────────────────────────────────────────────────
const R$ = v => 'R$ ' + v.toFixed(2).replace('.', ',');

function parseCsv(csv) {
  const linhas = csv.trim().split('\n');
  const headers = linhas[0].split(',').map(h => h.trim().replace(/"/g, '').toLowerCase());
  return linhas.slice(1)
    .map(linha => {
      const cols = linha.split(',').map(c => c.trim().replace(/"/g, ''));
      const obj = {};
      headers.forEach((h, i) => obj[h] = cols[i] ?? '');
      return {
        nome:     obj.nome || '',
        preco_dz: parseFloat(obj.preco_dz) || 0,
        cat:      obj.categoria || 'Geral',
        foto:     obj.foto || '',
        ativo:    (obj.ativo || 'sim').toLowerCase() !== 'nao',
      };
    })
    .filter(p => p.nome && p.ativo && p.preco_dz > 0);
}

// ─────────────────────────────────────────────────────────────
// ESTADO
// ─────────────────────────────────────────────────────────────
let todos = [];
let catAtiva = 'todas';
let termoBusca = '';

// ─────────────────────────────────────────────────────────────
// RENDER — CATEGORIAS
// ─────────────────────────────────────────────────────────────
function renderCategorias() {
  const cats = ['todas', ...new Set(todos.map(p => p.cat))];
  const el = document.getElementById('categorias');
  el.innerHTML = cats.map(c => `
    <button class="cat-btn${c === catAtiva ? ' active' : ''}" data-cat="${c}">
      ${c === 'todas' ? 'Todas' : c}
    </button>`).join('');
  el.querySelectorAll('.cat-btn').forEach(btn =>
    btn.addEventListener('click', () => {
      catAtiva = btn.dataset.cat;
      renderCategorias();
      renderGrid();
    })
  );
}

// ─────────────────────────────────────────────────────────────
// RENDER — CARDS
// ─────────────────────────────────────────────────────────────
function cardHtml(p) {
  const dz   = p.preco_dz;
  const seis = dz / 2;
  const tres = dz / 4;
  const um   = dz / 12;

  let venda = null;
  if (FORMULA_VENDA_IDEAL) {
    try { venda = FORMULA_VENDA_IDEAL(dz); } catch {}
  }

  const foto = p.foto
    ? `<img src="${p.foto}" alt="${p.nome}" loading="lazy">`
    : `<span class="foto-placeholder">📦</span>`;

  return `
    <div class="card">
      <div class="card-topo">
        <div class="foto-wrap">${foto}</div>
        <div class="card-info">
          <div class="card-nome">${p.nome}</div>
          <span class="card-cat">${p.cat}</span>
        </div>
      </div>

      <div class="card-custos">
        <div class="bloco-titulo">Custo de compra</div>
        <div class="preco-linha dz">
          <span class="preco-label">Dúzia (12 un)</span>
          <span class="preco-valor">${R$(dz)}</span>
        </div>
        <div class="preco-linha">
          <span class="preco-label">6 unidades</span>
          <span class="preco-valor">${R$(seis)}</span>
        </div>
        <div class="preco-linha">
          <span class="preco-label">3 unidades</span>
          <span class="preco-valor">${R$(tres)}</span>
        </div>
        <div class="preco-linha">
          <span class="preco-label">1 unidade</span>
          <span class="preco-valor">${R$(um)}</span>
        </div>
      </div>

      <div class="card-venda">
        <div class="venda-label">
          Venda ideal
          <small>por dúzia</small>
        </div>
        ${venda !== null
          ? `<span class="venda-valor">${R$(venda)}</span>`
          : `<span class="venda-valor pendente">a definir</span>`}
      </div>
    </div>`;
}

function renderGrid() {
  const grid   = document.getElementById('grid');
  const vazio  = document.getElementById('vazio');
  const contagem = document.getElementById('contagem');
  const termo  = termoBusca.toLowerCase();

  const filtrados = todos.filter(p =>
    (catAtiva === 'todas' || p.cat === catAtiva) &&
    (!termo || p.nome.toLowerCase().includes(termo) || p.cat.toLowerCase().includes(termo))
  );

  if (!filtrados.length) {
    grid.innerHTML = '';
    vazio.classList.remove('hidden');
    contagem.textContent = '';
    return;
  }

  vazio.classList.add('hidden');
  contagem.textContent = `${filtrados.length} produto${filtrados.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtrados.map(cardHtml).join('');
}

// ─────────────────────────────────────────────────────────────
// BUSCA
// ─────────────────────────────────────────────────────────────
function initBusca() {
  const input = document.getElementById('busca');
  const clearBtn = document.getElementById('clear-busca');

  input.addEventListener('input', () => {
    termoBusca = input.value;
    clearBtn.classList.toggle('hidden', !termoBusca);
    renderGrid();
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    termoBusca = '';
    clearBtn.classList.add('hidden');
    input.focus();
    renderGrid();
  });
}

// ─────────────────────────────────────────────────────────────
// CATÁLOGO — DADOS
// ─────────────────────────────────────────────────────────────
const CATALOGO = [
  {codigo:"323", nome:"Kit Hidratação",                    tag:"3 peças",              desc:"Shampoo Hidratante + Máscara Hidratante + Defrizante. Leite Siliconado.",                                         cat:"hidratacao", vista:54.99, prazo:58.50},
  {codigo:"322", nome:"Kit Hidratação com Escova",         tag:"3 peças + escova",     desc:"Kit Hidratação completo acompanhado de escova capilar.",                                                           cat:"hidratacao", vista:64.39, prazo:68.50},
  {codigo:"305", nome:"Kit Liso Perfeito",                 tag:"3 peças · 1 litro",    desc:"Máscara Hidratante + Shampoo Reparador + Defrizante. 12 benefícios.",                                             cat:"liso",       vista:54.99, prazo:58.50},
  {codigo:"320", nome:"Kit Liso Perfeito com Escova",      tag:"3 peças + escova",     desc:"Kit Liso Perfeito completo acompanhado de escova capilar.",                                                        cat:"liso",       vista:64.39, prazo:68.50},
  {codigo:"315", nome:"Kit Liso Perfeito c/ Body Splash",  tag:"3 peças + body splash",desc:"Kit Liso Perfeito com Body Splash incluso.",                                                                       cat:"liso",       vista:62.50, prazo:66.49},
  {codigo:"307", nome:"Kit Cachos Perfeitos",              tag:"3 peças · 1 litro",    desc:"Shampoo + Máscara + Ativador de Cachos. 10 benefícios.",                                                          cat:"cachos",     vista:54.99, prazo:58.50},
  {codigo:"312", nome:"Kit Nutrição",                      tag:"3 peças · 1 litro",    desc:"Shampoo Fortalecedor + Máscara Fortalecedora + Defrizante. Pantenol, pró-vitaminas B5, queratina, arginina.",    cat:"nutricao",   vista:54.99, prazo:58.50},
  {codigo:"298", nome:"Kit 3 Máscaras Cronograma 2kg",     tag:"3 potes · 2kg cada",   desc:"Pós Química + Restauração dos Fios + Nutrição Capilar.",                                                          cat:"nutricao",   vista:98.60, prazo:104.98},
  {codigo:"83",  nome:"Moxil Turbo · Blend Pro A e B5",    tag:"tônico capilar",       desc:"Estimulante do crescimento de barba, cabelo e bigode.",                                                            cat:"crescimento",vista:46.90, prazo:49.90},
  {codigo:"13",  nome:"Kit Óleo Argan",                    tag:"12 unidades · 60ml",   desc:"Argan Oil Repair — Reparador de Pontas.",                                                                          cat:"tratamento", vista:89.29, prazo:94.99},
  {codigo:"281", nome:"Kit Paradox Prime",                 tag:"4 peças",              desc:"Hair Nutrition System. Shampoo + Máscara + Defrizante + Spray. Rejuvenescimento capilar.",                        cat:"tratamento", vista:58.99, prazo:62.75},
  {codigo:"290", nome:"Kit Cronograma Capilar 4 Passos",   tag:"4 × 500ml",            desc:"Shampoo + Reconstrução + Hidratação + Nutrição Capilar.",                                                          cat:"nutricao",   vista:46.95, prazo:49.95},
  {codigo:"292", nome:"Kit Perfume Corporal c/6",          tag:"6 unidades · 100ml",   desc:"Paradox · Smooth Million · Smell Scandal · Urban Silver · Sweet Girl.",                                           cat:"perfume",    vista:101.46,prazo:107.94},
  {codigo:"284", nome:"Monovin Pro A e B5 · 4 Passos",     tag:"4 peças",              desc:"Máscara Hidratante + Shampoo Nutritivo + Leave-in + Moxil Turbo. Vitaminas A e B5.",                             cat:"tratamento", vista:62.50, prazo:66.49},
  {codigo:"79",  nome:"Monovin Pro A e B5 · 3 Passos",     tag:"3 peças",              desc:"Máscara Hidratante + Shampoo Nutritivo + Moxil Turbo. Vitaminas A e B5.",                                        cat:"tratamento", vista:44.98, prazo:47.85},
  {codigo:"265", nome:"Perfume Capilar · Kit 10un",        tag:"10 unidades · 5 fragrâncias",desc:"Cabelos cheirosos, leves e marcantes. 5 fragrâncias diferentes.",                                           cat:"perfume",    vista:79.90, prazo:85.00},
  {codigo:"269", nome:"Sebo de Carneiro c/ Ureia · Kit 6", tag:"6 unidades · 250ml",   desc:"Creme para pés, mãos e cotovelos. Previne aspereza e ressecamento.",                                             cat:"outros",     vista:46.90, prazo:49.90},
  {codigo:"257", nome:"Banho de Colágeno",                 tag:"3 peças",              desc:"Shampoo Reparador + SOS Reconstrutor Instantâneo + Máscara Reconstrutora. Resultado desde a 1ª lavagem.",        cat:"tratamento", vista:51.98, prazo:55.30},
  {codigo:"260", nome:"Kit Pistache",                      tag:"3 peças · 1 litro",    desc:"Máscara Reconstrutora + Shampoo Reparador + Tônico. Reduz queda, fortalece e garante brilho.",                  cat:"tratamento", vista:44.98, prazo:47.85},
  {codigo:"264", nome:"Sweet Life · Linha Completa",       tag:"3 peças",              desc:"Reparação pós colorações, progressivas e processos químicos. Cabelos com frizz e opacos.",                        cat:"tratamento", vista:58.99, prazo:62.75},
  {codigo:"262", nome:"Lumière Blond Matizador",           tag:"3 peças · 500ml",      desc:"Matiza os tons loiro e elimina o alaranjado. Pós-química.",                                                       cat:"tratamento", vista:34.68, prazo:36.90},
  {codigo:"231", nome:"Bio Therapy Cauter",                tag:"3 peças",              desc:"Máscara + Spray Keratin + Shampoo Purificante. Repara, devolve brilho e protege do calor.",                      cat:"tratamento", vista:51.98, prazo:55.30},
  {codigo:"244", nome:"Kit Body Splash · 6 unidades",      tag:"6 un · 3 fragrâncias", desc:"Smell Scandal + Smooth Million + Sweet Girl. 200ml cada.",                                                        cat:"perfume",    vista:104.90,prazo:111.60},
  {codigo:"105", nome:"Cresce Mais · Kit 1 Litro",         tag:"3 peças · 1 litro",    desc:"Máscara Hidratante + Shampoo Nutritivo + Tônico Capilar. Blend Vit A e B5.",                                    cat:"crescimento",vista:44.98, prazo:47.85},
  {codigo:"KIT4",nome:"Cresce Mais · Kit 500ml",           tag:"3 peças · 500ml",      desc:"Shampoo Nutritivo + Máscara Hidratante + Tônico Capilar. 500ml.",                                               cat:"crescimento",vista:29.99, prazo:31.90},
  {codigo:"107", nome:"Cresce Mais Cachos · 1 Litro",      tag:"3 peças · linha vegana",desc:"Máscara + Shampoo Linha Vegana + Ativador. Cachos definidos e modelados.",                                      cat:"cachos",     vista:44.98, prazo:47.85},
  {codigo:"02",  nome:"Cresce Mais Cachos · 500ml",        tag:"2 peças · linha vegana",desc:"Shampoo + Ativador Linha Vegana. 500ml.",                                                                        cat:"cachos",     vista:29.99, prazo:31.90},
  {codigo:"113", nome:"Kit Tônico Cresce Mais · 6un",      tag:"6 unidades · 100ml",   desc:"Tônico Capilar A, B5 e D-Pantenol. Estimula crescimento intenso de fios, barba e bigode.",                      cat:"crescimento",vista:46.90, prazo:49.90},
  {codigo:"3",   nome:"Kit Banana e Mel",                  tag:"2 peças · 1 litro",    desc:"Máscara de Hidratação + Shampoo Hidratante. Hidratação profunda, nutrição intensa.",                             cat:"hidratacao", vista:33.82, prazo:35.98},
  {codigo:"11",  nome:"Kit Fruit Therapy Coco",            tag:"2 peças · 1 litro",    desc:"Máscara + Shampoo Umectante. Óleo de coco, manteiga de karité e aminoácidos.",                                  cat:"hidratacao", vista:33.82, prazo:35.98},
  {codigo:"16",  nome:"Kit Fruit Therapy Abacate",         tag:"2 peças · 1 litro",    desc:"Máscara + Shampoo Hidratante. Nutrição intensa, elimina frizz, extrato de abacate.",                            cat:"hidratacao", vista:33.82, prazo:35.98},
  {codigo:"27",  nome:"Kit Babosa · 2 Passos",             tag:"2 peças · 1 litro",    desc:"Máscara + Shampoo Restauração Profunda. Ideal para cabelos danificados e quebradiços.",                          cat:"hidratacao", vista:33.82, prazo:35.98},
  {codigo:"237", nome:"Kit Babosa · 3 Passos",             tag:"3 peças",              desc:"Máscara + Shampoo + Finalizador. Efeito restaurador e hidratante.",                                               cat:"hidratacao", vista:44.98, prazo:47.85},
  {codigo:"26",  nome:"Kit Bamboo",                        tag:"2 peças · 1 litro",    desc:"Shampoo Nutritivo + Máscara Reconstrutora. Silicone e extrato de bambu.",                                        cat:"hidratacao", vista:33.82, prazo:35.98},
  {codigo:"206", nome:"Kit Uso Obrigatório",               tag:"3 peças · 1 litro",    desc:"Shampoo Nutrition + Máscara Restore + Magic Repair Finish. Nutrição intensa e proteção térmica.",               cat:"tratamento", vista:44.98, prazo:47.85},
  {codigo:"117", nome:"Plástica dos Fios",                 tag:"3 peças",              desc:"Shampoo + Máscara SOS + Óleo Bifásico. Redução de volume, realinhamento capilar.",                               cat:"liso",       vista:47.93, prazo:50.99},
  {codigo:"119", nome:"Desmaia Cabelo",                    tag:"3 peças",              desc:"Máscara Reconstrutora + Shampoo Reconstrutora + Defrizante. Controla frizz, proteção térmica.",                  cat:"tratamento", vista:47.93, prazo:50.99},
  {codigo:"151", nome:"Banho de Verniz",                   tag:"3 peças",              desc:"Shampoo + Máscara Brilho Intenso + Finish Touch. Óleo de Goji Berry, ação antioxidante.",                       cat:"tratamento", vista:47.93, prazo:50.99},
  {codigo:"142", nome:"Kit Baba de Quiabo",                tag:"3 peças",              desc:"Máscara + Shampoo + Finalizador Bifásico. Hidratação intensa, brilho e maciez.",                                 cat:"tratamento", vista:47.93, prazo:50.99},
  {codigo:"10",  nome:"Kit Botox Mais Liso",               tag:"2 peças · 1 litro",    desc:"Botox Shampoo + Botox Reestruturador. 0% formol. Efeito liso duradouro.",                                        cat:"liso",       vista:53.49, prazo:56.90},
  {codigo:"6",   nome:"Kit Progressiva Evolux Peônia",     tag:"2 peças · 1 litro",    desc:"Shampoo Nutritivo + Amino Reestruturador. Sem formol, reduz volume com brilho.",                                 cat:"liso",       vista:58.75, prazo:62.50},
];

// ─────────────────────────────────────────────────────────────
// CATÁLOGO — ESTADO E RENDER
// ─────────────────────────────────────────────────────────────
let catFiltro = 'todos';
let catBusca  = '';

function cardCatHtml(p) {
  return `
    <div class="card-cat">
      <div class="card-cat-header">
        <div class="card-cat-codigo">Cód. ${p.codigo}</div>
        <div class="card-cat-nome">${p.nome}</div>
        <span class="card-cat-tag">${p.tag}</span>
      </div>
      <div class="card-cat-body">
        <div class="card-cat-desc">${p.desc}</div>
        <div class="card-cat-precos">
          <div class="preco-bloco">
            <div class="preco-bloco-label">À vista</div>
            <div class="preco-bloco-val">${R$(p.vista)}</div>
          </div>
          <div class="preco-bloco prazo">
            <div class="preco-bloco-label">A prazo</div>
            <div class="preco-bloco-val">${R$(p.prazo)}</div>
          </div>
        </div>
      </div>
    </div>`;
}

function renderCatalogo() {
  const grid    = document.getElementById('grid-cat');
  const vazio   = document.getElementById('vazio-cat');
  const contagem = document.getElementById('contagem-cat');
  const termo   = catBusca.toLowerCase();

  const filtrados = CATALOGO.filter(p =>
    (catFiltro === 'todos' || p.cat === catFiltro) &&
    (!termo || p.nome.toLowerCase().includes(termo) ||
               p.desc.toLowerCase().includes(termo) ||
               p.codigo.toLowerCase().includes(termo))
  );

  if (!filtrados.length) {
    grid.innerHTML = '';
    vazio.classList.remove('hidden');
    contagem.textContent = '';
    return;
  }
  vazio.classList.add('hidden');
  contagem.textContent = `${filtrados.length} produto${filtrados.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtrados.map(cardCatHtml).join('');
}

function initCatalogo() {
  // Filtros
  document.getElementById('filtros-cat').querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('filtros-cat').querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      catFiltro = btn.dataset.cat;
      renderCatalogo();
    });
  });

  // Busca
  const input    = document.getElementById('busca-cat');
  const clearBtn = document.getElementById('clear-busca-cat');
  input.addEventListener('input', () => {
    catBusca = input.value;
    clearBtn.classList.toggle('hidden', !catBusca);
    renderCatalogo();
  });
  clearBtn.addEventListener('click', () => {
    input.value = '';
    catBusca = '';
    clearBtn.classList.add('hidden');
    input.focus();
    renderCatalogo();
  });
}

// ─────────────────────────────────────────────────────────────
// DEPILE PLUS — DADOS
// ─────────────────────────────────────────────────────────────
const DEPILE = [
  // Cera 600g (cx/24)
  { ref:'-',   nome:'Kit Cera 600g',         cat:'cera600', catNome:'Cera 600g',  preco:12.51 },
  { ref:'8',   nome:'Mel 600g',            cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'7',   nome:'Camomila 600g',        cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'9',   nome:'Algas Marinhas 600g',  cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'11',  nome:'Hortelã 600g',         cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'10',  nome:'Extra Menta 600g',     cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'21',  nome:'Maracujá 600g',        cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'22',  nome:'Argan 600g',           cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'24',  nome:'Cravo 600g',           cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'992', nome:'Rosa Mosqueta 600g',   cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'991', nome:'Diamante Negro 600g',  cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'993', nome:'Power Men 600g',       cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'42',  nome:'Chocolate 600g',       cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  { ref:'23',  nome:'Canela 600g',          cat:'cera600', catNome:'Cera 600g',  preco:7.65 },
  // Cera 290g (cx/24)
  { ref:'1',   nome:'Mel 290g',             cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'2',   nome:'Camomila 290g',        cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'5',   nome:'Algas Marinhas 290g',  cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'3',   nome:'Hortelã 290g',         cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'-',   nome:'Rosa Mosqueta 290g',   cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'4',   nome:'Extra Menta 290g',     cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'6',   nome:'Canela 290g',          cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'25',  nome:'Cravo 290g',           cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'41',  nome:'Chocolate 290g',       cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'994', nome:'Power Men 290g',       cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'27',  nome:'Argan 290g',           cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  { ref:'26',  nome:'Maracujá 290g',        cat:'cera290', catNome:'Cera 290g',  preco:4.40 },
  // Roll-on 140g (cx/24)
  { ref:'13',  nome:'Roll-on Mel 140g',           cat:'rollon', catNome:'Roll-on 140g', preco:4.00 },
  { ref:'12',  nome:'Roll-on Camomila 140g',       cat:'rollon', catNome:'Roll-on 140g', preco:4.00 },
  { ref:'14',  nome:'Roll-on Algas Marinhas 140g', cat:'rollon', catNome:'Roll-on 140g', preco:4.00 },
  { ref:'16',  nome:'Roll-on Hortelã 140g',        cat:'rollon', catNome:'Roll-on 140g', preco:4.00 },
  { ref:'15',  nome:'Roll-on Extra Menta 140g',    cat:'rollon', catNome:'Roll-on 140g', preco:4.00 },
  { ref:'19',  nome:'Roll-on For Men 140g',         cat:'rollon', catNome:'Roll-on 140g', preco:4.00 },
  { ref:'30',  nome:'Roll-on Cravo 140g',           cat:'rollon', catNome:'Roll-on 140g', preco:4.00 },
  { ref:'31',  nome:'Roll-on Canela 140g',          cat:'rollon', catNome:'Roll-on 140g', preco:4.00 },
  { ref:'28',  nome:'Roll-on Maracujá 140g',        cat:'rollon', catNome:'Roll-on 140g', preco:4.00 },
  { ref:'29',  nome:'Roll-on Argan 140g',           cat:'rollon', catNome:'Roll-on 140g', preco:4.00 },
  // Cera em Barra
  { ref:'89',   nome:'Cera em Barra Negra 1Kg',          cat:'barra', catNome:'Cera em Barra', preco:29.00 },
  { ref:'34',   nome:'Cera em Barra Mel 1Kg',            cat:'barra', catNome:'Cera em Barra', preco:29.00 },
  { ref:'88',   nome:'Cera em Barra Algas Marinhas 1Kg', cat:'barra', catNome:'Cera em Barra', preco:29.00 },
  { ref:'92',   nome:'Cera em Barra Negra 500g',         cat:'barra', catNome:'Cera em Barra', preco:17.40 },
  { ref:'90',   nome:'Cera em Barra Mel 500g',           cat:'barra', catNome:'Cera em Barra', preco:17.40 },
  { ref:'91',   nome:'Cera em Barra Algas Marinhas 500g',cat:'barra', catNome:'Cera em Barra', preco:17.40 },
  { ref:'4774', nome:'Cera em Barra Negra 250g',         cat:'barra', catNome:'Cera em Barra', preco:12.20 },
  { ref:'4772', nome:'Cera em Barra Mel 250g',           cat:'barra', catNome:'Cera em Barra', preco:12.20 },
  { ref:'4773', nome:'Cera em Barra Algas Marinhas 250g',cat:'barra', catNome:'Cera em Barra', preco:12.20 },
  // Papel Depilatório
  { ref:'17', nome:'Papel Depilatório c/20 TNT',      cat:'papel', catNome:'Papel Dep.',  preco:2.50  },
  { ref:'18', nome:'Papel Depilatório c/50 TNT',      cat:'papel', catNome:'Papel Dep.',  preco:6.10  },
  { ref:'44', nome:'Papel Depilatório c/100 TNT',     cat:'papel', catNome:'Papel Dep.',  preco:11.80 },
  { ref:'43', nome:'Papel Depilatório Rolo 50m TNT',  cat:'papel', catNome:'Papel Dep.',  preco:15.30 },
  // Espátula
  { ref:'33',  nome:'Espátula de Madeira c/15',   cat:'espatula', catNome:'Espátula', preco:2.38 },
  { ref:'105', nome:'Espátula de Madeira c/100',  cat:'espatula', catNome:'Espátula', preco:9.30 },
  // Folhas Prontas
  { ref:'838',  nome:'Folhas Prontas Facial 16un',              cat:'folhas', catNome:'Folhas Prontas', preco:6.50  },
  { ref:'839',  nome:'Folhas Prontas Pernas e Braços 16un',     cat:'folhas', catNome:'Folhas Prontas', preco:10.68 },
  { ref:'6214', nome:'Folhas Prontas Facial Algas 16un',        cat:'folhas', catNome:'Folhas Prontas', preco:6.50  },
  { ref:'6215', nome:'Folhas Prontas Pernas e Braços Algas 16un',cat:'folhas', catNome:'Folhas Prontas', preco:10.68 },
  // Parafina Miss Bronze
  { ref:'56',  nome:'Parafina Urucum 200g',    cat:'parafina', catNome:'Parafina', preco:14.00 },
  { ref:'519', nome:'Parafina Cenoura 200g',   cat:'parafina', catNome:'Parafina', preco:14.00 },
  { ref:'58',  nome:'Parafina Beterraba 200g', cat:'parafina', catNome:'Parafina', preco:14.00 },
  { ref:'59',  nome:'Parafina Urucum 340g',    cat:'parafina', catNome:'Parafina', preco:19.44 },
  { ref:'900', nome:'Parafina Cenoura 340g',   cat:'parafina', catNome:'Parafina', preco:19.44 },
  { ref:'523', nome:'Parafina Beterraba 340g', cat:'parafina', catNome:'Parafina', preco:19.44 },
  // Diversos
  { ref:'32',   nome:'Nutre Creme dos Pés 110g',              cat:'diversos', catNome:'Diversos', preco:14.98 },
  { ref:'4795', nome:'Talco Dolomita 200g',                   cat:'diversos', catNome:'Diversos', preco:3.60  },
  { ref:'525',  nome:'Talco Dolomita 1Kg',                    cat:'diversos', catNome:'Diversos', preco:9.60  },
  { ref:'5026', nome:'Amolecedor de Cutículas 150ml',         cat:'diversos', catNome:'Diversos', preco:4.90  },
  { ref:'793',  nome:'Sabonete Líquido Frutas Vermelhas 500ml',cat:'diversos', catNome:'Diversos', preco:8.60 },
  { ref:'795',  nome:'Sabonete Líquido Erva Doce 500ml',      cat:'diversos', catNome:'Diversos', preco:8.60  },
  { ref:'794',  nome:'Sabonete Líquido Maçã Verde 500ml',     cat:'diversos', catNome:'Diversos', preco:8.60  },
  { ref:'4796', nome:'Óleo Removedor Algodão 100ml',          cat:'diversos', catNome:'Diversos', preco:5.50  },
  { ref:'705',  nome:'Óleo Removedor Algodão 500ml',          cat:'diversos', catNome:'Diversos', preco:15.80 },
  { ref:'704',  nome:'Óleo Rosa Mosqueta Puro 60ml',          cat:'diversos', catNome:'Diversos', preco:14.30 },
  { ref:'4787', nome:'Óleo Coco Puro Capilar 100ml',          cat:'diversos', catNome:'Diversos', preco:12.30 },
];

// ─────────────────────────────────────────────────────────────
// DEPILE PLUS — RENDER
// ─────────────────────────────────────────────────────────────
let depileFiltro = 'todas';
let depileBusca  = '';

function cardDepileHtml(p) {
  return `
    <div class="card-depile">
      <div class="card-depile-left">
        <div class="card-depile-ref">Ref. ${p.ref}</div>
        <div class="card-depile-nome">${p.nome}</div>
      </div>
      <div class="card-depile-right">
        <span class="card-depile-cat">${p.catNome}</span>
        <div class="card-depile-preco">${R$(p.preco)}</div>
      </div>
    </div>`;
}

function renderDepile() {
  const grid     = document.getElementById('grid-depile');
  const vazio    = document.getElementById('vazio-depile');
  const contagem = document.getElementById('contagem-depile');
  const termo    = depileBusca.toLowerCase();

  const filtrados = DEPILE.filter(p =>
    (depileFiltro === 'todas' || p.cat === depileFiltro) &&
    (!termo || p.nome.toLowerCase().includes(termo) ||
               p.ref.toLowerCase().includes(termo) ||
               p.catNome.toLowerCase().includes(termo))
  );

  if (!filtrados.length) {
    grid.innerHTML = '';
    vazio.classList.remove('hidden');
    contagem.textContent = '';
    return;
  }
  vazio.classList.add('hidden');
  contagem.textContent = `${filtrados.length} produto${filtrados.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtrados.map(cardDepileHtml).join('');
}

function initDepile() {
  document.getElementById('filtros-depile').querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('filtros-depile').querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      depileFiltro = btn.dataset.cat;
      renderDepile();
    });
  });

  const input    = document.getElementById('busca-depile');
  const clearBtn = document.getElementById('clear-busca-depile');
  input.addEventListener('input', () => {
    depileBusca = input.value;
    clearBtn.classList.toggle('hidden', !depileBusca);
    renderDepile();
  });
  clearBtn.addEventListener('click', () => {
    input.value = '';
    depileBusca = '';
    clearBtn.classList.add('hidden');
    input.focus();
    renderDepile();
  });
}

// ─────────────────────────────────────────────────────────────
// SPKIDS — DADOS
// ─────────────────────────────────────────────────────────────
const SPKIDS = [
  // Pokémon
  { nome: 'BOX COLECAO MEGA ZYGARDE EX', cat: 'Pokémon', preco: 637.33, link: 'https://spkidsdistribuidora.com.br/produto/box-colecao-mega-zygarde-ex/' },
  { nome: 'DECK BATALHA DE LIGA – MEGA LUCARIO EX', cat: 'Pokémon', preco: 495.70, link: 'https://spkidsdistribuidora.com.br/produto/deck-batalha-de-liga-mega-lucario-ex/' },
  { nome: 'ME03 – DESAFIO ESTRATEGICO – EQUILIBRIO PERFEITO', cat: 'Pokémon', preco: 826.15, link: 'https://spkidsdistribuidora.com.br/produto/me03-desafio-estrategico-equilibrio-perfeito/' },
  { nome: 'ME04 – BLISTER UNITARIO – CAOS ASCENDENTE', cat: 'Pokémon', preco: 198.15, link: 'https://spkidsdistribuidora.com.br/produto/me04-blister-unitario-caos-ascendente/' },
  { nome: 'ME05 – BLISTER QUADRUPLO – ESCURIDAO ABSOLUTA', cat: 'Pokémon', preco: 396.51, link: 'https://spkidsdistribuidora.com.br/produto/me05-blister-quadruplo-escuridao-absoluta/' },
  { nome: 'ME05 – BLISTER TRIPLO – ESCURIDAO ABSOLUTA', cat: 'Pokémon', preco: 304.44, link: 'https://spkidsdistribuidora.com.br/produto/me05-blister-triplo-escuridao-absoluta/' },
  { nome: 'ME05 – BLISTER UNITARIO – ESCURIDAO ABSOLUTA', cat: 'Pokémon', preco: 198.14, link: 'https://spkidsdistribuidora.com.br/produto/me05-blister-unitario-escuridao-absoluta/' },
  { nome: 'ME05 – BOOSTER DISPLAY – ESCURIDAO ABSOLUTA', cat: 'Pokémon', preco: 1188.90, link: 'https://spkidsdistribuidora.com.br/produto/me05-booster-display-escuridao-absoluta/' },
  { nome: 'POKEMON FERRAMENTAS DE TREINADOR SQUAWKABILLY EX', cat: 'Pokémon', preco: 472.10, link: 'https://spkidsdistribuidora.com.br/produto/pokemon-ferramentas-de-treinador-squawkabilly-ex/' },
  { nome: 'POKEMON ME04 – DESAFIO ESTRATEGICO – CAOS ASCENDENTE', cat: 'Pokémon', preco: 826.15, link: 'https://spkidsdistribuidora.com.br/produto/pokemon-me04-desafio-estrategico-caos-ascendente/' },
  { nome: 'POKEMON ME05 – DESAFIO ESTRATEGICO – ESCURIDAO ABSOLUTA', cat: 'Pokémon', preco: 826.15, link: 'https://spkidsdistribuidora.com.br/produto/pokemon-me05-desafio-estrategico-escuridao-absoluta/' },
  { nome: 'POKEMON – DECK BATALHA DE LIGA MEWTWO EX', cat: 'Pokémon', preco: 495.70, link: 'https://spkidsdistribuidora.com.br/produto/pokemon-deck-batalha-de-liga-mewtwo-ex/' },
  { nome: 'POKEMON – FERRAMENTAS DE TREINADOR FEZANDIPITI EX', cat: 'Pokémon', preco: 592.48, link: 'https://spkidsdistribuidora.com.br/produto/pokemon-ferramentas-de-treinador-fezandipiti-ex/' },

  // Baralhos
  { nome: 'BARALHO BICYCLE ALICE IN WONDERLAND', cat: 'Baralhos', preco: 772.55, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-alice-in-wonderland/' },
  { nome: 'BARALHO BICYCLE DISNEY CATS AND DOGS', cat: 'Baralhos', preco: 643.78, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-disney-cats-and-dogs/' },
  { nome: 'BARALHO BICYCLE DISNEY CLASSIC MICKEY MOUSE (RED)', cat: 'Baralhos', preco: 643.77, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-disney-classic-mickey-mouse-red/' },
  { nome: 'BARALHO BICYCLE DISNEY GOOFY (PATETA)', cat: 'Baralhos', preco: 643.78, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-disney-goofy-pateta/' },
  { nome: 'BARALHO BICYCLE DONALD DUCK', cat: 'Baralhos', preco: 772.55, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-donald-duck/' },
  { nome: 'BARALHO BICYCLE FROZEN', cat: 'Baralhos', preco: 772.55, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-frozen/' },
  { nome: 'BARALHO BICYCLE JUMBO INDEX', cat: 'Baralhos', preco: 321.88, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-jumbo-index/' },
  { nome: 'BARALHO BICYCLE LION KING', cat: 'Baralhos', preco: 1287.66, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-lion-king/' },
  { nome: 'BARALHO BICYCLE MOANA', cat: 'Baralhos', preco: 772.55, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-moana/' },
  { nome: 'BARALHO BICYCLE STITCH', cat: 'Baralhos', preco: 643.77, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-stitch/' },
  { nome: 'BARALHO BICYCLE TOKYO REVENGERS', cat: 'Baralhos', preco: 450.66, link: 'https://spkidsdistribuidora.com.br/produto/baralho-bicycle-tokyo-revengers/' },
  { nome: 'CLASSICOS COPAG', cat: 'Baralhos', preco: 236.03, link: 'https://spkidsdistribuidora.com.br/produto/classicos-copag/' },
  { nome: 'HARRY POTTER – CLASSICOS COPAG', cat: 'Baralhos', preco: 236.03, link: 'https://spkidsdistribuidora.com.br/produto/harry-potter-classicos-copag/' },

  // Figurinhas & Stickers
  { nome: '2025/26 FC BARCELONA STICKERS SET', cat: 'Figurinhas & Stickers', preco: 85.07, link: 'https://spkidsdistribuidora.com.br/produto/2025-26-fc-barcelona-stickers-set/' },
  { nome: '2025/26 REAL MADRID CF STICKERS SET', cat: 'Figurinhas & Stickers', preco: 85.07, link: 'https://spkidsdistribuidora.com.br/produto/2025-26-real-madrid-cf-stickers-set/' },
  { nome: 'KIT ENVELOPE STICKERS COM 10 PACOTES UEFA CHAMPIONS LEAGUE 2025/26', cat: 'Figurinhas & Stickers', preco: 42.49, link: 'https://spkidsdistribuidora.com.br/produto/kit-envelope-stickers-com-10-pacotes-uefa-champions-league-2025-26/' },
  { nome: 'LIVRO ILUSTRADO CAPA DURA UEFA CHAMPIONS LEAGUE 2025/26', cat: 'Figurinhas & Stickers', preco: 73.76, link: 'https://spkidsdistribuidora.com.br/produto/livro-ilustrado-capa-dura-uefa-champions-league-2025-26/' },
  { nome: 'Topps 2025/26 Figurinhas Premier League – Eco Pack', cat: 'Figurinhas & Stickers', preco: 54.08, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-figurinhas-premier-league-eco-pack/' },
  { nome: 'Topps 2025/26 Figurinhas Premier League – Individual Pack', cat: 'Figurinhas & Stickers', preco: 4.64, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-figurinhas-premier-league-individual-pack/' },
  { nome: 'Topps 2025/26 Figurinhas Premier League – Mega Pack', cat: 'Figurinhas & Stickers', preco: 108.22, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-figurinhas-premier-league-mega-pack/' },
  { nome: 'Topps 2025/26 Figurinhas Premier League – Multipack', cat: 'Figurinhas & Stickers', preco: 38.60, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-figurinhas-premier-league-multipack/' },
  { nome: 'Topps 2025/26 Figurinhas Premier League – Starter Pack', cat: 'Figurinhas & Stickers', preco: 54.07, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-figurinhas-premier-league-starter-pack/' },
  { nome: 'Topps 2025/26 Match Attax Extra – Eco Pack', cat: 'Figurinhas & Stickers', preco: 54.08, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-match-attax-extra-eco-pack/' },
  { nome: 'Topps 2025/26 Match Attax Extra – Mega Lata 1 – Goaliaths', cat: 'Figurinhas & Stickers', preco: 92.75, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-match-attax-extra-mega-lata-1-goaliaths/' },
  { nome: 'Topps 2025/26 Match Attax Extra – Mega Lata 2 – Psyckicks', cat: 'Figurinhas & Stickers', preco: 92.75, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-match-attax-extra-mega-lata-2-psyckicks/' },
  { nome: 'Topps 2025/26 Match Attax Extra – Mega Lata 3 – Blitzballerz', cat: 'Figurinhas & Stickers', preco: 92.75, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-match-attax-extra-mega-lata-3-blitzballerz/' },
  { nome: 'Topps 2025/26 Match Attax Extra – Mega Multipack', cat: 'Figurinhas & Stickers', preco: 69.55, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-match-attax-extra-mega-multipack/' },
  { nome: 'Topps 2025/26 Match Attax Extra – Pacote com 12 cards', cat: 'Figurinhas & Stickers', preco: 492.78, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-match-attax-extra-pacote-com-12-cards/' },
  { nome: 'Topps 2025/26 Match Attax Extra – Starter Pack – Retail', cat: 'Figurinhas & Stickers', preco: 77.28, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-match-attax-extra-starter-pack-retail/' },
  { nome: 'Topps 2025/26 Match Attax Extra – The X-Tin', cat: 'Figurinhas & Stickers', preco: 139.17, link: 'https://spkidsdistribuidora.com.br/produto/topps-2025-26-match-attax-extra-the-x-tin/' },
  { nome: 'Topps 2026 Formula 1 Turbo Attax – Mega Lata Guardians of the Grid', cat: 'Figurinhas & Stickers', preco: 139.17, link: 'https://spkidsdistribuidora.com.br/produto/topps-2026-formula-1-turbo-attax-mega-lata-guardians-of-the-grid/' },
  { nome: 'Topps 2026 Formula 1 Turbo Attax – Mega Lata Sunshine State', cat: 'Figurinhas & Stickers', preco: 139.17, link: 'https://spkidsdistribuidora.com.br/produto/topps-2026-formula-1-turbo-attax-mega-lata-sunshine-state/' },
  { nome: 'Topps 2026 Formula 1 Turbo Attax – Starter Pack', cat: 'Figurinhas & Stickers', preco: 92.75, link: 'https://spkidsdistribuidora.com.br/produto/topps-2026-formula-1-turbo-attax-starter-pack/' },
  { nome: 'Topps 2026 Formula 1 Turbo Attax – Super Lata', cat: 'Figurinhas & Stickers', preco: 146.90, link: 'https://spkidsdistribuidora.com.br/produto/topps-2026-formula-1-turbo-attax-super-lata/' },
  { nome: 'Topps – Kit Livro Ilustrado Capa Brochura 10 Envelope Sticker UEFA Champions League 2025/26', cat: 'Figurinhas & Stickers', preco: 61.80, link: 'https://spkidsdistribuidora.com.br/produto/topps-kit-livro-ilustrado-capa-brochura-10-envelope-sticker-uefa-champions-league-2025-26/' },

  // Pastas Sabores
  { nome: 'PASTA SABORES 1X1 BRANCA', cat: 'Pastas Sabores', preco: 32.98, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-1x1-branca/' },
  { nome: 'PASTA SABORES 1X1 PRETA', cat: 'Pastas Sabores', preco: 32.90, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-1x1-preta/' },
  { nome: 'PASTA SABORES 1X1 PRETA P/ CARTA JUMBO', cat: 'Pastas Sabores', preco: 66.90, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-1x1-preta-p-carta-jumbo/' },
  { nome: 'PASTA SABORES 1X1 ROSA', cat: 'Pastas Sabores', preco: 32.90, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-1x1-rosa/' },
  { nome: 'PASTA SABORES 2X2 AMARELA', cat: 'Pastas Sabores', preco: 50.68, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-2x2-amarela/' },
  { nome: 'PASTA SABORES 2X2 AZUL', cat: 'Pastas Sabores', preco: 50.68, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-2x2-azul/' },
  { nome: 'PASTA SABORES 2X2 BRANCA', cat: 'Pastas Sabores', preco: 53.47, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-2x2-branca/' },
  { nome: 'PASTA SABORES 2X2 LARANJA', cat: 'Pastas Sabores', preco: 50.68, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-2x2-laranja/' },
  { nome: 'PASTA SABORES 2X2 PRETA', cat: 'Pastas Sabores', preco: 50.68, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-2x2-preta/' },
  { nome: 'PASTA SABORES 2X2 UVA', cat: 'Pastas Sabores', preco: 50.68, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-2x2-uva/' },
  { nome: 'PASTA SABORES 2X2 VERDE', cat: 'Pastas Sabores', preco: 50.68, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-2x2-verde/' },
  { nome: 'PASTA SABORES 2X2 VERMELHA', cat: 'Pastas Sabores', preco: 50.68, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-2x2-vermelha/' },
  { nome: 'PASTA SABORES 3X3 AMARELA', cat: 'Pastas Sabores', preco: 72.43, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-3x3-amarela/' },
  { nome: 'PASTA SABORES 3X3 AZUL', cat: 'Pastas Sabores', preco: 72.43, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-3x3-azul/' },
  { nome: 'PASTA SABORES 3X3 BRANCA', cat: 'Pastas Sabores', preco: 72.43, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-3x3-branca/' },
  { nome: 'PASTA SABORES 3X3 LARANJA', cat: 'Pastas Sabores', preco: 72.43, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-3x3-laranja/' },
  { nome: 'PASTA SABORES 3X3 MARROM', cat: 'Pastas Sabores', preco: 82.90, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-3x3-marrom/' },
  { nome: 'PASTA SABORES 3X3 ROSA', cat: 'Pastas Sabores', preco: 72.43, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-3x3-rosa/' },
  { nome: 'PASTA SABORES 3X3 ROXA', cat: 'Pastas Sabores', preco: 72.43, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-3x3-roxa/' },
  { nome: 'PASTA SABORES 3X3 VERDE', cat: 'Pastas Sabores', preco: 72.43, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-3x3-verde/' },
  { nome: 'PASTA SABORES 3X3 VERMELHA', cat: 'Pastas Sabores', preco: 72.43, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-3x3-vermelha/' },
  { nome: 'PASTA SABORES 4X3 AMARELA', cat: 'Pastas Sabores', preco: 86.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-4x3-amarela/' },
  { nome: 'PASTA SABORES 4X3 AZUL', cat: 'Pastas Sabores', preco: 86.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-4x3-azul/' },
  { nome: 'PASTA SABORES 4X3 BRANCA', cat: 'Pastas Sabores', preco: 86.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-4x3-branca/' },
  { nome: 'PASTA SABORES 4X3 LARANJA', cat: 'Pastas Sabores', preco: 86.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-4x3-laranja/' },
  { nome: 'PASTA SABORES 4X3 PRETA', cat: 'Pastas Sabores', preco: 86.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-4x3-preta/' },
  { nome: 'PASTA SABORES 4X3 ROSA', cat: 'Pastas Sabores', preco: 86.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-4x3-rosa/' },
  { nome: 'PASTA SABORES 4X3 ROXA', cat: 'Pastas Sabores', preco: 86.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-4x3-roxa/' },
  { nome: 'PASTA SABORES 4X3 VERDE', cat: 'Pastas Sabores', preco: 86.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-4x3-verde/' },
  { nome: 'PASTA SABORES 4X3 VERMELHA', cat: 'Pastas Sabores', preco: 86.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-sabores-4x3-vermelha/' },

  // Pastas Premium
  { nome: 'PASTA PREMIUM 1X1 C/ 30 FOLHAS PRETA/VERMELHA', cat: 'Pastas Premium', preco: 82.90, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-1x1-c-30-folhas-preta-vermelha/' },
  { nome: 'PASTA PREMIUM 2×2 C/20 FOLHAS – AMARELA', cat: 'Pastas Premium', preco: 198.28, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-2x2-c-20-folhas-amarela/' },
  { nome: 'PASTA PREMIUM 2×2 C/20 FOLHAS – AZUL PISCINA', cat: 'Pastas Premium', preco: 198.28, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-2x2-c-20-folhas-azul-piscina/' },
  { nome: 'PASTA PREMIUM 2×2 C/20 FOLHAS – BRANCA', cat: 'Pastas Premium', preco: 198.27, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-2x2-c-20-folhas-branca/' },
  { nome: 'PASTA PREMIUM 2×2 C/20 FOLHAS – PRETA', cat: 'Pastas Premium', preco: 198.90, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-2x2-c-20-folhas-preta/' },
  { nome: 'PASTA PREMIUM 3X3 C/ 20 FOLHAS AZUL PISCINA', cat: 'Pastas Premium', preco: 231.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-3x3-c-20-folhas-azul-piscina/' },
  { nome: 'PASTA PREMIUM 3X3 C/ 20 FOLHAS LARANJA', cat: 'Pastas Premium', preco: 231.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-3x3-c-20-folhas-laranja/' },
  { nome: 'PASTA PREMIUM 3X3 C/ 20 FOLHAS ROSA', cat: 'Pastas Premium', preco: 231.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-3x3-c-20-folhas-rosa/' },
  { nome: 'PASTA PREMIUM 3X3 C/ 20 FOLHAS SERIE COLORS S/ CAIXA – BRANCA/VERMELHA', cat: 'Pastas Premium', preco: 214.80, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-3x3-c-20-folhas-serie-colors-s-caixa-branca-vermelha/' },
  { nome: 'PASTA PREMIUM 3X3 C/ 20 FOLHAS SERIE COLORS S/ CAIXA – CINZA/AMARELA', cat: 'Pastas Premium', preco: 214.80, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-3x3-c-20-folhas-serie-colors-s-caixa-cinza-amarela/' },
  { nome: 'PASTA PREMIUM 3X3 C/ 20 FOLHAS SERIE COLORS S/ CAIXA – PRETA/AMARELA', cat: 'Pastas Premium', preco: 214.80, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-3x3-c-20-folhas-serie-colors-s-caixa-preta-amarela/' },
  { nome: 'PASTA PREMIUM 3X3 C/ 20 FOLHAS SERIE COLORS S/ CAIXA – PRETA/BRANCA', cat: 'Pastas Premium', preco: 214.80, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-3x3-c-20-folhas-serie-colors-s-caixa-preta-branca/' },
  { nome: 'PASTA PREMIUM 3X3 C/ 20 FOLHAS SERIE COLORS S/ CAIXA – ROSA/CINZA', cat: 'Pastas Premium', preco: 214.80, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-3x3-c-20-folhas-serie-colors-s-caixa-rosa-cinza/' },
  { nome: 'PASTA PREMIUM 3X3 SV10.5 BRANCA', cat: 'Pastas Premium', preco: 231.93, link: 'https://spkidsdistribuidora.com.br/produto/pasta-premium-3x3-sv10-5-branca/' },

  // Acessórios
  { nome: 'CASE MAGNETICO 4MM C/ 1 UNIDADE', cat: 'Acessórios', preco: 6.90, link: 'https://spkidsdistribuidora.com.br/produto/case-magnetico-4mm-c-1-unidade/' },
  { nome: 'CASE MAGNETICO 7MM C/ 1 UNIDADE', cat: 'Acessórios', preco: 7.90, link: 'https://spkidsdistribuidora.com.br/produto/case-magnetico-7mm-c-1-unidade/' },
  { nome: 'ESTOJO DE ACRILICO C/10 UNIDADES', cat: 'Acessórios', preco: 46.90, link: 'https://spkidsdistribuidora.com.br/produto/estojo-de-acrilico-c-10-unidades/' },
  { nome: 'FOLHAS PARA PASTA CARDS 3X3 BRANCA C/10 UNIDADES', cat: 'Acessórios', preco: 21.68, link: 'https://spkidsdistribuidora.com.br/produto/folhas-para-pasta-cards-3x3-branca-c-10-unidades/' },
  { nome: 'FOLHAS PARA PASTA CARDS 3X3 PRETO C/10 UNIDADES', cat: 'Acessórios', preco: 21.68, link: 'https://spkidsdistribuidora.com.br/produto/folhas-para-pasta-cards-3x3-preto-c-10-unidades/' },
  { nome: 'SLEEVE SABORES AMARELO C / 60 UNIDADES', cat: 'Acessórios', preco: 21.90, link: 'https://spkidsdistribuidora.com.br/produto/sleeve-sabores-amarelo-c-60-unidades/' },
  { nome: 'SLEEVE SABORES BRANCO C / 60 UNIDADES', cat: 'Acessórios', preco: 21.90, link: 'https://spkidsdistribuidora.com.br/produto/sleeve-sabores-branco-c-60-unidades/' },
  { nome: 'SLEEVE SABORES PRETO C / 60 UNIDADES', cat: 'Acessórios', preco: 21.90, link: 'https://spkidsdistribuidora.com.br/produto/sleeve-sabores-preto-c-60-unidades/' },
  { nome: 'SLEEVE SABORES ROSA C / 60 UNIDADES', cat: 'Acessórios', preco: 21.90, link: 'https://spkidsdistribuidora.com.br/produto/sleeve-sabores-rosa-c-60-unidades/' },
  { nome: 'SLEEVE SHIELD AZUL C / 50 UNIDADES', cat: 'Acessórios', preco: 14.90, link: 'https://spkidsdistribuidora.com.br/produto/sleeve-shield-azul-c-50-unidades/' },
  { nome: 'SLEEVE SHIELD ROXO C / 50 UNIDADES', cat: 'Acessórios', preco: 14.90, link: 'https://spkidsdistribuidora.com.br/produto/sleeve-shield-roxo-c-50-unidades/' },
  { nome: 'SLEEVE SHIELD VERDE C / 50 UNIDADES', cat: 'Acessórios', preco: 14.90, link: 'https://spkidsdistribuidora.com.br/produto/sleeve-shield-verde-c-50-unidades/' },
  { nome: 'SLEEVE SHIELD VERMELHO C / 50 UNIDADES', cat: 'Acessórios', preco: 14.90, link: 'https://spkidsdistribuidora.com.br/produto/sleeve-shield-vermelho-c-50-unidades/' },
  { nome: 'TOPLOADER C/ 10 UNIDADES', cat: 'Acessórios', preco: 11.90, link: 'https://spkidsdistribuidora.com.br/produto/toploader-c-10-unidades/' },
  { nome: 'TOPLOADER C/ 25 UNIDADES BRA', cat: 'Acessórios', preco: 28.90, link: 'https://spkidsdistribuidora.com.br/produto/toploader-c-25-unidades-bra/' },

  // Jogos
  { nome: 'CARTAS P/JOGAR 139 CARTUCHO UNITARIO', cat: 'Jogos', preco: 188.88, link: 'https://spkidsdistribuidora.com.br/produto/cartas-p-jogar-139-cartucho-unitario/' },
  { nome: 'CORRIDA MAGICA – MICKEY', cat: 'Jogos', preco: 271.44, link: 'https://spkidsdistribuidora.com.br/produto/corrida-magica-mickey/' },
  { nome: 'EU VI! CLASSICOS DISNEY', cat: 'Jogos', preco: 212.38, link: 'https://spkidsdistribuidora.com.br/produto/eu-vi-classicos-disney/' },
  { nome: 'EU VI! – TURMA DA MONICA', cat: 'Jogos', preco: 212.38, link: 'https://spkidsdistribuidora.com.br/produto/eu-vi-turma-da-monica/' },
  { nome: 'JOGO DE TABULEIRO – PERGUNTADOS', cat: 'Jogos', preco: 259.64, link: 'https://spkidsdistribuidora.com.br/produto/jogo-de-tabuleiro-perguntados/' },
];

// ─────────────────────────────────────────────────────────────
// SPKIDS — RENDER
// ─────────────────────────────────────────────────────────────
let spkidsFiltro = 'todas';
let spkidsBusca  = '';

function cardSpkidsHtml(p) {
  return `
    <div class="card-outros">
      <div class="card-outros-topo">
        <div class="card-outros-nome">${p.nome}</div>
        <span class="card-outros-cat">${p.cat}</span>
      </div>
      <div class="card-outros-precos">
        <div class="preco-bloco">
          <div class="preco-bloco-label">Custo</div>
          <div class="preco-bloco-val">${R$(p.preco)}</div>
        </div>
      </div>
      ${p.link && p.link.startsWith('https://') ? `<div class="card-outros-obs"><a href="${p.link}" target="_blank" rel="noopener noreferrer">Ver no site SPKids →</a></div>` : ''}
    </div>`;
}

function renderSpkids() {
  const grid     = document.getElementById('grid-spkids');
  const vazio    = document.getElementById('vazio-spkids');
  const contagem = document.getElementById('contagem-spkids');
  const termo    = spkidsBusca.toLowerCase();

  const filtrados = SPKIDS.filter(p =>
    (spkidsFiltro === 'todas' || p.cat === spkidsFiltro) &&
    (!termo || p.nome.toLowerCase().includes(termo) || p.cat.toLowerCase().includes(termo))
  );

  if (!filtrados.length) {
    grid.innerHTML = '';
    vazio.classList.remove('hidden');
    contagem.textContent = '';
    return;
  }
  vazio.classList.add('hidden');
  contagem.textContent = `${filtrados.length} produto${filtrados.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtrados.map(cardSpkidsHtml).join('');
}

function initSpkids() {
  document.getElementById('filtros-spkids').querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('filtros-spkids').querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      spkidsFiltro = btn.dataset.cat;
      renderSpkids();
    });
  });

  const input    = document.getElementById('busca-spkids');
  const clearBtn = document.getElementById('clear-busca-spkids');
  input.addEventListener('input', () => {
    spkidsBusca = input.value;
    clearBtn.classList.toggle('hidden', !spkidsBusca);
    renderSpkids();
  });
  clearBtn.addEventListener('click', () => {
    input.value = '';
    spkidsBusca = '';
    clearBtn.classList.add('hidden');
    input.focus();
    renderSpkids();
  });
}

// ─────────────────────────────────────────────────────────────
// COPAG — DADOS
// ─────────────────────────────────────────────────────────────
const COPAG = [
  { nome: 'Blister Unitário Pokémon ME03 Equilíbrio Perfeito',          cat: 'Pokémon', fornecedores: [{ nome: 'Custo', preco: 8.26   }] },
  { nome: 'Box Display Pokémon Mega Evolução E03 Equilíbrio Perfeito',   cat: 'Pokémon', fornecedores: [{ nome: 'Custo', preco: 297.22 }] },
];

// ─────────────────────────────────────────────────────────────
// COPAG — RENDER
// ─────────────────────────────────────────────────────────────
let copagBusca = '';

function renderCopag() {
  const grid     = document.getElementById('grid-copag');
  const vazio    = document.getElementById('vazio-copag');
  const contagem = document.getElementById('contagem-copag');
  const termo    = copagBusca.toLowerCase();

  const filtrados = COPAG.filter(p =>
    !termo || p.nome.toLowerCase().includes(termo) || p.cat.toLowerCase().includes(termo)
  );

  if (!filtrados.length) {
    grid.innerHTML = '';
    vazio.classList.remove('hidden');
    contagem.textContent = '';
    return;
  }
  vazio.classList.add('hidden');
  contagem.textContent = `${filtrados.length} produto${filtrados.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtrados.map(cardOutrosHtml).join('');
}

function initCopag() {
  const input    = document.getElementById('busca-copag');
  const clearBtn = document.getElementById('clear-busca-copag');
  input.addEventListener('input', () => {
    copagBusca = input.value;
    clearBtn.classList.toggle('hidden', !copagBusca);
    renderCopag();
  });
  clearBtn.addEventListener('click', () => {
    input.value = '';
    copagBusca = '';
    clearBtn.classList.add('hidden');
    input.focus();
    renderCopag();
  });
}

// ─────────────────────────────────────────────────────────────
// PANINI — DADOS
// ─────────────────────────────────────────────────────────────
const PANINI = [
  { nome: 'Álbum Dourado',              cat: 'Álbuns',     fornecedores: [{ nome: 'Custo', preco: 63.92 }, { nome: 'Venda', preco: 70.00 }] },
  { nome: 'Álbum Prata',                cat: 'Álbuns',     fornecedores: [{ nome: 'Custo', preco: 63.92 }, { nome: 'Venda', preco: 70.00 }] },
  { nome: 'Álbum Capa Dura Normal',     cat: 'Álbuns',     fornecedores: [{ nome: 'Custo', preco: 59.92 }, { nome: 'Venda', preco: 65.00 }] },
  { nome: 'Álbum Normal',               cat: 'Álbuns',     fornecedores: [{ nome: 'Custo', preco: 19.92 }, { nome: 'Venda', preco: 22.00 }] },
  { nome: 'Blister de Figurinhas',      cat: 'Figurinhas', fornecedores: [{ nome: 'Custo', preco: 67.20 }] },
  { nome: 'Pacote de Figurinha Unidade',cat: 'Figurinhas', fornecedores: [{ nome: 'Custo', preco:  5.60 }, { nome: 'Venda', preco: 6.00 }] },
  { nome: 'Box Sacola',                 cat: 'Box',        fornecedores: [{ nome: 'Custo', preco: 187.92 }] },
  { nome: 'Box Luva / Dourado',         cat: 'Box',        fornecedores: [{ nome: 'Custo', preco: 287.92 }] },
];

// ─────────────────────────────────────────────────────────────
// PANINI — RENDER
// ─────────────────────────────────────────────────────────────
let paniniBusca = '';

function renderPanini() {
  const grid     = document.getElementById('grid-panini');
  const vazio    = document.getElementById('vazio-panini');
  const contagem = document.getElementById('contagem-panini');
  const termo    = paniniBusca.toLowerCase();

  const filtrados = PANINI.filter(p =>
    !termo || p.nome.toLowerCase().includes(termo) || p.cat.toLowerCase().includes(termo)
  );

  if (!filtrados.length) {
    grid.innerHTML = '';
    vazio.classList.remove('hidden');
    contagem.textContent = '';
    return;
  }
  vazio.classList.add('hidden');
  contagem.textContent = `${filtrados.length} produto${filtrados.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtrados.map(cardOutrosHtml).join('');
}

function initPanini() {
  const input    = document.getElementById('busca-panini');
  const clearBtn = document.getElementById('clear-busca-panini');
  input.addEventListener('input', () => {
    paniniBusca = input.value;
    clearBtn.classList.toggle('hidden', !paniniBusca);
    renderPanini();
  });
  clearBtn.addEventListener('click', () => {
    input.value = '';
    paniniBusca = '';
    clearBtn.classList.add('hidden');
    input.focus();
    renderPanini();
  });
}

// ─────────────────────────────────────────────────────────────
// OUTROS — DADOS
// ─────────────────────────────────────────────────────────────
const OUTROS = [
  {
    nome: 'Lençol Solteiro Liso', cat: 'Lençóis',
    fornecedores: [
      { nome: 'Eduardo', preco: 22.00 },
      { nome: 'Fred',    preco: 21.00 },
    ]
  },
  {
    nome: 'Lençol Casal Liso', cat: 'Lençóis',
    fornecedores: [
      { nome: 'Eduardo', preco: 31.50 },
      { nome: 'Fred',    preco: 30.00 },
    ]
  },
  {
    nome: 'Lençol Queen Liso', cat: 'Lençóis',
    fornecedores: [
      { nome: 'Eduardo', preco: 35.50 },
      { nome: 'Fred',    preco: 32.00 },
    ]
  },
  {
    nome: 'Lençol King Liso', cat: 'Lençóis',
    fornecedores: [
      { nome: 'Custo', preco: 42.00 },
    ]
  },
  { nome: 'Fronha',             preco: 33.60, cat: 'Lençóis', fornecedores: [{ nome: 'Eduardo', preco: 33.60 }] },
  { nome: 'Colcha de Retalhos', preco: 60.00, cat: 'Colchas', fornecedores: [{ nome: 'Eduardo', preco: 60.00 }] },
  {
    nome: 'Biscoito de Doce e Sal', cat: 'Biscoitos',
    fornecedores: [
      { nome: 'Cx/6',  preco: 34.00 },
      { nome: 'Cx/12', preco: 60.00 },
    ]
  },
  { nome: 'Kit Rachaduras', cat: 'Saúde', fornecedores: [{ nome: 'Preço', preco: 7.61 }] },
  { nome: 'Kit Cera 600g', cat: 'Depilação', fornecedores: [{ nome: 'Preço', preco: 12.51 }] },
  {
    nome: 'Gota Milagrosa · Naty Vida', cat: 'Saúde',
    fornecedores: [
      { nome: 'Dúzia',   preco: 43.00 },
      { nome: 'Unidade', preco:  3.58 },
    ]
  },
  {
    nome: 'Cone Trufado', cat: 'Doces',
    fornecedores: [
      { nome: 'Cx c/ Dúzia', preco: 549.00 },
      { nome: 'Caixa',       preco:  45.75 },
      { nome: 'Unidade',     preco:   3.15 },
    ],
    obs: 'Fornecedor: Ricardo Daldegan (Cone Trufado) — 37 9967-1293 · Mesa Minas — 99924-2525',
  },
  {
    nome: 'Pack Adrenalyn 2026', cat: 'Colecionáveis',
    fornecedores: [
      { nome: 'Pack · promo',    preco:   4.76 },
      { nome: 'Pack · normal',   preco:   9.52 },
      { nome: 'Pack · Magalu',   preco:   8.50 },
      { nome: 'Box 24 · promo',  preco: 114.24 },
      { nome: 'Box 24 · normal', preco: 228.48 },
    ],
    obs: 'Fornecedor: Panini',
  },
  {
    nome: 'Pack Adrenalyn 2025', cat: 'Colecionáveis',
    fornecedores: [
      { nome: 'Custo', preco: 3.15 },
    ],
  },
  {
    nome: 'Sleve Normal', cat: 'Acessórios',
    fornecedores: [
      { nome: 'Unitário',  preco: 7.30 },
      { nome: '100+ un',   preco: 6.90 },
      { nome: '1000+ un',  preco: 6.50 },
    ]
  },
  { nome: 'Top Sleve',       cat: 'Acessórios', fornecedores: [{ nome: 'Preço', preco:  7.80 }] },
  { nome: 'Sleve Magnético', cat: 'Acessórios', fornecedores: [{ nome: 'Preço', preco: 14.00 }] },
  { nome: 'Fita Larga 500m 08/09', cat: 'Embalagem', fornecedores: [{ nome: 'Preço',   preco: 13.00 }] },
  { nome: 'Tônico Barba',          cat: 'Saúde',     fornecedores: [{ nome: 'Unidade', preco:  7.55 }] },
  {
    nome: 'Sleve 80×120 · Dimix', cat: 'Acessórios',
    fornecedores: [
      { nome: '10–99 un', preco:  9.40 },
      { nome: '100+ un',  preco:  8.90 },
    ],
  },
  {
    nome: 'Sleve Blackout · CF10001', cat: 'Acessórios',
    fornecedores: [
      { nome: '10–99 un', preco: 16.90 },
      { nome: '100+ un',  preco: 14.90 },
      { nome: 'Venda',    preco: 35.90 },
    ],
  },
  {
    nome: 'Potes de Trufas', cat: 'Doces',
    fornecedores: [
      { nome: 'Unidade', preco: 16.30 },
    ],
    obs: 'Fornecedor: Ki Kakau – SP · Marcela (14) 99816-6861',
  },
  {
    nome: 'Trufas Display Sortido', cat: 'Doces',
    fornecedores: [
      { nome: 'Custo', preco: 6.50 },
    ],
    obs: 'Fornecedor: Ki Kakau – SP · Marcela (14) 99816-6861',
  },
];

// ─────────────────────────────────────────────────────────────
// EMBARE — DADOS
// ─────────────────────────────────────────────────────────────
const EMBARE = [
  {
    nome: 'Caramelos Leite Condensado 150g', cat: 'Balas',
    fornecedores: [
      { nome: 'Sac s/ imp.', preco:  6.12 },
      { nome: 'Sac c/ imp.', preco:  6.32 },
      { nome: 'Cx s/ imp.',  preco: 244.80 },
      { nome: 'Cx c/ imp.',  preco: 252.76 },
    ],
  },
  {
    nome: 'Caramelos Leite 150g', cat: 'Balas',
    fornecedores: [
      { nome: 'Sac s/ imp.', preco:  6.11 },
      { nome: 'Sac c/ imp.', preco:  6.31 },
      { nome: 'Cx s/ imp.',  preco: 244.40 },
      { nome: 'Cx c/ imp.',  preco: 252.34 },
    ],
  },
  {
    nome: 'Caramelo Meio a Meio · Leite e Chocolate 150g', cat: 'Balas',
    fornecedores: [
      { nome: 'Sac s/ imp.', preco:  6.63 },
      { nome: 'Sac c/ imp.', preco:  7.40 },
      { nome: 'Cx s/ imp.',  preco: 265.20 },
      { nome: 'Cx c/ imp.',  preco: 296.00 },
    ],
  },
  {
    nome: 'Caramelos Recheados Sortidos 1,5Kg', cat: 'Balas',
    fornecedores: [
      { nome: 'Un s/ imp.',  preco:  55.38 },
      { nome: 'Un c/ imp.',  preco:  61.81 },
      { nome: 'Cx s/ imp.',  preco: 332.28 },
      { nome: 'Cx c/ imp.',  preco: 370.87 },
    ],
  },
  {
    nome: 'Caramelos Recheados Sortidos 600g', cat: 'Balas',
    fornecedores: [
      { nome: 'Sac s/ imp.', preco:  19.29 },
      { nome: 'Sac c/ imp.', preco:  21.53 },
      { nome: 'Cx s/ imp.',  preco: 270.06 },
      { nome: 'Cx c/ imp.',  preco: 301.42 },
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// EMBARE — RENDER
// ─────────────────────────────────────────────────────────────
let embareBusca = '';

function renderEmbare() {
  const grid     = document.getElementById('grid-embare');
  const vazio    = document.getElementById('vazio-embare');
  const contagem = document.getElementById('contagem-embare');
  const termo    = embareBusca.toLowerCase();

  const filtrados = EMBARE.filter(p =>
    !termo || p.nome.toLowerCase().includes(termo) ||
              p.cat.toLowerCase().includes(termo) ||
              p.fornecedores.some(f => f.nome.toLowerCase().includes(termo))
  );

  if (!filtrados.length) {
    grid.innerHTML = '';
    vazio.classList.remove('hidden');
    contagem.textContent = '';
    return;
  }
  vazio.classList.add('hidden');
  contagem.textContent = `${filtrados.length} produto${filtrados.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtrados.map(cardOutrosHtml).join('');
}

function initEmbare() {
  const input    = document.getElementById('busca-embare');
  const clearBtn = document.getElementById('clear-busca-embare');
  input.addEventListener('input', () => {
    embareBusca = input.value;
    clearBtn.classList.toggle('hidden', !embareBusca);
    renderEmbare();
  });
  clearBtn.addEventListener('click', () => {
    input.value = '';
    embareBusca = '';
    clearBtn.classList.add('hidden');
    input.focus();
    renderEmbare();
  });
}

// ─────────────────────────────────────────────────────────────
// OUTROS — RENDER
// ─────────────────────────────────────────────────────────────
let outrosBusca = '';

function cardOutrosHtml(p) {
  const multi = p.fornecedores.length > 1;
  const precosHtml = p.fornecedores.map(f => `
    <div class="preco-bloco${multi ? ' forn' : ''}">
      <div class="preco-bloco-label">${f.nome}</div>
      <div class="preco-bloco-val">${R$(f.preco)}</div>
    </div>`).join('');

  const obsHtml = p.obs
    ? `<div class="card-outros-obs">${p.obs}</div>`
    : '';

  return `
    <div class="card-outros">
      <div class="card-outros-topo">
        <div class="card-outros-nome">${p.nome}</div>
        <span class="card-outros-cat">${p.cat}</span>
      </div>
      <div class="card-outros-precos">${precosHtml}</div>
      ${obsHtml}
    </div>`;
}

function renderOutros() {
  const grid     = document.getElementById('grid-outros');
  const vazio    = document.getElementById('vazio-outros');
  const contagem = document.getElementById('contagem-outros');
  const termo    = outrosBusca.toLowerCase();

  const filtrados = OUTROS.filter(p =>
    !termo || p.nome.toLowerCase().includes(termo) ||
              p.cat.toLowerCase().includes(termo) ||
              (p.obs && p.obs.toLowerCase().includes(termo)) ||
              p.fornecedores.some(f => f.nome.toLowerCase().includes(termo))
  );

  if (!filtrados.length) {
    grid.innerHTML = '';
    vazio.classList.remove('hidden');
    contagem.textContent = '';
    return;
  }
  vazio.classList.add('hidden');
  contagem.textContent = `${filtrados.length} produto${filtrados.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtrados.map(cardOutrosHtml).join('');
}

function initOutros() {
  const input    = document.getElementById('busca-outros');
  const clearBtn = document.getElementById('clear-busca-outros');
  input.addEventListener('input', () => {
    outrosBusca = input.value;
    clearBtn.classList.toggle('hidden', !outrosBusca);
    renderOutros();
  });
  clearBtn.addEventListener('click', () => {
    input.value = '';
    outrosBusca = '';
    clearBtn.classList.add('hidden');
    input.focus();
    renderOutros();
  });
}

// ─────────────────────────────────────────────────────────────
// CONTATOS DOS FORNECEDORES
// ─────────────────────────────────────────────────────────────
const MSG_WHATS = 'Oi, Vim pela Tabela do Alvaro';

// Telefones no formato 55 + DDD + número (com o 9 do celular).
const CONTATOS = {
  bellcorpus: { nome: 'MG Atacadista',            tel: '5537991357520'  },
  glamour:    { nome: 'Gilda Oliveira (Atacado)', tel: '5537999185656'  },
  depile:     { nome: 'Hebert · Depile Plus',     tel: '5534991335424'  },
  copag:      { nome: 'José Dias Avelar',         tel: '5531996114266', email: 'josediasavelar@gmail.com' },
};

function telBonito(tel) {
  // 55DDDNUMERO → (DD) XXXXX-XXXX
  const d = tel.replace(/^55/, '');
  const ddd = d.slice(0, 2);
  const resto = d.slice(2);
  if (resto.length === 9) return `(${ddd}) ${resto.slice(0,5)}-${resto.slice(5)}`;
  if (resto.length === 8) return `(${ddd}) ${resto.slice(0,4)}-${resto.slice(4)}`;
  return `(${ddd}) ${resto}`;
}

function renderContato(marca) {
  const c = CONTATOS[marca];
  const el = document.getElementById('contato-' + marca);
  if (!c || !el) return;

  const wa = `https://wa.me/${c.tel}?text=${encodeURIComponent(MSG_WHATS)}`;
  const emailHtml = c.email
    ? `<a href="mailto:${c.email}" class="card-contato-item">
         <span class="contato-icon">✉</span> ${c.email}
       </a>`
    : '';

  el.innerHTML = `
    <div class="card-contato">
      <div class="card-contato-nome">${c.nome}</div>
      ${emailHtml}
      <a href="${wa}" target="_blank" rel="noopener noreferrer" class="card-contato-item whats">
        <span class="contato-icon">💬</span> ${telBonito(c.tel)}
        <span class="whats-tag">WhatsApp</span>
      </a>
    </div>`;
}

function renderContatos() {
  Object.keys(CONTATOS).forEach(renderContato);
}

// ─────────────────────────────────────────────────────────────
// ABAS DE MARCA
// ─────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────
// CHATGPT — DADOS
// ─────────────────────────────────────────────────────────────
const CHATGPT = [
  // Movimentos e Enquadramentos de Câmera
  { cmd: '/flythrough',    desc: 'Movimento de voo através de um cenário.',                      cat: 'camera' },
  { cmd: '/dollyin',       desc: 'Aproximação suave de câmera.',                                 cat: 'camera' },
  { cmd: '/dollyout',      desc: 'Afastamento suave de câmera.',                                 cat: 'camera' },
  { cmd: '/pan',           desc: 'Movimento horizontal (panorâmica).',                           cat: 'camera' },
  { cmd: '/tilt',          desc: 'Movimento vertical (para cima/baixo).',                        cat: 'camera' },
  { cmd: '/zoom',          desc: 'Aproximação ou afastamento óptico.',                           cat: 'camera' },
  { cmd: '/establishing',  desc: 'Plano aberto para estabelecer o local da cena.',               cat: 'camera' },
  { cmd: '/closeup',       desc: 'Plano fechado em detalhes ou rostos.',                         cat: 'camera' },
  { cmd: '/wideangle',     desc: 'Lente grande angular (amplo campo de visão).',                 cat: 'camera' },
  { cmd: '/pov',           desc: 'Visão em primeira pessoa.',                                    cat: 'camera' },
  { cmd: '/overhead',      desc: 'Visão reta de cima para baixo (zenital).',                     cat: 'camera' },
  { cmd: '/aerial',        desc: 'Vista aérea geral.',                                           cat: 'camera' },
  { cmd: '/DroneView',     desc: 'Visão simulando voo de drone.',                                cat: 'camera' },
  // Tempo, Transformação e Clima
  { cmd: '/timelapse',     desc: 'Tempo acelerado com câmera estática.',                         cat: 'tempo' },
  { cmd: '/hyperlapse',    desc: 'Tempo acelerado com câmera em movimento.',                     cat: 'tempo' },
  { cmd: '/slowmotion',    desc: 'Câmera lenta.',                                                cat: 'tempo' },
  { cmd: '/daytonight',    desc: 'Transição fluida de dia para noite.',                          cat: 'tempo' },
  { cmd: '/seasonchange',  desc: 'Transição visual entre estações do ano.',                      cat: 'tempo' },
  { cmd: '/GoldenHour',    desc: 'Luz quente e suave de pôr/nascer do sol.',                    cat: 'tempo' },
  { cmd: '/RainyNight',    desc: 'Estética de noite chuvosa.',                                   cat: 'tempo' },
  { cmd: '/SnowWorld',     desc: 'Ambiente com neve.',                                           cat: 'tempo' },
  { cmd: '/Fog',           desc: 'Ambiente com neblina/névoa.',                                  cat: 'tempo' },
  { cmd: '/Autumn',        desc: 'Cenário com cores e folhas de outono.',                        cat: 'tempo' },
  // Estilos Visuais e Retratos
  { cmd: '/StudioPro',     desc: 'Iluminação profissional de estúdio.',                          cat: 'visual' },
  { cmd: '/MovieScene',    desc: 'Estética de filme de cinema.',                                 cat: 'visual' },
  { cmd: '/NeonCity',      desc: 'Visual urbano noturno e cyberpunk.',                           cat: 'visual' },
  { cmd: '/Magazine',      desc: 'Estilo editorial/capa de revista de moda.',                    cat: 'visual' },
  { cmd: '/OldMoney',      desc: 'Estética clássica, tradicional e elegante.',                   cat: 'visual' },
  { cmd: '/VintageFilm',   desc: 'Textura e cores de filme analógico antigo.',                   cat: 'visual' },
  { cmd: '/LowAngleHero',  desc: 'Câmera baixa apontando para cima (traz imponência).',          cat: 'visual' },
  { cmd: '/DoubleExposure',desc: 'Efeito de sobreposição de duas imagens.',                      cat: 'visual' },
  { cmd: '/ProfHeadshot',  desc: 'Retrato corporativo padronizado.',                             cat: 'visual' },
  { cmd: '/LuxuryAd',      desc: 'Estética premium para comerciais de luxo.',                    cat: 'visual' },
  { cmd: '/MiniWorld',     desc: 'Efeito miniatura (tilt-shift/diorama).',                       cat: 'visual' },
  { cmd: '/ugc',           desc: 'Estilo UGC — aparência autêntica de conteúdo gerado por usuário, orgânico e real.', cat: 'visual', imgs: ['cmd-ugc-1.webp', 'cmd-ugc-2.webp', 'cmd-ugc-3.webp', 'cmd-ugc-4.webp'] },
  { cmd: '/adshot',        desc: 'Foto publicitária de produto com cenário temático e iluminação profissional.',        cat: 'produto', imgs: ['cmd-adshot-1.webp', 'cmd-adshot-2.webp'] },
  // Exibição de Produtos e Efeitos Específicos
  { cmd: '/teardown',      desc: 'Desmontagem visual de um equipamento.',                        cat: 'produto' },
  { cmd: '/explodedview',  desc: 'Vista explodida mostrando as peças separadas no ar.',          cat: 'produto', imgs: ['cmd-explodedview.webp', 'cmd-explodedview-2.webp'] },
  { cmd: '/reveal',        desc: 'Animação de revelação ou surgimento de um objeto.',            cat: 'produto' },
];

const CAT_LABEL_CHATGPT = { camera: 'Câmera', tempo: 'Clima', visual: 'Visual', produto: 'Produto' };

// ─────────────────────────────────────────────────────────────
// CHATGPT — RENDER
// ─────────────────────────────────────────────────────────────
let chatgptFiltro = 'todas';
let chatgptBusca  = '';

function cardChatgptHtml(p) {
  const imgs = p.imgs || (p.img ? [p.img] : []);
  const strip = imgs.length ? `
    <div class="card-cmd-imgs" data-count="${imgs.length}">
      ${imgs.map((src, i) => `<img class="card-cmd-thumb" src="${src}" alt="${p.cmd} ${i + 1}" loading="lazy" data-src="${src}">`).join('')}
    </div>` : '';
  return `
    <div class="card-cmd${imgs.length ? ' card-cmd--img' : ''}">
      ${strip}
      <div class="card-cmd-body">
        <div class="card-cmd-cmd">${p.cmd}</div>
        <div class="card-cmd-desc">${p.desc}</div>
        <span class="card-cmd-cat">${CAT_LABEL_CHATGPT[p.cat]}</span>
      </div>
    </div>`;
}

function renderChatgpt() {
  const grid     = document.getElementById('grid-chatgpt');
  const vazio    = document.getElementById('vazio-chatgpt');
  const contagem = document.getElementById('contagem-chatgpt');
  const termo    = chatgptBusca.toLowerCase();

  const filtrados = CHATGPT.filter(p =>
    (chatgptFiltro === 'todas' || p.cat === chatgptFiltro) &&
    (!termo || p.cmd.toLowerCase().includes(termo) || p.desc.toLowerCase().includes(termo))
  );

  if (!filtrados.length) {
    grid.innerHTML = '';
    vazio.classList.remove('hidden');
    contagem.textContent = '';
    return;
  }
  vazio.classList.add('hidden');
  contagem.textContent = `${filtrados.length} comando${filtrados.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtrados.map(cardChatgptHtml).join('');
}

function initChatgpt() {
  document.getElementById('filtros-chatgpt').querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('filtros-chatgpt').querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      chatgptFiltro = btn.dataset.cat;
      renderChatgpt();
    });
  });

  const input    = document.getElementById('busca-chatgpt');
  const clearBtn = document.getElementById('clear-busca-chatgpt');
  input.addEventListener('input', () => {
    chatgptBusca = input.value;
    clearBtn.classList.toggle('hidden', !chatgptBusca);
    renderChatgpt();
  });
  clearBtn.addEventListener('click', () => {
    input.value = '';
    chatgptBusca = '';
    clearBtn.classList.add('hidden');
    input.focus();
    renderChatgpt();
  });

  // Lightbox
  const lb = document.createElement('div');
  lb.id = 'cmd-lightbox';
  lb.className = 'cmd-lightbox hidden';
  lb.innerHTML = `<button class="cmd-lightbox-close" aria-label="Fechar">✕</button><img id="cmd-lightbox-img" src="" alt="">`;
  document.body.appendChild(lb);

  const lbImg = lb.querySelector('#cmd-lightbox-img');
  const closeLb = () => { lb.classList.add('hidden'); lbImg.src = ''; };

  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('cmd-lightbox-close')) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.classList.contains('hidden')) closeLb(); });

  document.getElementById('grid-chatgpt').addEventListener('click', e => {
    const thumb = e.target.closest('.card-cmd-thumb');
    if (!thumb) return;
    lbImg.src = thumb.dataset.src;
    lbImg.alt = thumb.alt;
    lb.classList.remove('hidden');
  });
}

const MARCAS = {
  chatgpt:    { titulo: 'ChatGPT',     sub: 'Comandos de IA'         },
  bellcorpus: { titulo: 'Bell Corpus', sub: 'Cosméticos Atacadista' },
  glamour:    { titulo: 'Glamour',     sub: 'Distribuidora'          },
  depile:     { titulo: 'Depile Plus', sub: 'Cosméticos'             },
  copag:      { titulo: 'Copag',       sub: 'Cards e Jogos'          },
  panini:     { titulo: 'Panini',      sub: 'Álbuns e Figurinhas'    },
  spkids:     { titulo: 'SPKids',      sub: 'Distribuidora'          },
  embare:     { titulo: 'Embare',      sub: 'Balas e Caramelos'      },
  outros:     { titulo: 'Outros',      sub: 'Produtos'               },
};

function initAbas() {
  const abas = document.querySelectorAll('.aba-btn');

  const views   = {
    chatgpt:    document.getElementById('view-chatgpt'),
    bellcorpus: document.getElementById('view-bellcorpus'),
    glamour:    document.getElementById('view-glamour'),
    depile:     document.getElementById('view-depile'),
    copag:      document.getElementById('view-copag'),
    panini:     document.getElementById('view-panini'),
    spkids:     document.getElementById('view-spkids'),
    embare:     document.getElementById('view-embare'),
    outros:     document.getElementById('view-outros'),
  };
  const headers = {
    chatgpt:    document.getElementById('header-chatgpt'),
    bellcorpus: document.getElementById('header-bellcorpus'),
    glamour:    document.getElementById('header-glamour'),
    depile:     document.getElementById('header-depile'),
    copag:      document.getElementById('header-copag'),
    panini:     document.getElementById('header-panini'),
    spkids:     document.getElementById('header-spkids'),
    embare:     document.getElementById('header-embare'),
    outros:     document.getElementById('header-outros'),
  };

  abas.forEach(btn => {
    btn.addEventListener('click', () => {
      abas.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const aba = btn.dataset.aba;

      // atualiza título
      document.getElementById('header-titulo').textContent = MARCAS[aba].titulo;
      document.getElementById('header-sub').textContent    = MARCAS[aba].sub;

      // mostra/esconde views e headers
      Object.keys(views).forEach(k => {
        views[k].classList.toggle('hidden', k !== aba);
        headers[k].classList.toggle('hidden', k !== aba);
      });
    });
  });
}

// ─────────────────────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────────────────────
async function init() {
  const loading = document.getElementById('loading');

  if (SHEETS_URL) {
    try {
      const r = await fetch(SHEETS_URL);
      const csv = await r.text();
      todos = parseCsv(csv);
    } catch {
      console.warn('Sheets indisponível, usando dados embutidos.');
      todos = DADOS;
    }
  } else {
    todos = DADOS;
  }

  loading.classList.add('hidden');
  renderCategorias();
  renderGrid();
  initBusca();
  renderCatalogo();
  initCatalogo();
  renderDepile();
  initDepile();
  renderCopag();
  initCopag();
  renderPanini();
  initPanini();
  renderSpkids();
  initSpkids();
  renderChatgpt();
  initChatgpt();
  renderEmbare();
  initEmbare();
  renderOutros();
  initOutros();
  renderContatos();
  initAbas();
}

init();
