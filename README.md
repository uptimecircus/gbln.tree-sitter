# tree-sitter-gbln

[Tree-sitter](https://tree-sitter.github.io) grammar for [GBLN](https://gitlab.com/gbln.org/gbln) specification 1.0, with highlight queries. Used by the Zed extension; equally usable by Neovim (nvim-treesitter) and Helix.

## Nodes

`pair`, `object`, `array` (mixed and object arrays), `typed_array` with `element`s, `key`, `type` holding one of `int_type`, `float_type`, `string_type`, `bool_type`, `null_type`, `value` with `content` and `escape`, and `comment`. Keys are optional so array items reuse the keyed forms.

## Test

```sh
npx tree-sitter-cli generate
npx tree-sitter-cli test      # parse corpus and highlight assertions
```

The highlight assertions in `test/highlight/` are converted from the VS Code grammar's tests, so every editor is held to the same standard.

## Licence

Apache License 2.0.
