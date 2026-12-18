import javascript from '../../../src/js/parser/javascript/grammar.js';
import util from '../../../src/js/util.js';
import Snap from 'snapsvg-cjs';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/javascript/match.js', function() {

  testEach(
    'Match',
    {
      'example': {
        renderedParts: [
          jasmine.objectContaining({
            content: jasmine.objectContaining({ literalLabel: 'example' }),
          }),
        ],
        proxy: jasmine.objectContaining({
          content: jasmine.objectContaining({ literalLabel: 'example' }),
        }),
      },
      'example*': {
        renderedParts: [
          jasmine.objectContaining({
            content: jasmine.objectContaining({ literalLabel: 'exampl' }),
          }),
          jasmine.objectContaining({
            content: jasmine.objectContaining({ literalLabel: 'e' }),
          }),
        ],
      },
      '': {
        renderedParts: [],
      },
    },
    str => parseAs(javascript, str, 'match'),
  );

  describe('#_getAnchor', function() {

    beforeEach(function() {
      this.node = parseAs(javascript, 'a', 'match');

      this.node.start = jasmine.createSpyObj('start', ['getBBox']);
      this.node.start.getBBox.and.returnValue({
        x: 1,
        x2: 2,
        cy: 3,
      });

      this.node.end = jasmine.createSpyObj('start', ['getBBox']);
      this.node.end.getBBox.and.returnValue({
        x: 4,
        x2: 5,
        cy: 6,
      });

      spyOn(this.node, 'transform').and.returnValue({
        localMatrix: Snap.matrix().translate(10, 20),
      });
    });

    it('calculates the anchor from the start and end items', function() {
      expect(this.node._getAnchor()).toEqual({
        ax: 11,
        ax2: 15,
        ay: 23,
      });
    });

  });

  describe('#_render', function() {

    beforeEach(function() {
      this.node = parseAs(javascript, 'a', 'match');

      this.node.container = jasmine.createSpyObj('container', [
        'addClass',
        'group',
        'prepend',
        'path',
      ]);
      this.node.container.group.and.returnValue('example group');

      this.node.renderedParts = [
        jasmine.createSpyObj('part 0', ['render']),
        jasmine.createSpyObj('part 1', ['render']),
        jasmine.createSpyObj('part 2', ['render']),
      ];

      this.partDeferreds = [
        this.testablePromise(),
        this.testablePromise(),
        this.testablePromise(),
      ];

      this.node.renderedParts[0].render.and.returnValue(this.partDeferreds[0].promise);
      this.node.renderedParts[1].render.and.returnValue(this.partDeferreds[1].promise);
      this.node.renderedParts[2].render.and.returnValue(this.partDeferreds[2].promise);

      this.partDeferreds[0].resolve('part 0');
      this.partDeferreds[1].resolve('part 1');
      this.partDeferreds[2].resolve('part 2');

      spyOn(util, 'spaceHorizontally');
      spyOn(this.node, 'connectorPaths').and.returnValue(['connector paths']);
    });

    it('renders each part', async function() {
      await this.node._render();
      expect(this.node.renderedParts[0].render).toHaveBeenCalledWith('example group');
      expect(this.node.renderedParts[1].render).toHaveBeenCalledWith('example group');
      expect(this.node.renderedParts[2].render).toHaveBeenCalledWith('example group');
    });

    describe('positioning of items', function() {

      it('sets the start and end properties', async function() {
        await this.node._render();

        expect(this.node.start).toEqual('part 0');
        expect(this.node.end).toEqual('part 2');
      });

      it('spaces the items horizontally', async function() {
        await this.node._render();

        expect(util.spaceHorizontally).toHaveBeenCalledWith([
          'part 0',
          'part 1',
          'part 2',
        ], { padding: 10 });
      });

      it('renders the connector paths', async function() {
        await this.node._render();

        expect(this.node.connectorPaths).toHaveBeenCalledWith([
          'part 0',
          'part 1',
          'part 2',
        ]);
        expect(this.node.container.path).toHaveBeenCalledWith('connector paths');
      });

    });

  });

  describe('#connectorPaths', function() {

    beforeEach(function() {
      this.node = parseAs(javascript, 'a', 'match');

      this.items = [
        jasmine.createSpyObj('item 0', ['getBBox']),
        jasmine.createSpyObj('item 1', ['getBBox']),
        jasmine.createSpyObj('item 2', ['getBBox']),
      ];

      this.items[0].getBBox.and.returnValue({
        x: 10,
        x2: 20,
        cy: 5,
      });
      this.items[1].getBBox.and.returnValue({
        x: 30,
        x2: 40,
        cy: 5,
      });
      this.items[2].getBBox.and.returnValue({
        x: 50,
        x2: 60,
        cy: 5,
      });
    });

    it('returns the connector paths between fragments', function() {
      expect(this.node.connectorPaths(this.items)).toEqual([
        'M20,5H30',
        'M40,5H50',
      ]);
    });

  });

});
