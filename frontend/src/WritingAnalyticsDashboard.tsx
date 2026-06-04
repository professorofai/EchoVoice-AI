import { useState, useMemo } from "react";

interface Analytics {
  wordCount: number;
  sentenceCount: number;
  charCount: number;
  charCountNoSpaces: number;
  avgWordsPerSentence: number;
  avgWordLength: number;
  topWords: Array<{ word: string; count: number }>;
  readingTime: number;
  fleschScore: number;
}

const STOPWORDS = new Set([
  "a", "about", "above", "after", "again", "against", "all", "am", "an",
  "and", "any", "are", "aren't", "as", "at", "be", "because", "been",
  "before", "being", "below", "between", "both", "but", "by", "can't",
  "cannot", "could", "couldn't", "did", "didn't", "do", "does", "doesn't",
  "doing", "don't", "down", "during", "each", "few", "for", "from", "had",
  "hadn't", "has", "hasn't", "have", "haven't", "having", "he", "he'd",
  "he'll", "he's", "her", "here", "here's", "hers", "herself", "him",
  "himself", "his", "how", "how's", "i", "i'd", "i'll", "i'm", "i've",
  "if", "in", "into", "is", "isn't", "it", "it's", "its", "itself", "just",
  "me", "might", "mightn't", "my", "myself", "no", "nor", "not", "of",
  "off", "on", "once", "only", "or", "other", "ought", "our", "ours",
  "ourselves", "out", "over", "own", "same", "shan't", "she", "she'd",
  "she'll", "she's", "should", "shouldn't", "so", "some", "such", "than",
  "that", "that's", "the", "their", "theirs", "them", "themselves",
  "then", "there", "there's", "these", "they", "they'd", "they'll",
  "they're", "they've", "this", "those", "through", "to", "too", "under",
  "until", "up", "very", "was", "wasn't", "we", "we'd", "we'll", "we're",
  "we've", "were", "weren't", "what", "what's", "when", "when's", "where",
  "where's", "which", "while", "who", "who's", "whom", "why", "why's",
  "with", "won't", "would", "wouldn't", "you", "you'd", "you'll", "you're",
  "you've", "your", "yours", "yourself", "yourselves"
]);

function calculateAnalytics(text: string): Analytics {
  // Word count
  const words = text
    .trim()
    .split(/\s+/)
    .filter(word => word.length > 0);
  const wordCount = words.length;

  // Character counts
  const charCount = text.length;
  const charCountNoSpaces = text.replace(/\s/g, "").length;

  // Sentence count (split by . ! ?)
  const sentences = text
    .split(/[.!?]+/)
    .filter(sentence => sentence.trim().length > 0);
  const sentenceCount = sentences.length;

  // Average words per sentence
  const avgWordsPerSentence = sentenceCount > 0 ? wordCount / sentenceCount : 0;

  // Average word length
  const avgWordLength = wordCount > 0 ? charCountNoSpaces / wordCount : 0;

  // Top 5 frequent words (exclude stopwords)
  const wordFreq = new Map<string, number>();
  words.forEach(word => {
    const normalized = word.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (normalized.length > 0 && !STOPWORDS.has(normalized)) {
      wordFreq.set(normalized, (wordFreq.get(normalized) || 0) + 1);
    }
  });

  const topWords = Array.from(wordFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word, count]) => ({ word, count }));

  // Reading time (60 words per minute)
  const readingTime = Math.ceil(wordCount / 60);

  // Flesch Reading Ease Score
  // Formula: 206.835 - 1.015 * (words/sentences) - 84.6 * (syllables/words)
  // Simplified: we estimate syllables by counting vowel groups
  const estimatedSyllables = words.reduce((sum, word) => {
    const normalized = word.toLowerCase().replace(/[^a-z]/g, "");
    let sylCount = 0;
    let previousWasVowel = false;
    
    for (const char of normalized) {
      const isVowel = /[aeiouy]/.test(char);
      if (isVowel && !previousWasVowel) {
        sylCount++;
      }
      previousWasVowel = isVowel;
    }
    
    // Minimum 1 syllable per word
    return sum + Math.max(1, sylCount);
  }, 0);

  let fleschScore = 206.835;
  if (sentenceCount > 0) {
    fleschScore -= 1.015 * (wordCount / sentenceCount);
  }
  if (wordCount > 0) {
    fleschScore -= 84.6 * (estimatedSyllables / wordCount);
  }
  fleschScore = Math.max(0, Math.min(100, Math.round(fleschScore)));

  return {
    wordCount,
    sentenceCount,
    charCount,
    charCountNoSpaces,
    avgWordsPerSentence: Math.round(avgWordsPerSentence * 10) / 10,
    avgWordLength: Math.round(avgWordLength * 10) / 10,
    topWords,
    readingTime,
    fleschScore
  };
}

function getReadabilityLabel(score: number): string {
  if (score >= 90) return "Very Easy";
  if (score >= 80) return "Easy";
  if (score >= 70) return "Fairly Easy";
  if (score >= 60) return "Standard";
  if (score >= 50) return "Fairly Difficult";
  if (score >= 30) return "Difficult";
  return "Very Difficult";
}

