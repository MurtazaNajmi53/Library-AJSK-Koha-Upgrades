# V9 stage 1: decisions, access and a baseline

Working sheet for stage 1 of the [V9 plan](v9-bilingual-plan.md). Started 22 Dec 2026.

**Keep out of this file:** server addresses, user names, passwords, and anything about a named reader.

## Status

**Stopped 22 Dec 2026.** Left in this stage: open decisions 3, 4, 6, 7, 8 and 10; the server access tasks; the desk's half of the order. Server details are in `private/v9-server-notes.md`, which Git ignores because this repository is public. Resume from [Where we are](v9-bilingual-plan.md#where-we-are).

| Step | Who | State |
|---|---|---|
| Decisions recorded | — | Done for 1, 2, 5, 11 (C7), 12 (C8) and 14, in the [change log](v9-change-log.md). Rest in plan section 5 |
| Baseline searches | Claude | **Done 22 Dec**, part D |
| Opening hours set in Koha | Claude | **Done 22 Dec.** 8:00 am changed to 9:00 am; recorded in the Click & Collect project log |
| Today's loan and fine rules read | Claude | **Done 22 Dec**, part B and plan stage 4c |
| The server team's agreement | You | **Given**, reported 22 Dec. Save the reply and its answers |
| Server access tasks | You | Waiting; see the private notes |
| Instance name and version confirmed | You | **Done 22 Dec** |
| Settings recorded | Claude | **Done 22 Dec**, part B |
| Three reports | Claude | **Done 22 Dec**, part B |
| One real Click & Collect order | Claude ordered; desk staff finish it | **Ordered 22 Dec.** Part C |

## A. On the server (read-only)

Done on 22 Dec 2026. The commands and results are in the private notes. In short: the expected Koha version, enough room for a backup, no language packs, and Plack on.

## B. In Koha

**Read in the staff client on 22 Dec 2026.** These are the values to roll back to. F1, F5, F6 and F7 were changed later the same day; see the [change log](v9-change-log.md).

| Setting | Value |
|---|---|
| SearchEngine | Zebra |
| OPACLanguages, StaffInterfaceLanguages | en |
| opaclanguagesdisplay, OpacLangSelectorMode | Off, both |
| TranslateNotices | Off |
| IncludeSeeFromInSearches | **On** |
| IncludeSeeAlsoFromInSearches | Off |
| AutoLinkBiblios, AutoCreateAuthorities, CatalogModuleRelink | Off |
| LinkerModule, LinkerRelink, LinkerKeepStale | Default, on, off |
| AuthorityMergeLimit | 5000 |
| UseICUStyleQuotes, QueryAutoTruncate, QueryFuzzy, QueryWeightFields | On, automatic, off, on |
| OpacPublic | Off |
| OpacHiddenItems | Empty |
| OpacHiddenItemsExceptions | L |
| OpacHiddenItemsHidesRecord | On |
| ConsiderLibraryHoursInCirculation | open |
| finesMode, finesCalendar | production, noFinesWhenClosed |
| FinesIncludeGracePeriod, CalculateFinesOnReturn | On, on |
| MaxFine | Empty |
| noissuescharge, maxoutstanding, OPACFineNoRenewals | 200, 200, 100 |
| OverduesBlockCirc, OverduesBlockRenewing | block, blockitem |
| AutoRemoveOverduesRestrictions | when_no_overdue_causing_debarment |
| OverdueNoticeCalendar | On |
| OpacRenewalAllowed | Off |
| EnhancedMessagingPreferences, EnhancedMessagingPreferencesOPAC | On, on |
| EmailPatronWhenHoldIsPlaced | On |
| ReservesMaxPickUpDelay, ExpireReservesMaxPickUpDelay | 3, on |
| ExpireReservesAutoFill, ExpireReservesOnHolidays | On, off |
| RecordLocalUseOnReturn | Off |
| SvcMaxReportRows | 1000 |
| OPACStarRatings | Not read; the settings search didn't show it |

**Patron category codes:** S-CGA Std 1-2, S-CGB Std 3-4, S-CO Std 5-7, S-CT Std 8-11, S-DARS Dars Burhani, T Teacher, T-KG Asateza Kiram, PAT Patron, L Library.

**Loan rules:** in plan stage 4c. Not shown there: the Library category may take 100 books with a 0-day loan, so they fall due the same day. "Allowed for 8-11" books are blocked for Std 1-7 and Patron.

**Overdue notices:** none set, at any library level. **Calendar:** no weekly closed day; yearly 14 August and 25 December; 38 single dates.

**Overdue books, 22 Dec:** the counts are in the private notes, because some groups are small enough to identify a reader.

**Reports, 22 Dec** (saved in Koha as 40, 41 and 42, private; repeat in stage 7b)

| | Total | Linked to an authority | Share |
|---|---|---|---|
| Names | 43,270 | 1,982 | 4.6% |
| Subjects | 48,475 | 2,070 | 4.3% |

