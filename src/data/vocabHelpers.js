// Convierte una lista de temas [{ topic, words }] en los campos que usa la pestaña de vocabulario.
export function withTopics(topics) {
  return { vocab: topics.flatMap((t) => t.words), vocabTopics: topics };
}
