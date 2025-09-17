'use client';

import { useState } from 'react';
import { X, Save, RotateCcw, Palette, User, Sparkles } from 'lucide-react';
import { AVATAR_OPTIONS } from './AvatarOptions';

interface AvatarCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (avatarData: AvatarData) => void;
  currentAvatar?: AvatarData;
}

export interface AvatarData {
  id: string;
  skinTone: string;
  hairStyle: string;
  hairColor: string;
  eyeStyle: string;
  eyeColor: string;
  noseStyle: string;
  mouthStyle: string;
  accessories: string[];
  outfit: string;
  background: string;
  specialEffects: string[];
}



const defaultAvatar: AvatarData = {
  id: Date.now().toString(),
  skinTone: 'medium',
  hairStyle: 'short',
  hairColor: 'brown',
  eyeStyle: 'normal',
  eyeColor: 'brown',
  noseStyle: 'normal',
  mouthStyle: 'smile',
  accessories: [],
  outfit: 'casual',
  background: 'gaming',
  specialEffects: [],
};

export function AvatarCreator({ isOpen, onClose, onSave, currentAvatar }: AvatarCreatorProps) {
  const [avatar, setAvatar] = useState<AvatarData>(currentAvatar || defaultAvatar);
  const [activeTab, setActiveTab] = useState('face');

  const updateAvatar = (key: keyof AvatarData, value: any) => {
    setAvatar(prev => ({ ...prev, [key]: value }));
  };

  const toggleAccessory = (accessoryId: string) => {
    setAvatar(prev => ({
      ...prev,
      accessories: prev.accessories.includes(accessoryId)
        ? prev.accessories.filter(id => id !== accessoryId)
        : [...prev.accessories, accessoryId]
    }));
  };

  const toggleSpecialEffect = (effectId: string) => {
    setAvatar(prev => ({
      ...prev,
      specialEffects: prev.specialEffects.includes(effectId)
        ? prev.specialEffects.filter(id => id !== effectId)
        : [...prev.specialEffects, effectId]
    }));
  };

  const resetAvatar = () => {
    setAvatar(defaultAvatar);
  };

  const handleSave = () => {
    onSave(avatar);
    onClose();
  };

  const renderAvatar = () => {
    const skinColor = AVATAR_OPTIONS.skinTones.find(skin => skin.id === avatar.skinTone)?.color;
    const hairColor = AVATAR_OPTIONS.hairColors.find(hair => hair.id === avatar.hairColor)?.color;
    const eyeColor = AVATAR_OPTIONS.eyeColors.find(eye => eye.id === avatar.eyeColor)?.color;
    const bgColor = AVATAR_OPTIONS.backgrounds.find(bg => bg.id === avatar.background)?.color;

    return (
      <svg width="200" height="200" viewBox="0 0 70 70" className="w-full h-full">
        {/* Background */}
        <circle cx="35" cy="35" r="35" fill={bgColor || '#2C3E50'} />
        
        {/* Special Effects */}
        {avatar.specialEffects.map(effect => {
          const effectData = AVATAR_OPTIONS.specialEffects.find(e => e.id === effect);
          if (effectData && effectData.path) {
            return (
              <g key={effect} className="animate-pulse">
                <path d={effectData.path} fill="none" stroke="#FFD700" strokeWidth="1" opacity="0.8" />
              </g>
            );
          }
          return null;
        })}

        {/* Head */}
        <circle cx="35" cy="35" r="20" fill={skinColor || '#D08B5B'} />
        
        {/* Hair */}
        {avatar.hairStyle !== 'bald' && (
          <path
            d={AVATAR_OPTIONS.hairStyles.find(hair => hair.id === avatar.hairStyle)?.path || ''}
            fill={hairColor || '#8B4513'}
            stroke={hairColor || '#8B4513'}
            strokeWidth="1"
          />
        )}
        
        {/* Eyes */}
        <g fill={eyeColor || '#8B4513'}>
          <path d={AVATAR_OPTIONS.eyeStyles.find(eye => eye.id === avatar.eyeStyle)?.path || ''} />
        </g>
        
        {/* Nose */}
        <path
          d={AVATAR_OPTIONS.noseStyles.find(nose => nose.id === avatar.noseStyle)?.path || ''}
          stroke="#8B4513"
          strokeWidth="1"
          fill="none"
        />
        
        {/* Mouth */}
        <path
          d={AVATAR_OPTIONS.mouthStyles.find(mouth => mouth.id === avatar.mouthStyle)?.path || ''}
          stroke="#8B4513"
          strokeWidth="2"
          fill="none"
        />
        
        {/* Accessories */}
        {avatar.accessories.map(accessory => {
          const accessoryData = AVATAR_OPTIONS.accessories.find(acc => acc.id === accessory);
          if (accessoryData && accessoryData.path) {
            return (
              <path
                key={accessory}
                d={accessoryData.path}
                stroke="#333"
                strokeWidth="1"
                fill="none"
              />
            );
          }
          return null;
        })}
        
        {/* Outfit */}
        <path
          d={AVATAR_OPTIONS.outfits.find(outfit => outfit.id === avatar.outfit)?.path || ''}
          stroke="#333"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl max-w-6xl w-full max-h-[85vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <User className="h-6 w-6 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Avatar Creator</h2>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
            >
              <Save className="h-4 w-4" />
              <span>Save Avatar</span>
            </button>
            <button
              onClick={resetAvatar}
              className="flex items-center space-x-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md text-sm transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 min-h-0">
          {/* Avatar Preview */}
          <div className="flex-1 p-6 flex flex-col items-center justify-center">
            <div className="relative w-64 h-64 bg-gray-800 rounded-full flex items-center justify-center overflow-hidden">
              {renderAvatar()}
            </div>

            <div className="mt-6 text-center">
              <h3 className="text-lg font-semibold text-white mb-2">Your Gaming Avatar</h3>
              <p className="text-gray-400 text-sm">Customize your character to match your gaming style!</p>
            </div>
          </div>

          {/* Customization Panel */}
          <div className="w-80 bg-gray-800 p-6 overflow-y-auto flex flex-col">
            {/* Tabs */}
            <div className="flex space-x-1 mb-6">
              {[
                { id: 'face', name: 'Face', icon: '😊' },
                { id: 'style', name: 'Style', icon: '🎨' },
                { id: 'effects', name: 'Effects', icon: '✨' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <span className="mr-1">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </div>

            {/* Face Customization */}
            {activeTab === 'face' && (
              <div className="space-y-6">
                {/* Skin Tone */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Skin Tone</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {AVATAR_OPTIONS.skinTones.map(skin => (
                      <button
                        key={skin.id}
                        onClick={() => updateAvatar('skinTone', skin.id)}
                        className={`p-2 rounded-md border-2 transition-colors ${
                          avatar.skinTone === skin.id
                            ? 'border-blue-500'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                        style={{ backgroundColor: skin.color }}
                        title={skin.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Hair Style */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Hair Style</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {AVATAR_OPTIONS.hairStyles.map(hair => (
                      <button
                        key={hair.id}
                        onClick={() => updateAvatar('hairStyle', hair.id)}
                        className={`p-3 rounded-md border-2 transition-colors ${
                          avatar.hairStyle === hair.id
                            ? 'border-blue-500 bg-blue-500/20'
                            : 'border-gray-600 hover:border-gray-500 bg-gray-700'
                        }`}
                        title={hair.name}
                      >
                        <div className="w-6 h-6 mx-auto">
                          <svg viewBox="0 0 70 70" className="w-full h-full">
                            <path d={hair.path} fill="#8B4513" />
                          </svg>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hair Color */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Hair Color</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {AVATAR_OPTIONS.hairColors.map(color => (
                      <button
                        key={color.id}
                        onClick={() => updateAvatar('hairColor', color.id)}
                        className={`p-2 rounded-md border-2 transition-colors ${
                          avatar.hairColor === color.id
                            ? 'border-blue-500'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                        style={{ backgroundColor: color.color }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Eyes */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Eye Style</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {AVATAR_OPTIONS.eyeStyles.map(eye => (
                      <button
                        key={eye.id}
                        onClick={() => updateAvatar('eyeStyle', eye.id)}
                        className={`p-3 rounded-md border-2 transition-colors ${
                          avatar.eyeStyle === eye.id
                            ? 'border-blue-500 bg-blue-500/20'
                            : 'border-gray-600 hover:border-gray-500 bg-gray-700'
                        }`}
                        title={eye.name}
                      >
                        <div className="w-6 h-6 mx-auto">
                          <svg viewBox="0 0 70 70" className="w-full h-full">
                            <path d={eye.path} fill="#8B4513" />
                          </svg>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Eye Color */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Eye Color</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {AVATAR_OPTIONS.eyeColors.map(color => (
                      <button
                        key={color.id}
                        onClick={() => updateAvatar('eyeColor', color.id)}
                        className={`p-2 rounded-md border-2 transition-colors ${
                          avatar.eyeColor === color.id
                            ? 'border-blue-500'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                        style={{ backgroundColor: color.color }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Nose */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Nose</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {AVATAR_OPTIONS.noseStyles.map(nose => (
                      <button
                        key={nose.id}
                        onClick={() => updateAvatar('noseStyle', nose.id)}
                        className={`p-3 rounded-md border-2 transition-colors ${
                          avatar.noseStyle === nose.id
                            ? 'border-blue-500 bg-blue-500/20'
                            : 'border-gray-600 hover:border-gray-500 bg-gray-700'
                        }`}
                        title={nose.name}
                      >
                        <div className="w-6 h-6 mx-auto">
                          <svg viewBox="0 0 70 70" className="w-full h-full">
                            <path d={nose.path} stroke="#8B4513" strokeWidth="1" fill="none" />
                          </svg>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mouth */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Mouth</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {AVATAR_OPTIONS.mouthStyles.map(mouth => (
                      <button
                        key={mouth.id}
                        onClick={() => updateAvatar('mouthStyle', mouth.id)}
                        className={`p-3 rounded-md border-2 transition-colors ${
                          avatar.mouthStyle === mouth.id
                            ? 'border-blue-500 bg-blue-500/20'
                            : 'border-gray-600 hover:border-gray-500 bg-gray-700'
                        }`}
                        title={mouth.name}
                      >
                        <div className="w-6 h-6 mx-auto">
                          <svg viewBox="0 0 70 70" className="w-full h-full">
                            <path d={mouth.path} stroke="#8B4513" strokeWidth="2" fill="none" />
                          </svg>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Style Customization */}
            {activeTab === 'style' && (
              <div className="space-y-6">
                {/* Accessories */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Accessories</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {AVATAR_OPTIONS.accessories.map(accessory => (
                      <button
                        key={accessory.id}
                        onClick={() => toggleAccessory(accessory.id)}
                        className={`p-3 rounded-md border-2 transition-colors ${
                          avatar.accessories.includes(accessory.id)
                            ? 'border-blue-500 bg-blue-500/20'
                            : 'border-gray-600 hover:border-gray-500 bg-gray-700'
                        }`}
                        title={accessory.name}
                      >
                        <div className="w-6 h-6 mx-auto">
                          <svg viewBox="0 0 70 70" className="w-full h-full">
                            <path d={accessory.path} stroke="#333" strokeWidth="1" fill="none" />
                          </svg>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Outfit */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Outfit</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {AVATAR_OPTIONS.outfits.map(outfit => (
                      <button
                        key={outfit.id}
                        onClick={() => updateAvatar('outfit', outfit.id)}
                        className={`p-3 rounded-md border-2 transition-colors ${
                          avatar.outfit === outfit.id
                            ? 'border-blue-500 bg-blue-500/20'
                            : 'border-gray-600 hover:border-gray-500 bg-gray-700'
                        }`}
                        title={outfit.name}
                      >
                        <div className="w-6 h-6 mx-auto">
                          <svg viewBox="0 0 70 70" className="w-full h-full">
                            <path d={outfit.path} stroke="#333" strokeWidth="2" fill="none" />
                          </svg>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Background */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Background</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {AVATAR_OPTIONS.backgrounds.map(bg => (
                      <button
                        key={bg.id}
                        onClick={() => updateAvatar('background', bg.id)}
                        className={`p-3 rounded-md border-2 transition-colors ${
                          avatar.background === bg.id
                            ? 'border-blue-500'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                        style={{ backgroundColor: bg.color }}
                        title={bg.name}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Effects Customization */}
            {activeTab === 'effects' && (
              <div className="space-y-6">
                {/* Special Effects */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-3">Special Effects</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {AVATAR_OPTIONS.specialEffects.map(effect => (
                      <button
                        key={effect.id}
                        onClick={() => toggleSpecialEffect(effect.id)}
                        className={`p-3 rounded-md border-2 transition-colors ${
                          avatar.specialEffects.includes(effect.id)
                            ? 'border-blue-500 bg-blue-500/20'
                            : 'border-gray-600 hover:border-gray-500 bg-gray-700'
                        }`}
                        title={effect.name}
                      >
                        <div className="w-6 h-6 mx-auto">
                          <svg viewBox="0 0 70 70" className="w-full h-full">
                            <path d={effect.path} fill="none" stroke="#FFD700" strokeWidth="1" />
                          </svg>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-center text-gray-400 text-sm">
                  <Sparkles className="h-8 w-8 mx-auto mb-2 text-blue-400" />
                  <p>Add special effects to make your avatar stand out!</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-800">
          <p className="text-gray-400 text-sm">
            Create your unique gaming avatar and show off your style!
          </p>
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
          >
            <Save className="h-5 w-5" />
            <span>Save Avatar</span>
          </button>
        </div>
      </div>
    </div>
  );
} 