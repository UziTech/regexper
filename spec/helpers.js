import ParserState from '../src/js/parser/parser_state.js';

export function parseAs({ grammar, types }, str, type) {
  const parser = new grammar.Parser(str, undefined, types);
  const node = parser[`_read_${type}`]();

  if (node.setup) {
    node.setup(new ParserState());
  }

  return node;
}

export function testEach(title, obj, func, only) {
  for (const str in obj) {
    const content = obj[str];
    // eslint-disable-next-line no-restricted-globals
    (only ? fit : it)(`${content ? 'parses' : 'does not parse'} "${str}" as a ${title}`, function() {
      expect(typeof content).toBe("object");
      const actual = func(str);
      if (content === null) {
        expect(actual).toEqual({});
      } else {
        for (const prop in content) {
          if (typeof actual[prop] === "function") {
            expect(actual[prop]()).toEqual(content[prop]);
          } else {
            expect(actual[prop]).toEqual(content[prop]);
          }
        }
      }
    });
  }
}
