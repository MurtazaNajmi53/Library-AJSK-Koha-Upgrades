# V9 stage 3b: design research and audit

Working sheet for stage 3b of the [V9 plan](v9-bilingual-plan.md). Written 22 Dec 2026. **Not started:** the page list was checked on the live OPAC, and everything else here is a brief.

**Keep out of this file:** reader names, card numbers, and screenshots that show a real account.

## 1. The five aims, and how each is measured

The aims are yours. The targets are proposals: set them after the baseline, not before.

| Aim | What it means on a page | How it is measured | Proposed target |
|---|---|---|---|
| **1. Important information is given and highlighted** | Each page answers the reader's top three questions without a click. One thing stands out most, and it is the right thing | List the questions per page, then check which are answered on the first screen. Five-second test: what do people remember? | 3 of 3 answered at 390 and 1440 px |
| **2. Actions are clearly stipulated** | One main action per page or book. It looks like a button and names its result. If it isn't available, the page says why | Count main actions. Ask readers what each control does before they press it | One main action. Every control understood by 4 of 5 readers |
| **3. Lesser-used actions are hidden away** | Four levels, below. Nothing is more than one menu deep | Count visible controls per page and per result | Fewer visible controls than v8.3, with no task made slower |
| **4. Screen space is used** | More content per screen, not less breathing room between unrelated things | Whole results on the first screen, share of the screen that is content, height of the header area | More whole results than v8.3 at every width, with text and touch sizes unchanged |
| **5. Quick and intuitive** | A reader finds the way without help or wrong turns | Clicks, time and wrong turns for the eight tasks in section 4 | Every task done without help by 4 of 5 readers |

**What can't be traded away:** 4.5:1 contrast, 44 px touch targets, 13 px text (14 px Arabic), keyboard use, and no page heavier than v8.3. Our CSS and JavaScript already add 423 KB to every page before compression.

**Design can't fix the server.** A results page took 1.2 to 6.9 seconds on 22 Dec. Saving a page load helps more than any animation: show the answer in the results so the reader needn't open the book.

### The four levels of action

| Level | Where it sits | Examples |
|---|---|---|
| **Main** | Always visible, filled button | Click & Collect, Reserve, Search, Log in |
| **Second** | Always visible, quieter | Add to cart, Filters, Sort |
| **Occasional** | One labelled "More options" menu | Save to a list, Cite, Print, Share |
| **Rare or technical** | Last in that menu, or removed | MARC view, ISBD view, download formats |

**Never hide:** a suspension, an overdue book, money owed, an order ready to collect, a filter that is switched on, or the way back.

Sort actions into levels by evidence, not opinion. Find out first what usage figures exist (Cloudflare's page counts, Koha's reports). If there are none, use the reader sessions.

## 2. Every page to audit

Checked on the live OPAC on 22 Dec, signed in. "Opens" only means that the page loads.

**Group A: used most. Full audit, new layout, both languages**

| Page | Address |
|---|---|
| Sign-in | `opac-main.pl`, signed out |
| Home | `opac-main.pl` |
| Search results, with filters, Select titles, and no results | `opac-search.pl` |
| Item page: on the shelf, on loan, read-only, several copies, Arabic, no cover | `opac-detail.pl` |
| Click & Collect dialog | Our code |
| Cart, page and pull-out | `opac-basket.pl` |
| Your summary: loans, overdues, orders | `opac-user.pl` |

**Group B: account and settings. Full audit, one shared layout**

| Page | Address |
|---|---|
| Personal details | `opac-memberentry.pl` |
| Change password | `opac-passwd.pl` |
| Messaging settings | `opac-messaging.pl` |
| Charges | `opac-account.pl` |
| Checkout history | `opac-readingrecord.pl` |
| Holds history | `opac-holdshistory.pl` |
| Search history | `opac-search-history.pl` |
| Lists: yours, public, one open list, new list, sharing | `opac-shelves.pl` |

**Group C: other ways to find books**

| Page | Address |
|---|---|
| Advanced search, page and pull-out | `opac-search.pl` with no search |
| New arrivals | Our code |
| Most popular | `opac-topissues.pl` |
| Authority search, its results and one authority | `opac-authorities-home.pl`, `opac-authoritiesdetail.pl` |
| Library page, and the new hours page (C10) | `opac-library.pl`, `opac-page.pl` |

**Group D: small pages that are easy to forget**

