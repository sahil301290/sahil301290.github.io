# Dr Sahil Sharma — academic website (December 2026)

Multi-page static website for GitHub Pages. No build process, dependencies, or CV file. The site's visual identity builds on the previous redesign, with dedicated pages and participation pathways inspired by the FMI workshop site.

## Deploy

1. Back up the existing `sahil301290.github.io` repository.
2. Extract the ZIP and copy its contents (including `.nojekyll`, `assets`, `css`, `images`) into the root of the publishing branch.
3. **Delete any old CV PDFs, TeX files, or other private documents from the public repository**, including `assets/sahil-sharma-cv.pdf` if the previous redesign was uploaded. Simply uploading these files will not delete old files. If a CV was previously published, removing it from the current branch does not remove old Git history, forks, cached copies or downloads. Review history separately if needed.
4. Commit and deploy via GitHub Pages. Do not modify the separate `fmi-workshop` repository.
5. Visit the live site and test navigation, the application form and country counter. Existing journal/conference/book-chapter/awards URLs redirect to relevant pages.

Local preview: from the extracted folder run `python -m http.server 8000` and visit `http://localhost:8000`.

## Research internship application

Default: email-draft mode. The applicant completes mandatory fields, supplies at least one publication link and a direct YouTube video URL, and acknowledges the research expectations and privacy information. After browser validation the site prepares an email that the applicant must review and send. Nothing is transmitted or stored in GitHub. No uploads or attachments. A copy option is available if the mailto link is too long for the applicant's email client.

The form checks URL syntax, including direct YouTube video link syntax; it cannot verify publication acceptance, authorship, video duration, accessibility or Unlisted status. These are reviewed manually. The declared minimum is one paper, two preferred. Duration options are two, four and six months. All opportunities are expressions of interest, subject to availability and institutional approval.

### Optional automatic email delivery (not connected)

GitHub Pages cannot receive application submissions or send email by itself. Before enabling a third-party form processor, confirm with Ulster University that the provider, data collection, internship arrangements and privacy notice are appropriate. Microsoft Forms/Power Automate may be preferable if institutionally approved; link or embed the approved form in `internships.html` if chosen.

For approved Formspree integration:
- Create a form at https://formspree.io/ with notifications to the correct institutional email address and verify the recipient.
- Configure mandatory server-side validation for `name,email,university,country,degree,year,duration,start,area,count,paper1,contribution,interest,video,accurate,mentorship,expectations,privacy`; restrict count to 1/2/3+, duration to the three supported values, and validate email and URLs. Enable spam protection and apply the provider's available validation rules. If your plan cannot enforce the required rules, use an approved alternative. Client-side validation alone is insufficient.
- Update `privacy.html` to identify the processor, applicable retention/deletion and data-handling arrangements; check institutional approval. Do not ask for confidential material.
- Set `applicationEndpoint` in `assets/config.js` to the actual public `https://formspree.io/f/...` endpoint. Never put a secret or account password in public source.
- Test successful submission, email notification, required-field rejection, spam handling and failure handling. The site shows a confirmation only after the endpoint accepts the request. On failure it offers an email draft. Do not treat server acceptance as proof of email delivery.

## Country visitor statistics

Preserves the original Flag Counter identifier `HdFm`. Each page contains an optional country-counter footer. No third-party counter image is loaded until the visitor enables it; the preference is remembered in local storage where available. Visitors can disable it. Country counts/page views depend on Flag Counter, consent, blockers, network location and its counting rules. No precise location is tracked by the site's code. Historical statistics and live counting have not been independently verified. Review applicable institutional and privacy requirements before publishing.

## Content maintenance

- Update metrics and snapshot date manually on home and publications pages.
- IICTDS keynote is marked scheduled until delivery is confirmed.
- Forthcoming research is not presented as already published. Update when final records appear.
- Review external links and programme/module details periodically.
- Your CV is available upon request only; no personal telephone number, immigration information or private CV is shipped in this package.
- Keep the conference photos only if you are comfortable publishing them; other attendees may appear.
