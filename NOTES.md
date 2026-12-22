# Design notes

The excuse turns on a familiar failure mode: composing the reply
mentally and having the brain file the conversation as done. Setting it
in the shower gives the sentence a concrete image and a built-in delay —
the towel hunt — during which the false memory of having replied sets
in. "Marked us as caught up" is the punchline: the friendship was
updated, the text was not. One standalone sentence, well under the
200-character limit.

`main.ts` is a dependency-free Node 22 program: it validates the line is
a single line within the 200-character limit, writes it to
`/output/entry.txt`, and logs the line and its character count.
