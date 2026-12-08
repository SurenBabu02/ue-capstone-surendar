/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  // styling is handled entirely by cta-button.css
  block.dataset.decorated = 'true';
}
