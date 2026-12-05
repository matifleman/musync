import type { components } from './api'
import type { Defined } from './apiTypeHelpers'
import type { Genre } from './Band.type'
import { User } from "./User.type"

// `caption` stays nullable on purpose: clearing a caption is a supported edit
// and the backend stores the blank value as null. `genres` is empty for posts
// created before genres existed.
export type Post = Defined<Omit<components["schemas"]["PostDTO"], "author" | "authorId" | "caption" | "genres">> & {
  author: User
  caption: string | null
  genres: Genre[]
}
