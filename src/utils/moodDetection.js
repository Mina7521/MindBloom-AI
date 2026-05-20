export const detectMood = (text) => {
  const t = text.toLowerCase();

  if (t.includes("happy")) return "Happy";
  if (t.includes("sad")) return "Sad";
  if (t.includes("angry")) return "Angry";
  if (t.includes("stress")) return "Stressed";
  if (t.includes("anxious")) return "Anxiety";

  return "Neutral";
};