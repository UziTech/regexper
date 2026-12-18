// Comment nodes are used for comments.

import { createParserType } from './node.js';

export const CommentType = createParserType({
  type: 'comment',

  render() {
    return this.renderLabel(`Comment: ${this.commentLabel}`);
  },

  setup() {
    this.commentLabel = this.comment.text;
  },
});
