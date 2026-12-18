import php from '../../../src/js/parser/php/grammar.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/php/root.js', function() {

  testEach(
    'Root',
    {
      'test': {
        flagStrs: [],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/': {
        flagStrs: [],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/g': {
        flagStrs: ['Global'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/i': {
        flagStrs: ['Ignore Case'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/m': {
        flagStrs: ['Multiline'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/s': {
        flagStrs: ['Dot All'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/x': {
        flagStrs: ['Ignore Whitespace'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/A': {
        flagStrs: ['Must Be Anchored'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/D': {
        flagStrs: ['Dollar At End Only'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/S': {
        flagStrs: ['Extra Analysis'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/U': {
        flagStrs: ['Invert Greedy'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/X': {
        flagStrs: ['Extra Functionality'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/J': {
        flagStrs: ['Duplicate Group Names'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/u': {
        flagStrs: ['UTF-8'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/uJig': {
        flagStrs: ['Duplicate Group Names', 'Global', 'Ignore Case', 'UTF-8'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
      '/test/ii': {
        flagStrs: ['Ignore Case'],
        regexp: jasmine.objectContaining({ text: 'test' }),
      },
    },
    str => parseAs(php, str, 'root'),
  );

  it('fails parsing "y" flag', function() {
    let error;
    try {
      php.grammar.parse('/test/y', { types: php.types });
    } catch (err) {
      error = err;
    }
    expect(error).toBeDefined();
    expect(error.message).toEqual(jasmine.stringMatching(/expected one of:[\s\S]*\[gimsxADSUXJu\]/));
  });

});
