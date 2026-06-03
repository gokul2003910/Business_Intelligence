// @ts-ignore: suppress missing @types/react in this environment
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BusinessAnalysisReport } from "../types";
import { PRELOADED_LOCAL_BUSINESSES } from "../data";
import { 
  Building2, 
  Search, 
  Info, 
  Star, 
  Users, 
  ListTodo, 
  Clock, 
  ExternalLink,
  ChevronRight,
  TrendingDown,
  Smile,
  Frown,
  Meh,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  ClipboardList,
  Target,
  ArrowRight
} from "lucide-react";

export default function LocalBusinessAssistant() {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number>(0);
  
  // Custom states for interactive roadmap tasks
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>([]);

  // Form States
  const [businessName, setBusinessName] = useState(PRELOADED_LOCAL_BUSINESSES[0].name);
  const [niche, setNiche] = useState(PRELOADED_LOCAL_BUSINESSES[0].niche);
  const [websiteUrl, setWebsiteUrl] = useState(PRELOADED_LOCAL_BUSINESSES[0].websiteUrl);
  const [description, setDescription] = useState(PRELOADED_LOCAL_BUSINESSES[0].description);
  const [competitors, setCompetitors] = useState(PRELOADED_LOCAL_BUSINESSES[0].competitors);
  const [reviews, setReviews] = useState(PRELOADED_LOCAL_BUSINESSES[0].reviews);

  // Analysis result states
  const [reportResult, setReportResult] = useState<BusinessAnalysisReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isFallbackUsed, setIsFallbackUsed] = useState<boolean>(false);
  
  // Tab menu
  const [activeTab, setActiveTab] = useState<"summary" | "reviews" | "competitors" | "actions">("summary");

  // Derived safe report values
  const actionItems = reportResult?.prioritizedActionPlan ?? [];
  const remainingActionItems = Math.max(0, actionItems.length - completedTaskIds.length);
  const competitorInsights = reportResult?.competitorInsights ?? [];
  const reviewThemes = reportResult?.reviewAudit?.coreThemes ?? [];

  // Populate preset values
  const handleLoadPreset = (idx: number) => {
    setSelectedPresetIndex(idx);
    const preset = PRELOADED_LOCAL_BUSINESSES[idx];
    setBusinessName(preset.name);
    setNiche(preset.niche);
    setWebsiteUrl(preset.websiteUrl);
    setDescription(preset.description);
    setCompetitors(preset.competitors);
    setReviews(preset.reviews);
    // Erase stale report so they must run audit or see updated diagnostics
    setReportResult(null);
    setCompletedTaskIds([]);
  };

  const toggleTaskCompletion = (taskId: string) => {
    if (completedTaskIds.includes(taskId)) {
      setCompletedTaskIds(completedTaskIds.filter(id => id !== taskId));
    } else {
      setCompletedTaskIds([...completedTaskIds, taskId]);
    }
  };

  const handleRunAudit = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setIsFallbackUsed(false);
    try {
      if (!businessName.trim() || !niche.trim()) {
        throw new Error("Local Business Name and Niche are required to generate the growth report.");
      }

      const response = await fetch("/api/analyze-business", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          websiteUrl,
          niche,
          businessDescription: description,
          pastedReviews: reviews,
          competitorInfo: competitors
        })
      });

      if (!response.ok) {
        const errDetails = await response.json();
        throw new Error(errDetails.error || "Failed local business audit endpoint response");
      }

      const result = await response.json();
      if (result.success) {
        setReportResult(result.report);
        setIsFallbackUsed(!!result.isFallback);
        setActiveTab("summary"); // Reset to summary tab on load
      } else {
        throw new Error("AI Assistant failed structuring analysis checklist schema.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Auditing process encountered an unexpected issue.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* LEFT COLUMN: Input parameters and Preset Loader */}
      <div className="lg:col-span-5 flex flex-col gap-6" id="form_parameters_panel">
        
        {/* Preset selector bar */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center gap-1.5 mb-3.5">
            <ClipboardList className="w-3.5 h-3.5 text-slate-400" />
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              Inspect Real Business Blueprints
            </label>
          </div>
          <div className="flex flex-col gap-2">
            {PRELOADED_LOCAL_BUSINESSES.map((biz, idx) => (
              <button 
                key={idx}
                type="button"
                id={`preset_btn_${idx}`}
                onClick={() => handleLoadPreset(idx)}
                className={`w-full text-left text-xs p-3 rounded-xl border transition-all duration-150 flex items-center justify-between ${
                  selectedPresetIndex === idx 
                    ? "bg-slate-900 border-slate-900 text-white shadow-md shadow-slate-900/10 font-bold" 
                    : "bg-slate-50 border-slate-100 hover:border-slate-300 text-slate-600 font-medium"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${selectedPresetIndex === idx ? "bg-slate-850 text-indigo-400" : "bg-white text-slate-400 border border-slate-200/50"}`}>
                    <Building2 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="block font-bold">{biz.name}</span>
                    <span className={`block text-[10px] mt-0.5 ${selectedPresetIndex === idx ? "text-slate-400" : "text-slate-400"}`}>{biz.niche}</span>
                  </div>
                </div>
                <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Audit Configuration Input card */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3" id="audit_params_header">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-900" />
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider font-mono">Configure Audit Profile</h3>
            </div>
            <span className="text-[9px] text-slate-400 font-medium bg-slate-50 border border-slate-200/20 px-2 py-0.5 rounded">Customizable</span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Business Title</label>
              <input 
                type="text" 
                id="biz_name_input"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full text-xs font-semibold text-slate-705 border-slate-200 border p-2.5 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-slate-50/20 focus:bg-white focus:outline-hidden rounded-xl transition duration-150"
              />
            </div>
            <div>
              <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Industry Segment</label>
              <input 
                type="text" 
                id="biz_niche_input"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="w-full text-xs font-semibold text-slate-705 border-slate-200 border p-2.5 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-slate-50/20 focus:bg-white focus:outline-hidden rounded-xl transition duration-150"
              />
            </div>
          </div>

          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Public Website URL</label>
            <input 
              type="text" 
              id="biz_website_input"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              className="w-full text-xs font-mono text-slate-600 border-slate-200 border p-2.5 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-slate-50/20 focus:bg-white focus:outline-hidden rounded-xl transition duration-150"
              placeholder="e.g. https://my-local-boutique.com"
            />
          </div>

          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Owner's Core Struggle &amp; Context</label>
            <textarea 
              rows={3}
              id="biz_description_input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full text-xs leading-relaxed border-slate-200 border p-2.5 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-slate-50/10 focus:bg-white focus:outline-hidden rounded-xl resize-none transition duration-150"
              placeholder="Describe what feels off: Slow lunch tables, declining weekday traffic, bad corporate gyms nearby, etc..."
            />
          </div>

          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">Competitor URL Links or Names</label>
            <input 
              type="text" 
              id="biz_competitors_input"
              value={competitors}
              onChange={(e) => setCompetitors(e.target.value)}
              className="w-full text-xs border-slate-200 border p-2.5 focus:border-slate-900 focus:outline-hidden rounded-xl transition duration-150"
              placeholder="e.g. Competitor Cafe A (https://cafea.com), Bistro B..."
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">Pasted Google Customer Reviews</label>
              <span className="text-[9px] text-slate-400 font-semibold font-mono">CSV / Raw Text</span>
            </div>
            <textarea 
              rows={4}
              id="biz_reviews_input"
              value={reviews}
              onChange={(e) => setReviews(e.target.value)}
              className="w-full text-xs font-sans leading-relaxed border-slate-200 border p-2.5 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-slate-50/10 focus:bg-white focus:outline-hidden rounded-xl resize-none transition duration-150"
              placeholder="Paste actual customer feedback logs here (e.g., 1 star - 'took 45 minutes for basic eggs and bacon...')"
            />
          </div>

          {errorMessage && (
            <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-xl flex items-start gap-2.5 text-xs font-medium">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button 
            type="button"
            id="execute_audit_btn"
            disabled={isLoading}
            onClick={handleRunAudit}
            className={`w-full py-3 px-4 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer ${
              isLoading 
                ? "bg-slate-300 text-slate-550 border border-slate-300 opacity-80 cursor-wait" 
                : "bg-slate-900 hover:bg-slate-800 text-white shadow-md shadow-slate-900/15"
            }`}
          >
            {isLoading ? (
              <>
                <span className="animate-spin border-2 border-white/20 border-t-white w-4 h-4 rounded-full" />
                <span>Deep Auditing Sentiment Models...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4 text-indigo-300" />
                <span>Execute Complete BI Audit &amp; Roadmap</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* RIGHT COLUMN: Output display containing deep charts & prioritized Roadmaps */}
      <div className="lg:col-span-7 flex flex-col h-full" id="audit_results_panel">
        
        <AnimatePresence mode="wait">
          {reportResult === null && !isLoading ? (
            <motion.div 
              key="blank_state"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="flex-1 bg-white border border-slate-100 rounded-2xl p-10 flex flex-col items-center justify-center text-center min-h-[500px]"
              id="bi_blank_state_card"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6">
                <ClipboardList className="w-8 h-8 text-slate-850 animate-pulse" />
              </div>
              <h4 className="text-base font-bold text-slate-900">Awaiting Growth Profile Compilation</h4>
              <p className="text-xs text-slate-400 max-w-sm mt-2 leading-relaxed font-sans">
                Select one of the preset business profiles above, or enter your own custom local store. Triggering the audit will review user review files, score competitor digital footprints, and compile chronological priorities.
              </p>
              
              <button
                type="button"
                onClick={handleRunAudit}
                className="mt-6 flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition"
              >
                <span>Audit {businessName} Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ) : isLoading ? (
            <motion.div 
              key="loading_state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-10 flex flex-col items-center justify-center text-center min-h-[500px]"
              id="bi_loading_state_card"
            >
              <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center relative mb-6">
                <span className="absolute w-12 h-12 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
                <Sparkles className="w-6 h-6 text-indigo-400" />
              </div>
              <h4 className="text-base font-bold text-slate-900">Compiling Growth Diagnoses...</h4>
              <span className="text-[9px] px-2.5 py-1 rounded-sm bg-slate-900 text-indigo-400 font-semibold uppercase tracking-wider mt-2.5 font-mono">
                Executing Vector Sentiment Maps
              </span>
              <p className="text-xs text-slate-400 max-w-sm mt-3.5 leading-relaxed font-sans">
                Reading review transcripts, aggregating keyword frequencies, assessing digital gaps on public domains, and assigning timeframe difficulty ratios.
              </p>
            </motion.div>
          ) : (
            <motion.div 
              key="audit_result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-xs flex-1 flex flex-col overflow-hidden min-h-[500px]"
              id="report_viewer_card"
            >
              {/* Report Header */}
              <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-wrap justify-between items-center gap-3">
                <div id="report_header_business_info">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-sans">
                      Active growth audit
                    </span>
                    {isFallbackUsed && (
                      <span className="text-[9px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full uppercase tracking-wider font-sans">
                        Local engine
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mt-1.5 leading-tight">{reportResult.businessName}</h4>
                  <a 
                    href={reportResult.websiteUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-xs text-slate-400 hover:text-slate-600 font-mono mt-1 inline-flex items-center gap-1 transition"
                  >
                    <span>{reportResult.websiteUrl}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100/30">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Verified GBP Profile</span>
                </div>
              </div>

              {/* Sub-nav tabs selector */}
              <div className="flex border-b border-slate-100 px-3.5 bg-slate-50/30 overflow-x-auto gap-2" id="report_tab_nav">
                <button 
                  type="button"
                  id="tab_summary"
                  onClick={() => setActiveTab("summary")}
                  className={`py-3 px-3 text-xs font-bold border-b-2 whitespace-nowrap transition duration-150 flex items-center gap-1.5 ${
                    activeTab === "summary" 
                      ? "border-slate-900 text-slate-900" 
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" /> 
                  <span>Executive Diagnosis</span>
                </button>
                <button 
                  type="button"
                  id="tab_reviews"
                  onClick={() => setActiveTab("reviews")}
                  className={`py-3 px-3 text-xs font-bold border-b-2 whitespace-nowrap transition duration-150 flex items-center gap-1.5 ${
                    activeTab === "reviews" 
                      ? "border-slate-900 text-slate-900" 
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Star className="w-3.5 h-3.5" /> 
                  <span>Sentiment Audit &amp; Themes</span>
                </button>
                <button 
                  type="button"
                  id="tab_competitors"
                  onClick={() => setActiveTab("competitors")}
                  className={`py-3 px-3 text-xs font-bold border-b-2 whitespace-nowrap transition duration-150 flex items-center gap-1.5 ${
                    activeTab === "competitors" 
                      ? "border-slate-900 text-slate-900" 
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Users className="w-3.5 h-3.5" /> 
                  <span>Competitor Intelligence</span>
                </button>
                <button 
                  type="button"
                  id="tab_actions"
                  onClick={() => setActiveTab("actions")}
                  className={`py-3 px-3 text-xs font-bold border-b-2 whitespace-nowrap transition duration-150 flex items-center gap-1.5 ${
                    activeTab === "actions" 
                      ? "border-slate-900 text-slate-900" 
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <ListTodo className="w-3.5 h-3.5" /> 
                  <span>Prioritized Repair Guide ({reportResult.prioritizedActionPlan.length - completedTaskIds.length} left)</span>
                </button>
              </div>

              {/* Dynamic Viewport for tab details */}
              <div className="p-6 flex-1 overflow-y-auto" id="report_tab_content">
                
                {/* TAB 1: EXECUTIVE DIAGNOSIS */}
                {activeTab === "summary" && (
                  <div className="space-y-6" id="tab_exec_summary_view">
                    
                    <div>
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <TrendingDown className="w-4 h-4 text-rose-500" />
                        <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                          Primary Growth Bottleneck
                        </h5>
                      </div>
                      <div className="bg-rose-50/50 border-l-4 border-rose-500 rounded-r-xl p-4">
                        <p className="text-xs font-semibold text-slate-800 leading-relaxed italic">
                          "{reportResult.summary}"
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-1.5" id="findings_list_title">
                        <Target className="w-4 h-4 text-slate-850" />
                        <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                          Technical &amp; Qualitative Findings
                        </h5>
                      </div>
                      <div className="grid grid-cols-1 gap-2.5">
                        {reportResult.keyFindings.map((finding, idx) => (
                          <div key={idx} className="flex gap-3 items-start text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100/50" id={`finding_item_${idx}`}>
                            <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center font-bold text-[10px] text-slate-800 shrink-0 mt-0.5">
                              {idx + 1}
                            </div>
                            <span className="leading-relaxed font-sans">{finding}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-5 space-y-3">
                      <div className="flex items-center gap-1.5" id="tips_list_title">
                        <Lightbulb className="w-4 h-4 text-indigo-500" />
                        <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                          Core Prescriptions &amp; Best Practices
                        </h5>
                      </div>
                      <ul className="grid grid-cols-1 gap-2 pl-1">
                        {reportResult.recommendations.map((rec, idx) => (
                          <li key={idx} className="text-xs text-slate-500 flex gap-2 items-start" id={`recommendation_item_${idx}`}>
                            <span className="text-indigo-400 font-bold shrink-0 mt-0.5">•</span>
                            <span className="font-sans leading-relaxed">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                )}

                {/* TAB 2: REVIEW AUDIT SENTIMENT & THEME DIALOG_TABS */}
                {activeTab === "reviews" && (
                  <div className="space-y-6" id="tab_reviews_sentiment_view">
                    
                    {/* Sentiment Aggregations */}
                    <div className="grid grid-cols-3 gap-4 bg-slate-950 text-white rounded-2xl p-4.5 shadow-md">
                      <div className="text-center">
                        <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono leading-none">Record Sample</span>
                        <span className="text-base font-bold block mt-2 font-mono">
                          {reportResult.reviewAudit.totalReviewsAnalyzed} Pastes
                        </span>
                      </div>
                      <div className="text-center border-x border-slate-800">
                        <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono leading-none">Vibe Momentum</span>
                        <span className={`text-xs font-bold block mt-2 font-sans ${
                          reportResult.reviewAudit.ratingTrend === "Declining" 
                            ? "text-rose-400/90" 
                            : "text-emerald-400/90"
                        }`}>{reportResult.reviewAudit.ratingTrend}</span>
                      </div>
                      <div className="text-center">
                        <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono leading-none">Health Score</span>
                        <span className="text-base font-bold block mt-2 text-indigo-300 font-mono">
                          {reportResult.reviewAudit.sentimentDistribution.positive}% Pos
                        </span>
                      </div>
                    </div>

                    {/* Rich Interactive SVG Gauge representation of core profile */}
                    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex flex-col md:flex-row items-center gap-6" id="charts_vibe_dashboard">
                      
                      {/* Left: SVG sentiment donut */}
                      <div className="relative w-36 h-36 shrink-0">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          {/* Background Ring */}
                          <circle 
                            cx="50" 
                            cy="50" 
                            r="40" 
                            fill="transparent" 
                            stroke="#e2e8f0" 
                            strokeWidth="8" 
                          />
                          {/* Positive slice */}
                          <circle 
                            cx="50" 
                            cy="50" 
                            r="40" 
                            fill="transparent" 
                            stroke="#10b981" 
                            strokeWidth="8" 
                            strokeDasharray="251.2"
                            strokeDashoffset={251.2 - (251.2 * reportResult.reviewAudit.sentimentDistribution.positive) / 100}
                            className="transition-all duration-1000 ease-out"
                          />
                          {/* Small dot indicators */}
                          <circle cx="50" cy="50" r="32" fill="#fff" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                          <span className="text-2xl font-black text-slate-900 font-mono">{reportResult.reviewAudit.sentimentDistribution.positive}%</span>
                          <span className="text-[8px] uppercase tracking-wider text-slate-400 font-bold leading-none font-mono">APPROVED</span>
                        </div>
                      </div>

                      {/* Right: progress metrics panel */}
                      <div className="flex-1 w-full space-y-3.5">
                        <h6 className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-widest">
                          Emotion Distribution Ratios
                        </h6>
                        
                        {/* Positive bar */}
                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                            <span className="flex items-center gap-1.5">
                              <Smile className="w-3.5 h-3.5 text-emerald-500" />
                              <span>Delighted Customers</span>
                            </span>
                            <span className="font-mono">{reportResult.reviewAudit.sentimentDistribution.positive}%</span>
                          </div>
                          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${reportResult.reviewAudit.sentimentDistribution.positive}%` }} />
                          </div>
                        </div>

                        {/* Neutral bar */}
                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                            <span className="flex items-center gap-1.5">
                              <Meh className="w-3.5 h-3.5 text-amber-500" />
                              <span>Neutral / Passive</span>
                            </span>
                            <span className="font-mono">{reportResult.reviewAudit.sentimentDistribution.neutral}%</span>
                          </div>
                          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className="bg-amber-400 h-full rounded-full transition-all duration-1000" style={{ width: `${reportResult.reviewAudit.sentimentDistribution.neutral}%` }} />
                          </div>
                        </div>

                        {/* Negative bar */}
                        <div>
                          <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                            <span className="flex items-center gap-1.5">
                              <Frown className="w-3.5 h-3.5 text-rose-500" />
                              <span>Negative friction pinpoints</span>
                            </span>
                            <span className="font-mono">{reportResult.reviewAudit.sentimentDistribution.negative}%</span>
                          </div>
                          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className="bg-rose-500 h-full rounded-full transition-all duration-1000" style={{ width: `${reportResult.reviewAudit.sentimentDistribution.negative}%` }} />
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Clustered theme topics list */}
                    <div className="space-y-3" id="recurring_themes_part">
                      <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                        Identified Review Word-Clusters
                      </h5>
                      <div className="border border-slate-100 rounded-xl overflow-hidden font-sans text-xs">
                        {reportResult.reviewAudit.coreThemes.map((thObj, idx) => (
                          <div 
                            key={idx} 
                            id={`theme_row_${idx}`}
                            className="flex items-center justify-between p-3.5 border-b border-slate-50 last:border-none bg-white hover:bg-slate-50/50 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                                thObj.sentiment === "positive" 
                                  ? "bg-emerald-50 text-emerald-600" 
                                  : thObj.sentiment === "negative" 
                                  ? "bg-rose-50 text-rose-600" 
                                  : "bg-amber-50 text-amber-600"
                              }`}>
                                {thObj.sentiment === "positive" ? (
                                  <Smile className="w-3.5 h-3.5" />
                                ) : thObj.sentiment === "negative" ? (
                                  <Frown className="w-3.5 h-3.5" />
                                ) : (
                                  <Meh className="w-3.5 h-3.5" />
                                )}
                              </div>
                              <span className="font-bold text-slate-800">{thObj.theme}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] text-slate-400 font-mono font-bold">{thObj.percentage}% weight</span>
                              <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-sm ${
                                thObj.sentiment === "positive" 
                                  ? "bg-emerald-50 text-emerald-700" 
                                  : thObj.sentiment === "negative" 
                                  ? "bg-rose-50 text-rose-700" 
                                  : "bg-amber-50 text-amber-700"
                              }`}>
                                {thObj.sentiment}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {/* TAB 3: COMPETITORS LANDSCAPE */}
                {activeTab === "competitors" && (
                  <div className="space-y-4" id="tab_competitors_view">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-slate-800" />
                      <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                        Target Market Weakness Index
                      </h5>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {reportResult?.competitorInsights?.map((comp, idx) => (
                        <div 
                          key={idx} 
                          id={`competitor_card_${idx}`}
                          className="border border-slate-100 rounded-xl p-4 bg-slate-50/50 flex flex-col justify-between hover:border-slate-300 hover:bg-white transition-all duration-200"
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <h6 className="font-bold text-slate-900 text-xs">{comp.name}</h6>
                              {comp.website && comp.website !== "none" && (
                                <a 
                                  href={comp.website.startsWith("http") ? comp.website : `https://${comp.website}`}
                                  target="_blank" 
                                  rel="noreferrer" 
                                  className="text-indigo-600 hover:underline text-[9px] font-bold flex items-center gap-1 font-mono hover:text-indigo-800 shrink-0"
                                >
                                  <span>Web</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              )}
                            </div>

                            <div className="mt-4 space-y-2.5">
                              <span className="text-[8px] font-extrabold tracking-widest text-emerald-600 block uppercase font-mono">
                                Competing Strengths (To Neutralize)
                              </span>
                              {comp.apparentStrengths.map((str, sIdx) => (
                                <div key={sIdx} className="flex gap-2 text-xs text-slate-600 items-start">
                                  <span className="w-1 h-1 rounded-full bg-emerald-400 mt-2 shrink-0" />
                                  <span className="font-sans leading-snug">{str}</span>
                                </div>
                              ))}
                            </div>

                            <div className="mt-4 space-y-2.5">
                              <span className="text-[8px] font-extrabold tracking-widest text-rose-600 block uppercase font-mono">
                                Apparent Discrepancy (Capitalize on)
                              </span>
                              {comp.apparentWeaknesses.map((wk, sIdx) => (
                                <div key={sIdx} className="flex gap-2 text-xs text-slate-600 items-start">
                                  <span className="w-1 h-1 rounded-full bg-rose-400 mt-2 shrink-0" />
                                  <span className="font-sans leading-snug">{wk}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 4: PRIORITIZED REPAIR ROADMAP */}
                {activeTab === "actions" && (
                  <div className="space-y-6" id="tab_roadmap_view">
                    
                    <div className="flex flex-wrap justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 gap-3">
                      <div>
                        <h6 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">Completed Roadmap Items</h6>
                        <p className="text-xs font-semibold text-slate-800 mt-0.5">
                          {completedTaskIds.length} of {reportResult.prioritizedActionPlan.length} optimization steps applied
                        </p>
                      </div>
                      <div className="w-32 h-2.5 bg-slate-200 rounded-full overflow-hidden shrink-0">
                        <div 
                          className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
                          style={{ width: `${(completedTaskIds.length / reportResult.prioritizedActionPlan.length) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="relative border-l border-indigo-100 ml-4 space-y-6" id="timeline_parent_node">
                      {reportResult.prioritizedActionPlan.map((actionItem, idx) => {
                        const isHigh = actionItem.priority === "High";
                        const isMed = actionItem.priority === "Medium";
                        const isCompleted = completedTaskIds.includes(actionItem.id || String(idx));
                        
                        const priorityBadge = isHigh 
                          ? "bg-rose-50 border-rose-100/50 text-rose-700" 
                          : isMed 
                          ? "bg-amber-50 border-amber-100/50 text-amber-700" 
                          : "bg-blue-50 border-blue-100/50 text-blue-700";

                        const circleStyle = isCompleted
                          ? "bg-indigo-600 ring-2 ring-indigo-200 stroke-white"
                          : isHigh 
                          ? "bg-rose-500 ring-rose-200 ring-4" 
                          : isMed 
                          ? "bg-amber-500 ring-amber-200 ring-4" 
                          : "bg-blue-500 ring-blue-200 ring-4";

                        return (
                          <div key={actionItem.id || idx} className="relative pl-7 group">
                            
                            {/* Timeline circle node */}
                            <button
                              type="button"
                              onClick={() => toggleTaskCompletion(actionItem.id || String(idx))}
                              className={`absolute -left-1.5 top-1.5 w-3.5 h-3.5 rounded-full border border-white cursor-pointer transition-all ${circleStyle}`}
                              title={isCompleted ? "Mark incomplete" : "Mark resolved"}
                            />
                            
                            <div 
                              className={`bg-white border p-4.5 rounded-2xl select-none text-xs transition duration-150 space-y-3.5 ${
                                isCompleted 
                                  ? "border-slate-100 opacity-60 line-through bg-slate-50/50" 
                                  : "border-slate-100 hover:border-slate-300 hover:shadow-xs"
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2.5">
                                <div className="flex items-center gap-2">
                                  <input 
                                    type="checkbox" 
                                    checked={isCompleted}
                                    id={`checkbox_${actionItem.id || idx}`}
                                    onChange={() => toggleTaskCompletion(actionItem.id || String(idx))}
                                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 cursor-pointer"
                                  />
                                  <label 
                                    htmlFor={`checkbox_${actionItem.id || idx}`}
                                    className={`font-semibold text-slate-900 text-sm cursor-pointer ${isCompleted ? "text-slate-400 font-medium" : ""}`}
                                  >
                                    {actionItem.action}
                                  </label>
                                </div>
                                <div className="flex gap-2 shrink-0">
                                  <span className={`text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-lg border ${priorityBadge}`}>
                                    {actionItem.priority} PRIORITY
                                  </span>
                                  <span className="text-[8px] border border-slate-100 px-2 py-0.5 rounded-lg text-slate-400 flex items-center gap-1 font-mono">
                                    <Clock className="w-3 h-3 text-slate-300" /> 
                                    <span>{actionItem.timeframe}</span>
                                  </span>
                                </div>
                              </div>

                              <p className={`text-slate-600 leading-relaxed font-sans ${isCompleted ? "text-slate-400" : ""}`}>{actionItem.rationale}</p>
                              
                              <div className="border-t border-slate-50 pt-3 flex flex-wrap gap-4 text-[10px] text-slate-400 font-medium">
                                <div>
                                  <span className="text-slate-400 block uppercase text-[8px] font-bold tracking-widest font-mono">Expected Measurable Impact</span>
                                  <span className="text-slate-800 font-bold block mt-0.5 leading-tight">{actionItem.expectedImpact}</span>
                                </div>
                              </div>
                            </div>

                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
