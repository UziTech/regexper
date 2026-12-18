import javascriptES5 from '../../../src/js/parser/javascriptES5/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/javascriptES5/subexp.js', function() {

  testEach(
    'Subexp',
    {
      '(?<name>test)': null,
      '(?<=test)': null,
      '(?<!test)': null,
    },
    str => parseAs(javascriptES5, str, 'subexp'),
  );

});
