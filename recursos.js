(() => {
  const form = document.querySelector('.gem-filtros');
  const search = form.elements.namedItem('q');
  const topic = form.elements.namedItem('tema');
  const type = form.elements.namedItem('tipo');
  const status = document.querySelector('.gem-resultados');
  const empty = document.querySelector('.gem-sin-resultados');
  const normalize = (value) => value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const resources = Array.from(document.querySelectorAll('.gem-recurso'), (card) => ({
    card,
    keywords: normalize(`${card.textContent} ${card.dataset.palabras}`),
  }));

  function render() {
    const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let matches = 0;

    for (const { card, keywords } of resources) {
      const matchesTopic = !topic.value || card.dataset.tema === topic.value;
      const matchesType = !type.value || card.dataset.tipo === type.value;
      const matchesSearch = words.every((word) => keywords.includes(word));
      card.hidden = !(matchesTopic && matchesType && matchesSearch);
      if (!card.hidden) matches += 1;
    }

    status.textContent = matches === 1 ? '1 recurso' : `${matches} recursos`;
    empty.hidden = matches !== 0;
  }

  function syncUrl() {
    const url = new URL(location.href);
    for (const field of [search, topic, type]) {
      const value = field.value.trim();
      if (value) url.searchParams.set(field.name, value);
      else url.searchParams.delete(field.name);
    }
    if (url.href !== location.href && location.protocol !== 'file:') {
      history.replaceState(null, '', url.href);
    }
  }

  function update() {
    render();
    syncUrl();
  }

  function loadFromUrl() {
    const params = new URLSearchParams(location.search);
    search.value = (params.get('q') || '').slice(0, search.maxLength);
    for (const select of [topic, type]) {
      const value = params.get(select.name) || '';
      select.value = Array.from(select.options).some((option) => option.value === value) ? value : '';
    }
    render();
  }

  search.addEventListener('input', update);
  topic.addEventListener('change', update);
  type.addEventListener('change', update);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    update();
  });
  form.addEventListener('reset', (event) => {
    event.preventDefault();
    search.value = '';
    topic.value = '';
    type.value = '';
    update();
    search.focus();
  });
  addEventListener('popstate', loadFromUrl);
  form.hidden = false;
  status.hidden = false;
  loadFromUrl();
})();
