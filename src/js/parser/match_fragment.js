// MatchFragment nodes are part of a [Match](./match.html) followed by an
// optional [Repeat](./repeat.html) node. If no repeat is applied, then
// rendering is proxied to the content node.

import Snap from 'snapsvg-cjs';
import { createParserType } from './node.js';

export const MatchFragmentType = createParserType({
  type: 'match-fragment',

  // Default anchor is overridden to apply any transforms from the fragment
  // to its content's anchor. Essentially, the fragment inherits the anchor
  // of its content.
  getAnchor() {
    const anchor = this.content.getBBox();
    const matrix = this.transform().localMatrix;

    return {
      ax: matrix.x(anchor.ax, anchor.ay),
      ax2: matrix.x(anchor.ax2, anchor.ay),
      ay: matrix.y(anchor.ax, anchor.ay),
    };
  },

  // Renders the fragment into the currently set container.
  async render() {
    await this.content.render(this.container.group());

    // Contents must be transformed based on the repeat that is applied.
    this.content.transform(this.repeat.getContentPosition());

    const box = this.content.getBBox();

    // Add skip or repeat paths to the container.
    const paths = [
      this.repeat.skipPath(box),
      this.repeat.loopPath(box),
    ].flat();

    this.container.prepend(
      this.container.path(paths.join('')));

    this.loopLabel();
  },

  // Renders label for the loop path indicating how many times the content may
  // be matched.
  loopLabel() {
    const labelStr = this.repeat.getLabel();
    const tooltipStr = this.repeat.getTooltip();

    if (labelStr) {
      const label = this.container.text(0, 0, [labelStr])
        .addClass('repeat-label');
      const labelBox = label.getBBox();
      const box = this.getBBox();

      if (tooltipStr) {
        const tooltip = this.container.el('title')
          .append(this.container.text(0, 0, tooltipStr));
        label.append(tooltip);
      }

      label.transform(Snap.matrix().translate(
        box.x2 - labelBox.width - (this.repeat.hasSkip ? 5 : 0),
        box.y2 + labelBox.height));
    }
  },

  setup() {
    this.content.setup(this.state);

    if (this.repeat.type === 'repeat') {
      this.repeat.setup(this.state);
    }

    if (!this.repeat.hasLoop && !this.repeat.hasSkip) {
      // For fragments without a skip or loop, rendering is proxied to the
      // content. Also set flag indicating that contents can be merged if the
      // content is a literal node.
      this.canMerge = (this.content.type === 'literal');
      this.proxy = this.content;
    } else {
      // Fragments that have skip or loop lines cannot be merged with others.
      this.canMerge = false;
    }
  },
});