function getScoreColor(score: number): string {
  if (score >= 80) return "text-emerald-400";
  if (score >= 60) return "text-cyan-400";
  if (score >= 40) return "text-yellow-400";
  return "text-red-400";
}

export default function WritingAnalyticsDashboard() {
  const [text, setText] = useState("");

  const analytics = useMemo(() => calculateAnalytics(text), [text]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-white mb-2">
          Writing Analytics
          <br />
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Dashboard</span>
        </h1>
        <p className="text-gray-300 mb-8">Track your writing metrics in real-time</p>

        <div className="flex gap-8 h-[650px]">
          {/* Sidebar Stats Panel */}
          <div className="w-96 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 overflow-y-auto shadow-2xl hover:border-white/20 transition-all duration-300">
            <h2 className="text-2xl font-bold text-white mb-8">Analytics</h2>

            {/* Primary Metrics */}
            <div className="space-y-4 mb-8 pb-8 border-b border-white/10">
              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-6 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">Word Count</div>
                <div className="text-4xl font-bold text-cyan-400">
                  {analytics.wordCount}
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 p-6 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">Sentence Count</div>
                <div className="text-4xl font-bold text-purple-400">
                  {analytics.sentenceCount}
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 p-6 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">
                  Reading Time
                </div>
                <div className="text-4xl font-bold text-cyan-400">
                  {analytics.readingTime} <span className="text-lg">min</span>
                </div>
              </div>
            </div>

            {/* Character Metrics */}
            <div className="space-y-3 mb-8 pb-8 border-b border-white/10">
              <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">
                  Character Count
                </div>
                <div className="text-2xl font-bold text-white">
                  {analytics.charCount}
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">
                  Characters (no spaces)
                </div>
                <div className="text-2xl font-bold text-white">
                  {analytics.charCountNoSpaces}
                </div>
              </div>
            </div>

            {/* Average Metrics */}
            <div className="space-y-3 mb-8 pb-8 border-b border-white/10">
              <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">
                  Avg Words/Sentence
                </div>
                <div className="text-2xl font-bold text-white">
                  {analytics.avgWordsPerSentence}
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">
                  Avg Word Length
                </div>
                <div className="text-2xl font-bold text-white">
                  {analytics.avgWordLength}
                </div>
              </div>
            </div>

            {/* Readability Score */}
            <div className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 p-6 rounded-xl border border-white/10 mb-8">
              <div className="text-xs text-gray-300 mb-3 uppercase tracking-wider">
                Flesch Reading Ease
              </div>
              <div className={`text-5xl font-bold mb-2 ${getScoreColor(analytics.fleschScore)}`}>
                {analytics.fleschScore}
              </div>
              <div className="text-sm text-gray-300">
                {getReadabilityLabel(analytics.fleschScore)}
              </div>
            </div>

            {/* Top Words */}
            <div>
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Top 5 Words
              </h3>
              <div className="space-y-2">
                {analytics.topWords.length > 0 ? (
                  analytics.topWords.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center bg-white/5 border border-white/5 p-3 rounded-lg hover:bg-white/10 transition-all"
                    >
                      <span className="text-sm font-medium text-cyan-300 truncate">
                        {item.word}
                      </span>
                      <span className="text-xs font-bold text-cyan-400 bg-cyan-500/20 px-3 py-1 rounded-full border border-cyan-400/30">
                        {item.count}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-400 italic">
                    No words yet
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Textarea Section */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 flex-1 flex flex-col shadow-2xl hover:border-white/20 transition-all duration-300">
              <label className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Write or Paste Your Text
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Start typing to see live analytics..."
                className="flex-1 w-full p-4 bg-white/5 border border-white/10 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/30 resize-none font-sans text-base leading-relaxed placeholder-gray-400 transition-all"
                spellCheck="true"
              />
            </div>

            {/* Quick Stats Footer */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 backdrop-blur border border-white/10 rounded-xl p-4 text-center hover:border-cyan-400/50 transition-all">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">Words</div>
                <div className="text-3xl font-bold text-cyan-400">
                  {analytics.wordCount}
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 backdrop-blur border border-white/10 rounded-xl p-4 text-center hover:border-cyan-400/50 transition-all">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">Sentences</div>
                <div className="text-3xl font-bold text-purple-400">
                  {analytics.sentenceCount}
                </div>
              </div>
              <div className="bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 backdrop-blur border border-white/10 rounded-xl p-4 text-center hover:border-cyan-400/50 transition-all">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">Characters</div>
                <div className="text-3xl font-bold text-cyan-400">
                  {analytics.charCount}
                </div>
              </div>
              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 backdrop-blur border border-white/10 rounded-xl p-4 text-center hover:border-cyan-400/50 transition-all">
                <div className="text-xs text-gray-300 mb-2 uppercase tracking-wider">Reading Time</div>
                <div className="text-3xl font-bold text-cyan-400">
                  {analytics.readingTime}m
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
