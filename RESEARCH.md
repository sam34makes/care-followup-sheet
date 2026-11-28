# Research behind Follow-up Sheet

Reviewed 28 November 2026. The project asks a narrow question: what can a
patient or caregiver write down during a conversation so that a pending test,
referral, or appointment is easier to follow up on later?

## What the evidence says

**Follow-up can fail between ordering, communicating, and acting.** A systematic
review of 19 ambulatory studies found missed follow-up across laboratory and
imaging settings. Estimates varied substantially with the study population,
test type, and how researchers defined follow-up. The review searched studies
from 1995–2010. Treat the results as evidence that the problem exists, rather
than an estimate of today's risk for a patient or practice.
[Callen et al., Journal of General Internal Medicine, 2012](https://pubmed.ncbi.nlm.nih.gov/22183961/)

**A useful plan names a responsible party and a time.** AHRQ's Re-Engineered
Discharge toolkit asks clinical teams to record pending tests, when results are
expected, who will review them, and how patients will hear about them. AHRQ's
2024 health literacy toolkit also recommends assigning follow-up tasks, asking
how patients prefer to be contacted, and establishing a clinic process to track
referrals. These are practice recommendations, and they support leaving
responsibility for clinical follow-up with the care team.
[AHRQ discharge toolkit](https://www.ahrq.gov/patient-safety/settings/hospital/red/toolkit/redtool3a.html)
[AHRQ Follow Up with Patients](https://www.ahrq.gov/health-literacy/improve/precautions/tool6.html)
[AHRQ Make Referrals Easy](https://www.ahrq.gov/health-literacy/improve/precautions/tool21.html)
[ASTP/ONC SAFER guide, practice 2.4](https://healthit.gov/resources/2025-safer-guide-test-results-reporting-and-follow-up/)

**Getting the result and discussing it are separate steps.** In a 2023 survey
across four US academic medical centers, 7,520 of 7,859 people who answered the
preference question favored continuing immediate release of results. Some
reported more worry, particularly after results they perceived as abnormal.
The overall survey response rate was 18.8%, and participants had already used
a portal. This describes those respondents' views, not every patient's needs.
MedlinePlus explains why interpretation depends on the test and the broader
clinical context.
[Steitz et al., JAMA Network Open, 2023](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2802672)
[MedlinePlus lab results guide](https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/)

## Existing approaches and the gap we chose

| Approach | What it offers | Where the worksheet fits |
| --- | --- | --- |
| [AHRQ Question Builder](https://www.ahrq.gov/questions/question-builder/online.html) | Helps people prepare a list of questions before a visit. | Record the answers afterward as a short row with a contact, timing, and next step. |
| [AHRQ discharge tools](https://www.ahrq.gov/patient-safety/settings/hospital/red/toolkit/redtool3a.html) | A practice-led process for preparing a comprehensive discharge plan. | Bring a personal list of just the open follow-ups alongside the official plan. |
| [ASTP/ONC SAFER guide](https://healthit.gov/clinical-quality-and-safety/safer-guides/) | Organization-level practices for reporting, escalation, and clinical accountability. | A worksheet that people can fill out across care settings, with paper as an option. |

The combination is the differentiator: an editable and printable list focused
on open follow-ups, with no account, no portal connection, and no collection of
worksheet entries. This is a scoped design choice, not a claim that no similar
worksheets exist.

## How the research shaped the design

- **Record the team's timing.** The timing field accepts the exact wording the
  person was given, including an approximate timeframe. There are no default
  medical deadlines or urgency colors. An empty field stays empty.
- **Distinguish conversation from completion.** The checkbox records a plan
  discussed with the care team. It does not mark a test as reviewed, a referral
  as completed, or a concern as resolved. The tool keeps the medical record and
  official instructions separate from personal notes.
- **Use one main message and everyday words.** The interface shows one fictional
  example and uses the same labels on the screen and in print. A blank printable
  version works without JavaScript. These choices draw on CDC's guidance about
  emphasizing the main message and grouping related information.
  [CDC Clear Communication Index](https://www.cdc.gov/ccindex/tool/description-examples-parta.html)
- **Minimize sensitive information.** The app asks for no identifiers or result
  values. It uses temporary page state and treats notes as literal text.
  Printing or saving a PDF is a user-controlled action. Saved copies, browser
  features, extensions, and the device are outside the app's control.

## Research method and limits

This was a rapid review of outpatient and discharge follow-up studies, official
practice guidance, patient tools, and portal research. Searches covered missed
test results in ambulatory care, pending results at discharge, referral tracking,
immediate portal release, and patient visit preparation. We read the most
relevant sections of the original studies and agency guidance and distinguished
observed findings from product design inferences. The sources are predominantly
US-based. Follow-up channels and roles vary by setting, which is why the
worksheet leaves those choices to the user and their team.

The sources support the need for clearer communication. They do not establish
that this worksheet prevents missed diagnoses, improves clinical outcomes, or
works across every care setting. Browser tests use synthetic entries. A next
evaluation would ask patients and caregivers to fill, print, and explain a
synthetic plan, and ask clinic reviewers whether the labels create confusion
about who owns follow-up.
