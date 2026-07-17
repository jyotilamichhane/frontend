// Prefer the pretty slug for post links; fall back to the numeric id for any
// older post that hasn't been edited since slugs were introduced (its slug
// gets backfilled automatically the next time it's saved).
export function postUrl(post) {
  return `/posts/${post.slug || post.id}`
}
