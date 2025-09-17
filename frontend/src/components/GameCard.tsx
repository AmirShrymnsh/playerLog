'use client';

import { useState } from 'react';
import { Heart, Clock, Trophy, Star, Play, Target, Award } from 'lucide-react';

interface Game {
  id: string;
  name: string;
  developer: string;
  cover: string;
  status: 'playing' | 'finished' | 'backlog';
  rating?: number;
  review?: string;
  playtime?: number;
  dateStarted?: string;
  dateFinished?: string;
  emojiReactions?: string[];
  speedrunTimes?: {
    anyPercent?: string;
    hundredPercent?: string;
    noGlitch?: string;
  };
  achievements?: {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlockedAt: string;
    isVerified: boolean;
  }[];
}

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'playing': return 'bg-blue-500';
      case 'finished': return 'bg-green-500';
      case 'backlog': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'playing': return 'Playing';
      case 'finished': return 'Finished';
      case 'backlog': return 'Backlog';
      default: return status;
    }
  };

  const formatPlaytime = (hours?: number) => {
    if (!hours) return 'No playtime logged';
    if (hours < 1) return '< 1 hour';
    if (hours < 24) return `${Math.round(hours)} hours`;
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return `${days}d ${remainingHours}h`;
  };

  const formatSpeedrunTime = (time?: string) => {
    if (!time) return 'Not completed';
    return time;
  };

  return (
    <>
      <div 
        className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-750 transition-all duration-200 cursor-pointer transform hover:scale-105 hover:shadow-lg"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="relative">
          <img
            src={game.cover}
            alt={game.name}
            className="w-full h-48 object-cover"
          />
          <div className={`absolute top-2 left-2 px-2 py-1 rounded text-xs font-medium text-white ${getStatusColor(game.status)}`}>
            {getStatusText(game.status)}
          </div>
          {game.rating && (
            <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded flex items-center space-x-1">
              <Star className="h-3 w-3 text-yellow-400 fill-current" />
              <span className="text-xs text-white">{game.rating}</span>
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-white mb-1 line-clamp-1">{game.name}</h3>
          <p className="text-gray-400 text-sm mb-2">{game.developer}</p>
          
          {game.playtime && (
            <div className="flex items-center text-gray-400 text-sm mb-2">
              <Clock className="h-4 w-4 mr-1" />
              <span>{formatPlaytime(game.playtime)}</span>
            </div>
          )}
          
          {game.review && (
            <p className="text-gray-300 text-sm line-clamp-2 mb-3">{game.review}</p>
          )}
          
          {game.emojiReactions && game.emojiReactions.length > 0 && (
            <div className="flex items-center space-x-2 mb-3">
              {game.emojiReactions.map((emoji, index) => (
                <span key={index} className="text-lg">{emoji}</span>
              ))}
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsLiked(!isLiked);
              }}
              className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm transition-colors ${
                isLiked
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
              <span>{isLiked ? 'Liked' : 'Like'}</span>
            </button>
            
            <div className="flex items-center space-x-2">
              {game.speedrunTimes && Object.keys(game.speedrunTimes).length > 0 && (
                <div className="flex items-center text-blue-400 text-sm">
                  <Target className="h-4 w-4 mr-1" />
                  <span>Speedruns</span>
                </div>
              )}
              {game.achievements && game.achievements.length > 0 && (
                <div className="flex items-center text-yellow-400 text-sm">
                  <Trophy className="h-4 w-4 mr-1" />
                  <span>{game.achievements.length}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Modal */}
      {isExpanded && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={game.cover}
                alt={game.name}
                className="w-full h-64 object-cover rounded-t-lg"
              />
              <button
                onClick={() => setIsExpanded(false)}
                className="absolute top-4 right-4 bg-black/70 text-white p-2 rounded-full hover:bg-black/90 transition-colors"
              >
                ✕
              </button>
              <div className={`absolute top-4 left-4 px-3 py-1 rounded text-sm font-medium text-white ${getStatusColor(game.status)}`}>
                {getStatusText(game.status)}
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{game.name}</h2>
                  <p className="text-gray-400 text-lg">{game.developer}</p>
                </div>
                {game.rating && (
                  <div className="flex items-center space-x-1 bg-gray-800 px-3 py-2 rounded">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="text-white font-semibold">{game.rating}/5</span>
                  </div>
                )}
              </div>

              {/* Game Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {game.playtime && (
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <div className="flex items-center text-blue-400 mb-2">
                      <Clock className="h-5 w-5 mr-2" />
                      <span className="font-semibold">Playtime</span>
                    </div>
                    <p className="text-white text-lg">{formatPlaytime(game.playtime)}</p>
                  </div>
                )}
                
                {game.dateStarted && (
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <div className="flex items-center text-green-400 mb-2">
                      <Play className="h-5 w-5 mr-2" />
                      <span className="font-semibold">Started</span>
                    </div>
                    <p className="text-white">{new Date(game.dateStarted).toLocaleDateString()}</p>
                  </div>
                )}
                
                {game.dateFinished && (
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <div className="flex items-center text-purple-400 mb-2">
                      <Trophy className="h-5 w-5 mr-2" />
                      <span className="font-semibold">Finished</span>
                    </div>
                    <p className="text-white">{new Date(game.dateFinished).toLocaleDateString()}</p>
                  </div>
                )}
              </div>

              {/* Full Review */}
              {game.review && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Review</h3>
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <p className="text-gray-300 leading-relaxed">{game.review}</p>
                  </div>
                </div>
              )}

              {/* Speedrun Times */}
              {game.speedrunTimes && Object.keys(game.speedrunTimes).length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-blue-400" />
                    Speedrun Times
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {game.speedrunTimes.anyPercent && (
                      <div className="bg-gray-800 p-4 rounded-lg">
                        <div className="text-blue-400 font-semibold mb-1">Any%</div>
                        <div className="text-white text-lg">{formatSpeedrunTime(game.speedrunTimes.anyPercent)}</div>
                      </div>
                    )}
                    {game.speedrunTimes.hundredPercent && (
                      <div className="bg-gray-800 p-4 rounded-lg">
                        <div className="text-green-400 font-semibold mb-1">100%</div>
                        <div className="text-white text-lg">{formatSpeedrunTime(game.speedrunTimes.hundredPercent)}</div>
                      </div>
                    )}
                    {game.speedrunTimes.noGlitch && (
                      <div className="bg-gray-800 p-4 rounded-lg">
                        <div className="text-purple-400 font-semibold mb-1">No Glitch</div>
                        <div className="text-white text-lg">{formatSpeedrunTime(game.speedrunTimes.noGlitch)}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Achievements */}
              {game.achievements && game.achievements.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <Award className="h-5 w-5 mr-2 text-yellow-400" />
                    Achievements ({game.achievements.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {game.achievements.map((achievement) => (
                      <div key={achievement.id} className="bg-gray-800 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <img
                            src={achievement.icon}
                            alt={achievement.name}
                            className="w-8 h-8 rounded mr-3"
                          />
                          <div>
                            <div className="text-white font-medium">{achievement.name}</div>
                            <div className="text-gray-400 text-sm">
                              {achievement.isVerified ? '✓ Verified' : 'Self-Logged'}
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-300 text-sm mb-2">{achievement.description}</p>
                        <div className="text-gray-400 text-xs">
                          Unlocked: {new Date(achievement.unlockedAt).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Emoji Reactions */}
              {game.emojiReactions && game.emojiReactions.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Reactions</h3>
                  <div className="flex items-center space-x-3">
                    {game.emojiReactions.map((emoji, index) => (
                      <span key={index} className="text-2xl bg-gray-800 p-3 rounded-lg">{emoji}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
} 