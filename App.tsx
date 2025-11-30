import React, { useState } from 'react';
import { UserPreferences, RecommendationState } from './types';
import { getRecommendations } from './services/geminiService';
import PreferencesForm from './components/PreferencesForm';
import ResultsDisplay from './components/ResultsDisplay';
import { Utensils, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<RecommendationState>({
    loading: false,
    error: null,
    result: null,
  });

  const handleSearch = async (prefs: UserPreferences) => {
    setState({ loading: true, error: null, result: null });
    try {
      const response = await getRecommendations(prefs);
      setState({
        loading: false,
        error: null,
        result: response.text || "No details found.",
        candidates: response.candidates,
      });
    } catch (err: any) {
      console.error(err);
      setState({
        loading: false,
        error: "Failed to fetch recommendations. Please check your internet connection or try a different location.",
        result: null,
      });
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 relative overflow-x-hidden selection:bg-orange-200 selection:text-orange-900">
      
      {/* Abstract Shapes Background */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 -right-20 w-96 h-96 bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-32 left-20 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <header className="relative z-10 pt-12 pb-16 text-center">
         <div className="inline-flex items-center justify-center p-3 bg-white shadow-md rounded-2xl mb-4 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <Utensils className="w-8 h-8 text-orange-500" />
         </div>
         <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 tracking-tight mb-3">
            Mood<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">Bite</span>
         </h1>
         <p className="text-slate-500 font-medium text-lg">Find your next meal, matched to your mood.</p>
      </header>
      
      <main className="container mx-auto px-4 pb-24 max-w-4xl relative z-20 -mt-6">
        <div className="grid grid-cols-1 gap-12">
          
          {/* Preferences Form */}
          <div className="w-full">
            <PreferencesForm onSubmit={handleSearch} isLoading={state.loading} />
          </div>

          {/* Results Area */}
          <div className="w-full">
            {state.error && (
              <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 text-center font-medium shadow-sm">
                <p>Oops! {state.error}</p>
              </div>
            )}

            {!state.loading && !state.result && !state.error && (
               <div className="flex flex-col items-center justify-center py-20 text-gray-400 border-2 border-dashed border-gray-200 rounded-3xl bg-white/50">
                  <Sparkles className="w-12 h-12 mb-4 text-orange-300" />
                  <p className="text-lg font-medium">Ready to discover something delicious?</p>
               </div>
            )}

            <ResultsDisplay 
              rawText={state.result} 
              candidates={state.candidates} 
            />
          </div>
        </div>
      </main>

      <footer className="text-center py-8 text-gray-400 text-sm font-medium">
         <p>&copy; {new Date().getFullYear()} MoodBite AI. Bon Appétit!</p>
      </footer>
    </div>
  );
};

export default App;