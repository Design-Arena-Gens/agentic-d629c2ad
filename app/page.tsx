'use client'

import { useState } from 'react'
import { TrendingUp, Trophy, Target, Users, Clock, Activity } from 'lucide-react'

interface PredictionResult {
  outcome: string
  correctScore: string
  homeGoals: number
  awayGoals: number
  winProbability: {
    home: number
    draw: number
    away: number
  }
  keyFactors: string[]
  goalScorers: string[]
  confidence: number
  analysis: string
}

export default function Home() {
  const [homeTeam, setHomeTeam] = useState('')
  const [awayTeam, setAwayTeam] = useState('')
  const [loading, setLoading] = useState(false)
  const [prediction, setPrediction] = useState<PredictionResult | null>(null)
  const [error, setError] = useState('')

  const handlePredict = async () => {
    if (!homeTeam || !awayTeam) {
      setError('Please enter both team names')
      return
    }

    setLoading(true)
    setError('')
    setPrediction(null)

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ homeTeam, awayTeam }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get prediction')
      }

      setPrediction(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="w-12 h-12 text-yellow-400" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              AI Soccer Prediction Agent
            </h1>
          </div>
          <p className="text-gray-300 text-lg">
            Advanced AI-powered match predictions with detailed analysis
          </p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border border-gray-700">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Home Team
              </label>
              <input
                type="text"
                value={homeTeam}
                onChange={(e) => setHomeTeam(e.target.value)}
                placeholder="e.g., Manchester United"
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Away Team
              </label>
              <input
                type="text"
                value={awayTeam}
                onChange={(e) => setAwayTeam(e.target.value)}
                placeholder="e.g., Liverpool"
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 transition"
              />
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400">
              {error}
            </div>
          )}

          <button
            onClick={handlePredict}
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold rounded-lg shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Activity className="w-5 h-5 animate-spin" />
                Analyzing Match...
              </>
            ) : (
              <>
                <TrendingUp className="w-5 h-5" />
                Generate Prediction
              </>
            )}
          </button>
        </div>

        {prediction && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-gradient-to-br from-green-600 to-blue-600 rounded-2xl shadow-2xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <Trophy className="w-8 h-8" />
                Match Prediction
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-sm font-medium mb-2 opacity-90">Predicted Outcome</div>
                  <div className="text-4xl font-bold">{prediction.outcome}</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-sm font-medium mb-2 opacity-90">Correct Score</div>
                  <div className="text-4xl font-bold">{prediction.correctScore}</div>
                </div>
              </div>
              <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-sm font-medium mb-3 opacity-90">Confidence Level</div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-white/20 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-yellow-400 h-full transition-all duration-1000"
                      style={{ width: `${prediction.confidence}%` }}
                    />
                  </div>
                  <span className="text-2xl font-bold">{prediction.confidence}%</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl p-6 border border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-green-400" />
                  <h3 className="text-xl font-bold text-white">Goals</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                    <span className="text-gray-300">{homeTeam}</span>
                    <span className="text-2xl font-bold text-green-400">{prediction.homeGoals}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                    <span className="text-gray-300">{awayTeam}</span>
                    <span className="text-2xl font-bold text-blue-400">{prediction.awayGoals}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl p-6 border border-gray-700 md:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="w-6 h-6 text-yellow-400" />
                  <h3 className="text-xl font-bold text-white">Win Probability</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">{homeTeam} Win</span>
                      <span className="text-green-400 font-bold">{prediction.winProbability.home}%</span>
                    </div>
                    <div className="bg-gray-700/50 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-green-500 h-full transition-all duration-1000"
                        style={{ width: `${prediction.winProbability.home}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">Draw</span>
                      <span className="text-yellow-400 font-bold">{prediction.winProbability.draw}%</span>
                    </div>
                    <div className="bg-gray-700/50 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-yellow-500 h-full transition-all duration-1000"
                        style={{ width: `${prediction.winProbability.draw}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">{awayTeam} Win</span>
                      <span className="text-blue-400 font-bold">{prediction.winProbability.away}%</span>
                    </div>
                    <div className="bg-gray-700/50 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-blue-500 h-full transition-all duration-1000"
                        style={{ width: `${prediction.winProbability.away}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl p-6 border border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Key Factors</h3>
                </div>
                <ul className="space-y-2">
                  {prediction.keyFactors.map((factor, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-300">
                      <span className="text-green-400 mt-1">•</span>
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl p-6 border border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-6 h-6 text-orange-400" />
                  <h3 className="text-xl font-bold text-white">Likely Goal Scorers</h3>
                </div>
                <ul className="space-y-2">
                  {prediction.goalScorers.map((scorer, index) => (
                    <li key={index} className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg">
                      <Trophy className="w-5 h-5 text-yellow-400" />
                      <span className="text-gray-200">{scorer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl p-6 border border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="w-6 h-6 text-cyan-400" />
                <h3 className="text-xl font-bold text-white">AI Analysis</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">{prediction.analysis}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
