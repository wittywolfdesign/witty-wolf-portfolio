/* The seasonal layer. This is the ONE place for its dates and its switch.

   christmas: tree in the footer, bells under the meta line, Santa hat on
              the hero wolf and on Witty
   fireworks: New Year bursts in the home hero
   kings:     the Three Kings walking to the tree in the footer

   The site is static, so the check runs in the visitor's browser against
   their own date (see the inline script in Base.astro). Every range is
   inclusive on both ends and repeats every year; a range that runs over
   New Year is fine. Set `enabled` to false to switch everything off
   regardless of date. */
export const season = {
  enabled: true,
  christmas: { from: { month: 12, day: 1 }, to: { month: 1, day: 6 } },
  fireworks: { from: { month: 12, day: 31 }, to: { month: 1, day: 1 } },
  kings: { from: { month: 1, day: 5 }, to: { month: 1, day: 6 } },
};
