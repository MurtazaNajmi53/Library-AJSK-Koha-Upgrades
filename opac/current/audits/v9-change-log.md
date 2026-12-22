# V9 change log: approvals and live changes

Every decision approved for V9, and every change made in Koha for it, with the value to go back to. No reader details, passwords or server addresses in this file.

## 1. Policy changes approved on 22 Dec 2026

The user approved all seven (F1 to F7, [plan](v9-bilingual-plan.md) stage 4c). On 22 Dec the user also asked for the four quiet ones to go live at once: **F1, F5, F6 and F7 are live.** F2, F3 and F4 wait for V9 and an announcement to readers. Fill in "Applied" when each goes live.

| # | Where in Koha | Today (go back to this) | New value | Applied |
|---|---|---|---|---|
| F1 | Tools > Calendar, AJSK | No weekly closed day | Sunday closed every week | **22 Dec 2026** |
| F2 | Tools > Overdue notice triggers, AJSK, every category but Library | No delays, no notices | ODUE by email after 3, 7 and 14 days, no restriction | — |
| F2 | Patron categories T and PAT, "Overdue notice required" | No | Yes | — |
| F2 | Notice ODUE | Text last changed 9 Aug 2025; save a copy first | Our branding | — |
| F3 | Circulation rules, AJSK, S-DARS | No rule of its own; All/All gives unlimited books and a 0-day loan | Copy the three S-CT rules (Book, Manshuraat Issuable, Allowed for 8-11) | — |
| F3 | Same page, totals by category, S-DARS | Not set | 10 checkouts, 10 holds | — |
| F4 | OPAC order dialog (our code, item C5) | Overdue books don't block orders | Any overdue book blocks a new order | — |
| F5 | Preference `OPACFineNoRenewals` | 100 | 200 | **22 Dec 2026** |
| F6 | Circulation rules, AJSK, S-CT + Manshuraat Issuable, OPAC item level holds | Don't allow | Force | **22 Dec 2026** |
| F7 | Circulation rules, AJSK, T-KG + Allowed for 8-11, loan period | 30 days | 45 days | **22 Dec 2026** |

**The S-CT rules F3 copies:** 10 books, 15 days, next open day, 2 renewals of 15 days, no renewal before 1 day, Rs 10 a day after 2 days' grace (Rs 0 for Manshuraat Issuable), 10 holds in total and 10 a day, 1 per record, on-shelf holds yes, item-level holds Force, 3-day pickup.

**Not answered, so they stay as they are:** no fine on lendable Manshuraat, no maximum fine, no online renewal.

**Before F2, F3 and F4 go live,** tell the readers concerned. The counts are in the private notes.

## 2. Other decisions, 22 Dec 2026

- Hide the Zawaya, not Rarities, from Std 1–7, Patron and Dars Burhani (C7). Not applied. Today: `OpacHiddenItems` empty, `OpacHiddenItemsExceptions` `L`.
- Opening hours are tentative: main hall 9:00 am to 9:30 pm, Zawaya 9:00 am to 8:00 pm, Monday to Saturday. The sign-in page shows hours only, with no Front Office section.
- V9 also includes design research, an audit of every page and new layouts (plan stage 3b, [worksheet](v9-design-audit.md)). Asked for by the user. Nothing built yet.

## 3. Changes made live

| When | What | Before | After | To undo |
|---|---|---|---|---|
| 22 Dec 2026 | Library AJSK, opening hours | Mon–Sat 08:00–21:30, Sunday blank | Mon–Sat 09:00–21:30, Sunday blank | Administration > Libraries > AJSK |
| 22 Dec 2026 | F1: calendar AJSK, weekly closed day | None | Sunday, "Closed on Sundays". This library only; the 2 yearly and 38 single dates are unchanged | Tools > Calendar > any Sunday > Delete this holiday |
| 22 Dec 2026 | F5: `OPACFineNoRenewals` | 100 | 200 | Preferences |
| 22 Dec 2026 | F6: loan rule S-CT + Manshuraat Issuable, item-level holds | Don't allow | Force | Edit the rule |
| 22 Dec 2026 | F7: loan rule T-KG + Allowed for 8-11, loan period | 30 days | 45 days | Edit the rule |
| 22 Dec 2026 | Backup of our instance, run by the user | — | Details are in the private notes | Nothing to undo |
| 22 Dec 2026 | Reports 40, 41, 42 "V9 check 1 to 3" | Didn't exist | Private, read-only, no reader details | Delete them after stage 8 |
| 22 Dec 2026 | One test order (worksheet part C) | No order | Waiting to be pulled | Cancel it under the account's holds |

F6 and F7 were checked by comparing all 19 Karachi loan rules before and after: only those two values changed. New loan lengths and closed days apply to loans and renewals made from now on; books already out keep their due dates.
