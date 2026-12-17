/**
 * Recognition from client teams, keyed by case-study slug. Quotes are copied as written in the source
 * announcement; keep the full version in the case study's MDX in step with these lines.
 */
export interface Recognition {
  award: string;
  quote: string;
  by: string;
}

export const recognition: Record<string, Recognition> = {
  funraisin: {
    award: "Legend of the Month Nov 2025",
    quote: "He's proactive and challenges ideas constructively, making him a valuable voice in discussions.",
    by: "Funraisin team",
  },
};
