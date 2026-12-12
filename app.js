(() => {
  'use strict';
  const data = window.SITE_CONTENT;
  const byId = id => document.getElementById(id);
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function safeUrl(value) {
    if (!value || typeof value !== 'string') return null;
    try {
      const url = new URL(value, document.baseURI);
      if (['https:', 'http:', 'mailto:'].includes(url.protocol)) return value;
      if (url.protocol === 'file:' && !/^[a-z][a-z\d+.-]*:/i.test(value)) return value;
    } catch (_) { /* Hide malformed links. */ }
    return null;
  }
  function link(label, url, className = '') {
    const href = safeUrl(url);
    if (!href) return null;
    const a = el('a', className, label);
    a.href = href;
    return a;
  }
  function addLinks(parent, entries) {
    for (const entry of entries || []) {
      const a = link(entry.label, entry.url);
      if (a) parent.append(a);
    }
  }
  function projectFigure(project) {
    const figure = el('figure', 'project-figure');
    const a = link('', project.image, 'project-image-link');
    if (!a) return figure;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', `Open full image: ${project.title}`);
    const img = el('img');
    img.src = project.image;
    img.alt = project.imageAlt || project.title;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => { figure.hidden = true; }, { once: true });
    a.append(img);
    figure.append(a);
    if (project.imageCaption) figure.append(el('figcaption', '', project.imageCaption));
    return figure;
  }
  function paperInfo(body, paper) {
    body.append(el('p', 'paper-authors', paper.authors));
    body.append(el('p', 'paper-meta', [paper.venue, paper.year, paper.status].filter(Boolean).join(' · ')));
  }
  function contributionText(text, phrases = []) {
    const paragraph = el('p', 'project-description');
    const highlights = phrases.filter(phrase => typeof phrase === 'string' && phrase.length);
    let cursor = 0;
    while (cursor < text.length) {
      const next = highlights.map(phrase => ({ phrase, start: text.indexOf(phrase, cursor) }))
        .filter(match => match.start >= 0)
        .sort((a, b) => a.start - b.start || b.phrase.length - a.phrase.length)[0];
      if (!next) { paragraph.append(document.createTextNode(text.slice(cursor))); break; }
      paragraph.append(document.createTextNode(text.slice(cursor, next.start)), el('strong', '', next.phrase));
      cursor = next.start + next.phrase.length;
    }
    return paragraph;
  }
  function projectCard(project, paper, archived = false) {
    const article = el('article', archived ? 'project archived-project' : 'project research-project');
    article.id = `project-${project.id}`;
    const body = el('div', 'project-body');
    const title = el('h3');
    title.append((paper && link(paper.title, paper.url)) || el('span', '', paper?.title || project.title));
    if (archived) body.append(el('p', 'project-status', project.status));
    body.append(title);
    if (paper) paperInfo(body, paper);
    else if (!archived) body.append(el('p', 'project-status', project.status));
    body.append(contributionText(archived ? project.description : project.homepageDescription || project.description, project.contributionHighlights));
    if (!archived && (project.details?.length || project.links?.length)) {
      const details = el('details', 'research-details');
      const summary = el('summary', '', 'Contribution and study details');
      summary.setAttribute('aria-label', `Contribution and study details: ${project.title}`);
      details.append(summary);
      for (const item of project.details || []) {
        const row = el('div', 'detail-item');
        row.append(el('strong', '', item.label), el('p', '', item.text));
        details.append(row);
      }
      const links = el('div', 'project-links');
      addLinks(links, project.links);
      details.append(links);
      body.append(details);
    }
    article.append(projectFigure(project), body);
    return article;
  }
  byId('name').textContent = data.name;
  byId('site-name').textContent = data.shortName || data.name;
  byId('chinese-name').textContent = data.chineseName || '';
  byId('bio').textContent = data.bio;
  byId('biography-note').textContent = data.biographyNote || '';
  byId('biography-note').hidden = !data.biographyNote;
  byId('journey').textContent = data.journey || '';
  document.title = `${data.shortName || data.name} | Fluid Mechanics and Flow Control`;
  const cv = link('View CV ↗', data.cv);
  if (cv) {
    byId('hero-links').append(cv);
    byId('nav-cv').href = cv.getAttribute('href');
    byId('nav-cv').hidden = false;
  }
  if (data.email) {
    for (const id of ['hero-links', 'contact-links']) {
      const a = link(data.email, `mailto:${data.email}`);
      if (a) byId(id).append(a);
    }
  }
  addLinks(byId('hero-links'), data.profiles);
  if (safeUrl(data.portrait)) {
    const img = el('img');
    img.src = data.portrait;
    img.alt = data.portraitAlt || `Portrait of ${data.name}`;
    img.addEventListener('error', () => { byId('portrait-block').hidden = true; }, { once: true });
    byId('portrait').append(img);
    byId('portrait-block').hidden = false;
  }
  const projects = data.projects || [];
  const papers = data.publications || [];
  const featured = projects.filter(project => project.featured);
  for (const project of featured) {
    byId('featured-projects').append(projectCard(project, papers.find(paper => paper.projectId === project.id)));
  }
  // Publications without a featured project still appear once in the research section.
  for (const paper of papers.filter(item => !featured.some(project => project.id === item.projectId))) {
    const article = el('article', 'publication');
    const title = el('h3');
    title.append(link(paper.title, paper.url) || el('span', '', paper.title));
    article.append(title);
    paperInfo(article, paper);
    byId('featured-projects').append(article);
  }
  const archive = byId('project-archive');
  const earlierProjects = projects.filter(project => !project.featured).sort((a, b) => {
    const year = project => Number(project.status?.match(/\d{4}/)?.[0] || 0);
    return year(b) - year(a);
  });
  byId('archive-count').textContent = `${earlierProjects.length} projects`;
  earlierProjects.forEach(project => byId('project-results').append(projectCard(project, null, true)));
  function revealTarget(id) {
    // Preserve links made before the homepage sections were merged.
    const aliases = { publications: 'research', experience: 'about', background: 'about' };
    const target = byId(aliases[id] || id);
    if (target) {
      let parent = target.parentElement;
      while (parent) {
        if (parent.tagName === 'DETAILS') parent.open = true;
        parent = parent.parentElement;
      }
    }
    return target;
  }
  function projectLink(project) {
    const id = `project-${project.id}`;
    const a = link(project.title, `#${id}`);
    a.addEventListener('click', () => revealTarget(id));
    return a;
  }
  function journeyIcon(name) {
    // Small geometric interface symbols; all labels remain accessible HTML text.
    const paths = {
      plane: ['M22 2 9 15', 'm22 2-8 20-5-7-7-5Z'],
      cube: ['m12 3 9 5v8l-9 5-9-5V8Z', 'm3 8 9 5 9-5', 'M12 13v8', 'm7.5 5.5 9 5'],
      gauge: ['M4 18a10 10 0 1 1 16 0', 'm12 13 5-6', 'M7 18h10', 'M12 4v2', 'm5 8 2 1'],
      book: ['M12 6C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Z', 'M12 6v15'],
      chart: ['M4 3v17h17', 'm7 15 4-5 4 2 5-7'],
      code: ['m8 6-6 6 6 6', 'm16 6 6 6-6 6', 'm14 3-4 18'],
      chip: ['M6 6h12v12H6Z', 'M9 9h6v6H9Z', 'M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4'],
      waves: ['M2 6c3-4 5 4 8 0s5 4 8 0 4 0 4 0', 'M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0', 'M2 18c3-4 5 4 8 0s5 4 8 0 4 0 4 0']
    };
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    for (const [key, value] of Object.entries({ viewBox: '0 0 24 24', class: 'journey-icon', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' })) svg.setAttribute(key, value);
    for (const d of paths[name] || paths.waves) {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d); svg.append(path);
    }
    return svg;
  }
  function renderJourney() {
    const map = byId('journey-map');
    const lines = byId('journey-lines');
    const nodes = new Map();
    for (const step of data.journeySteps || []) {
      const project = projects.find(item => item.id === step.projectId);
      const node = project ? projectLink(project) : link('', step.href);
      if (!node) continue;
      node.className = `journey-node journey-node-${step.id} journey-${step.route}`;
      node.dataset.step = step.id;
      node.setAttribute('aria-label', `${step.title}. ${step.note}. ${project ? `View project: ${project.title}` : 'View current research'}.`);
      const copy = el('span', 'journey-node-copy');
      const meta = el('span', 'journey-node-meta');
      meta.append(journeyIcon(step.icon), el('span', 'journey-kind', step.kind));
      copy.append(meta, el('span', 'journey-node-title', step.title), el('span', 'journey-note', step.note));
      if (step.period) copy.append(el('span', 'journey-period', step.period));
      node.replaceChildren(copy);
      map.append(node);
      nodes.set(step.id, node);
    }
    const edges = [
      ['flight', 'build', 'practice'], ['build', 'test', 'practice'], ['test', 'integration', 'practice'],
      ['foundations', 'model', 'learning'], ['model', 'code', 'learning'], ['code', 'integration', 'learning'],
      ['integration', 'research', 'shared']
    ];
    function drawConnections() {
      const bounds = map.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      lines.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
      lines.replaceChildren();
      const vertical = matchMedia('(max-width: 760px)').matches;
      function point(id, outgoing) {
        const rect = nodes.get(id).getBoundingClientRect();
        return vertical
          ? { x: rect.left + rect.width / 2 - bounds.left, y: (outgoing ? rect.bottom : rect.top) - bounds.top }
          : { x: (outgoing ? rect.right : rect.left) - bounds.left, y: rect.top + rect.height / 2 - bounds.top };
      }
      for (const [from, to, route] of edges) {
        if (!nodes.has(from) || !nodes.has(to)) continue;
        const a = point(from, true), b = point(to, false);
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        let curve;
        if (vertical) {
          const bend = a.y + (b.y - a.y) * .7;
          curve = `M ${a.x} ${a.y} C ${a.x} ${bend}, ${b.x} ${bend}, ${b.x} ${b.y}`;
        } else {
          const bend = (a.x + b.x) / 2;
          curve = `M ${a.x} ${a.y} C ${bend} ${a.y}, ${bend} ${b.y}, ${b.x} ${b.y}`;
        }
        path.setAttribute('d', curve);
        path.setAttribute('class', `journey-connection journey-connection-${route}`);
        lines.append(path);
      }
    }
    let pendingFrame;
    function scheduleDraw() {
      cancelAnimationFrame(pendingFrame);
      pendingFrame = requestAnimationFrame(drawConnections);
    }
    if ('ResizeObserver' in window) new ResizeObserver(scheduleDraw).observe(map);
    else window.addEventListener('resize', scheduleDraw);
    document.fonts?.ready.then(scheduleDraw);
    scheduleDraw();
  }
  renderJourney();
  for (const skill of data.skills || []) {
    const row = el('article', 'skill-row');
    const body = el('div');
    body.append(el('p', '', skill.description));
    const examples = el('div', 'skill-examples');
    for (const project of projects.filter(project => project.skillIds?.includes(skill.id)).slice(0, 2)) examples.append(projectLink(project));
    body.append(examples);
    row.append(el('h3', '', skill.title), body);
    byId('skills-list').append(row);
  }
  if (data.outsideLab) {
    for (const paragraph of data.outsideLab.paragraphs || []) byId('outside-description').append(el('p', '', paragraph));
    for (const photo of data.outsideLab.photos || []) {
      const a = link('', photo.image);
      if (!a) continue;
      a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', `Open full photo: ${photo.caption}`);
      const figure = el('figure', 'outside-photo');
      const img = el('img');
      img.src = photo.image; img.alt = photo.alt || photo.caption;
      img.loading = 'lazy'; img.decoding = 'async';
      a.append(img);
      figure.append(a, el('figcaption', '', photo.caption));
      byId('outside-photos').append(figure);
    }
  } else byId('outside-lab').hidden = true;
  function revealHash() {
    const target = revealTarget(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  }
  window.addEventListener('hashchange', revealHash);
  if (location.hash) revealHash();
  byId('copyright').textContent = `© ${new Date().getFullYear()} ${data.shortName || data.name}${data.draft ? ' · Working draft' : ''}`;
})();