- Forgotten password and reset (`opac-password-recovery.pl`)
- Page not found, record blocked, restricted page, maintenance
- Koha's own hold page (`opac-reserve.pl`)
- Add to a list, send or download the cart, send or download a list
- MARC and ISBD views, cover viewer, serial issues, print view
- Messages after an action: signed out, saved, failed, session ended

**Group E: open today, but perhaps nobody needs them**

These five loaded on 22 Dec, though our menus don't point to all of them: Browse our catalog, Course reserves, Your consents, Your routing lists, Recall. Check whether each has any content, then keep it, hide it or switch it off (decision 16).

**Off today** (page not found): privacy, suggestions, tags, reviews, inter-library loans, curbside pickups, discharge. No audit unless you switch one on. The self-checkout kiosk has its own version and isn't part of V9.

## 3. What every page is checked for

| Area | Questions |
|---|---|
| **Purpose** | Why is the reader here? What are the top three questions, in order? |
| **Layout and density** | What fills the first screen? What is empty, and does the gap help? |
| **Hierarchy** | Blur the page: what stands out? Is size, weight and position in the same order as importance? |
| **Affordances** | Does everything clickable look clickable, and nothing else? Is there hover, focus, pressed, busy and off? |
| **Actions** | Which level is each one? Does its label name the result? |
| **Finding the way** | Where am I, how did I get here, how do I go back without losing my search? |
| **Labels and words** | Library jargon, Koha codes, the same thing with two names |
| **States** | Empty, loading, error, one item, hundreds of items, very long titles |
| **Consistency** | Same job, same component, same place |
| **Access** | Contrast, targets, keyboard, screen reader, zoom to 200% |
| **Both languages** | The same order of importance right to left, mixed Arabic and English, Koha's `opac-rtl.css` |
| **Speed** | Time to the first useful content, page loads per task, things that jump |

Severity uses the same 0 to 4 scale as the v8.3 audit: 4 stops a task, 1 is cosmetic. Widths: 360, 390, 768, 1024 and 1440 px.

The v8.2 and v8.3 audits looked for faults page by page. They stay valid and aren't repeated. This one asks whether each page is arranged in the right order, which they didn't.

## 4. The eight tasks

The same tasks are used for other libraries' sites, for v8.3 and for V9, so the three can be compared. Skip any that another site can't show without an account.

1. Find a known book and say whether it is on the shelf, and where.
2. Order it for collection.
3. Find a book on a subject, narrowed to Arabic.
4. Find a book by an author whose name has several spellings.
5. Reserve a book that is on loan.
6. See what is due next, and what is late.
7. Change how the library contacts you.
8. Save three books and come back to them later.

## 5. Research: who to study, and for what

**Discovery layers**

