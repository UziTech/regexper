import javascript from '../../../src/js/parser/javascript/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/javascript/repeat_any.js', function() {

  testEach(
    'RepeatAny',
    {
      '*': {
        minimum: 0,
        maximum: -1,
      },
    },
    str => parseAs(javascript, str, 'repeat_any'),
  );

});
