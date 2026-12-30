import type { ResourceLink } from "../types/topic";

export function createTopicLinks(
  title: string,
  query: string
): ResourceLink[] {
  const q = encodeURIComponent(query);
  const t = encodeURIComponent(title);

  return [
    {
      title: "Explore the concept",
      description: "Discover articles and explanations.",
      url: `https://www.google.com/search?q=${q}`,
    },
    {
      title: "Academic research",
      description: "Explore papers and scholarly sources.",
      url: `https://scholar.google.com/scholar?q=${q}`,
    },
    {
      title: "Real-world examples",
      description: "See the concept in practical situations.",
      url: `https://www.google.com/search?q=${t}%20real%20world%20examples`,
    },
    {
      title: "Deep dive",
      description: "Explore detailed explanations.",
      url: `https://www.google.com/search?q=${t}%20explained%20in%20depth`,
    },
    {
      title: "Visual learning",
      description: "Find videos and visual explanations.",
      url: `https://www.youtube.com/results?search_query=${q}`,
    },
    {
      title: "Books & further reading",
      description: "Discover books related to this idea.",
      url: `https://www.google.com/search?tbm=bks&q=${t}`,
    },
  ];
}