import php from '../../../src/js/parser/php/grammar.js';
import { testEach, parseAs } from '../../helpers.js';
import Snap from 'snapsvg-cjs';

describe('parser/php/subroutine.js', function() {
  testEach(
    'Subroutine',
    {
      '(?R)': { label: 'Subroutine (entire expression)' },
      '(?0)': { label: 'Subroutine (entire expression)' },
      '\\g<0>': { label: 'Subroutine (entire expression)' },
      '\\g\'0\'': { label: 'Subroutine (entire expression)' },
      '(?1)': { label: 'Subroutine (group = 1)' },
      '\\g<1>': { label: 'Subroutine (group = 1)' },
      '\\g\'1\'': { label: 'Subroutine (group = 1)' },
      '(?-1)': { label: 'Subroutine (group = -1)' },
      '\\g<-1>': { label: 'Subroutine (group = -1)' },
      '\\g\'-1\'': { label: 'Subroutine (group = -1)' },
      '(?&foo)': { label: 'Subroutine (group = \'foo\')' },
      '(?P>foo)': { label: 'Subroutine (group = \'foo\')' },
      '\\g<foo>': { label: 'Subroutine (group = \'foo\')' },
      '\\g\'foo\'': { label: 'Subroutine (group = \'foo\')' },
    },
    str => parseAs(php, str, 'subroutine'),
  );

  describe('#_render', function() {

    beforeEach(function() {
      this.node = parseAs(php, '(?R)', 'subroutine');
      this.node.state = {};

      this.svg = Snap(document.createElement('svg'));
      this.node.container = this.svg.group();
      spyOn(this.node, 'renderLabel').and.callThrough();
    });

    it('renders a label', function() {
      this.node._render();
      expect(this.node.renderLabel).toHaveBeenCalledWith('Subroutine (entire expression)');
    });

    it('sets the edge radius of the rect', async function() {
      const label = await this.node._render();

      expect(label.select('rect').attr()).toEqual(jasmine.objectContaining({
        rx: '3',
        ry: '3',
      }));
    });

  });

});
