import javascript from '../../../src/js/parser/javascript/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/javascript/repeat_spec.js', function() {

  testEach(
    'RepeatSpec',
    {
      '{24,42}': {
        minimum: 24,
        maximum: 42,
      },
      '{24,}': {
        minimum: 24,
        maximum: -1,
      },
      '{24}': {
        minimum: 24,
        maximum: 24,
      },
      '{,42}': null,
    },
    str => parseAs(javascript, str, 'repeat_spec'),
  );

  it('throws an exception when the numbers are out of order', function() {
    expect(() => {
      parseAs(javascript, '{42,24}', 'repeat_spec');
    }).toThrow('Numbers out of order: {42,24}');
  });

});
