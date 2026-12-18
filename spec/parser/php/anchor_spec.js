import php from '../../../src/js/parser/php/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/php/anchor.js', function() {

  testEach(
    'Anchor',
    {
      '\\A': {
        label: 'Start of line',
      },
      '\\G': {
        label: 'Start of match',
      },
      '\\z': {
        label: 'End of line',
      },
      '\\Z': {
        label: 'End of line',
      },
    },
    str => parseAs(php, str, 'anchor'),
  );

});
