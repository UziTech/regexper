import php from '../../../src/js/parser/php/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/php/comment.js', function() {

  testEach(
    'Comment',
    {
      '(?#comment)': {
        commentLabel: 'comment',
      },
    },
    str => parseAs(php, str, 'comment'),
  );

  describe('#_render', function() {

    beforeEach(function() {
      this.node = parseAs(php, '(?#comment)', 'comment');

      spyOn(this.node, "renderLabel");
    });

    it('renders Comment: comment', function() {
      this.node._render();
      expect(this.node.renderLabel).toHaveBeenCalledWith("Comment: comment");
    });

  });

});
