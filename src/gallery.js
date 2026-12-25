// Indexed series covers for the six levels of each field.
const printColors = [
  ['#f8b33c', '#171b28', '#ff4922'],
  ['#244eb4', '#f9f1d5', '#ff5626'],
  ['#f76031', '#1d1916', '#ffe06c'],
  ['#c1acf6', '#1d1b26', '#ff4c16'],
  ['#15392e', '#eaf0ae', '#ff6930'],
  ['#20c6bd', '#132829', '#faffca'],
  ['#fce9be', '#223589', '#ff4f1a'],
  ['#1e1d29', '#ffacdf', '#ffc42c'],
];
function volume(id) {
  const p = built[id];
  if (!p?.school) return cover(id);
  const field = schoolKeys.indexOf(p.school),
    j = p.rank,
    level = Math.floor(j / 8),
    v = (j + field * 3) % 8;
  const [paper, ink, spot] = printColors[(v + 3 * level) % 8];
  const plot = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const dx = level * 3 + field;
  const figures = [
    () =>
      plot(
        18,
        (i) => `<ellipse rx="${23 + i * 3}" ry="108" transform="rotate(${i * (7 + level) + dx})"/>`,
      ),
    () =>
      plot(
        17,
        (i) =>
          `<path d="M-180 ${-15 + i * 5} C-52 ${-230 + dx + i * 5},-15 ${183 - i * 4},180 ${-73 + i * 6}"/>`,
      ),
    () =>
      plot(
        15,
        (i) =>
          `<rect x="-${36 + i * 4}" y="-${36 + i * 4}" width="${72 + i * 8}" height="${72 + i * 8}" transform="rotate(${i * (4 + level) + field * 3})"/>`,
      ),
    () => plot(30, (i) => `<path d="M-170 ${i * 7 - 110} Q${-90 + dx * 4} 120 180 ${92 - i * 7}"/>`),
    () =>
      plot(
        25,
        (i) =>
          `<ellipse cx="${i * 6 - 72}" rx="${53 - i * 0.8}" ry="${78 - i * 1.15}" transform="rotate(${-20 - dx})"/>`,
      ),
    () =>
      plot(
        16,
        (i) =>
          `<path d="M-110 66 0 -91 110 66Z" transform="rotate(${i * (3 + level) + dx}) scale(${1 - i * 0.05})"/>`,
      ),
    () =>
      plot(
        25,
        (i) =>
          `<circle cx="${Math.sin(i * 0.18) * 22}" cy="0" r="${3 + i * (4 + level * 0.2)}" transform="rotate(${i * 11 + field * 20})"/>`,
      ),
    () =>
      plot(
        30,
        (i) =>
          `<path d="M-165 ${i * 7 - 95} 0 ${Math.sin(i * 0.15 + dx * 0.12) * 100 - 20} 170 ${i * 7 - 80}"/>`,
      ),
  ];
  return `<span class="volume" aria-hidden="true"><svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice"><rect fill="${paper}" width="320" height="160"/><circle cx="${j % 2 ? 232 : 84}" cy="${52 + dx}" r="43" fill="${spot}"/><g transform="translate(165 80) rotate(${dx - 9})" stroke="${ink}" stroke-width="2.25" fill="none">${figures[v]()}</g><path d="M14 16h12m-6-6v12m274 122h12m-6-6v12" stroke="${ink}" stroke-width="2"/></svg><span style="background:${paper};color:${ink}">${collegesInfo[p.school].tag} / ${pad(j + 1)}</span></span>`;
}
let catalogMode = 'grid';
function catalog() {
  const ds = domains();
  const current = tab === 'general' ? 'general' : ds.indexOf(tab);
  const picks = [
    ['all', 'All'],
    ['Mathematics', 'Math'],
    ...schoolKeys.map((k) => [
      colleges[k],
      { ai: 'AI', ml: 'Machine learning', ee: 'Electrical', robot: 'Robotics', code: 'Programming' }[k],
    ]),
  ];
  const shortcut = picks
    .map(([d, name]) =>
      btn(
        name,
        'filter:' + ds.indexOf(d),
        'chip ' + (d === tab ? 'active' : ''),
        'aria-pressed="' + (d === tab) + '"',
      ),
    )
    .join('');
  return `<section class="stack title college gallery"><div class="row catalogHeading"><h1>All subjects</h1>${btn(icon('compass') + ' Explore fields', 'Discover', 'secondary')}</div>
 <div class="catControls"><label class="findSubject">${icon('search')}<input type="search" aria-label="Search all subjects" id="catalogQ" value="${esc(catalogQuery)}" placeholder="Search subjects and concepts"></label>
 <select aria-label="Field" id="catalogDomain">${ds.map((d, i) => `<option value="${i}" ${current === i ? 'selected' : ''}>${i ? esc(d) : 'All fields'}</option>`).join('')}<option value="general" ${tab === 'general' ? 'selected' : ''}>Original 24</option></select>
 <select id="catalogLevel" aria-label="Level">${['All', ...tiers].map((l) => `<option value="${l}" ${l === catalogLevel ? 'selected' : ''}>${l === 'All' ? 'All levels' : l}</option>`).join('')}</select></div>
 <div class="shortcuts row"><div class="actions">${shortcut}${btn('Original 24', 'generalStudies', 'chip ' + (tab === 'general' ? 'active' : ''))}</div><div class="switchView" role="group" aria-label="Catalog view">${['grid', 'rows'].map((k) => btn(icon(k), 'viewMode:' + k, '', 'aria-label="' + (k === 'grid' ? 'Gallery' : 'List') + '" aria-pressed="' + (catalogMode === k) + '"')).join('')}</div></div>
 <div class="stack" id="catalogOutput" aria-live="polite">${catalogResults()}</div>
 <div class="actions">${btn('Import subject', 'import') + btn('Export a subject', 'exportPack')}</div></section>`;
}
