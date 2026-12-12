// scripts/seed-dec-2026.js
// Opportunities open as of 11 Dec 2026 — each checked against the official page.
//   node scripts\seed-dec-2026.js            (dry run: prints what it would do)
//   node scripts\seed-dec-2026.js --apply    (writes to the database)
const { createClient } = require('@libsql/client');

const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
const APPLY = process.argv.includes('--apply');

function slug(title) {
  return title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[()\/:,]/g, ' ').replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '').trim();
}

// [title, country, country_slug, type, degree_level, funding_type, amount, deadline, description,
//  eligibility, benefits, subjects, host_university, host_country, official_url, visa_sponsored, is_featured]
const opportunities = [
  // 1. ARUA Early Career Research Fellowship — official: arua.org (deadline 15 Feb 2027)
  ["ARUA Early Career Research Fellowship Programme 2027 (Cohort 3)", "various", "various", "fellowship", "Postdoc", "stipend",
   "Funded six-month research fellowship (40 places); funding details are in the official call",
   "February 15, 2027",
   "The African Research Universities Alliance (ARUA), with support from the Mastercard Foundation, will fund 40 six-month research fellowships for early-career African researchers. Fellows are hosted at institutions that host or are affiliated with ARUA's Centres of Excellence or the Africa-Europe Clusters of Research Excellence, and must be placed outside their home country. Fellowships are expected to start around May or June 2027 and end in October or November 2027. At least 70% of places go to women.",
   "African national. Holds a PhD in a relevant discipline. Aged 35 or younger at the time of application (an exemption may be granted in some cases). The placement must be at a host institution outside your home country. You will need a cover letter, full CV, institutional support letter, evidence of your PhD, a brief concept note, two academic writing samples, a passport biodata page and two academic referees.",
   "A funded six-month research placement at a host institution linked to an ARUA centre of excellence, with access to its supervisors and research networks. The official page does not state the stipend, so read the call for applications for the exact funding and travel terms.",
   "Research across all disciplines linked to ARUA Centres of Excellence", "ARUA host institutions (Centres of Excellence and Africa-Europe CoREs)", "Africa and Europe",
   "https://arua.org/early-career-research-fellowships/", 0, 1],

  // 2. DAAD In-Country/In-Region — official: DAAD scholarship database (deadline 21 Dec 2026)
  ["DAAD In-Country/In-Region Scholarship: PhD in Soil and Water Engineering at JKUAT (Kenya)", "kenya", "kenya", "scholarship", "PhD", "full",
   "Monthly scholarship, study and research allowance, tuition fees and thesis publication costs; amounts are in the call",
   "December 21, 2026",
   "The DAAD In-Country/In-Region programme funds postgraduate study at selected universities in Sub-Saharan Africa. Of all the programmes in the current DAAD list, the PhD in Soil and Water Engineering at Jomo Kenyatta University of Agriculture and Technology (JKUAT) in Kenya is the one open for applications right now. Other universities in the programme are listed as opening in spring or autumn 2027. A PhD is generally funded for up to three years.",
   "Graduate of a university in Sub-Saharan Africa with a recognised Master's degree. You can apply In-Country (from your home country or the country where you hold a residence permit) or In-Region (from another Sub-Saharan country). You must meet the admission requirements of JKUAT and show an interest in a teaching or research career at higher-education institutions in Sub-Saharan Africa. Women, recognised refugees and applicants from marginalised regions or communities are especially encouraged to apply.",
   "A monthly scholarship, a study and research allowance, tuition fees and thesis publication costs. In-Region scholarship holders also receive a travel allowance and health insurance. Exact amounts are in the call for applications.",
   "Soil and water engineering", "Jomo Kenyatta University of Agriculture and Technology (JKUAT)", "Kenya",
   "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/?detail=10000486", 0, 0],

  // 3. AfOx Graduate Scholarships (Oxford Said MBA) — official: sbs.ox.ac.uk (deadline 6 Jan 2027)
  ["AfOx Graduate Scholarships at Oxford Saïd Business School 2027-28 (MBA)", "united kingdom", "united-kingdom", "scholarship", "Masters", "full",
   "Full course fees plus a living-costs grant of at least £21,805",
   "January 6, 2027",
   "The AfOx Graduate Scholarships at the University of Oxford's Saïd Business School support African students on the one-year MBA, with up to three places available for 2027-28. There is no separate scholarship form: you submit your MBA application by the deadline, and shortlisted candidates are contacted for interview. The award is aimed at people who intend to contribute to Africa's development.",
   "African citizen who is ordinarily resident in Africa. Has not already completed a Master's degree. Can show a commitment to Africa's development. You must apply to the Saïd Business School MBA by the deadline and meet the MBA admission requirements.",
   "Full course fees, a living-costs grant of at least £21,805, tailor-made training, networking, and support before, during and after the programme.",
   "Business administration (MBA)", "University of Oxford (Saïd Business School)", "United Kingdom",
   "https://www.sbs.ox.ac.uk/oxford-experience/scholarships-and-funding/afox-graduate-scholarships", 0, 1],

  // 4. E-JUST TICAD9 — official: ejust.edu.eg (Fall 2027 window 8 Nov 2026 – 10 Jan 2027)
  ["E-JUST TICAD9 African Scholarship for Science, Technology and Innovation (Fall 2027)", "egypt", "egypt", "scholarship", "Masters", "full",
   "Full funding: tuition, dormitory, monthly stipend, medical care and return airfare",
   "January 10, 2027",
   "The Egypt-Japan University of Science and Technology (E-JUST) offers fully funded graduate places to students from other African countries under the TICAD9 scheme, a cost-sharing arrangement with Japan's JICA. There are 20 places for the M.Sc. (two years) and 22 for the Ph.D. (three years), each with up to six months of preparatory courses if needed. PhD students may also receive a research visit to Japan of up to six months. E-JUST lists the Fall 2027 application window as 8 November 2026 to 10 January 2027 and says the schedule may change, so confirm on the official page.",
   "Citizen of an African country other than Egypt with a current home address in Africa. Researcher or instructor, or expected to become one; applicants who will return to a home institution are preferred and need its endorsement. Must meet E-JUST admission requirements, pass an academic interview and oral exam, and not be serving in the military. Apply online through the international admissions section of the E-JUST website.",
   "Full tuition, a single dormitory room, a monthly stipend, medical care and a return international flight. PhD students may also get a research visit to Japan of up to six months.",
   "Science, engineering, technology and innovation", "Egypt-Japan University of Science and Technology (E-JUST)", "Egypt",
   "https://www.ejust.edu.eg/international-scholarships", 0, 1],

  // 5. Gates Cambridge — official: gatescambridge.org timeline (6 Jan 2027 for courses with the later deadline)
  ["Gates Cambridge Scholarship 2027 (International Applicants)", "united kingdom", "united-kingdom", "scholarship", "Masters", "full",
   "Designed to cover the full cost of study at Cambridge; see the official page for components",
   "January 6, 2027",
   "Gates Cambridge funds outstanding postgraduate students from outside the UK to study at the University of Cambridge. For applicants outside the US, the funding deadline depends on the course and is usually either 8 December 2026 or 6 January 2027, so check your course in the University of Cambridge Course Directory. Courses with the earlier December date have already closed. Full applications are due by 11:59pm UK time, and outcomes are announced by 8 March 2027.",
   "Applying to a full-time postgraduate course at Cambridge and outside the UK-citizen category; check the official eligibility page for the exact rules. You must submit your complete application, including references, by your course deadline, and select Gates Cambridge as a funding option. Panel selection takes place on 22 and 23 March 2027.",
   "The scholarship is designed to cover the full cost of studying at Cambridge, including tuition and a living allowance. Confirm the exact components on the official page.",
   "All postgraduate subjects offered at Cambridge", "University of Cambridge", "United Kingdom",
   "https://www.gatescambridge.org/apply/timeline/", 0, 1],
];

