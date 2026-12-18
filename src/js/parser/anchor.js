import { createParserType } from './node.js';

export const AnchorType = createParserType({
  type: 'anchor',

  render() {
    return this.renderLabel(this.label);
  },

  setup() {
    this.label = this.labels[this.text];
  },

  labels: {
    '^': 'Start of line',
    '$': 'End of line',
    '\\A': 'Start of line',
    '\\G': 'Start of match',
    '\\z': 'End of line',
    '\\Z': 'End of line',
  },
});
