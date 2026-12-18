import Parser from '../../../src/js/parser/index.js';
import regexpParser from '../../../src/js/parser/javascript/grammar.peg';
import { types } from '../../../src/js/parser/javascript/grammar.js';
import Snap from 'snapsvg-cjs';

describe('parser/javascript/index.js', function() {

  beforeEach(function() {
    this.container = document.createElement('div');
    this.parser = new Parser(this.container);
  });

  describe('container property', function() {

    it('sets the content of the element', function() {
      const element = document.createElement('div');
      this.parser.container = element;

      expect(element.innerHTML).not.toEqual('');
    });

    it('keeps the original content if the keepContent option is set', function() {
      const element = document.createElement('div');
      element.innerHTML = 'example content';

      this.parser.options.keepContent = true;
      this.parser.container = element;

      expect(element.innerHTML).toContain('example content');
      expect(element.innerHTML).not.toEqual('example content');
    });

    it('adds the "svg-container" class', function() {
      spyOn(this.parser, '_addClass');
      this.parser.container = document.createElement('div');
      expect(this.parser._addClass).toHaveBeenCalledWith('svg-container');
    });

  });

  describe('#parse', function() {

    beforeEach(function() {
      spyOn(regexpParser, 'parse').and.returnValue(jasmine.createSpyObj('parsed', ['setup']));
    });

    it('adds the "loading" class', async function() {
      spyOn(this.parser, '_addClass');
      await this.parser.parse('example expression');
      expect(this.parser._addClass).toHaveBeenCalledWith('loading');
    });

    it('parses the expression', async function() {
      await this.parser.parse('example expression');

      expect(regexpParser.parse).toHaveBeenCalledWith('example expression', { types });
      expect(this.parser.parsed.setup).toHaveBeenCalledWith(this.parser.state);
    });

    it('replaces newlines with "\\n"', async function() {
      await this.parser.parse('multiline\nexpression');

      expect(regexpParser.parse).toHaveBeenCalledWith('multiline\\nexpression', { types });
    });

    it('resolves the returned promise with the parser instance', async function() {
      const result = await this.parser.parse('example expression');

      expect(result).toEqual(this.parser);
    });

    it('rejects the returned promise with the exception thrown', async function() {
      regexpParser.parse.and.throwError('fail');
      try {
        await this.parser.parse('(example');
        fail("Should throw error");
      } catch (err) {
        expect(err).toBeDefined();
      }
    });

  });

  describe('#render', function() {

    beforeEach(function() {
      this.renderPromise = this.testablePromise();
      this.parser.parsed = jasmine.createSpyObj('parsed', ['render']);
      this.parser.parsed.render.and.returnValue(this.renderPromise.promise);

      this.result = jasmine.createSpyObj('result', ['getBBox', 'transform']);
      this.result.getBBox.and.returnValue({
        x: 4,
        y: 2,
        width: 42,
        height: 24,
      });
    });

    it('render the parsed expression', async function() {
      const promise = this.parser.render();
      expect(this.parser.parsed.render).toHaveBeenCalled();
      this.renderPromise.resolve(this.result);
      await promise;
    });

    describe('when rendering is complete', function() {

      beforeEach(function() {
        this.renderPromise.resolve(this.result);
      });

      it('positions the renderd expression', async function() {
        await this.parser.render();

        expect(this.result.transform).toHaveBeenCalledWith(Snap.matrix()
          .translate(6, 8));
      });

      it('sets the dimensions of the image', async function() {
        await this.parser.render();

        const svg = this.container.querySelector('svg');

        expect(svg.getAttribute('width')).toEqual('62');
        expect(svg.getAttribute('height')).toEqual('44');
      });

      it('removes the "loading" class', async function() {
        spyOn(this.parser, '_removeClass');
        await this.parser.render();

        expect(this.parser._removeClass).toHaveBeenCalledWith('loading');
      });

      it('removes the progress element', async function() {
        await this.parser.render();

        expect(this.container.querySelector('.loading')).toBeNull();
      });

    });

  });

  describe('#cancel', function() {

    it('sets the cancelRender state to true', function() {
      this.parser.cancel();
      expect(this.parser.state.cancelRender).toEqual(true);
    });

  });

  describe('warnings property', function() {

    it('returns the content of the warnings state variable', function() {
      this.parser.state.warnings.push('example');
      expect(this.parser.warnings).toEqual(['example']);
    });

  });

  describe('end-to-end parsing and rendering', function() {

    beforeEach(function() {
      document.body.appendChild(this.container);
    });

    afterEach(function() {
      document.body.removeChild(this.container);
    });

    it('parses and renders a complex expression end-to-end', async function() {
      await this.parser.parse('/^(a(b)|(?<named>[a-za\\b\\c@])|(?:c\\.d)|\\d{2,4}?)+$/gimsuy');
      await this.parser.render();

      const svg = this.container.querySelector('svg');
      expect(Number(svg.getAttribute('width'))).toBeGreaterThan(0);
      expect(Number(svg.getAttribute('height'))).toBeGreaterThan(0);

      const text = svg.textContent;
      expect(text).toContain('Flags: Global, Ignore Case, Multiline, Dot All, Unicode, Sticky');
      expect(text).toContain('group #1');
      expect(text).toContain('group #2');
      expect(text.indexOf('group #1')).toBeLessThan(text.indexOf('group #2'));
      expect(text).toContain("group 'named'");
      expect(text).toContain('One of:');
      expect(text).toContain('backspace (0x08)');
      expect(text).toContain('digit');
      expect(text).toContain('1\u20263 times');

      expect(this.parser.warnings.length).toEqual(1);
      expect(this.parser.warnings[0]).toContain('[a-za\\b\\c@]');
      expect(this.parser.warnings[0]).toContain('\\c');

      expect(this.container.querySelector('.progress')).toBeNull();
      expect(this.container.className).not.toContain('loading');
    });

    it('parses and renders an empty subexpression', async function() {
      await this.parser.parse('()');
      await this.parser.render();

      const svg = this.container.querySelector('svg');
      expect(Number(svg.getAttribute('width'))).toBeGreaterThan(0);
      expect(Number(svg.getAttribute('height'))).toBeGreaterThan(0);
    });

    it('rejects invalid expressions during parse', async function() {
      await expectAsync(this.parser.parse('(unclosed')).toBeRejected();
      await expectAsync(this.parser.parse('[z-a]')).toBeRejectedWith('Range out of order in character class: z-a');
      await expectAsync(this.parser.parse('a{5,2}')).toBeRejectedWith('Numbers out of order: {5,2}');
    });

    it('rejects render when cancelled beforehand', async function() {
      await this.parser.parse('abc');
      this.parser.cancel();

      await expectAsync(this.parser.render()).toBeRejectedWith('Render cancelled');
    });

  });

});
