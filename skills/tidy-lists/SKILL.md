---
name: tidy-lists
description: Use when a BlogNews editor asks to clean up, merge, rename, add or delete tags, authors, press sources, bloggers or sections of blognews.am, to fix which words add a tag by themselves, or to check the ads, their dates and their shares.
---

# Tidy the lists

Show, then act: a change to a tag, an author or an ad shows on every post and page that uses it, at once, and several
of them cannot be undone. The whole list of proposed changes is shown first; they are made only after the editor's
yes, and only the ones shown.

## The routine

1. **Read** what is there (`find_tags`, `find_authors`, `list_sections`, `list_ads`). A search word has three letters
   at least; without one, tags come most used first.
2. **Propose** in one table: what it is now, what it becomes, how many posts it touches, whether it can be undone.
   Ten changes at most in one table.
3. **Ask** once. The editor may strike lines out.
4. **After the yes,** make the changes one by one and report each: done, or the tool's sentence.

## Tags

- **Doubles** are one subject under two names: another spelling, singular and plural, a full name and a surname.
  Join them with `save_tag`: the smaller tag saved under the bigger one's `name` is joined into it, with its posts.
  It cannot be undone, so the table names which one stays.
- **Armenian and Russian.** A tag has a `name` and a `name_ru`. Two tags that are one subject in the two languages may
  be one tag with both names; propose it, and ask before treating them as one.
- **Words.** `words` add the tag to a post by themselves, `not_words` keep it away; `words` given to `save_tag`
  replace the old ones, so send the whole list. How a word matches: `read_help`, topic `authors-tags-topics`.
- **Deleting.** `delete_tag` takes the tag off every post and cannot be undone. Join instead whenever the subject
  lives on under another tag. Propose deleting only a tag that means nothing, and show how many posts carry it.

## Authors

- A changed name (`save_author`) shows on all the author's posts at once.
- A press source's `site` is how a new press post finds its author. A source with no site, or with a link shortener
  as its site, is worth proposing a fix for.
- Joining two authors and moving one between press sources and bloggers are done in the panel: say so, don't
  imitate them by renaming.
- `delete_author` takes the author out of the lists; the posts keep the name.

## Sections

`save_section` adds or renames one. Deleting a section is done in the panel, which asks where its posts go.

## Ads

- `list_ads`: each banner with its place, dates and share, and the places that are hidden.
- Worth telling the editor: a banner whose last day is within a week or has passed, a place whose paid banners are
  all off, a hidden place that still holds paid banners.
- A change (`save_ad`) keeps a place's paid shares at 100: the others' new shares go in `other_shares`. Show the
  shares before and after.
- `delete_ad` cannot be undone. Propose switching it off first.
