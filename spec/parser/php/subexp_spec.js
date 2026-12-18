import php from '../../../src/js/parser/php/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/php/subexp.js', function() {

  testEach(
    'Subexp',
    {
      '(?>test)': {
        label: 'atomic group',
        state: jasmine.objectContaining({ groupCounter: 1 }),
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '(?P<name>test)': {
        label: "group 'name'",
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
    },
    str => parseAs(php, str, 'subexp'),
  );

});
