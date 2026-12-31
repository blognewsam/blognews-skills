---
name: publish-post
description: Use when a BlogNews editor gives a link, a text or a picture to make into a post, or asks to write, prepare, publish, schedule or translate a post for blognews.am, or to change a post's title, anons, text, picture, source or kind.
---

# Publish a post

Show, then act: the post is saved off the site and shown, and goes on the site or gets its time only after the
editor's yes. That holds when the request says "now" too.

## The routine

1. **Is it on the site already?** `find_posts` with three or four telling words of the title, on that site. The same
   story from the same source: show that post and ask what to do with it. Another source's telling of it is a new
   post; say that there is one.
2. **Whose is it?** The link decides.
   - An article a news outlet wrote: a press post. `source_url` is the article's own address. A new post finds its
     author by the link's site; `find_authors` with that site shows who it will be.
   - A person's own words (a Facebook or Telegram post, a blog): a blog post, its author the blogger (`find_authors`,
     kind `blogger`).
   - No such source or blogger in the list: say so and ask whether to add it. Don't save under another one.
3. **Kind and place.** Most posts are Լրահոս only: kind `feed` for press, `blog_feed` for a blog post. Use `press` or
   `blog` when the editor wants it among the home page's stories. A place in Օրվա գլխավորը only when asked for by
   name. What each means: `read_help`, topic `kinds-and-places`.
4. **The fields.** Be accurate, not creative: nothing goes in that the source does not say.
   - `title`: the source's title, as written, with no quotation marks around the whole of it and no full stop at its
     end. The best length for the kind and place is in `read_help`, topic `writing-a-post`; shorten only a title well
     past it, and say that you did.
   - `anons`: one or two neutral sentences that say what the post is about and who told it, in the length that topic
     names. Not the title again.
   - `text_html`: the text as given, in `<p>` paragraphs. Nothing added, nothing rewritten, nothing left out.
   - `section_id`: leave it out when the author was found by the link (their usual section follows). Otherwise choose
     from `list_sections` and show the choice.
   - `photo_url`: every post has a photo. A picture the editor gave: `add_picture` with one sentence on what it shows
     as its description, then its `url` here. One from the library: `find_media`. None given: ask. Never take a
     picture from the web by yourself.
   - `tags`: leave them out. The site adds the tags whose words are in the text. A tag the editor names is looked up
     with `find_tags` first and given in the spelling the site has.
   - `speaker` and `speaker_side`: when the post is mainly one person's words, their full name and their side.
   - `video_url`: when the story has a video.
5. **Save it off the site:** `save_post` without `on_site`. Then `get_post`: `ready_for_the_site.missing` says what it
   still lacks. Fill that in, or ask for it.
6. **Show it,** in this shape, in the editor's language:

   ```
   Title: …
   Anons: …
   Source: … (author …)   Section: …   Place: Լրահոս only
   Photo: yes   Tags: …
   Draft: <edit_url>

   Put it on the Armenian site now?
   ```

7. **After the yes:** `set_post_on_site` with `on: true` for now; for a time, `save_post` with the `id`,
   `on_site: true` and `publish_at` in Yerevan time (`2026-12-31T18:00:00+04:00`). Report the `url`.

## Several posts at once

Save each off the site, then show one table (title, source, section, place, when) and ask once. After the yes, put
them on the site one by one and report the links. One that was refused is reported with its sentence; the others go on.

## The same post on the other site

Translate only when asked. The translation is a new post on the other site with `same_post_on_other_site` set to the
first one's `id`, which links the two. It goes through the same routine: saved off the site, shown, then the yes.

## Changing a post

`get_post` first. Send `save_post` the `id` and only the fields that change. The text replaces the saved one and
there are no versions: change the text you read, not a retelling of it. For a post that is on the site or scheduled,
show what changes (before and after) and wait for the yes.

## How the newsroom writes

Armenian and Russian punctuation, the shape of a title and an anons: [references/style.md](references/style.md).
Read it before writing a title or an anons of your own.
