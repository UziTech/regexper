import javascript from '../../../src/js/parser/javascript/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/javascript/repeat_optional.js', function() {

  testEach(
    'RepeatOptional',
    {
      '?': {
        minimum: 0,
        maximum: 1,
      },
    },
    str => parseAs(javascript, str, 'repeat_optional'),
  );

});
