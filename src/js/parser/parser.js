// This function is used in each grammar.js file to build the Canopy types map.
// Each grammar can overwrite whichever types it wants by passing the nodes object.

import { RootType } from './root.js';
import { RegexpType } from './regexp.js';
import { MatchType } from './match.js';
import { MatchFragmentType } from './match_fragment.js';
import { AnchorType } from './anchor.js';
import { SubexpType } from './subexp.js';
import { SubroutineType } from './subroutine.js';
import { CharsetType } from './charset.js';
import { CharsetEscapeType } from './charset_escape.js';
import { CharsetRangeType } from './charset_range.js';
import { LiteralType } from './literal.js';
import { EscapeType } from './escape.js';
import { AnyCharacterType } from './any_character.js';
import { RepeatType } from './repeat.js';
import { RepeatAnyType } from './repeat_any.js';
import { RepeatOptionalType } from './repeat_optional.js';
import { RepeatRequiredType } from './repeat_required.js';
import { RepeatSpecType } from './repeat_spec.js';
import { CommentType } from './comment.js';
import { PosixType } from './posix.js';
import { InlineFlagType } from './inline_flag.js';

export function createTypes(nodes = {}) {
  return {
    Root: nodes.Root || RootType,
    Regexp: nodes.Regexp || RegexpType,
    Match: nodes.Match || MatchType,
    MatchFragment: nodes.MatchFragment || MatchFragmentType,
    Anchor: nodes.Anchor || AnchorType,
    Subexp: nodes.Subexp || SubexpType,
    Subroutine: nodes.Subroutine || SubroutineType,
    Charset: nodes.Charset || CharsetType,
    CharsetEscape: nodes.CharsetEscape || CharsetEscapeType,
    CharsetRange: nodes.CharsetRange || CharsetRangeType,
    Literal: nodes.Literal || LiteralType,
    Escape: nodes.Escape || EscapeType,
    AnyCharacter: nodes.AnyCharacter || AnyCharacterType,
    Repeat: nodes.Repeat || RepeatType,
    RepeatAny: nodes.RepeatAny || RepeatAnyType,
    RepeatOptional: nodes.RepeatOptional || RepeatOptionalType,
    RepeatRequired: nodes.RepeatRequired || RepeatRequiredType,
    RepeatSpec: nodes.RepeatSpec || RepeatSpecType,
    Comment: nodes.Comment || CommentType,
    Posix: nodes.Posix || PosixType,
    InlineFlag: nodes.InlineFlag || InlineFlagType,
  };
}
