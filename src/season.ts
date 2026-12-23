/* The Christmas layer (tree in the footer, bells under the meta line, Santa
   hat on the hero wolf and on Witty). This is the ONE place for its dates
   and its switch.

   The site is static, so the check runs in the visitor's browser against
   their own date (see the inline script in Base.astro). Both dates are
   inclusive and repeat every year; a range that runs over New Year is fine.
   Set `enabled` to false to switch the whole layer off regardless of date. */
export const season = {
  enabled: true,
  from: { month: 12, day: 1 },
  to: { month: 1, day: 6 },
};