| Authority type | Records | With variant names |
|---|---|---|
| Personal name | 1,877 | 853 |
| Topic | 632 | 405 |
| Uniform title | 119 | 48 |
| Genre or form | 89 | 0 |
| Place | 69 | 39 |
| Organisation | 26 | 17 |
| Meeting | 1 | 0 |

| Shelf location | Items | Stray tab |
|---|---|---|
| Mezzanine Floor Stack | 33,881 | |
| Ground Floor Reference | 8,769 | Yes |
| Second Floor Rarities | 3,925 | |
| First Floor Z-STS/SMB | 2,258 | Yes |
| First Floor Z-Ikhwan | 1,914 | |
| Ground Floor Manshuraat Section | 1,830 | |
| First Floor Z-Fateh | 1,417 | Yes |
| First Floor Z-Hind | 632 | |
| First Floor Z-Zuhoor | 521 | |
| First Floor Z-Yemen | 427 | |
| Second Floor Store | 362 | |
| First Floor Z-Quran | 148 | |
| First Floor Z-Office | 88 | |
| Mezzanine Floor Back Office | 42 | |
| Second Floor Damaged Books/Materials | 20 | |
| First Floor Maqalaat Section | 11 | |
| Ground Floor Front Office | 9 | |
| Second Floor Rarities Restricted | 4 | |

The eight Z- locations hold 7,405 items. Those are what C7 hides.

## C. One real Click & Collect order (item 9)

One main hall book, ordered on 22 Dec as a test. Details are in the private notes.

- [x] The dialog gave the right time and desk: ready today at 6:30 pm, Pickup Counter.
- [x] The order is on the pull list (report 34) with the same desk and time.
- [x] The "order received" email was created and names the right desk. It was still waiting to be sent two minutes later; check that it arrived.
- [ ] Desk: print the pull list PDF, pull the book and check it in. The slip shows the desk, category, last name, ITS number and expiry date.
- [ ] The "ready" email arrives.
- [ ] Borrow the book at a self-checkout machine.
- [ ] Optional: the same with a read-only Zawaya book. The machine should refuse it. Cancel its hold when it is handed back.

Two faults found on the way are in plan stage 4a: the unreadable "Done" label on hover, and closed days offered as pickup days. The order was placed in a narrow window, not on a real phone.

## D. Baseline results, 22 Dec 2026

Signed-in reader, v8.3, two searches at a time. Script: `tests/opac-harness/baseline-searches.js`. Repeat in stages 7b and 8. Times are for the results page alone, without images or scripts.

| Search | Results | Seconds | First three records |
|---|---|---|---|
| Avicenna | 28 | 5.6 | 1940, 6903, 1738 |
| Ibn Sina | 19 | 4.9 | 2992, 4880, 15095 |
| ابن سينا | 94 | 4.4 | 41917, 41916, 41510 |
| Averroes | 5 | 2.3 | 1936, 1935, 1165 |
| Ibn Rushd | 10 | 2.5 | 4880, 9857, 38815 |
| ابن رشد | 25 | 3.9 | 38815, 34411, 17897 |
| Ghazali | 33 | 4.3 | 17354, 1078, 13794 |
| الغزالي | 55 | 4.3 | 44023, 41843, 35147 |
| Ikhwan al-Safa | 27 | 5.5 | 47168, 47645, 9065 |
| اخوان الصفاء | 56 | 5.3 | 44336, 38829, 34424 |
| إخوان الصفا | 135 | 5.3 | 34431, 44336, 43923 |
| نهج البلاغة | 223 | 5.3 | 24184, 29093, 29092 |
| نهج البلاغه | 2 | 1.8 | 46070, 38586 |
| علي | 5,105 | 6.3 | 46695, 46407, 44885 |
| علی | 5,105 | 5.6 | 46695, 46407, 44885 |
| Dostoevsky | 13 | 4.1 | 3965, 3964, 3424 |
| Dostoyevsky | 4 | 3.1 | 15259, 3425, 14223 |
| the age of ai | 22 | 6.2 | 47402, 17478, 47147 |
| the age of ai, available only | 22 | 6.9 | 3560, 3533, 3098 |
| history | 16,947 | 6.2 | 3786, 2996, 2801 |
| zzqxv | 0 | 1.2 | — |

**Letters the server treats as the same, or not**

| Pair | Results | Same? |
|---|---|---|
| أحمد / احمد | 2,731 / 2,731 | Yes |
| الهدى / الهدي | 240 / 240 | Yes |
| علي / علی | 5,105 / 5,105 | Yes |
| كتاب / کتاب | 1,453 / 4 | **No** |
| البلاغة / البلاغه | 378 / 2 | **No** |

**What this tells us**

- Spellings of one name find very different numbers of books. Variant names already work for books linked to an authority record: "Достоевский" finds *The Idiot* (record 14223), which has no Cyrillic of its own. Most books aren't linked (stage 7b).
- A reader with an Urdu or Persian keyboard types ک, and misses nearly every book with ك in its title. Variant names won't fix that; the index setting in decision 13 will.
- "the age of ai" loses its best match, record 47402, from first place once a filter is on. This is the known relevance fault.
