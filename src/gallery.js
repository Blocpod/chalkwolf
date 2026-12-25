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
