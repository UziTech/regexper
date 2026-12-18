import javascript from '../../../src/js/parser/javascript/grammar.js';
import Snap from 'snapsvg-cjs';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/javascript/subexp.js', function() {

  testEach(
    'Subexp',
    {
      '(test)': {
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '(?<name>test)': {
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '(?=test)': {
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '(?!test)': {
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '(?<=test)': {
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '(?<!test)': {
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '(?:test)': {
        regexp: jasmine.objectContaining({ text: 'test' }),
        proxy: jasmine.objectContaining({ text: 'test' }),
      },
    },
    str => parseAs(javascript, str, 'subexp'),
  );

  describe('#getAnchor', function() {

    it('applies the local transform matrix to the anchor from the regexp', function() {
      const node = parseAs(javascript, '(test)', 'subexp');

      node.regexp = {
        getBBox() {
          return {
            ax: 10,
            ax2: 15,
            ay: 20,
          };
        },
      };

      spyOn(node, 'transform').and.returnValue({
        localMatrix: Snap.matrix().translate(3, 8),
      });

      expect(node.getAnchor()).toEqual({
        ax: 13,
        ax2: 18,
        ay: 28,
      });
    });

  });

  describe('#_render', function() {

    beforeEach(function() {
      this.renderDeferred = this.testablePromise();

      this.node = parseAs(javascript, '(test)', 'subexp');
      this.node.regexp = jasmine.createSpyObj('regexp', ['render']);
      this.node.container = jasmine.createSpyObj('container', ['addClass', 'group']);
      spyOn(this.node, 'label').and.returnValue('example label');
      spyOn(this.node, 'renderLabeledBox');

      this.node.regexp.render.and.returnValue(this.renderDeferred.promise);
    });

    it('renders the regexp', async function() {
      this.renderDeferred.resolve();
      await this.node._render();
      expect(this.node.regexp.render).toHaveBeenCalled();
    });

    it('renders a labeled box', async function() {
      this.renderDeferred.resolve();
      await this.node._render();

      expect(this.node.renderLabeledBox).toHaveBeenCalledWith('example label', this.node.regexp, { padding: 10 });
    });

  });

  describe('#label', function() {

    const tests = {
      '(test)': {
        label: 'group #1',
        groupCounter: 2,
      },
      '(?<name>test)': {
        label: 'group \'name\'',
        groupCounter: 1,
      },
      '(?=test)': {
        label: 'positive lookahead',
        groupCounter: 1,
      },
      '(?!test)': {
        label: 'negative lookahead',
        groupCounter: 1,
      },
      '(?<=test)': {
        label: 'positive lookbehind',
        groupCounter: 1,
      },
      '(?<!test)': {
        label: 'negative lookbehind',
        groupCounter: 1,
      },
      '(?:test)': {
        label: '',
        groupCounter: 1,
      },
    };
    for (const str in tests) {
      const data = tests[str];
      it(`generates the correct label for "${str}"`, function() {
        const node = parseAs(javascript, str, 'subexp');
        expect(node.label()).toEqual(data.label);
        expect(node.state.groupCounter).toEqual(data.groupCounter);
      });
    }

  });

});