(async () => {
  console.log(`${APPLY ? 'WRITING' : 'DRY RUN'}: ${opportunities.length} opportunities\n`);
  let added = 0, skipped = 0;

  for (const [title, country, country_slug, type, degree_level, funding_type, amount, deadline, description, eligibility, benefits, subjects, host_university, host_country, official_url, visa_sponsored, is_featured] of opportunities) {
    const s = slug(title);
    try {
      const existing = await db.execute({ sql: 'SELECT id FROM scholarships WHERE slug = ?', args: [s] });
      if (existing.rows.length) { skipped++; console.log(`skip (exists): ${title}`); continue; }
      if (APPLY) {
        await db.execute({
          sql: `INSERT INTO scholarships (title, slug, country, country_slug, type, degree_level, funding_type, amount, deadline, description, eligibility, benefits, subjects, host_university, host_country, official_url, visa_sponsored, is_featured, is_approved, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1)`,
          args: [title, s, country, country_slug, type, degree_level, funding_type, amount, deadline, description, eligibility, benefits, subjects, host_university, host_country, official_url, visa_sponsored ? 1 : 0, is_featured ? 1 : 0],
        });
      }
      added++;
      console.log(`${APPLY ? 'added' : 'would add'}: ${title}  (deadline ${deadline})`);
    } catch (e) {
      console.error(`ERROR ${title}: ${e.message}`);
    }
  }

  // Un-feature items whose deadline has already passed so the homepage stops showing closed opportunities
  const feat = await db.execute({ sql: 'SELECT id, title, deadline FROM scholarships WHERE is_featured = 1 AND is_active = 1', args: [] });
  const today = new Date();
  const expired = feat.rows.filter(r => {
    const t = String(r.deadline || '');
    const d = new Date(t);
    return /\d{4}/.test(t) && !isNaN(d) && d < today;
  });
  console.log(`\nFeatured items with a passed deadline: ${expired.length}`);
  for (const r of expired) {
    console.log(`  ${APPLY ? 'un-featuring' : 'would un-feature'}: ${r.title} (${r.deadline})`);
    if (APPLY) await db.execute({ sql: 'UPDATE scholarships SET is_featured = 0 WHERE id = ?', args: [r.id] });
  }

  console.log(`\n${APPLY ? 'Done.' : 'Dry run only. Add --apply to write.'}  New: ${added}  Skipped: ${skipped}`);
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