| Site or product | Study it for |
|---|---|
| [University of Washington, Primo NDE](https://orbiscascade-washington.primo.exlibrisgroup.com/nde/home?vid=01ALLIANCE_UW:UW_NDE&lang=en) | The filter button and a clean results page (already on your inspiration list) |
| Princeton, Stanford and Temple (Blacklight) | Availability and location in the results; dense, plain item pages |
| University of Michigan, Library Search | A search built by the library itself, changed after reader feedback |
| A BiblioCore site, such as a large public library | Accounts, lists, covers |
| Aspen Discovery | Editions grouped as one work. It also runs on Koha libraries, so its ideas may transfer best |
| EBSCO Discovery Service, WorldCat Discovery, VuFind | A check that a pattern is common, not one site's habit |

**Arabic and bilingual**

| Site or product | Study it for |
|---|---|
| Qatar National Library, Bibliotheca Alexandrina, NYU Abu Dhabi | The language switch, mixed-script results, right-to-left filters |
| [OCLC's Arabic Discovery Catalog](https://connect.oclc.org/en/arabic-discovery-catalog) | Searching in Arabic script inside an Arabic interface |

**Library websites:** [CSB/SJU](https://www.csbsju.edu/libraries/) and [UCL](https://www.ucl.ac.uk/library/using-library/libraries-and-study-spaces/postgraduate-spaces) from your list, plus three to five more chosen in the first session: home pages, opening hours, help.

**Other Koha OPACs:** two or three of the best, to see what others manage within the same limits.

**Published evidence to read in full.** So far only search summaries have been seen, so nothing here is a finding yet.

| Source | Why |
|---|---|
| [UC library search study](https://escholarship.org/content/qt8h38537z/qt8h38537z.pdf?t=rr7mjx) | Whether item pages show what readers expect |
| Norton and others, 2024, *Journal of Web Librarianship*, doi 10.1080/19322909.2024.2390418 | Primo VE: reported trouble with filters and item page services |
| [University of Arizona, Primo results testing](https://lib.arizona.edu/node/521) | Wording for "not available" |
| [Temple University, results testing](https://sites.temple.edu/assessment/?p=1341) | What readers scan for in a result |
| [University of Michigan, feedback from 1,000 users](https://blogs.lib.umich.edu/library-tech-talk/how-1000-users%E2%80%99-feedback-has-transformed-library-search) | Turning feedback into changes |
| [University of Leeds thesis on Arabic and English students](https://etheses.whiterose.ac.uk/13234/1/%20Munirah%20Abdulhadi-%20100262113%20.pdf) | How bilingual readers search |
| [Baymard, filters for the details a list shows](https://baymard.com/research-articles/have-filters-for-list-item-info) | Which filters readers expect. A shop study, so weigh it with care |
| [Algolia, density and progressive disclosure](https://www.algolia.com/blog/ux/information-density-and-progressive-disclosure-search-ux) | What to show at once and what to hold back. Written by a search company |
| Nielsen Norman Group on progressive disclosure, information scent and visual hierarchy | The general principles. Find the original articles |

**For each site, record:** what a result shows and in what order; whole results on the first screen; visible actions and hidden ones; how availability is worded; where filters sit; how the item page is ordered; the menu; phone against desktop; and one thing it does badly.

**Keep honest notes.** A famous library isn't proof that a pattern works. Mark each principle "tested with readers", "common practice" or "one site's choice".

**Borrow principles, not artwork.** Our own design system decides how things look.

## 6. From principles to our pages

Each principle gets one row, and ends with a decision:

| Principle | Seen where | Evidence | Fits our readers? | Possible in Koha? | Adopt, adapt or reject, and why |
|---|---|---|---|---|---|

**Starting ideas to test.** These are guesses until the research and sessions support them.

| Page | The reader's first questions | Always visible | One click away | Remove or avoid |
|---|---|---|---|---|
| **Sign-in** | How do I get in? Is the library open? | Form, language switch, open now | Forgotten password, hours | Anything that delays the form |
| **Home** | What needs my attention? What's new? | Search, the one next step, new arrivals | Full account, library figures | Rows of zeros, repeated links |
| **Results** | Is this the one? Can I have it? Where is it? | Cover, title, author, year, status, shelf, one action; filters that are on, each removable | Other filters, sort, More options | Publisher detail, repeated library name |
| **No results** | What now? | The search, editable; spelling and wider-search suggestions | Advanced search, ask the library | A dead end |
| **Item page** | Is it here, and can I order it? Is it the right book? | Cover, title, author, status, shelf, main action | Contents, subjects, other copies, similar books | MARC and downloads on the main page |
| **Your summary** | What is due? What is ready? Do I owe anything? | Problems first, then due dates, then orders | History, lists | Tabs that hide an overdue |
| **Settings** | Where do I change this? Did it save? | One Settings area with a shared menu: details, password, messages | Consents, if kept | Read-only fields that look editable |
| **History and lists** | Where is that book I had? | Search within the page, newest first | Export, delete | Wide tables on a phone |

**Known limits**

- Koha keeps each settings page separate. We can give them one menu and one look, but each still saves on its own.
- Personal details can't be edited online today; readers are told to contact the library. The page should look like information, not a form.
- Grouping editions of one work may not be possible in Koha. Check before promising it.
- We rearrange Koha's pages with CSS and JavaScript. Prefer CSS, so nothing jumps while the page loads.

## 7. Reader sessions

- **Five or six readers:** school students, higher studies, a teacher, an Asateza Kiram member, someone who works mainly in Arabic, and one person new to the OPAC.
- About 20 minutes each: the eight tasks, on their own phone where possible. Watch, don't help, then ask what confused them.
- Write down tasks and results only, with no names. Ask permission first, and for the younger students ask their teacher too.
- Repeat with V9 in stage 8. The same tasks show whether the design worked.

## 8. What this stage produces

1. `v9-design-research.md`: notes per site, the principles table and the discussion.
2. `v9-design-findings.md`: one table per page, with severity, and the baseline figures from section 1.
3. A page plan for each Group A page and one for the shared settings layout: phone and desktop, English and Arabic.
4. A list of shared parts to add to or change in the design system.
5. Your decision on each page plan, before stage 5 builds it.
