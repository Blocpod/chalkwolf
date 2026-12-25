let draftDeck = null,
  editing = null,
  deckIndex = 0,
  recallResult = null;
function launchCards() {
  const deck = db.decks?.[deckIndex];
  if (!deck) return show('Notes');
  const card = deck.cards.find((c) => c.due <= Date.now());
  const left = deck.cards.filter((c) => c.due <= Date.now()).length;
  return `<section class="slim stack"><div class="row">${btn('← My notes', 'Notes', 'link')}<small>${left} due · ${deck.cards.length} cards</small></div><div class="panel stack">
 <span class="eyebrow">${esc(deck.name)}</span>${
   recallResult
     ? `<h2>${recallResult.ok ? 'You remembered.' : 'Take another look.'}</h2>
 <p>${esc(recallResult.q)}</p><div class="${recallResult.ok ? 'good' : 'bad'}">${recallResult.ok ? 'Correct' : 'Saved answer'} · ${esc(recallResult.a)}</div>${!recallResult.ok && recallResult.value ? '<p>You entered ' + esc(recallResult.value) + '</p>' : ''}
 <p>${recallResult.ok ? 'Next review in ' + recallResult.days + (recallResult.days === 1 ? ' day.' : ' days.') : 'Try it again in 10 minutes.'}</p><div>${primary(left ? 'Next card' : 'Finish', 'another')}</div>`
     : card
       ? `<h2>${esc(card.q)}</h2><form id="recall" data-card="${deck.cards.indexOf(card)}" class="stack">
 <label>Your answer<input name="response" maxlength="240" autocomplete="off" required></label><small>Match the saved wording. Capitalization and final punctuation do not matter.</small>
 <div class="actions"><button class="primary">Check answer</button>${btn('Reveal and revisit', 'reveal', 'link')}</div></form>`
       : `<h2>You’re caught up.</h2><p>Next review · ${esc(new Date(Math.min(...deck.cards.map((c) => c.due))).toLocaleString())}</p><div>${primary('See my plan', 'Today')}</div>`
 }
 </div></section>`;
}
function deckList() {
  return (db.decks || [])
    .map((d, i) => {
      const n = d.cards.filter((c) => c.due <= Date.now()).length;
      return `<div class="row panel"><div><h3>${esc(d.name)}</h3><small>${d.cards.length} cards · ${n} due</small></div><div class="actions">${btn('Study', 'study:' + i, 'primary') + btn('Edit', 'editDeck:' + i) + btn('Remove', 'eraseDeck:' + i, 'link')}</div></div>`;
    })
    .join('');
}
function notes() {
  return `<section class="slim stack">${head('Personal study', 'Learn from your notes')}<p>Make recall cards for any topic. Your notes stay in this browser unless you save a local profile or export them.</p>
 ${deckList()}
 <form id="prepareDeck" class="panel stack"><label>Deck title<input name="name" required maxlength="100" placeholder="For example, world capitals" value="${esc(searchText.slice(0, 100))}"></label><label>Paste notes or write question and answer pairs<textarea name="material" maxlength="18000" required placeholder="Capital of Japan :: Tokyo&#10;Capital of Peru :: Lima&#10;Capital of Kenya :: Nairobi"></textarea></label>
 <p>Write one pair per line with :: between question and answer. Pasted sentences become fill-in-the-blank prompts. Review suggested answers before saving. Up to 30 cards at a time.</p><div class="actions"><button class="primary">Preview cards</button>${btn('Use a sample', 'sample', 'chip')}</div><small id="deckError" role="alert"></small></form></section>`;
}
function draftRow(c, i) {
  return `<article class="panel stack"><div class="row"><b>Card ${i + 1}</b>${btn('Remove', 'dropCard', 'link')}</div><label>Question<input required maxlength="480" name="question" value="${esc(c.q)}"></label><label>Answer<input required maxlength="240" name="answer" value="${esc(c.a)}"></label></article>`;
}
function editCards() {
  if (!draftDeck) return notes();
  return `<form class="slim stack" id="editCards"><div class="row"><h2>Check your cards</h2>${btn('Cancel', 'Notes', 'link')}</div><label>Deck title<input name="title" maxlength="100" required value="${esc(draftDeck.name)}"></label><p>Changing a question or answer restarts that card’s review schedule.</p>
 <div id="drafts" class="stack">${draftDeck.cards.map(draftRow).join('')}</div><div class="actions"><button class="primary">Save and study</button>${btn('Add a card', 'extraCard')}</div></form>`;
}
function recallInput(value) {
  if (page !== 'Recall' || recallResult) return;
  const c = db.decks[deckIndex].cards[+$('#recall').dataset.card];
  const ok = gradeCard(c, value);
  if (ok === null) return;
  recallResult = { ...c, ok, value };
  save();
  show('Recall');
}
function notesAction(a, id, b) {
  switch (a) {
    case 'sample':
      $('#prepareDeck [name=name]').value = 'World capitals';
      $('#prepareDeck textarea').value =
        'Capital of Japan :: Tokyo\nCapital of Peru :: Lima\nCapital of Kenya :: Nairobi';
      break;
    case 'Notes':
      draftDeck = null;
      recallResult = null;
      show('Notes');
      break;
    case 'study':
      deckIndex = +id;
      recallResult = null;
      show('Recall');
      break;
    case 'another':
      recallResult = null;
      show('Recall');
      break;
    case 'reveal':
      recallInput('');
      break;
    case 'editDeck':
      editing = +id;
      draftDeck = structuredClone(db.decks[editing]);
      show('Cards');
      break;
    case 'eraseDeck':
      if (confirm('Delete this deck and its schedule?')) {
        db.decks.splice(+id, 1);
        save();
        show('Notes');
      }
      break;
    case 'dropCard':
      if ($('#drafts').children.length === 1) toast('Keep one card or cancel.');
      else b.closest('article').remove();
      break;
    case 'extraCard': {
      const container = $('#drafts');
      if (container.children.length >= 30) {
        toast('Each deck can have up to 30 cards.');
        break;
      }
      const t = document.createElement('template');
      t.innerHTML = draftRow({ q: '', a: '' }, container.children.length);
      container.append(t.content);
      container.lastElementChild.querySelector('input').focus();
      break;
    }
    default:
      return false;
  }
  return true;
}
document.addEventListener('submit', (e) => {
  const f = e.target,
    fd = new FormData(f);
  if (f.id === 'prepareDeck') {
    const cards = makeCards(fd.get('material')),
      name = fd.get('name').trim();
    if (!cards.length || !name) {
      $('#deckError').textContent =
        'Add a title and a short question :: answer pair or a complete sentence.';
      return;
    }
    if (db.decks?.length >= 60) return toast('You have reached the 60-deck limit.');
    editing = null;
    draftDeck = { name, cards };
    show('Cards');
  }
  if (f.id === 'editCards') {
    const answers = fd.getAll('answer'),
      cards = fd.getAll('question').map((x, i) => {
        const q = x.trim(),
          a = answers[i].trim(),
          old = draftDeck.cards.find((c) => c.q === q && c.a === a);
        return old || { q, a, days: 0, due: 0, tries: 0 };
      });
    if (cards.some((c) => !cleanRecall(c.q) || !cleanRecall(c.a)) || !fd.get('title').trim())
      return toast('All fields need text.');
    db.decks ??= [];
    deckIndex = editing ?? db.decks.length;
    db.decks[deckIndex] = { name: fd.get('title').trim(), cards };
    draftDeck = null;
    recallResult = null;
    save();
    show('Recall');
  }
  if (f.id === 'recall') recallInput(fd.get('response'));
});
