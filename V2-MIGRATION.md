# UK Heat Pump Map v2 release candidate
This branch integrates the private prototype into the existing static site. It keeps all existing public project photos, legal text, resource links, original CSV snapshot and Vercel configuration. The existing `/projects.html` URL remains an indexable directory when indexing is enabled.
 
The active data.js register has 46 records (13 provisional), 256.95 MW reported capacity and 8 unreported capacities. Existing CSV coordinates, reported temperatures and declared refrigerant classes are retained, with the cited Bunhill 2 temperature discrepancy and R515B blend classification disclosed. Bradford status remains as recorded pending verification. Local photos use repository paths and existing external photos remain links. Credits and permission to use project images require confirmation.
 
## Preview and release checklist
- Confirm Vercel project linked to this repository, with main as production branch.
- Preview this branch. Test map markers, filters, search, both project directories, deep links, mobile layout, photography and contribution/contact links without sending emails.
- Check Industry Intelligence filters, statistics, CSV export and all heat pump walkthrough stages, playback, temperature profiles and p–h chart.
- Review provisional records, source links, photo permissions and any subsequent commissioning updates.
- Verify basemap availability, attribution and usage entitlement. The tile configuration is the same as the existing public site's client-side configuration.
- Before merging, remove the page-level noindex tags, check canonical links and sitemap, preserve the terms and resources, and verify preview protection. Do not modify production DNS or deployment settings for the migration.
- Record the last working production deployment for rollback. Merge only after explicit approval.
 
The prototype's internal release notes and hosting configuration are excluded. The original CSV remains unchanged as a source snapshot; maintain data.js and regenerate projects.html for subsequent changes.

## Reference and photo-credit cleanup
Public project details and CSV exports use external evidence only; the retained legacy CSV is an internal provenance snapshot, not a public citation. Unattributed local images use a neutral, non-linked photo-credit notice. External photo links that pointed only to the old register have been removed; retained external links point to the actual hosted photo. Independent source and image-rights review remains outstanding.

## Production release — 22 December 2026
Adam approved launch. Removed all nine temporary page-level noindex directives and verified matching production canonical URLs and sitemap, static local links, JavaScript syntax, and the shared register. Prior production commit: `8ed7fe5a3f7cb1bf567552fee143eca2669d6554`. Rollback: revert the release merge commit on main or use Vercel’s previous production deployment (do not force-push main). Production DNS and Vercel configuration are unchanged. Existing data and photo-rights caveats remain; the site does not treat records as independently certified.
