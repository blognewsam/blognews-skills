---
name: daily-digest
description: Use when a BlogNews editor asks for the daily digest, the day's main topics («Օրվա գլխավոր թեմաները», «Главные темы дня»), a summary of today's stories of blognews.am for Telegram, or to post it.
---

# The daily digest

Show, then act: the digest is public the moment it is posted and cannot be taken back from here. The whole text is
shown first, and it is posted only after the editor's yes.

## The routine

1. **Can it be posted?** The digest goes to the Telegram channel of one site. `list_share_channels`: if that site has
   no Telegram channel that is `ready`, say so before writing. The text can still be written for the editor to post
   by hand; `share_digest` would be refused.
2. **Was it posted today?** `get_history` for today (`day`, a Yerevan day): a line about the daily digest means it
   went out. Say so and ask whether another one is wanted.
3. **The stories:** `get_digest_stories` for the site. They come in order: the topics several voices spoke on, then
   the day's top posts. Each has its `title`, `anons`, `voices` and the `url` to put under its line.
4. **Write it** in the site's language, about 900 characters in all:
   - a first line with the heading and the date («Օրվա գլխավոր թեմաները», «Главные темы дня»);
   - one line per story, in the order given; at most two minor ones may be left out. Each is one factual sentence of
     at most 140 characters, with the story's `url` on the next line:

     ```
     ▪️ <one sentence>
     <url>
     ```

   - a last line inviting readers to the site, or none;
   - one fitting emoji may start a line; no hashtags;
   - only facts from the stories. The link to the site's page of the day is added by the site: don't write it.
5. **Show** the text exactly as it will be posted, and the channel it goes to. Ask: post it?
6. **After the yes:** `share_digest` with the `site` and the `text`. Report its `message`. If it is refused as too
   long (one Telegram message), shorten the lines, show it again and ask again.
