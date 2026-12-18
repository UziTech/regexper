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

});
