// RepeatAny nodes are used for `a*` regular expression syntax. It is not
// rendered directly; it just indicates that the [Repeat](./repeat.html) node
// loops zero or more times.

import { createParserType } from './node.js';

export const RepeatAnyType = createParserType({
  minimum: 0,
  maximum: -1,
});
