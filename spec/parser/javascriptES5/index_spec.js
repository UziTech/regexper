import Parser from '../../../src/js/parser/index.js';
import regexpParser from '../../../src/js/parser/javascriptES5/grammar.peg';
import { types } from '../../../src/js/parser/javascriptES5/grammar.js';

describe('parser/javascriptES5/index.js', function() {

  beforeEach(function() {
    this.container = document.createElement('div');
    this.parser = new Parser(this.container, { grammar: "javascriptes5" });
  });

  describe('#parse', function() {

    beforeEach(function() {
      spyOn(regexpParser, 'parse').and.returnValue(jasmine.createSpyObj('parsed', ['setup']));
    });

    it('parses the expression', async function() {
      await this.parser.parse('example expression');
      expect(regexpParser.parse).toHaveBeenCalledWith('example expression', { types });
      expect(this.parser.parsed.setup).toHaveBeenCalledWith(this.parser.state);
    });

  });

  describe('end-to-end parsing and rendering', function() {

    beforeEach(function() {
      document.body.appendChild(this.container);
    });

    afterEach(function() {
      document.body.removeChild(this.container);
    });

    it('parses and renders a valid ES5 expression end-to-end', async function() {
      await this.parser.parse('/^(a|b)+[0-9]{1,3}$/gim');
      await this.parser.render();

      const svg = this.container.querySelector('svg');
      expect(Number(svg.getAttribute('width'))).toBeGreaterThan(0);
      expect(Number(svg.getAttribute('height'))).toBeGreaterThan(0);

      const text = svg.textContent;
      expect(text).toContain('Flags: Global, Ignore Case, Multiline');
      expect(text).toContain('group #1');
      expect(text).toContain('One of:');
      expect(text).toContain('at most 2 times');
    });

    it('rejects post-ES5 syntax', async function() {
      await expectAsync(this.parser.parse('/test/s')).toBeRejected();
      await expectAsync(this.parser.parse('(?<name>a)')).toBeRejected();
      await expectAsync(this.parser.parse('(?<=a)')).toBeRejected();
    });

  });

});
