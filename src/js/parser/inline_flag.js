// InlineFlag nodes are for inline flags.

import { RootType } from './root.js';
import util from '../util.js';
import { createParserType } from './node.js';

export const InlineFlagType = createParserType({
  type: 'inline_flag',

  // Default anchor is overridden to move it down so that it connects at the
  // middle of the box that wraps all of the charset parts, instead of the
  // middle of the container, which would take the label into account.
  getAnchor() {
    const matrix = this.transform().localMatrix;

    return {
      ay: matrix.y(0, this.labelContainer.getBBox().cy),
    };
  },

  flagLabels: RootType.flagLabels,

  // Renders the charset into the currently set container.
  async render() {

    this.labelContainer = this.container.group();

    const labels = await Promise.all(this.flagStrs.map(flag => {
      return this.labelContainer.text(0, 5, flag);
    }));

    util.spaceVertically(labels, {
      padding: 5,
      offset: 5,
    });

    return this.renderLabeledBox("Flags:", this.labelContainer, {padding: 5});
  },

  setup() {
    // Convert list of flags into text describing each flag.
    const flags = [...new Set([...this.flags.text])];

    this.flagStrs = flags.map(f => this.flagLabels[f]);
  },
});
