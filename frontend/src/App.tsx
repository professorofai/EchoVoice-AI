import { useRef, useState } from "react";
import WritingAnalyticsDashboard from "./WritingAnalyticsDashboard";

export default function App() {

  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const [text, setText] = useState<string>("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [enhancedText, setEnhancedText] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [currentSentence, setCurrentSentence] = useState("");
  const [insights, setInsights] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"echo" | "analytics">("echo");  

  // -----------------------------------
  // GENERATE
  // -----------------------------------
  const handleGenerate = async () => {

    if (!text.trim() && !selectedFile) {
      alert("Please enter text or upload a file");
      return;
    }

    setLoading(true);

    try {

      let enhancedTextResult = "";

      // TEXT PROCESSING
      if (text.trim()) {

        const res = await fetch("http://localhost:8000/api/process", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: text,
          }),
        });

        const data = await res.json();

        enhancedTextResult = data.enhanced_text;

        setEnhancedText(enhancedTextResult);

        setInsights(data.insights);
      }

      // TTS
      if (!enhancedTextResult.trim()) {
        throw new Error("No text to convert to speech");
      }
      const audioResponse = await fetch("http://localhost:8000/api/tts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: enhancedTextResult,
        }),
      });

      const audioBlob = await audioResponse.blob();

      const audioObjectUrl = URL.createObjectURL(audioBlob);

      setAudioUrl(audioObjectUrl);

    } catch (err) {

      console.error(err);

      alert("Something went wrong");

    }

    setLoading(false);
  };

  // -----------------------------------
  // SPEED CONTROL
  // -----------------------------------
  const changePlaybackSpeed = (speed: string) => {

    if (audioRef.current) {
      audioRef.current.playbackRate = parseFloat(speed);
    }
  };

  // -----------------------------------
  // DICTATION
  // -----------------------------------
  const startDictation = () => {

    if (!enhancedText) return;

    const sentences = enhancedText.split(".");

    let index = 0;

    const interval = setInterval(() => {

      if (index >= sentences.length) {
        clearInterval(interval);
        return;
      }

      setCurrentSentence(sentences[index]);

      index++;

    }, 4000);
  };

  return (
    <>
      {/* Tab Navigation */}
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="border-b border-white/10 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-center py-4">
              <div className="flex gap-8">
                <button
                  onClick={() => setActiveTab("echo")}
                  className={`py-2 px-1 font-semibold transition-all duration-300 ${
                    activeTab === "echo"
                      ? "border-b-2 border-cyan-400 text-white"
                      : "text-gray-300 hover:text-white border-b-2 border-transparent"
                  }`}
                >
                  EchoVoice AI
                </button>
                <button
                  onClick={() => setActiveTab("analytics")}
                  className={`py-2 px-1 font-semibold transition-all duration-300 ${
                    activeTab === "analytics"
                      ? "border-b-2 border-cyan-400 text-white"
                      : "text-gray-300 hover:text-white border-b-2 border-transparent"
                  }`}
                >
                  Writing Analytics
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {activeTab === "echo" && (
          <div className="p-8">
            {/* HEADER */}
            <h1 className="text-5xl font-bold text-center text-white mb-2">
              Turn your words
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">into a podcast.</span>
            </h1>

            <p className="text-center text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
              AI-powered dictation, audio conversion, and writing assistance — all in one place. Your words, amplified.
            </p>

            {/* INPUT */}
            <div className="max-w-3xl mx-auto mt-12 bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl hover:border-white/20 transition-all duration-300">

              <textarea
                className="w-full h-40 p-4 rounded-xl bg-white/5 text-white outline-none border border-white/10 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 resize-none placeholder-gray-400"
                placeholder="Paste or type your text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />

              {/* BUTTONS */}
              <div className="flex gap-3 mt-6">

                {/* FILE UPLOAD */}
                <label className="bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 cursor-pointer font-medium transition-all duration-300 transform hover:scale-105">

                  Upload File

                  <input
                    type="file"
                    accept=".txt,.pdf,.docx"
                    hidden
                    onChange={(e) => {

                      if (e.target.files && e.target.files.length > 0) {
                        setSelectedFile(e.target.files[0]);
                      }
                    }}
                  />

                </label>

                {/* GENERATE */}
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 disabled:opacity-50 font-medium transition-all duration-300 transform hover:scale-105"
                >
                  {loading ? "Processing..." : "Generate Voice"}
                </button>

              </div>

              {/* FILE NAME */}
              {selectedFile && (
                <p className="text-sm text-gray-400 mt-3">
                  Selected File: {selectedFile.name}
                </p>
              )}

            </div>

            {/* ENHANCED TEXT */}
            {enhancedText && (

              <div className="max-w-3xl mx-auto mt-8 bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300">

                <h2 className="text-xl font-semibold text-cyan-400">
                  Enhanced Text
                </h2>

                <p className="mt-4 text-gray-200 whitespace-pre-wrap leading-relaxed">
                  {enhancedText}
                </p>

              </div>
            )}

            {/* INSIGHTS */}
            {insights && (

              <div className="max-w-3xl mx-auto mt-8 bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300">

               <h2 className="text-xl font-semibold text-cyan-400">
                Writing Insights
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">

              <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 p-6 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all">
              <p className="text-gray-300 text-sm mb-2">
                Readability
              </p>

              <p className="text-3xl font-bold text-white">
                {insights.readability}
              </p>
              </div>

              <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 p-6 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all">
              <p className="text-gray-300 text-sm mb-2">
                Grade Level
              </p>

              <p className="text-3xl font-bold text-white">
                {insights.grade_level}
              </p>
              </div>

              <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 p-6 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all">
              <p className="text-gray-300 text-sm mb-2">
                Word Count
              </p>

              <p className="text-3xl font-bold text-white">
                {insights.word_count}
              </p>
              </div>

             </div>

              </div>
              )}

            {/* AUDIO */}
            {audioUrl && (

              <div className="max-w-3xl mx-auto mt-8 bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300">

                <h2 className="text-xl font-semibold text-cyan-400">
                  AI Narration
                </h2>

                <audio
                  autoPlay
                  ref={audioRef}
                  controls
                  className="w-full mt-6 rounded-lg"
                >
                  <source src={audioUrl} type="audio/mp3" />
                </audio>

                {/* SPEED */}
                <div className="mt-6">

                  <label className="text-sm text-gray-300 mb-3 block">
                    Playback Speed
                  </label>

                  <select
                    onChange={(e) => changePlaybackSpeed(e.target.value)}
                    className="bg-white/10 border border-white/20 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
                  >
                    <option value="0.75">0.75x</option>
                    <option value="1">1x</option>
                    <option value="1.25">1.25x</option>
                    <option value="1.5">1.5x</option>
                    <option value="2">2x</option>
                  </select>

                </div>

                {/* DICTATION */}
                <div className="mt-8">

                  <button
                    onClick={startDictation}
                    className="bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 font-medium transition-all duration-300 transform hover:scale-105"
                  >
                    Start Dictation Practice
                  </button>

                  <div className="mt-6 bg-white/5 backdrop-blur border border-white/10 p-6 rounded-xl min-h-[100px] flex items-center">

                    <p className="text-gray-200 text-lg leading-relaxed">{currentSentence}</p>

                  </div>

                </div>

              </div>
            )}
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && <WritingAnalyticsDashboard />}
      </div>
    </>
  );
}