---
name: share-post
description: Use when a BlogNews editor asks to share, post or announce a post of blognews.am on Facebook, Telegram, Instagram or X, to plan the sharing of a scheduled post, to cancel a planned share, or asks where a post was shared.
---

# Share a post

Show, then act: a share is public the moment it is sent and cannot be taken back from here. The channels, the exact
text and the time are shown first, and it goes out only after the editor's yes.

## The routine

1. **Where can it go?** `list_share_channels` with the `post_id`. Take the channels of the post's own site.
   - A channel that is not `ready`: tell its `problem` and leave it out.
   - A channel where the post is already (`posted`, with `posted_url`): say so and leave it out. It goes there a
     second time only when the editor asks for that (`again: true`).
   - Read each channel's `note`: it says what to know before posting there.
2. **Is the post out?** A post on the site is shared now. A scheduled post is planned instead: the text goes out by
   itself when the post goes on the site, and planning again replaces the plan. A post that is off the site is refused:
   offer to put it on the site first.
3. **Write one text** for all the chosen channels, in the post's language:
   - the first sentence is the news itself (who, what) and stands alone within 250 characters, because the shortest
     channel keeps only that much;
   - at most two more short sentences with what matters next;
   - only facts from the post, with names and numbers exact; no invented quotes;
   - no hashtags, no emoji, no "read more" line, no web address: the site adds the link.
4. **Show it:**

   ```
   Post: <title> <url>
   To: <channel names>
   When: now | when the post goes on the site (<time>)
   Text: «…»

   Share it?
   ```

5. **After the yes:** `share_post` with the `post_id`, the `channel_ids` and the `text`. Report each channel: its
   address there, or the sentence of its problem.

## Facebook's banner is made in the panel

The newsroom usually posts to Facebook the banner (the post's picture with its title on it) with the line
«Մանրամասները՝ առաջին մեկնաբանությունում 👇», and the link in the first comment. That banner is made in the panel's
share window. Through the connection Facebook gets the text with the link in it, so never write the "first comment"
line here: there is no first comment. Tell the editor once which of the two they are getting, so they can choose the
panel for the banner.

## Plans

- What is planned for a post: `list_share_channels` with its `post_id`.
- To drop a plan: `cancel_planned_share`, after showing what was planned and a yes.
- A changed text for a planned share is a new plan: show it and ask again.

How sharing works on each platform: `read_help`, topic `sharing`.
