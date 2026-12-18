import php from '../../../src/js/parser/php/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/php/charset_escape.js', function() {

  testEach(
    'CharsetEscape',
    {
      '\\a': { label: 'bell (0x07)', ordinal: 0x07 },
      '\\e': { label: 'escape (0x1B)', ordinal: 0x1b },
      '\\h': { label: 'horizontal whitespace', ordinal: -1 },
      '\\H': { label: 'not horizontal whitespace', ordinal: -1 },
      '\\N': { label: 'not line break', ordinal: -1 },
      '\\R': { label: 'any line break', ordinal: -1 },
      '\\v': { label: 'vertical whitespace', ordinal: -1 },
      '\\V': { label: 'not vertical whitespace', ordinal: -1 },
    },
    str => parseAs(php, str, 'charset_terminal'),
  );

});
