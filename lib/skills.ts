// Keyword rules for suggesting skills from a project post. Runs in the browser, no API.
const SKILL_PATTERNS: [skill: string, pattern: RegExp][] = [
  ["React Native", /\breact[ -]native\b/i],
  ["React", /\breact(?:\.?js)?\b(?![ -]native)/i],
  ["Next.js", /\bnext\.?js\b/i],
  ["Vue", /\bvue(?:\.?js)?\b/i],
  ["Angular", /\bangular\b/i],
  ["Svelte", /\bsvelte(?:kit)?\b/i],
  ["TypeScript", /\btypescript\b/i],
  ["JavaScript", /\bjavascript\b/i],
  ["Tailwind CSS", /\btailwind\b/i],
  ["Node.js", /\bnode(?:\.?js)?\b|\bexpress(?:\.?js)?\b/i],
  ["Python", /\bpython\b|\bdjango\b|\bflask\b|\bfastapi\b|\bpandas\b/i],
  ["Go", /\bgolang\b/i],
  ["Java", /\bjava\b|\bspring boot\b/i],
  ["Flutter", /\bflutter\b|\bdart\b/i],
  ["iOS", /\bios\b|\bswift(?:ui)?\b/i],
  ["Android", /\bandroid\b|\bkotlin\b/i],
  ["GraphQL", /\bgraphql\b/i],
  ["REST APIs", /\b(?:rest(?:ful)? )?apis?\b/i],
  ["SQL", /\bsql\b|\bpostgres(?:ql)?\b|\bmysql\b|\bsqlite\b/i],
  ["MongoDB", /\bmongo(?:db)?\b/i],
  ["Firebase", /\bfirebase\b|\bfirestore\b/i],
  ["Docker", /\bdocker\b|\bcontaineri[sz]/i],
  ["AWS", /\baws\b|\bamazon web services\b/i],
  ["DevOps", /\bdevops\b|\bci\/cd\b|\bdeploy(?:s|ment|ments)?\b/i],
  ["Data analysis", /\bdata (?:analysis|analytics|science|visuali[sz]ation)\b|\bdashboards?\b/i],
  ["Machine learning", /\bmachine learning\b|\bml\b|\bllms?\b|\bdeep learning\b/i],
  ["Figma", /\bfigma\b/i],
  ["UI/UX", /\bui\s*\/\s*ux\b|\bux\b|\buser research\b|\bwireframes?\b|\bprototyp/i],
  ["Design systems", /\bdesign system/i],
  ["Accessibility", /\baccessib|\bwcag\b|\ba11y\b/i],
  ["Branding", /\bbranding\b|\blogo\b|\bvisual identity\b/i],
  ["Marketing", /\bmarketing\b|\bseo\b|\bsocial media\b|\bgrowth\b/i],
  ["Copywriting", /\bcopywrit|\bcontent writ/i],
  ["Video editing", /\bvideo edit/i],
];

/** Skills mentioned in the text, in list order, skipping ones already chosen (case-insensitive). */
export const detectSkills = (text: string, chosen: string[] = []) => {
  const taken = new Set(chosen.map((s) => s.toLowerCase()));
  return SKILL_PATTERNS.filter(([skill, re]) => !taken.has(skill.toLowerCase()) && re.test(text)).map(([skill]) => skill);
};
