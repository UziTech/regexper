// Recursion nodes are used for recursive sequences. It is rendered as a label with
// the description of the escape and the numeric code it matches when
// appropriate.

import { createParserType } from './node.js';

export const SubroutineType = createParserType({
  type: 'subroutine',

  // Renders the escape into the currently set container.
  async render() {
    const label = await this.renderLabel(this.label);

    label.select('rect').attr({
      rx: 3,
      ry: 3,
    });
    return label;
  },

  setup() {
    // The group to recurse.
    const group = this.group.text;

    if (group === "R" || group === "0") {
      this.label = "Subroutine (entire expression)";
    } else if (group.match(/^-?\d+$/)) {
      this.label = "Subroutine (group = " + group + ")";
    } else {
      const name = group.replace(/^(?:&|P>)/, "");
      this.label = "Subroutine (group = '" + name + "')";
    }
  },
});
