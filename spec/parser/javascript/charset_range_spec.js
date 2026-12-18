import javascript from '../../../src/js/parser/javascript/grammar.js';
import util from '../../../src/js/util.js';
import { testEach, parseAs } from '../../helpers.js';

describe('parser/javascript/charset_range.js', function() {

  testEach(
    'CharsetRange',
    {
      'a-z': {
        first: jasmine.objectContaining({ text: 'a' }),
        last: jasmine.objectContaining({ text: 'z' }),
      },
      '\\b-z': {
        first: jasmine.objectContaining({ text: '\\b' }),
        last: jasmine.objectContaining({ text: 'z' }),
      },
      '\\f-z': {
        first: jasmine.objectContaining({ text: '\\f' }),
        last: jasmine.objectContaining({ text: 'z' }),
      },
      '\\n-z': {
        first: jasmine.objectContaining({ text: '\\n' }),
        last: jasmine.objectContaining({ text: 'z' }),
      },
      '\\r-z': {
        first: jasmine.objectContaining({ text: '\\r' }),
        last: jasmine.objectContaining({ text: 'z' }),
      },
      '\\t-z': {
        first: jasmine.objectContaining({ text: '\\t' }),
        last: jasmine.objectContaining({ text: 'z' }),
      },
      '\\v-z': {
        first: jasmine.objectContaining({ text: '\\v' }),
        last: jasmine.objectContaining({ text: 'z' }),
      },
      '\\d-a': null,
      '\\D-a': null,
      '\\s-a': null,
      '\\S-a': null,
      '\\w-a': null,
      '\\W-a': null,
    },
    str => parseAs(javascript, str, 'charset_range'),
  );

  it('throws an exception when the range is out of order', function() {
    expect(() => {
      parseAs(javascript, 'z-a', 'charset_range');
    }).toThrow('Range out of order in character class: z-a');
  });

  describe('#_render', function() {

    beforeEach(function() {
      this.node = parseAs(javascript, 'a-z', 'charset_range');

      this.node.container = jasmine.createSpyObj('cotnainer', ['addClass', 'text', 'group']);
      this.node.container.text.and.returnValue('hyphen');

      this.firstDeferred = this.testablePromise();
      this.lastDeferred = this.testablePromise();

      spyOn(this.node.first, 'render').and.returnValue(this.firstDeferred.promise);
      spyOn(this.node.last, 'render').and.returnValue(this.lastDeferred.promise);

      this.firstDeferred.resolve();
      this.lastDeferred.resolve();
      spyOn(util, 'spaceHorizontally');
    });

    it('renders a hyphen', async function() {
      await this.node._render();
      expect(this.node.container.text).toHaveBeenCalledWith(0, 0, '-');
    });

    it('spaces the items horizontally', async function() {
      await this.node._render();

      expect(util.spaceHorizontally).toHaveBeenCalledWith([
        this.node.first,
        'hyphen',
        this.node.last,
      ], { padding: 5 });
    });

  });

});
