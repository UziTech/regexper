import php from '../../../src/js/parser/php/grammar.js';
import Snap from 'snapsvg-cjs';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/php/inline_flag.js', function() {

  testEach(
    'InlineFlag',
    {
      '(?i)': {
        flagStrs: ['Ignore Case'],
      },
      '(?m)': {
        flagStrs: ['Multiline'],
      },
      '(?s)': {
        flagStrs: ['Dot All'],
      },
      '(?x)': {
        flagStrs: ['Ignore Whitespace'],
      },
      '(?U)': {
        flagStrs: ['Invert Greedy'],
      },
      '(?X)': {
        flagStrs: ['Extra Functionality'],
      },
      '(?J)': {
        flagStrs: ['Duplicate Group Names'],
      },
      '(?imsxUXJ)': {
        flagStrs: [
          'Ignore Case',
          'Multiline',
          'Dot All',
          'Ignore Whitespace',
          'Invert Greedy',
          'Extra Functionality',
          'Duplicate Group Names',
        ],
      },
      '(?imismis)': {
        flagStrs: [
          'Ignore Case',
          'Multiline',
          'Dot All',
        ],
      },
    },
    str => parseAs(php, str, 'inline_flag'),
  );

  describe('#getAnchor', function() {

    it('calculates the anchor based on the labelContainer', function() {
      const node = parseAs(php, '(?i)', 'inline_flag');

      node.labelContainer = jasmine.createSpyObj('labelContainer', ['getBBox']);
      node.labelContainer.getBBox.and.returnValue({
        cy: 20,
      });

      spyOn(node, 'transform').and.returnValue({
        localMatrix: Snap.matrix().translate(3, 8),
      });

      expect(node.getAnchor()).toEqual({
        ay: 28,
      });
    });

  });

  describe('#_render', function() {

    beforeEach(function() {
      this.node = parseAs(php, '(?i)', 'inline_flag');
      this.node.state = {};

      this.svg = Snap(document.createElement('svg'));
      this.node.container = this.svg.group();
      spyOn(this.node, 'renderLabeledBox').and.callThrough();
    });

    it('renders a labeled box', async function() {
      await this.node._render();

      expect(this.node.renderLabeledBox).toHaveBeenCalledWith('Flags:', jasmine.any(Object), {padding: 5});
    });

  });

});
