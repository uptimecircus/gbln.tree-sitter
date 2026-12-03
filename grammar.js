// Copyright 2026 Vivian Voss. Licensed under the Apache License, Version 2.0.
// SPDX-License-Identifier: Apache-2.0
/**
 * Tree-sitter grammar for GBLN (Goblin Bounded Lean Notation), specification 1.0.
 * Keys are optional on every entry so that mixed and object arrays reuse the
 * keyed forms; the type family is a node of its own so highlight queries can
 * colour values by type without predicates.
 */
module.exports = grammar({
  name: 'gbln',

  extras: $ => [/\s/, $.comment],

  rules: {
    document: $ => repeat($._entry),

    _entry: $ => choice($.pair, $.object, $.array, $.typed_array),

    pair: $ => seq(optional(field('key', $.key)), field('type', $.type), field('value', $.value)),

    object: $ => seq(optional(field('key', $.key)), optional(field('type', $.type)), '{', repeat($._entry), '}'),

    array: $ => seq(optional(field('key', $.key)), '[', repeat($._entry), ']'),

    typed_array: $ => seq(optional(field('key', $.key)), field('type', $.type), '[', repeat($.element), ']'),

    key: _ => /[A-Za-z_][A-Za-z0-9_]*/,

    type: $ => seq('<', choice($.int_type, $.float_type, $.string_type, $.bool_type, $.null_type), '>'),
    int_type: _ => /[iu](8|16|32|64)/,
    float_type: _ => /f(32|64)/,
    string_type: _ => /s[0-9]+/,
    bool_type: _ => 'b',
    null_type: _ => 'n',

    // Value text outranks comments, so ':|' inside a value stays text.
    value: $ => seq('(', optional($.content), ')'),
    content: $ => repeat1(choice($._text, $.escape, $._nested)),
    _nested: $ => seq('(', repeat(choice($._text, $.escape, $._nested)), ')'),
    _text: _ => token(prec(1, /([^()\\]|\\[^\\()nrt])+/)),
    escape: _ => token(prec(1, /\\[\\()nrt]/)),

    // Elements yield to comments, so ':|' after an element starts a comment.
    element: _ => token(prec(-1, /[^\s\[\]]+/)),

    comment: _ => token(seq(':|', /.*/)),
  },
});
