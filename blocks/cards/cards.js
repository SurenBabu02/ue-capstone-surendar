import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

// Detailed Card rows: image, eyebrow, title, description, link, link label
const DETAILED_CELLS = 6;

function buildDetailedCard(row) {
  const [image, eyebrow, title, description, link, linkLabel] = [...row.children];
  image.className = 'cards-card-image';
  const body = document.createElement('div');
  body.className = 'cards-card-body';
  const text = (cell) => cell.textContent.trim();
  const addParagraph = (value, wrapper) => {
    if (!value) return;
    const p = document.createElement('p');
    if (wrapper) {
      const el = document.createElement(wrapper);
      el.textContent = value;
      p.append(el);
    } else p.textContent = value;
    body.append(p);
  };
  addParagraph(text(eyebrow));
  addParagraph(text(title), 'strong');
  addParagraph(text(description));
  const href = link.querySelector('a[href]')?.getAttribute('href') || text(link);
  if (href) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text(linkLabel) || 'Learn More';
    const p = document.createElement('p');
    p.append(a);
    body.append(p);
  }
  return [image, body];
}

export default function decorate(block) {
  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    if (row.children.length === DETAILED_CELLS) {
      li.append(...buildDetailedCard(row));
    } else {
      while (row.firstElementChild) li.append(row.firstElementChild);
      [...li.children].forEach((div) => {
        if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-card-image';
        else div.className = 'cards-card-body';
      });
    }
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
  block.replaceChildren(ul);
}
