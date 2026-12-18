import javascript from '../../../src/js/parser/javascript/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/javascript/repeat_required.js', function() {

  testEach(
    'RepeatRequired',
    {
      '+': {
        minimum: 1,
        maximum: -1,
      },
    },
    str => parseAs(javascript, str, 'repeat_required'),
  );

});
