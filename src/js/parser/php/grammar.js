import grammar from './grammar.peg';
import { createTypes } from '../parser.js';
import { PhpRootType } from './root.js';
import { PhpInlineFlagType } from './inline_flag.js';
import { PhpEscapeType } from './escape.js';
import { PhpCharsetEscapeType } from './charset_escape.js';

export const types = createTypes({
  Root: PhpRootType,
  InlineFlag: PhpInlineFlagType,
  Escape: PhpEscapeType,
  CharsetEscape: PhpCharsetEscapeType,
});
export default { grammar, types };
