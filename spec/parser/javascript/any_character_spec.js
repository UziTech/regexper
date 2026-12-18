import javascript from '../../../src/js/parser/javascript/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/javascript/any_character.js', function() {

  testEach(
    'AnyCharacter',
    {
      '.': { type: 'any-character' },
    },
    str => parseAs(javascript, str, 'terminal'),
  );

  describe('#_render', function() {

    beforeEach(function() {
      this.node = parseAs(javascript, '.', 'terminal');
    });

    it('renders a label', function() {
      spyOn(this.node, 'renderLabel').and.returnValue('rendered label');
      expect(this.node._render()).toEqual('rendered label');
      expect(this.node.renderLabel).toHaveBeenCalledWith('any character');
    });

  });

});
