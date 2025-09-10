function makeCard(img){
  const el = document.createElement('div');
  el.className = 'card face-down';
  el.dataset.id = img.id;
  el.style.left = '18px';
  el.style.top  = '18px';
  el.style.transform = `translate(${rand(12)}px, ${rand(10)}px)`;
  el.style.zIndex = 100 + img.id;

  const inner = document.createElement('div');
  inner.className = 'inner';

  const back = document.createElement('div');
  back.className = 'face back';

  const front = document.createElement('div');
  front.className = 'face front';
  const imgEl = document.createElement('img');
  imgEl.src = img.src;
  front.appendChild(imgEl);

  inner.appendChild(back);
  inner.appendChild(front);
  el.appendChild(inner);
  stage.appendChild(el);

  cards.set(img.id, el);
}

// 🔹 Centralized click handler para sa lahat ng cards
stage.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (!card) return;

  const rect = card.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();

  // Mark kung nasa first row
  if (rect.top - stageRect.top < 200) {
    card.classList.add('first-row');
  } else {
    card.classList.remove('first-row');
  }

  // Toggle reveal state
  card.classList.toggle('revealed');

  // Resize lahat ng revealed cards
  adjustRevealedCardSizes();
});
