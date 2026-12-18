// CharsetRange nodes are used for `[a-z]` regular expression syntax. The two
// literal or escape nodes are rendered with a hyphen between them.

import util from '../util.js';
import { createParserType } from './node.js';

export const CharsetRangeType = createParserType({
  type: 'charset-range',

  // Renders the charset range into the currently set container
  async render() {
    const contents = [
      this.first,
      this.container.text(0, 0, '-'),
      this.last,
    ];

    // Render the nodes of the range.
    await Promise.all([
      this.first.render(this.container.group()),
      this.last.render(this.container.group()),
    ]);

    // Space the nodes and hyphen horizontally.
    util.spaceHorizontally(contents, {
      padding: 5,
    });
  },

  setup() {
    this.first.setup(this.state);
    this.last.setup(this.state);

    // Report invalid expression when extents of the range are out of order.
    if (this.first.ordinal > this.last.ordinal) {
      throw `Range out of order in character class: ${this.text}`;
    }
  },
});
