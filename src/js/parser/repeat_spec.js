// RepeatSpec nodes are used for `a{m,n}` regular expression syntax. It is not
// rendered directly; it just indicates how many times the
// [Repeat](./repeat.html) node loops.

import { createParserType } from './node.js';

export const RepeatSpecType = createParserType({
  setup() {
    if (this.min) {
      this.minimum = Number(this.min.text);
    } else if (this.exact) {
      this.minimum = Number(this.exact.text);
    } else {
      this.minimum = 0;
    }

    if (this.max) {
      this.maximum = Number(this.max.text);
    } else if (this.exact) {
      this.maximum = Number(this.exact.text);
    } else {
      this.maximum = -1;
    }

    // Report invalid repeat when the minimum is larger than the maximum.
    if (this.minimum > this.maximum && this.maximum !== -1) {
      throw `Numbers out of order: ${this.text}`;
    }
  },
});
