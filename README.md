# Follow-up Sheet

A private, printable worksheet for patients and caregivers keeping track of
tests, referrals, and appointments after a visit.

[Open Follow-up Sheet](https://sam34makes.github.io/care-followup-sheet/) ·
[Open the blank printable version](https://sam34makes.github.io/care-followup-sheet/blank.html) ·
[Read the research](RESEARCH.md)

1. Add an item and record what you're waiting for, who to contact, and the
   timeframe the care team gave you.
2. Write the next step you discussed or a question you still need to ask.
3. Select **Print or save as PDF** and keep the copy somewhere private.

The worksheet supports conversations with a care team. Use the team's
instructions for medical decisions and urgent concerns. A confirmed plan
records a conversation, and the worksheet does not send reminders or track
whether care occurred.

## Privacy and local use

The static app has no server-side form, accounts, analytics, or third-party
scripts. It processes notes in the page, without application storage or a
network submission. Refreshing, closing, or leaving the page discards notes.
GitHub Pages serves the code when you use the hosted version. Printed sheets
and saved PDFs remain under your control, and your browser, print service,
or extensions may have their own behavior.

To run from a downloaded or cloned repository, serve only the site directory
on your own computer and open http://127.0.0.1:8794:

~~~sh
python3 -m http.server 8794 --bind 127.0.0.1 --directory docs
~~~

## Contributing

The public site is in **docs/** and uses plain HTML, CSS, and JavaScript. Use
fictional entries for bug reports, screenshots, and tests. Please keep medical
interpretation, generated deadlines, personal identifiers, and remote tracking
out of the worksheet. See [RESEARCH.md](RESEARCH.md) for design boundaries and
evidence limits.

Run the browser checks in a separate terminal while the local server is running:

~~~sh
npm ci
npx playwright install chromium
npm test
~~~

Licensed under [MIT](LICENSE).
