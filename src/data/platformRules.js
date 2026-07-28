/**
 * platformRules.js
 * 
 * Stores platform-specific rules and limits.
 * Keeping these values here (instead of hardcoding them in components)
 * makes it easy to update limits in one place.
 */

const platformRules = {
  twitter: {
    name: "Twitter",
    maxChars: 280,
    // Warning triggers when this many characters remain
    warningThreshold: 20,
    icon: "🐦",
    color: "#1DA1F2",
  },
  instagram: {
    name: "Instagram",
    maxChars: 2200,
    warningThreshold: 100,
    icon: "📸",
    color: "#E1306C",
  },
  linkedin: {
    name: "LinkedIn",
    maxChars: 3000,
    warningThreshold: 150,
    icon: "💼",
    color: "#0077B5",
  },
};

export default platformRules;
