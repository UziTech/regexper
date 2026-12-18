// Subexp nodes are for expressions inside of parenthesis. It is rendered as a
// labeled box around the contained expression if a label is required.

import { createParserType } from './node.js';

export const SubexpType = createParserType({
  type: 'subexp',

  // Default anchor is overridden to move it down to account for the group
  // label and outline box.
  getAnchor() {
    const anchor = this.regexp.getBBox();
    const matrix = this.transform().localMatrix;

    return {
      ax: matrix.x(anchor.ax, anchor.ay),
      ax2: matrix.x(anchor.ax2, anchor.ay),
      ay: matrix.y(anchor.ax, anchor.ay),
    };
  },

  labelMap: {
    '?:': '',
    '?=': 'positive lookahead',
    '?!': 'negative lookahead',
    '?<=': 'positive lookbehind',
    '?<!': 'negative lookbehind',
    '?>': 'atomic group',
  },

  // Renders the subexp into the currently set container.
  async render() {
    // **NOTE:** `this.label()` **MUST** be called here, in render, and before
    // any child nodes are rendered. This is to keep the group numbers in the
    // correct order.
    const label = this.label();

    // Render the contained regexp.
    await this.regexp.render(this.container.group());

    // Create the labeled box around the regexp.
    return this.renderLabeledBox(label, this.regexp, {
      padding: 10,
    });
  },

  // Returns the label for the subexpression.
  label() {
    if (this.capture.text in this.labelMap) {
      return this.labelMap[this.capture.text];
    } else if (this.capture !== undefined && this.capture.groupname) {
      return `group '${this.capture.groupname.text}'`;
    } else {
      return `group #${this.state.groupCounter++}`;
    }
  },

  setup() {
    // **NOTE:** **DO NOT** call `this.label()` in setup. It will lead to
    // groups being numbered in reverse order.
    this.regexp.setup(this.state);

    // If there is no need for a label, then proxy to the nested regexp.
    if (this.capture.text === '?:') {
      this.proxy = this.regexp;
    }
  },
});
