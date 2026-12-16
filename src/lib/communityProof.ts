/**
 * Hires shared by members of the team's community, counted by the team.
 *
 * This is the community's record, not a result of buying a pass, so the copy always credits the
 * community and never says "with Prep". Indian ad rules (ASCI, CCPA) expect a result claim to be backed
 * by evidence, to name its period and the size of the whole group, and to carry the line in
 * COMMUNITY_DISCLAIMER: keep the posts behind the count, and fill in `since` and `members`
 * so the note shows them.
 */
export const COMMUNITY_HIRES = {
  count: 14000,
  /** When counting started, for example 'January 2023'. Shown in the note when set. */
  since: null as string | null,
  /** Members in the community today. Shown in the note when set. */
  members: null as number | null,
  /** Public link to the community. "our community" becomes a link when set. */
  url: null as string | null,
}

export const COMMUNITY_DISCLAIMER = 'Past record is no guarantee of future prospects.'

const fmt = (n: number) => n.toLocaleString('en-IN')

/** "14,000+" */
export const communityHiresFigure = () => `${fmt(COMMUNITY_HIRES.count)}+`

/** Where the number comes from, then the disclaimer. */
export function communityHiresNote(): string {
  const since = COMMUNITY_HIRES.since ? ` since ${COMMUNITY_HIRES.since}` : ''
  const members = COMMUNITY_HIRES.members ? ` The community has ${fmt(COMMUNITY_HIRES.members)} members.` : ''
  return `Counted from the hiring updates our members shared${since}.${members} ${COMMUNITY_DISCLAIMER}`
}
