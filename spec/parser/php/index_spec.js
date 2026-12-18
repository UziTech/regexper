import Parser from '../../../src/js/parser/index.js';
import regexpParser from '../../../src/js/parser/php/grammar.peg';
import { types } from '../../../src/js/parser/php/grammar.js';

describe('parser/php/index.js', function() {

  beforeEach(function() {
    this.container = document.createElement('div');
    this.parser = new Parser(this.container, { grammar: "php" });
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

    it('parses and renders a complex PHP expression end-to-end', async function() {
      await this.parser.parse('/\\A(?i)(?#note)(?P<word>[[:alpha:]\\v]+)(?>a*+)(?R)\\Z/xU');
      await this.parser.render();

      const svg = this.container.querySelector('svg');
      expect(Number(svg.getAttribute('width'))).toBeGreaterThan(0);
      expect(Number(svg.getAttribute('height'))).toBeGreaterThan(0);

      const text = svg.textContent;
      expect(text).toContain('Flags: Invert Greedy, Ignore Whitespace');
      expect(text).toContain('Ignore Case');
      expect(text).toContain('Comment: note');
      expect(text).toContain("group 'word'");
      expect(text).toContain('alphabetic character');
      expect(text).toContain('vertical whitespace');
      expect(text).toContain('atomic group');
      expect(text).toContain('Subroutine (entire expression)');
    });

  });

});
