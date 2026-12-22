# OPAC V9: build plan

Last updated 22 Dec 2026.

## Where we are

**Stopped here on 22 Dec 2026.** No V9 code is written yet. Four loan and calendar settings and the opening hours were changed live in Koha ([change log](v9-change-log.md)). Nothing else on the server was changed.

**This repository is public.** Server details, backup steps and reader counts are in `private/v9-server-notes.md`, on the library's Mac only. Git ignores that folder; never commit it.

| Stage | State |
|---|---|
| 1. Decisions, access, baseline | **Nearly done.** Left: six open decisions, two server access tasks (private notes), the desk's half of the test order |
| 2. Backup and rehearsal | **Started.** Progress is in the private notes |
| 3a. Foundations in our code | Not started. Nothing blocks it |
| 3b. Design research and audit | Not started. Brief written: [design worksheet](v9-design-audit.md). Nothing blocks the research |
| 4 to 9 | Not started. F1, F5, F6 and F7 from stage 4c are already live |

**Pick up here**

1. **You:** the "Do next" list in `private/v9-server-notes.md`.
2. **Desk staff:** finish the test order: slip, "ready" email, self-checkout.
3. **Claude:** start 3b with the research, and 3a on a new branch from `main`. Neither needs the server.
4. **You:** the open decisions in [section 5](#5-decisions-needed). 3 comes first, then 7 and 8.

To resume, open a new session in this folder and say: "Continue V9 from *Where we are* in `opac/current/audits/v9-bilingual-plan.md`."

---

**V9 is one release.** It replaces the earlier split into v8.4, v8.5, v9 and v9.1. It brings Arabic and English, a new sign-in page and home page, the Click & Collect changes, restricted areas and one fines policy, searches that find variant names, a researched redesign of every page, and the open bug fixes.

**In short**

- Nine stages. Stages 3 to 5 (design and our code) don't need the server, so they can run while the backup and rehearsal are arranged.
- **Pages are designed before they are built.** Stage 3b studies the best library sites, audits every page of ours, and gives you page plans to approve. Stage 5 builds them.
- **Nothing on the server changes until a backup of `INSTANCE` exists, is stored somewhere else, and has been restored once as a test.**
- **The language pack can't be installed for one instance only.** Its files are shared by every Koha on the server. Arabic can be *switched on* for `INSTANCE` only, and that is the plan ([stage 7](#stage-7-server-work-on-the-live-instance)).
- Variant names are already switched on and work, but only for books whose names are linked to an authority record: 4.6% on 22 Dec. The work is linking names. The reindex is for the Arabic letters (stage 7b).
- Readers see nothing new until stage 9, apart from the settings already changed on 22 Dec and better search results from stage 7.

---

## 1. Stages and dependencies

| Stage | What | Needs first | Who |
|---|---|---|---|
| 1 | Decisions, access and a baseline | — | Library, server team |
| 2 | Backup, then a rehearsal on a copy | 1 | Server login holder |
| 3a | Foundations in our code | — | Claude |
| 3b | Design research and audit of every page | — ; readers for the sessions | Claude, you, five or six readers |
| 4 | Click & Collect, restricted areas, fines policy | 3a; the dialog's page plan from 3b; decisions 7 and 8 | Claude, then desk staff |
| 5 | Every page built to its approved plan, with its Arabic | 3a; page plans approved in 3b | Claude, then the Arabic reviewer |
| 6 | Koha data clean-up | 2 (backup) | Library staff |
| 7 | Server work on the live instance | 2 passed, 6 done | Server login holder |
| 8 | Full test | 4, 5, 7 | Everyone |
| 9 | Go-live and aftercare | 8 passed | Library |

```mermaid
flowchart LR
  S1[1 Decisions] --> S2[2 Backup and rehearsal]
  S2 --> S6[6 Data clean-up] --> S7[7 Server work]
  S3[3a Foundations] --> S4[4 Click and Collect, policies]
  S3 --> S5[5 Pages and Arabic]
  D3[3b Design research and audit] --> S4
  D3 --> S5
  S1 --> S4
  S1 --> S5
  S4 --> S8[8 Full test]
  S5 --> S8
  S7 --> S8 --> S9[9 Go-live]
```

**The order matters in six places**

1. Backup before clean-up, because the clean-up edits thousands of items.
2. Clean-up, authority linking and any index setting **before** the reindex, so it runs once.
3. A Koha update, if one is planned, before stage 8. Otherwise the tests cover a version that is about to be replaced.
4. Language pack before stage 8. Real Arabic pages can't be tested without it.
5. The Click & Collect code, report 34, staff script and notices go live together. The new rules don't work in halves.
6. Design research before page plans, and page plans before code. Measure v8.3 first, or there is nothing to compare V9 with.

**Restricted areas (C7) and the fines policy (C8) are part of V9,** so V9 can't ship without them. C7 was decided on 22 Dec. C8 was approved the same day.

---

## 2. The stages

### Stage 1: decisions, access and a baseline

- [ ] Answer the open decisions in [section 5](#5-decisions-needed).
- [x] The server team's agreement: given, as the user reported on 22 Dec.
- [ ] Finish the server access tasks in the private notes. No server address, user name or password goes in this repo.
- [x] Confirm the instance name and version (22 Dec). Commands below say INSTANCE; the real name is in the private notes.
- [ ] Place one real Click & Collect order in v8.3, from order to collection (item 9). **Ordered 22 Dec;** desk staff still have to finish it. Without it we can't tell a V9 fault from an old one.
- [x] Record today's behaviour (22 Dec, [worksheet](v9-stage-1.md) parts B and D): 21 searches with their result counts, including names spelled more than one way in English and Arabic; page times; the current value of every setting V9 touches.

**Passed when:** the server team has agreed in writing, and the baseline is saved.

### Stage 2: backup and rehearsal

The commands, file locations and progress are in the private notes.

**Backup**

- Back up this instance only, with uploaded files, and check that both files open.
- Copy them off the server the same day, compare checksums, and store them encrypted, with a second copy. They hold patron data, so they never go in this repo or a synced folder.
- Separately, save the current OPACUserCSS, OPACUserJS, HTML customizations, notices and report 34, so ordinary faults never need a full restore.

**Rehearsal on a copy**

- [ ] Restore the backup on a separate machine, not the live server. This is the proof that it works.
- [ ] **Before anything else, turn off its email and keep it off the network,** so it can't write to real readers.
- [ ] Install the language pack there and check that English pages are unchanged.
- [ ] Do the variant-name steps from stage 7 there, and **time the reindex**.
- [ ] Read this instance's Zebra settings. Searches on 22 Dec show that it already treats أ/ا and ى/ي/ی as the same letter, which Koha's standard settings don't.
- [ ] Never edit index files that other instances share. Put changed copies in this instance's own folder.
- [ ] Add the two pairs it still treats as different, for our instance only (decision 13): **ك/ک** (كتاب finds 1,453, کتاب finds 4) and **ة/ه** (البلاغة finds 378, البلاغه finds 2). Then test ء at the end of a word.
- [ ] Remove the pack and restore the database once, to practise the way back.

**Passed when:** the copy works from the backup alone, the reindex time is known, and each rollback has been done once. **If the restore fails, stop:** stages 6 and 7 don't start.

### Stage 3: foundations and design

**3a. Foundations in our code**

- [ ] New branch from `main`. All files take the number `_V9`; v8.3 moves to `opac/legacy/v8.3/`.
- [ ] **Repair the test harness first.** `test.js` and `layout-test.js` time out and use Koha 25.05 pages. Rebuild from 25.11, in English and Arabic.
- [ ] **Stop reading English.** About 20 places would fail silently on an Arabic page:

| In `OPACUserJS_V8.3.js` | What breaks in Arabic |
|---|---|
| Line 1761, reads "… results" | The result count, and what depends on it |
| Lines 2257, 2554, 3411, read "checked out" / "on loan" | On-loan books lose their status in results, record page and cart |
| Line 638, reads "Card number" | The sign-in label doesn't become "ITS number" |
| Line 2642, matches record labels | Record details keep Koha's wording and order |
| Line 4005, reads "Advanced" | The advanced search pull-out may not open |
| Lines 1605, 2612, 3119, read whole sentences | Empty messages and the "Details for:" prefix come back |

Use Koha's classes, IDs and codes. Where Koha gives only words, match both languages.

- [ ] **One dictionary** for our roughly 250 phrases, with Arabic's six plural forms and shared date and number formats. It goes in the Arabic tab of the `opacheader` entry, so English readers download nothing extra. Prove first that Koha keeps a `<script>` there; if not, it goes in OPACUserJS.
- [ ] **Test with Koha's own `opac-rtl.css`.** Arabic pages load it *in place of* `opac.css`, so earlier right-to-left checks don't carry over. The file is already public on our server.
- [ ] Put the opening hours in one place that every feature reads: main library hall 9:00 am to 9:30 pm, Zawaya 9:00 am to 8:00 pm, Monday to Saturday, closed Sunday (tentative). Koha's own tool holds **one set of hours per library**, so it takes the main hall's (**set on 22 Dec**); the Zawaya's live in our settings. Both cover the Click & Collect ready times of 10:30 am and 6:30 pm.

**3a passed when:** English pages behave as in v8.3, the harness passes, and nothing decides by reading an English word alone.

**3b. Design research and audit**

Your aims, 22 Dec: important information is given and highlighted; actions are clearly stated; lesser-used actions are tucked away; screen space is used; the site feels intuitive and quick. The [design worksheet](v9-design-audit.md) turns each into something we can measure, and lists every page.

- [ ] **Research first.** Study the leading discovery layers (Primo, Blacklight, BiblioCore, Aspen and others), bilingual Arabic catalogues, library websites and the best Koha OPACs, all with the same eight tasks. Read the published reader studies in full.
- [ ] **Measure v8.3.** Record what fills the first screen, visible actions, clicks and time per task. These are the figures V9 has to beat.
- [ ] **Audit every page** for layout, hierarchy, affordances, actions, finding the way, wording, empty and error states, access, both languages and speed.

| Group | Pages | Depth |
|---|---|---|
| A | Sign-in, home, results, item page, Click & Collect, cart, your summary | Full audit and new layout |
| B | All settings and account pages: details, password, messages, charges, histories, lists | Full audit, one shared layout |
| C | Advanced search, new arrivals, most popular, authorities, library page | Audit and fixes |
| D | Password reset, errors, blocked records, Koha's hold page, downloads, messages | Quick check, shared parts |
| E | Browse, course reserves, consents, routing lists, recall: open today, perhaps unused | Keep, hide or switch off (decision 16) |

- [ ] **Watch five or six readers** do the same eight tasks (decision 15). No names are recorded.
- [ ] **Discuss the principles.** For each one: who uses it, what the evidence is, whether it suits our readers, whether Koha allows it, then adopt, adapt or reject, with the reason.
- [ ] **Page plans** for Group A and the shared settings layout: phone and desktop, English and Arabic together. You approve each one (decision 17).

**Four levels for actions.** Main: always visible, one per page or book. Second: visible but quieter. Occasional: one "More options" menu. Technical: last in that menu, or removed. Overdues, money owed, orders ready and filters in use are never hidden.

**Watch for:** the design system still decides how things look. Page weight must not grow: our CSS and JavaScript are already 423 KB on every page before compression. Results took up to 6.9 seconds on 22 Dec, so save page loads where possible.

**3b passed when:** the research and findings are written, v8.3's figures are recorded, and you have approved the page plans.

### Stage 4: Click & Collect, restricted areas and the fines policy

**4a. Click & Collect**


| # | Item | How | Watch for |
|---|---|---|---|
| C1 | **One order per copy** (CR-4) | Koha has no such rule, so our dialog enforces it: no Reserve once a copy is ordered. The button reads "On order", or "Reserved" for a loaned book. A small report lists copies with an order, without reader details | It isn't watertight: staff, Koha's own hold page (`&manual=1`) and two readers clicking together can still create a second order. A daily list for staff catches those. Koha still says "Available" for an ordered book until staff pull it, so the button needs that new report |
| C2 | **Combined slips** (CR-1) | Koha prints one slip per book. Staff choose "Confirm hold" instead of "Print slip and confirm" for each book, then one button prints a slip per reader | Split by **desk** as well as by issuable or read-only. Zawaya books wait at a different desk, so one slip can't cover both |
| C3 | **Combined emails** (CR-2) | *Ready:* Koha setting, the digest option on the "Hold filled" message, with a `HOLDDGST` notice in our branding. *Order received:* Koha can't combine these. Turn them off and let the on-screen confirmation do the job, or send one from a scheduled server job | The digest joins only books checked in before Koha next sends its email queue. It is set per reader, so existing readers need a bulk update on the server |
| C4 | **Book photos on the pull list** (CR-3) | Add the record number to report 34 and show the cover in the PDF | Books without a cover show a blank box. Wait for images to load before printing |
| C5 | **Block orders for fines or overdues** | *Fines:* Koha setting `maxoutstanding`. The dialog already passes on Koha's reason, but only after the reader confirms; show it first, in plain words. *Overdues:* Koha doesn't check these for holds, so our dialog does, and lists the books to return | A restriction set by Koha's overdue notices would also block orders, but it blocks borrowing too. That is a choice for C8 |
| C6 | **No-show rule** | A monthly report counts uncollected orders per reader; staff then apply a Koha restriction with an end date | **Koha can't tell a no-show from a finished read-only visit today**, because staff end those by cancelling the hold. Give each its own cancellation reason first. Counts are only fair from that day on |

C1 reverses a v8.2 choice, so these change with it: the dialog's "ordered by another reader" text (both languages), the slip's footer, staff checklist step 5b, and `ExpireReservesAutoFill`, which has nobody left to pass a book to. Queues that already exist should run out, not be cancelled.

**Two faults found in the live v8.3 dialog on 22 Dec, to fix here:**

- [ ] The "Done" button's label turns dark blue on brown on hover, a contrast of about 1.1 to 1. Koha's own hover colour wins over ours. Check every button in the dialog, including keyboard focus.
- [ ] The dialog offers days the library is closed. On 22 Dec it offered Friday 25 December, a closed day in Koha's calendar. Read the closed days from Koha. Report 34's "Ready by" has the same gap.

Build order: C1, C5, C4, C2, C3, C6. C1 sets the rules the others describe. C6 goes last because it needs separate cancellation reasons before it can count anything.

**4b. Restricted areas (C7): decided 22 Dec**

| | Decision |
|---|---|
| Hidden | Every location starting "First Floor Z-" (Zawaya). Rarities stay visible |
| Hidden from | Culture Générale (Std 1-2), Culture Générale (Std 3-4), Collegiate I (5-7), Patron, Dars Burhani |
| Still visible to | Collegiate II & Higher Studies, Teacher, Asateza Kiram, Library |

Set with `OpacHiddenItems` (what to hide, empty today) and `OpacHiddenItemsExceptions` (who still sees it). The exceptions list holds only Library (`L`) today; add `S-CT`, `T` and `T-KG`. `OpacHiddenItemsHidesRecord` is already on, so a title with no other copy disappears completely.

- The December 2024 Zawaya draft says other students may request its books through the catalogue. This decision replaces that line.
- Koha has **one hidden list and one exceptions list**. Every hidden area is hidden from the same categories.
- The exceptions list names who may see. A category added to Koha later loses the Zawaya until it is added there.
- Koha matches location names exactly, so the stray tabs (stage 6) come first or books slip through.
- Public reports ignore this setting. New arrivals (report 37) and the new home page figures must leave the Zawaya out themselves.
- Search totals and filters may still count hidden books. Test with an account from each hidden category.

**4c. Overdue and fines policy (C8): F1 to F7 approved 22 Dec**

Old and new values for each are in the [change log](v9-change-log.md). **F1, F5, F6 and F7 went live on 22 Dec.** F2, F3 and F4 go live with V9, once readers are told.

Your steer, 22 Dec: no major changes, just streamline. Read from Koha the same day.

**What stays exactly as it is**

| Category | Books | Loan | Renewals | Fine per day |
|---|---|---|---|---|
| Std 1-2, Std 3-4 | 5 | 10 days | 2 of 10 days | Rs 10 after 2 days' grace |
| Std 5-7, Std 8-11 | 10 | 15 days | 2 of 15 days | Rs 10 after 2 days' grace |
| Teacher | 5 | 30 days | 1 of 30 days | None |
| Asateza Kiram | 10 | 45 days | 1 of 30 days | None |
| Patron | 5 | 14 days | 1 of 14 days | None |

Any overdue book, or owing more than Rs 200, already blocks borrowing. The block lifts when the books are back. Once the 2 days' grace pass, the fine counts from the first day. A reminder email goes out by default one day before and on the due date.

**Approved tidying**

| # | Today | Change | Why |
|---|---|---|---|
| F1 | Koha's calendar has no weekly closed day, so books fall due and are fined on Sundays. | Mark Sunday closed | Matches the opening hours |
| F2 | No overdue notice is switched on for any category | Email after 3, 7 and 14 days, in our branding, for every category | A reader is blocked and fined today without being told |
| F3 | Dars Burhani has no rule, so it gets unlimited books due the same day | Give it the Std 8-11 rule | The only category without one |
| F4 | An overdue book blocks borrowing but not new orders | Block new orders too (C5) | One rule for both |
| F5 | Owing Rs 100 stops renewals, Rs 200 stops borrowing and orders | Rs 200 for all three | One number to remember |
| F6 | Std 8-11 probably can't order lendable Manshuraat (not tested): item-level holds are off for that one rule and forced on for the others | Force | A slip from the October changes. The project log says every rule was set to Force |
| F7 | "Allowed for 8-11" books go to Asateza Kiram for 30 days, all others for 45 | 45 for both | One loan length per category |

**Still unanswered, and unchanged until then:** whether lendable Manshuraat should stay free of fines; a maximum fine per book; online renewal, which is off.

**Who it affects on day one.** The counts are in the private notes. Readers with overdue books are already blocked from borrowing; F4 would stop their new orders and F2 would email them. Tell them first.

- Notices and fines need Koha's scheduled jobs. Check that each one runs, and that fines are really being charged.
- The no-show rule (C6) uses a Koha restriction, which also stops borrowing, including at the self-checkout machines.

**Passed when:** both policies are set on the rehearsal copy, a test reader from each hidden category finds no Zawaya book by search, link, list or New arrivals, and staff have walked through order, pull, slip, email, collect and cancel with two test readers, including both readers trying for the same copy.

### Stage 5: sign-in, home and the other pages

**Build from the page plans approved in 3b.** The sign-in and home designs below came before the research, so 3b tests them too and may change them. Build in this order, checking each against its figures before the next: shared parts, results, item page, home and sign-in, summary and settings, then the rest.

For every page: the main task never waits for the extras, a block hides if its data fails, no reader's data appears in public figures, and both languages are designed together.

**Sign-in page**

- **The form comes first.** ITS number, password, Show password, Log in. It works before anything else loads.
- **Beside it (below on phones), a look inside the library:** a slow fan of new covers from report 37, one line of figures, and "Open now, until 5:00 pm" from the library's hours.
- **The language switch at the top**, so a reader can choose before signing in.
- **Help underneath:** forgotten password, email, and opening hours for the main hall and the Zawaya. No Front Office section.

Report 37 is already public and holds no patron data. Whether cover images load for a signed-out visitor needs a test; the generated BookCover is the fallback.

**Home page, in reading order**

| Block | What it gives the reader | Where the data comes from |
|---|---|---|
| **Greeting and next step** | Name, Gregorian and Misri dates, then the one thing that matters now. A suspension or overdue comes first, with how to fix it (C9); then an order ready, a book due, or a suggestion | Part B has the counts. Suspensions are new: read from Koha's account page |
| **New arrivals** | The cover fan and "3 new titles since your last visit" | Report 37, Part G |
| **My library** | Loans, due soon, orders, books read this academic year | Part B |
| **Ways in** | Four to six doors: Arabic books, English books, Zawaya, new this month, most borrowed, "Surprise me" | Saved searches; one small report |
| **The library in numbers** | Titles, books borrowed this month, new this term, most borrowed | New public report, cached. Fills the empty `#aj-stats` slot |
| **Library information** | Open now, a link to the hours page (C10), notices, events | Koha news, one shared set of hours |

Later, when they exist: the scanned books (needs the Karachi server) and library PC time.

**Left out on purpose:** reader leaderboards and class rankings, because small groups would identify people; and streaks or badges, because they reward visits rather than reading.

**Check before building the figures:** the Misri date is calculated and can differ from the Dawat calendar by a day.

**The language switch.** English | العربية in the header of every page, using Koha's own language link. It reloads the page, so it is as fast as the server: on 30 Oct, about 0.8 s for the home page and 5 s for search results.

**Other pages**

| # | Item | How |
|---|---|---|
| C9 | Account alerts | The home page's "next step" card: overdues, a suspension with its end date and reason, fines, an expired account. Each says how to fix it |
| C10 | Library hours page | A Koha page with opening, check-out and check-in times. The sign-in help, "Open now" and Click & Collect ready times must agree with it |
| C11 | Layout fixes, mobile first | Items 4 to 7 below, then a check on a real phone and tablet. There is no record of one for v8.3 |
| C12 | Loading screen | Today it waits 1.2 s while the old page stays up. Show it after about 0.4 s, so quick pages don't flash |
| C13 | Phone icon and title | The live icon is 28 × 28 px. Use 180 × 180 px on a solid background, and set the title to "Maktabat Aljamea" |

**Arabic text.** Write the dictionary, the Arabic tabs (header, sign-in help, home, footer, hours) and the Click & Collect emails. The reviewer reads them on the page, not in a spreadsheet.

**Passed when:** every Group A and B page matches its approved plan and beats v8.3's figures from 3b, or the exception is agreed; both languages pass the harness on every page; and the reviewer has signed off the Arabic.

### Stage 6: Koha data clean-up

- [ ] Strip the stray tab from the shelf locations, and add the two missing locations (item 12). On 22 Dec it was **12,444 items in three locations**: Ground Floor Reference 8,769, Z-STS/SMB 2,258 and Z-Fateh 1,417. Try 10 items first, then the rest in batches.
- [ ] Agree the order with the recataloguing plan (14 Oct). Its batch fixes edit nearly every record between November and February. Do any clean-up of author names **before** authority linking, or the links are made to names about to change.
- [ ] Run the weekly check that no Reference or Zawaya item is borrowable (item 11).
- [ ] Review the All/All loan rule (item 13).
- [x] **Measure the authority links.** Done 22 Dec: 4.6% of names and 4.3% of subjects are linked. See stage 7b.

**Passed when:** no location ends in a tab, and the share of linked headings is known.

### Stage 7: server work on the live instance

Do this outside opening hours, with a named person able to undo it. **Take a fresh backup first and copy it off the server.**

**7a. Language pack**

What "for my instance only" can mean in Koha:

| | Shared with other instances | `INSTANCE` only |
|---|---|---|
| Arabic page files | **Yes.** They go into Koha's shared folder | |
| Koha's cache | **Yes.** The installer clears it for every active instance, so pages may be slower for a moment | |
| Arabic offered to readers | | **Yes.** Koha ignores a language that an instance hasn't ticked, even if the reader's browser asks for it |
| Staff settings pages | Arabic appears as a new, unticked choice | |

A private set of page files for one instance is technically possible, but updates would no longer reach it. Not recommended.

- [ ] Ask the server team to confirm that no other instance already has Arabic ticked. If one does, it would switch on there the moment the files arrive.
- [ ] Install, then check that `ar-Arab` is listed:

```bash
sudo koha-translate --install ar-Arab
```
```bash
sudo koha-translate --list
```

- [ ] Check our OPAC and one other instance's: both still in English.
- [ ] Add the Arabic names of the item types in Koha's admin.
- [ ] Leave Arabic off for readers until the stage 8 trial.

**7b. Variant names in search**

**Variant names already work here.** The setting `IncludeSeeFromInSearches` was on when read on 22 Dec. A search for "Достоевский" finds *The Idiot*, whose own record has no Cyrillic, because its author is linked to an authority record. Other Dostoevsky books aren't found that way: their authors are plain text, spelled several ways, with no link. **So the work is linking names to authorities, not the reindex.** Koha reindexes each book as it is linked.

- [x] Count the links (22 Dec, reports 40 and 41): **1,982 of 43,270 names are linked (4.6%)** and 2,070 of 48,475 subjects (4.3%). 853 of 1,877 personal name authorities hold variants. So variants can help fewer than 1 name in 20 today, until more are linked.
- [ ] Preview the linking of unlinked headings. `--test` changes nothing:

```bash
sudo koha-shell INSTANCE -c "/usr/share/koha/bin/link_bibs_to_authorities.pl --test --link-report"
```

- [ ] Read the report with a cataloguer. Expect it to miss names spelled differently from the authority heading, such as "Dostoevsky, Fyodor" against "Dostoyevsky, Fyodor, 1821-1881". Those need the recataloguing plan's author clean-up, starting with the most borrowed authors.
- [ ] Run the real linking only if the matches are right, because it edits catalogue records.
- [ ] Turn on automatic linking for new and edited records (`AutoLinkBiblios`, off today), so the gap doesn't grow back. Try it on the rehearsal copy first.
- [ ] If the rehearsal passed, add the ك/ک and ة/ه pairs now (decision 13), in this instance's own Zebra folder. **This is what needs the full reindex.**
- [ ] Leave `IncludeSeeAlsoFromInSearches` off, as it is: it adds *related* names, not variants, and would bring in unrelated books.
- [ ] Reindex this instance only:

```bash
sudo koha-rebuild-zebra --full --verbose INSTANCE
```

**While this runs, searches miss books,** because a full reindex empties the index first. Allow the time measured in stage 2. Loans and returns by barcode don't use this index, but have staff check both.

- [ ] Repeat the 21 baseline searches. Variant spellings should find more, and nothing found before should be missing.
- [ ] Check that variant names don't appear in results or filters. Koha is written to hide them.

Later changes to an authority record reach its linked books by themselves, so this isn't a regular job. Koha postpones authorities linked to many books to a scheduled job; confirm that it runs.

**Passed when:** English OPACs are unchanged, the baseline searches pass, and no errors appear in the logs.

### Stage 8: full test

First on the rehearsal copy, then on the live catalogue with test readers and the preview method already in use, so readers don't see it.

| Test | Covers |
|---|---|
| **Automated** | Harness, contrast, target size, overflow, unnamed controls: every page, both languages, light and dark, at 360, 390, 768, 1024 and 1440 px |
| **Design** | The eight tasks from 3b with the same kinds of reader, compared with v8.3: clicks, time, wrong turns. First-screen content and visible actions, page by page |
| **Journeys** | Sign in; search, order, collect; reserve a loaned book; renew; follow an alert to its fix; switch language midway through each |
| **Readers** | Nothing borrowed, overdue, fined, suspended, expired, Std 1–7, staff, signed out |
| **Click & Collect** | Two readers and one copy; several books across both desks; read-only; a no-show; the pull list and slips on the real printer; the emails in Gmail and on a phone |
| **Arabic** | Every page by the reviewer; searches with and without hamza and vowel marks; long titles; mixed Arabic and English |
| **Search** | The 21 baseline searches, variant names, filters, relevance order |
| **Real devices** | iPhone Safari, an Android phone, an iPad, a library PC, and the kiosk, which must be unchanged |
| **Failure** | A report that fails, slow connection, JavaScript off, a cover that is missing |
| **Weight and speed** | No slower than the stage 1 baseline. English pages carry none of the Arabic dictionary |
| **Rollback** | Return to v8.3 and forward again, timed |

For the live Arabic trial, Arabic is ticked but the switch is hidden. A reader whose browser prefers Arabic, and who has never chosen a language, would still get Arabic. Keep the trial to one quiet evening, then untick Arabic again.

**Passed when:** no open fault stops a reader from signing in, searching, ordering or renewing in either language, and you, the desk staff and the Arabic reviewer have each said yes.

### Stage 9: go-live and aftercare

1. Fresh backup, copied off the server.
2. At least two weeks before, tell staff and readers: the new order rule, combined slips, and the overdue policy with its start date.
3. In one quiet session, save the old values in the project log. Set the overdue notices (F2), the Dars Burhani rule (F3) and the hidden areas, then paste: notices and reports, staff script, HTML customizations with their Arabic tabs, OPACUserCSS, OPACUserJS.
4. Tick Arabic after English in `OPACLanguages`, and turn on the switch.
5. Run the ten-minute check: sign in, search, order, slip, email, renew, both languages, one phone, the kiosk.
6. Watch for two weeks: the daily list of double orders, unsent emails, error logs, questions at the desk. Existing queues for ordered books run out; don't cancel them.
7. Update INSTALL.md and the project log, and commit.
8. No-shows count from this day only. Review after one term before applying the rule.

---

## 3. If something goes wrong

Use the smallest step that fixes it.

| Problem | Way back | What is lost |
|---|---|---|
| Fault in our pages or scripts | Paste the v8.3 files | Nothing |
| Click & Collect rules | Paste v8.3 files, report 34, staff script and notices together | Nothing |
| Arabic pages | Untick Arabic in `OPACLanguages` | Nothing. English at once |
| Language pack upsets the server | `sudo koha-translate --remove ar-Arab` | Nothing |
| Poor search results after 7b | Turn the setting off and reindex again | Search is incomplete during the reindex |
| Wrong authority links or locations | Correct them from the saved report, in a batch | Staff time |
| Database damaged | Load the backup into `INSTANCE` | **Every loan, return and order since the backup.** Last resort, with the server team |

`koha-restore` is for an empty server. It isn't made to run over a working instance, and it restarts the web server for every instance.

---

## 4. Everything in V9

| Item | Stage |
|---|---|
| Arabic and English with one switch | 3, 5, 7a, 9 |
| New sign-in page and home page, library figures | 3b, 5 |
| Design research, and an audit of every page | 3b |
| New layouts for results, item page, summary and settings | 3b, 5, tested in 8 |
| Variant names in search, Zebra reindex | 6, 7b |
| Backup and tested restore | 2 |
| C1 to C6, Click & Collect | 4 |
| C7, hide restricted areas | 4b, live in 9 |
| C8, overdue and fines policy | 4c, live in 9 |
| C9 to C13, alerts, hours, layout, loading, icon | 5 |
| 1, 2. Sign-in help lacks Front Office hours; hours disagree between desks | Decided, built in 5 |
| 3. Project log and INSTALL.md still call v8.3 "when pasted" | 3 |
| 4. Most popular says "in the past months" with the number missing | 5 |
| 5. Search history shows raw codes and two delete controls | 5 |
| 6. Footer watermark ends in a hard edge on iPhone | 5, 8 |
| 7. Gender choices stacked under their labels | 5 |
| 8. Design system: `?language=ar` should be `ar-Arab`; `h3` defined twice; cream logo is the blue file | 3 |
| 9, 10. One real order in v8.3; finish the staff checklist | 1, 8 |
| 11, 12, 13. Borrowable-item check, stray tabs, All/All loan rule | 6 |
| 14. Star ratings off (optional) | 9 |
| 16. Search loses relevance order when a filter is on | Ask in 1, retest after 7b |
| 17. Consider turning HTTP/3 off in Cloudflare | 1 |
| 18. Confirm Plack is on | **Done 22 Dec:** on |

**Decided separately**

- **15. Koha updates.** The server team decides, best before stage 8.
- **Kiosk v2** (Arabic, "Submit" renamed). It has its own version and machines, so V9 only has to leave it unharmed.
- **Later:** scanned books and library PC time.

---

## 5. Decisions needed

**Decided on 22 Dec 2026**

| # | Decision | Answer |
|---|---|---|
| 1 | Arabic files | Shared on the server, switched on for `INSTANCE` only |
| 2 | Arabic reviewer | You |
| 5 | Opening hours | Main library hall 9:00 am to 9:30 pm, Zawaya 9:00 am to 8:00 pm, both Monday to Saturday. Tentative. Shown on the sign-in page, without Front Office hours |
| 9 | C5: what blocks an order | Any overdue book (F4), or owing more than Rs 200 as now |
| 11 | C7: restricted areas | Hide the Zawaya, not Rarities. See stage 4b |
| 12 | C8: overdue and fines policy | F1 to F7 approved. See stage 4c and the [change log](v9-change-log.md) |
| 14 | Backup storage | This Mac |
| — | Restricted areas and fines policy | Included in V9 |

**Still open**

| # | Decision | Recommendation | Blocks |
|---|---|---|---|
| 3 | Numerals on Arabic pages | 1 2 3. Koha prints them already | Stage 3 |
| 4 | Arabic or Lisan al-Dawat for the interface | Arabic. Koha has no LSD pack | Stage 5 |
| 6 | Which figures may be public | Library totals only | Stage 5 |
| 7 | C1: may a **loaned** book take one reservation? | Yes, one | Stage 4 |
| 8 | C3: drop the "order received" email, or combine it? | Drop it. The dialog already confirms the order | Stage 4 |
| 10 | C6: how many no-shows, and what follows? | Three in a term, then a two-week restriction. Koha's restriction also stops borrowing; if that is too strong, start with a warning | Stage 9 |
| 13 | Zebra's Arabic settings | Keep what the server has and add ك/ک and ة/ه, once the rehearsal passes | Stage 7b |
| 15 | Which five or six readers to watch | A mix: school student, higher studies, teacher, Asateza Kiram, someone who works in Arabic, a newcomer | Stage 3b sessions |
| 16 | Pages that open but may be unused: Browse, Course reserves, Consents, Routing lists, Recall | Hide any that are empty | Stage 5 |
| 17 | The page plans | Approve one at a time, results page first | Stages 4 and 5 |

---

## 6. Message to the server team

In the private notes.

---

## 7. What the language pack does and doesn't translate

Arabic coverage today, for the files a reader meets:

| Koha file | Strings | Translated | Will show in English |
|---|---|---|---|
| OPAC pages (`opac-bootstrap`) | 2,346 | 2,138 (91%) | 208 |
| Messages built in code (`messages`) | 2,032 | 1,687 (83%) | 345 |
| Messages built in the browser (`messages-js`) | 1,457 | 816 (56%) | 641 |

The last two files are shared with the staff side, so many of those gaps never reach a reader. The server gets the files packaged with its own Koha version, so counts may differ slightly.

What it takes for every element to switch:

| Element | How it becomes Arabic | Who |
|---|---|---|
| Koha's menus, buttons, forms, record labels | Language pack | Server, stage 7 |
| Gaps in the pack | Our dictionary now; send the translations to Koha's Weblate so later versions include them | Us |
| Text from OPACUserJS (roughly 250 strings) | Dictionary. Only Click & Collect has Arabic today, and it has not been reviewed | Us, then a reviewer |
| Header, sign-in help, home block, footer | Koha stores one version per language: an Arabic tab on each entry | Us |
| Library news | Arabic tab on each news item. Without one, readers see the English | Library staff |
| Item types ("Book", "Reference") | Koha admin: item types can be translated | Library staff |
| Shelf locations, collections, "Read in library only" | **Koha 25.11.02 can't translate these.** Our dictionary maps them | Us |
| Emails and slips | `TranslateNotices`, plus each reader's preferred language | Stage 5 |
| Titles, authors, subjects | **Never change.** They show as catalogued | — |

---

## 8. What was checked, and what wasn't

Checked on 22 Dec 2026: the public sign-in page (v8.3 is live, no Arabic), this repo, the Drive folder, the 13 Cowork items, and Koha 25.11.02's source, including the backup, restore, language and reindex scripts.

Later the same day: Koha's live settings, loan rules and calendar, authority links, 21 baseline searches, which reader pages open, and basic facts about the server (private notes).

**Not checked:** whether the backup restores, whether fines and notices are really being sent, the Arabic pages with Koha's own right-to-left styles, and other libraries' sites. For the design research, only search summaries have been seen so far.

---

## Sources

- [Koha wiki: installing additional languages](https://wiki.koha-community.org/wiki/Installation_of_additional_languages_for_OPAC_and_INTRANET_staff_client)
- [Koha manual 25.11: I18N/L10N preferences](https://koha-community.org/manual/25.11/en/html/i18npreferences.html)
- [Koha source, 25.11.02](https://github.com/Koha-Community/Koha/tree/v25.11.02-1): `C4/Languages.pm`, `Koha/AdditionalContents.pm`, `Koha/ItemType.pm`, `Koha/AuthorisedValue.pm`, `opac/svc/report`, `debian/scripts/koha-translate`, OPAC templates. For the Cowork items: `C4/Reserves.pm`, `C4/Search.pm`, `C4/Message.pm`, `Koha/Patron.pm`, `Koha/Items.pm`, `misc/cronjobs/patron_emailer.pl`, `misc/cronjobs/holds/cancel_expired_holds.pl`. For the server work: `debian/scripts/koha-dump`, `koha-restore`, `koha-run-backups`, `koha-rebuild-zebra`, `misc/migration_tools/rebuild_zebra.pl`, `misc/link_bibs_to_authorities.pl`, `Koha/Filter/MARC/EmbedSeeFromHeadings.pm`, `C4/AuthoritiesMarc.pm`
- [Koha translation files, 25.11 branch](https://gitlab.com/koha-community/koha-l10n/-/tree/25.11)
