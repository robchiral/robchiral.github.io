type ResearchView = 'topic' | 'authorship';

interface ResearchViewData {
  topicOrder: string[];
  topicLabels: Record<string, string>;
  authorshipOrder: string[];
  authorshipLabels: Record<string, string>;
}

const dataEl = document.getElementById('research-view-data');
const listEl = document.getElementById('publications-list');
const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-research-view]'));

if (dataEl?.textContent && listEl && buttons.length > 0) {
  const data: ResearchViewData = JSON.parse(dataEl.textContent);
  const items = Array.from(listEl.querySelectorAll<HTMLElement>('[data-pub-item]')).sort(
    (a, b) => Number(a.dataset.order) - Number(b.dataset.order),
  );
  let activeView: ResearchView = 'topic';

  function render(view: ResearchView) {
    if (view === activeView) return;
    activeView = view;

    const keys = view === 'topic' ? data.topicOrder : data.authorshipOrder;
    const labels = view === 'topic' ? data.topicLabels : data.authorshipLabels;
    const attr = view === 'topic' ? 'topic' : 'authorship';
    const fragment = document.createDocumentFragment();

    for (const key of keys) {
      const groupItems = items.filter(item => item.dataset[attr] === key);
      if (groupItems.length === 0) continue;

      const section = document.createElement('section');
      section.className = 'publication-group';

      const heading = document.createElement('h3');
      heading.textContent = `${labels[key]} (${groupItems.length})`;
      section.append(heading, ...groupItems);
      fragment.append(section);
    }

    listEl!.replaceChildren(fragment);
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.researchView === view));
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const view = button.dataset.researchView;
      if (view === 'topic' || view === 'authorship') render(view);
    });
  }
}
