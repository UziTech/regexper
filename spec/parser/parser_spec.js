import { createTypes } from '../../src/js/parser/parser.js';
import { RootType } from '../../src/js/parser/root.js';
import { RegexpType } from '../../src/js/parser/regexp.js';
import { MatchType } from '../../src/js/parser/match.js';
import { MatchFragmentType } from '../../src/js/parser/match_fragment.js';
import { AnchorType } from '../../src/js/parser/anchor.js';
import { SubexpType } from '../../src/js/parser/subexp.js';
import { SubroutineType } from '../../src/js/parser/subroutine.js';
import { CharsetType } from '../../src/js/parser/charset.js';
import { CharsetEscapeType } from '../../src/js/parser/charset_escape.js';
import { CharsetRangeType } from '../../src/js/parser/charset_range.js';
import { LiteralType } from '../../src/js/parser/literal.js';
import { EscapeType } from '../../src/js/parser/escape.js';
import { AnyCharacterType } from '../../src/js/parser/any_character.js';
import { RepeatType } from '../../src/js/parser/repeat.js';
import { RepeatAnyType } from '../../src/js/parser/repeat_any.js';
import { RepeatOptionalType } from '../../src/js/parser/repeat_optional.js';
import { RepeatRequiredType } from '../../src/js/parser/repeat_required.js';
import { RepeatSpecType } from '../../src/js/parser/repeat_spec.js';
import { CommentType } from '../../src/js/parser/comment.js';
import { PosixType } from '../../src/js/parser/posix.js';
import { InlineFlagType } from '../../src/js/parser/inline_flag.js';

describe('parser/parser.js', function() {

  const defaultTypes = {
    Root: RootType,
    Regexp: RegexpType,
    Match: MatchType,
    MatchFragment: MatchFragmentType,
    Anchor: AnchorType,
    Subexp: SubexpType,
    Subroutine: SubroutineType,
    Charset: CharsetType,
    CharsetEscape: CharsetEscapeType,
    CharsetRange: CharsetRangeType,
    Literal: LiteralType,
    Escape: EscapeType,
    AnyCharacter: AnyCharacterType,
    Repeat: RepeatType,
    RepeatAny: RepeatAnyType,
    RepeatOptional: RepeatOptionalType,
    RepeatRequired: RepeatRequiredType,
    RepeatSpec: RepeatSpecType,
    Comment: CommentType,
    Posix: PosixType,
    InlineFlag: InlineFlagType,
  };

  describe('createTypes', function() {

    it('returns the default mapping for all 21 Canopy node types', function() {
      const types = createTypes();
      expect(Object.keys(types).length).toEqual(21);
      for (const [name, expected] of Object.entries(defaultTypes)) {
        expect(types[name]).toBe(expected);
      }
    });

    it('overrides only the specified node types', function() {
      const customRoot = { type: 'custom-root' };
      const customEscape = { type: 'custom-escape' };
      const types = createTypes({
        Root: customRoot,
        Escape: customEscape,
      });

      expect(types.Root).toBe(customRoot);
      expect(types.Escape).toBe(customEscape);

      for (const [name, expected] of Object.entries(defaultTypes)) {
        if (name !== 'Root' && name !== 'Escape') {
          expect(types[name]).toBe(expected);
        }
      }
    });

  });

});
