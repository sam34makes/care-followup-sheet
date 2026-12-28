# Follow-up Sheet

A private, printable worksheet for patients and caregivers keeping track of
tests, referrals, and appointments after a visit.

[Download the offline worksheet](https://github.com/sam34makes/care-followup-sheet/archive/refs/heads/main.zip) ·
[Print the blank PDF](downloads/follow-up-sheet.pdf) ·
[Read the research](RESEARCH.md)

1. Unzip the download and open **docs/index.html** in a browser.
2. Add an item and record what you're waiting for, who to contact, and the
   timeframe the care team gave you.
3. Write the next step you discussed or a question you still need to ask.
4. Select **Print or save as PDF** and keep the copy somewhere private.

The worksheet supports conversations with a care team. Use the team's
instructions for medical decisions and urgent concerns. A confirmed plan
records a conversation, and the worksheet does not send reminders or track
whether care occurred.

## Privacy and local use

The static app has no server-side form, accounts, analytics, or third-party
scripts. It processes notes in the page, without application storage or a
network submission. Refreshing, closing, or leaving the page discards notes.
When there are notes, the page asks the browser to check with you first. Some
browsers, mainly on phones, may close it without asking, so print or save first.
Printed sheets and saved PDFs remain under your control, and your browser,
print service, or extensions may have their own behavior.

To preview changes over HTTP, serve only the site directory on your own
computer and open http://127.0.0.1:8794:

~~~sh
python3 -m http.server 8794 --bind 127.0.0.1 --directory docs
~~~

## Similar tools

- The University of Minnesota's
  [Track Your Medical Tests and Procedures](https://www.takingcharge.csh.umn.edu/sites/default/files/Track%20Your%20Medical%20Tests_2016.pdf)
  is a paper table of tests, dates, and results. Use it for results you already
  have. This worksheet is for what you are still waiting for, so it asks who to
  contact, when to expect an update, and what to do next.
- [RESEARCH.md](RESEARCH.md#existing-approaches-and-the-gap-we-chose) compares it
  with AHRQ's question builder and discharge tools, and the SAFER guide.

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
