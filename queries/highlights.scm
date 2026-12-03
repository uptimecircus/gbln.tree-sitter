; Copyright 2026 Vivian Voss. Licensed under the Apache License, Version 2.0.
; SPDX-License-Identifier: Apache-2.0

(comment) @comment

(key) @property

[(int_type) (float_type) (string_type) (bool_type) (null_type)] @type

(type ["<" ">"] @punctuation.bracket)
(value ["(" ")"] @punctuation.bracket)
["{" "}" "[" "]"] @punctuation.bracket

; Values coloured by the family of their type hint
(_ type: (type (int_type))    value: (value (content) @number))
(_ type: (type (float_type))  value: (value (content) @number))
(_ type: (type (string_type)) value: (value (content) @string))
(_ type: (type (bool_type))   value: (value (content) @boolean))
(_ type: (type (null_type))   value: (value (content) @constant.builtin))

(typed_array type: (type (int_type))    (element) @number)
(typed_array type: (type (float_type))  (element) @number)
(typed_array type: (type (string_type)) (element) @string)
(typed_array type: (type (bool_type))   (element) @boolean)
(typed_array type: (type (null_type))   (element) @constant.builtin)

(escape) @string.escape
