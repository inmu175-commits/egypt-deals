# Facebook posting rules for دليل العروض (Sam's account, config-h)

The full hard rule lives in the 06:00 daily wake prompt. This file keeps the amendments that
arrived between runs so they are not lost with /downloads or /tmp.

## Session start rule (main, 2026-12-15 10:33)

Applies to every Sam posting today, including any scheduled check main approved earlier:

1. Check whether the original session is already open and available before doing anything.
2. If it is not available: do NOT start a browser from saved sign-in, do NOT switch configs,
   do NOT repeat a failed start call. Leave the post ready and skip the slot.
3. Report to main whenever this changes the posting result (slot skipped, or slot posted).

The point: no fresh start of that account, ever, on the agent's own initiative. A skipped slot
is always cheaper than a checkpoint on Sam's account.

## Standing, unchanged

- One saved session only (config-h), never a login, never another config, never config-c.
- One attempt per action; stop at the first checkpoint, warning, identity check or rate limit.
- AI label ON on every post. Links and the affiliate disclosure go in the first comment.
- Before releasing the lease, switch the browser back to Sam Carter's profile and say so.
- Report the page name and avatar the composer showed, plus the post URL.

## Amendments from main, 2026-12-24 10:16 (after the first gold post in 19 days)

1. **Composer rule, not a preference.** Every post publishes from the Page's own composer
   (facebook.com while acting as the Page -> "What's on your mind?" -> Create post dialog).
   Never Business Suite: its composer has no "Add AI label" switch, so a post from there goes out
   without the label. The Page composer's dialog does have the switch, and it must be ON.
2. **Evidence rule.** The screenshot in the report must show the FEED with the post and its
   "AI content" label, not only the post dialog with the first comment. The label has to be visible
   in the picture, not just asserted in the text.
3. **Source rule.** agriprice.gov.eg has published no daily price newsletter since 29 Nov, so the
   daily price post runs on iSagha alone. If the portal comes back, report it to main at once:
   two sources means the numbers can be compared.

## Publishing route that worked (2026-12-24 10:13)

Acquire config-h once (this reaches the already-open saved session; it is not a new sign-in and
main confirmed it is allowed). Switch into the Page from the Page profile's Switch dialog. Open the
home feed's "What's on your mind, <Page>?" -> Create post dialog. Fill the text with
`form-input --mode keystrokes` (value mode types the text twice on this editor), attach the image
through the "Add photos or videos" -> Open picker (the staged session file is listed there), turn
Add AI label ON, Post. Then comment from the post page, switch back to Sam Carter, release.

## Comment box: Enter sends, Shift+Enter breaks (main, 2026-12-28)

The comment box submits on Enter. Typing a multi-line comment in chunks therefore posts each chunk as
its own comment — that happened on 28 Dec (about 20 fragment comments under the Carrefour post). The
post was deleted and republished, which was correct for a page with no followers, but from now on:
a broken comment is deleted on its own, the post stays.

The method that works for a long multi-line comment:
1. Open the post, click the comment box, and dispatch a paste event with the whole text as
   `text/plain` (the editor keeps the line breaks; `execCommand('insertText')` and
   `insertLineBreak` both collapse or ignore breaks there).
2. Read `innerText` back and compare the non-empty lines against the source, line by line, before
   submitting. Anything left over from a test (or a doubled paste) is removed by placing the caret at
   the end and pressing Backspace with the real key-press tool — synthetic Backspace is ignored.
3. Submit with the "Post comment" button, never with Enter.

## Two checks before the last click (main, 2026-12-28 08:21)

1. Comment order. Facebook shows the newest comment first, so posting "comment 1" then "comment 2"
   leaves them reading source-first. Check the order the reader sees before the last click, and post
   the one that should appear on top last.
2. AI-label evidence. The post modal does not show the label. A post may only be reported as labelled
   from a FEED screenshot where "AI content" is visible next to the post.
