// Posix nodes are used for posix character sets.

import { createParserType } from './node.js';

export const PosixType = createParserType({
  type: 'posix',

  // Renders the posix into the currently set container.
  async render() {
    const label = await this.renderLabel(this.label);

    label.select('rect').attr({
      rx: 3,
      ry: 3,
    });
    return label;
  },

  setup() {
    this.label = (this.invert.text === '^') ? 'not ' : '';

    this.label += this.names[this.name.text];
  },

  names: {
    '<': "start of word",
    '>': "end of word",
    alnum: "alphanumeric character",
    alpha: "alphabetic character",
    ascii: "ascii character",
    blank: "space or tab character",
    cntrl: "control character",
    digit: "digit",
    graph: "visible character",
    lower: "lowercase character",
    print: "visible character or spaces",
    punct: "punctuation character",
    space: "whitespace character",
    upper: "uppercase character",
    word: "word character",
    xdigit: "hexadecimal digit",
  },
});
