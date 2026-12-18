import javascript from '../../../src/js/parser/javascriptES5/grammar.js';

describe('parser/javascriptES5/root.js', function() {

  it(`fails parsing "s" flag`, function() {
    let error;
    try {
      javascript.grammar.parse('/test/s', { types: javascript.types });
    } catch (err) {
      error = err;
    }
    expect(error.message).toEqual(jasmine.stringMatching(/expected one of:[\s\S]*\[yigmu\]/));
  });

});
