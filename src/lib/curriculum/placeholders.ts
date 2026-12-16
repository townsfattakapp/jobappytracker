/**
 * Titles of the topics in library tracks whose content has not been written yet
 * ("Foundational topic 1 for Spark" … "Real-World topic 5 for Spark"). Forty-three
 * tracks consist only of these; nothing that a learner is pointed at should be one.
 */
export const PLACEHOLDER_TOPIC = /^(foundational|intermediate|advanced|architecture|real-world|core|practice) (topic|concepts?) \d+ for\b/i

export function isPlaceholderTopic(title: string): boolean {
  return PLACEHOLDER_TOPIC.test(title)
}

interface TrackLike {
  levels?: { categories?: { modules?: { topics?: { title: string }[] }[] }[] }[]
}

/**
 * A track whose topics are mostly unwritten placeholders. Such tracks stay
 * resolvable by id (saved plans keep working) but are left out of browsing,
 * plans, search and counts until their content is written.
 */
export function isPlaceholderTrack(track: TrackLike): boolean {
  let total = 0
  let placeholders = 0
  for (const level of track.levels || [])
    for (const category of level.categories || [])
      for (const module of category.modules || [])
        for (const topic of module.topics || []) {
          total += 1
          if (isPlaceholderTopic(topic.title)) placeholders += 1
        }
  return total > 0 && placeholders * 2 >= total
}
