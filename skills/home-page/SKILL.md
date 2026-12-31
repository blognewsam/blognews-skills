---
name: home-page
description: Use when a BlogNews editor asks what is on the home page of blognews.am, to make a post the main story or one of the day's top stories (Օրվա գլխավորը), to take a post out of those places, or asks why a post is or is not on the home page.
---

# The home page

Show, then act: the home page is what every reader sees first. What will be there after the change, and what leaves,
is shown first; the change is made only after the editor's yes.

## The routine

1. **What is there now?** `get_home_page` for the site: the big story and the three small places of Օրվա գլխավորը (an
   empty place is null), then every block with its posts, and the posts taken off the home page.
2. **What does the change move?** `set_home_place` says it in its own description: a new big story sends the one
   before back among the normal posts; a small place is the first free one, and when all three are taken one of the
   three leaves. If the editor cares which small story leaves, free that place first (`place: none` on it).
3. **Can the post take a place?** `get_post`: it has to be on the site, of a kind that takes places, with what the
   place asks for. When it can't, say what is missing; a kind is changed with `save_post`, which is a change to show
   too. The rule: `read_help`, topic `home-page`.
4. **Show it:**

   ```
   Now      big: <title>
            small: <title> · <title> · <title>
   After    big: <title>
            small: <title> · <title> · <title>
   Leaves   <title> (stays on the site as a normal post)

   Change it?
   ```

5. **After the yes:** `set_home_place`. Then `get_home_page` once more and report what the places hold.

## A scheduled post

A place for a post that is not on the site yet is planned with `save_post` (`place`): it takes the place when it goes
on the site. Show the plan and the time, and wait for the yes.

## When asked "what should change?"

Read the home page and say what you see, with times in Yerevan time: a top story older than a day, the same person
or subject in two places, an empty place. These are suggestions to show, not changes to make.

## Done in the panel

The order of the single stories and taking a post off the home page are not in the connection. Say that they are on
the panel's Home page screen.
