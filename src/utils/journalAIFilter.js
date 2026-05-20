export const journalAIFilter = (entries, query) => {
  if (!query) return entries;

  const q = query.toLowerCase();

  const moodKeywords = {
    happy: ["happy", "good", "great", "excited", "joy", "love"],
    sad: ["sad", "cry", "lonely", "hurt", "upset"],
    stressed: ["stress", "overwhelmed", "pressure", "busy", "burnout"],
    angry: ["angry", "mad", "frustrated", "annoyed"],
    anxious: ["anxious", "worried", "panic", "fear"],
    calm: ["calm", "relaxed", "peace", "peaceful"],
    motivated: ["motivate", "energy", "focus", "productive"]
  };

  return entries.filter((entry) => {
    const text = (entry.text || "").toLowerCase();
    const mood = (entry.selectedMood || "").toLowerCase();

    // 1. Direct text match
    if (text.includes(q)) return true;

    // 2. Mood match
    if (mood.includes(q)) return true;

    // 3. Emotion intelligence match
    for (let moodType in moodKeywords) {
      if (
        moodType.includes(q) ||
        moodKeywords[moodType].some((word) => q.includes(word))
      ) {
        if (mood === moodType) return true;
      }
    }

    // 4. sentiment fallback
    if (q === "positive") {
      return ["happy", "motivated", "calm", "excited"].includes(mood);
    }

    if (q === "negative") {
      return ["sad", "angry", "stressed", "anxious"].includes(mood);
    }

    return false;
  });
};