// InlineFlag nodes are for inline flags.

import { InlineFlagType } from '../inline_flag.js';
import { PhpRootType } from './root.js';
import { createParserType } from '../node.js';

export const PhpInlineFlagType = createParserType({
  ...InlineFlagType.config,
  flagLabels: PhpRootType.flagLabels,
});
