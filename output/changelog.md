# Changelog — feat(TEST-6): Periodic Work Record - Weekly (CLS-101)

## Summary

This release implements the Periodic Work Record - Weekly (CLST001) screen end-to-end for the CLS module. A new React frontend provides a form for auto-generating document numbers, selecting year/month, fetching user areas with defined weekly schedules, recording scope-of-work checkboxes (A1–A7) and per-row statuses, managing exceptions via a popup dialog, and uploading attachments. A new list screen offers multi-condition search (All/Any), add/remove search rows, reload, and export to Excel and CSV. On the backend, four new endpoints were added to the existing ClsPeriodicWorkRecordWeekliesController (generate-doc-no, fetch-user-areas, search, export) alongside four new DTO classes. Integration patches corrected error-detail extraction in all catch blocks.

## New Files

| Path | Description |
|------|-------------|
| `ifac-x cls/src/api/repositories/periodicWorkRecordWeeklyRepository.js` | API repository with 9 functions |
| `ifac-x cls/src/pages/cls/PeriodicWorkRecordWeekly/PeriodicWorkRecordWeeklyForm.js` | React form component |
| `ifac-x cls/src/pages/cls/PeriodicWorkRecordWeekly/PeriodicWorkRecordWeeklyList.js` | React list component |
| `ifac-x-phase2server/src/ifaccls/Ifaccls.Dto/PWRWeekly/PWRWeeklyGenerateDocNoResponse.cs` | DTO for generate-doc-no |
| `ifac-x-phase2server/src/ifaccls/Ifaccls.Dto/PWRWeekly/PWRWeeklyFetchUserAreasResponse.cs` | DTO for fetch-user-areas |
| `ifac-x-phase2server/src/ifaccls/Ifaccls.Dto/PWRWeekly/PWRWeeklySearchRequest.cs` | DTO for search endpoint |
| `ifac-x-phase2server/src/ifaccls/Ifaccls.Dto/PWRWeekly/PWRWeeklySaveRequest.cs` | DTO save payload |
| `ifac-x cls/src/__tests__/PeriodicWorkRecordWeeklyForm.test.js` | 12 unit tests (AC1–AC11, AC20) |
| `ifac-x cls/src/__tests__/PeriodicWorkRecordWeeklyList.test.js` | 9 unit tests (AC12–AC19) |

## Modified Files

| Path | What Changed |
|------|-------------|
| `ifac-x-phase2server/.../ClsPeriodicWorkRecordWeekliesController.cs` | Added 4 new endpoints + DTO using directives |
| `ifac-x cls/src/utility/constants/sidebar.js` | Added CLST001 entry to clsTransactions |
| `ifac-x cls/src/App.js` | Added 2 imports and 2 routes for new screens |

## Test Results

**21 tests — 21 passed, 0 failed**
