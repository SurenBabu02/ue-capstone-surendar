import { moveInstrumentation } from '../../scripts/scripts.js';

const BUTTON_FIELD_ROWS = 6;
const MIN_ROWS = 10;

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < MIN_ROWS) return;

  // last 6 rows: label/link for buttons one and two, then their styles
  const buttonRows = rows.slice(-BUTTON_FIELD_ROWS);
  const buttons = document.createElement('div');
  buttons.className = 'hero-buttons';

  [
    [buttonRows[0], buttonRows[1], 'primary', buttonRows[4], 'orange'],
    [buttonRows[2], buttonRows[3], 'secondary', buttonRows[5], 'outline'],
  ].forEach(([labelRow, linkRow, variant, styleRow, defaultStyle]) => {
    const text = labelRow.textContent.trim();
    const href = linkRow.querySelector('a[href]')?.getAttribute('href') || linkRow.textContent.trim();
    if (!text || !href) return;

    const a = document.createElement('a');
    a.href = href;
    a.title = text;
    a.textContent = text;
    const style = styleRow.textContent.trim() || defaultStyle;
    a.className = `button hero-button-${variant} ${style}`;
    moveInstrumentation(labelRow.querySelector('p') || labelRow, a);
    buttons.append(a);
  });

  buttonRows.forEach((row) => row.remove());
  if (buttons.children.length) block.append(buttons);
}
