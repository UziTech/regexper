import javascript from '../../../src/js/parser/javascript/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/javascript/anchor.js', function() {

  testEach(
    'Anchor',
    {
      '^': {
        label: 'Start of line',
      },
      '$': {
        label: 'End of line',
      },
    },
    str => parseAs(javascript, str, 'anchor'),
  );

});
