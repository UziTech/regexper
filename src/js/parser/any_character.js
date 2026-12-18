// AnyCharacter nodes are for `*` regular expression syntax. They are rendered
// as just an "any character" label.

import { createParserType } from './node.js';

export const AnyCharacterType = createParserType({
  type: 'any-character',

  render() {
    return this.renderLabel('any character');
  },
});
