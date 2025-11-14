export function moodGlowClass(mood) {
  if (!mood) return "mood-neutral";
  mood = mood.toLowerCase();

  if (mood.includes("happy")) return "mood-happy";
  if (mood.includes("stress")) return "mood-stress";
  if (mood.includes("sad")) return "mood-sad";
  if (mood.includes("anger")) return "mood-anger";
  if (mood.includes("calm")) return "mood-calm";

  return "mood-neutral";
}
