/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CloudRain, 
  Lightbulb, 
  Compass, 
  Apple, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  Play, 
  RotateCcw,
  Trophy,
  ArrowRight,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LEVELS, BranchingType, Level } from './constants';

const IconMap: Record<string, React.ReactNode> = {
  'cloud-rain': <CloudRain className="w-16 h-16 text-blue-500" />,
  'traffic-light': <Lightbulb className="w-16 h-16 text-red-500" />,
  'map': <Compass className="w-16 h-16 text-amber-600" />,
  'apple': <Apple className="w-16 h-16 text-red-600" />,
};

interface ChoiceGroupProps {
  choices: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
  isError: boolean;
  label: string;
  labelColor: string;
}

function ChoiceGroup({ choices, selectedValue, onSelect, isError, label, labelColor }: ChoiceGroupProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <span className={`${labelColor} font-mono text-2xl font-bold italic w-20 shrink-0`}>{label}</span>
        <div className="flex flex-wrap gap-2">
          {choices.map((choice) => (
            <button
              key={choice}
              onClick={() => onSelect(choice)}
              className={`px-4 py-2 rounded-xl border-2 font-medium transition-all text-sm
                ${selectedValue === choice 
                  ? 'bg-indigo-400 border-indigo-300 text-white shadow-[0_2px_0_0_rgba(0,0,0,0.2)]' 
                  : 'bg-indigo-950/40 border-indigo-800 text-indigo-300 hover:border-indigo-600 hover:bg-indigo-950/60'
                }
                ${isError && selectedValue === choice ? 'border-red-500 animate-shake' : ''}
              `}
            >
              {choice}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  
  const currentLevel = LEVELS[currentLevelIndex];

  useEffect(() => {
    // Reset user inputs for new level
    const initialInputs: Record<string, string> = {};
    if (currentLevel.type === BranchingType.INCOMPLETE) {
      initialInputs.condition = '';
      initialInputs.trueAction = '';
    } else {
      initialInputs.condition = '';
      initialInputs.trueAction = '';
      initialInputs.falseAction = '';
    }
    setUserInputs(initialInputs);
    setShowSuccess(false);
    setIsError(false);
  }, [currentLevelIndex]);

  const handleSelect = (field: string, value: string) => {
    setUserInputs(prev => ({ ...prev, [field]: value }));
    setIsError(false);
  };

  const checkAnswer = () => {
    // Basic validation to ensure all choices are made
    const isConditionMade = !!userInputs.condition;
    const isTrueActionMade = !!userInputs.trueAction;
    const isFalseActionMade = currentLevel.type === BranchingType.FULL ? !!userInputs.falseAction : true;

    if (!isConditionMade || !isTrueActionMade || !isFalseActionMade) {
      setIsError(true);
      setTimeout(() => setIsError(false), 2000);
      return;
    }

    const isConditionCorrect = userInputs.condition === currentLevel.condition;
    const isTrueActionCorrect = userInputs.trueAction === currentLevel.options.trueAction;
    
    let isCorrect = isConditionCorrect && isTrueActionCorrect;

    if (currentLevel.type === BranchingType.FULL) {
      const isFalseActionCorrect = userInputs.falseAction === currentLevel.options.falseAction;
      isCorrect = isCorrect && isFalseActionCorrect;
    }

    if (isCorrect) {
      setShowSuccess(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 2000);
    }
  };

  const nextLevel = () => {
    if (currentLevelIndex < LEVELS.length - 1) {
      setCurrentLevelIndex(prev => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const restartGame = () => {
    setCurrentLevelIndex(0);
    setCompleted(false);
    setGameStarted(false);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-sky-50 flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-sky-400"
        >
          <div className="bg-sky-400 p-8 text-white text-center">
            <h1 className="text-4xl font-bold mb-4">🤖 Алгоритмічні пригоди</h1>
            <p className="text-xl opacity-90">Допоможи Роббі приймати правильні рішення!</p>
          </div>
          <div className="p-8 space-y-6">
            <div className="flex items-start gap-4 bg-sky-50 p-4 rounded-xl border border-sky-200">
              <Info className="text-sky-500 shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-sky-900 mb-1">Що ми вивчимо?</h3>
                <p className="text-sky-800">Розгалудження буває двох видів:</p>
                <ul className="list-disc ml-5 mt-2 space-y-1 text-sky-700">
                  <li><strong>Неповне:</strong> Якщо [умова], то [дія].</li>
                  <li><strong>Повне:</strong> Якщо [умова], то [дія 1], інакше [дія 2].</li>
                </ul>
              </div>
            </div>
            <button 
              onClick={() => setGameStarted(true)}
              className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-2xl text-2xl transition-all shadow-lg transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            >
              <Play fill="white" /> Почати гру
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="min-h-screen bg-sky-50 flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white rounded-3xl p-10 text-center shadow-2xl border-4 border-yellow-400"
        >
          <Trophy className="w-24 h-24 text-yellow-500 mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Вітаємо!</h2>
          <p className="text-xl text-gray-600 mb-8">
            Ти справжній майстер алгоритмів! Роббі дуже вдячний за твою допомогу.
          </p>
          <button 
            onClick={restartGame}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 rounded-2xl text-xl transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw /> Грати знову
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-50 p-4 md:p-8 font-sans text-gray-800">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-sky-100">
          <div className="flex items-center gap-3">
            <div className="bg-sky-500 p-2 rounded-lg">
              <Compass className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold leading-tight">Рівень {currentLevelIndex + 1} з {LEVELS.length}</h2>
              <p className="text-xs text-gray-500 uppercase tracking-wider">{currentLevel.type === BranchingType.INCOMPLETE ? 'Неповне розгалудження' : 'Повне розгалудження'}</p>
            </div>
          </div>
          <div className="flex gap-1">
            {LEVELS.map((_, i) => (
              <div 
                key={i} 
                className={`w-8 h-2 rounded-full transition-all ${i === currentLevelIndex ? 'bg-sky-500 grow' : i < currentLevelIndex ? 'bg-green-400' : 'bg-gray-200'}`} 
              />
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {/* Scenario View */}
          <motion.div 
            key={currentLevel.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl p-6 shadow-md border-2 border-sky-100 flex flex-col items-center justify-center space-y-6 relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 p-4">
                {IconMap[currentLevel.imageHint]}
             </div>
             
             <div className="text-center space-y-4 pt-8">
               <h3 className="text-2xl font-bold text-sky-900 leading-tight">{currentLevel.title}</h3>
               <p className="text-gray-600 text-lg leading-relaxed">{currentLevel.description}</p>
             </div>

             <div className="bg-sky-50 w-full p-6 rounded-2xl border-2 border-dashed border-sky-200 flex flex-col items-center gap-4">
                <div className="flex items-center gap-3 text-lg font-medium text-sky-800 text-center">
                  <span className="w-8 h-8 rounded-full bg-sky-200 flex items-center justify-center text-sm shrink-0">?</span>
                  Умова: <span className="font-bold underline decoration-sky-300 underline-offset-4">{currentLevel.condition}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 w-full text-sm">
                  <div className="bg-green-100 text-green-700 p-2 rounded-lg text-center font-bold">
                    ТАК: {currentLevel.options.trueAction}
                  </div>
                  {currentLevel.options.falseAction ? (
                    <div className="bg-orange-100 text-orange-700 p-2 rounded-lg text-center font-bold">
                      НІ: {currentLevel.options.falseAction}
                    </div>
                  ) : (
                    <div className="bg-gray-100 text-gray-500 p-2 rounded-lg text-center italic border border-gray-200">
                      НІ: нічого не робити
                    </div>
                  )}
                </div>
             </div>

             <div className="flex-1 w-full flex items-center justify-center py-4">
               {/* Animated Character Area */}
               <motion.div 
                animate={showSuccess ? { y: [0, -20, 0] } : {}}
                transition={{ repeat: showSuccess ? Infinity : 0, duration: 1 }}
                className="text-8xl"
               >
                 🤖
               </motion.div>
             </div>
          </motion.div>

          {/* Algorithm Builder */}
          <div className="bg-indigo-900 rounded-3xl p-8 shadow-xl border-4 border-indigo-950 flex flex-col">
            <h4 className="text-indigo-200 uppercase text-xs font-bold tracking-widest mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Блок Схеми / Код
            </h4>

            <div className="space-y-8 flex-1">
              <ChoiceGroup 
                label="якщо"
                labelColor="text-rose-400"
                choices={currentLevel.conditionChoices}
                selectedValue={userInputs.condition}
                onSelect={(val) => handleSelect('condition', val)}
                isError={isError && userInputs.condition !== currentLevel.condition}
              />

              <ChoiceGroup 
                label="то"
                labelColor="text-amber-400"
                choices={currentLevel.options.trueActionChoices}
                selectedValue={userInputs.trueAction}
                onSelect={(val) => handleSelect('trueAction', val)}
                isError={isError && userInputs.trueAction !== currentLevel.options.trueAction}
              />

              {currentLevel.type === BranchingType.FULL && (
                <>
                  <div className="text-rose-400 font-mono text-2xl font-bold italic w-20 shrink-0">інакше</div>
                  <div className="pl-0">
                    <ChoiceGroup 
                      label=""
                      labelColor=""
                      choices={currentLevel.options.falseActionChoices || []}
                      selectedValue={userInputs.falseAction || ''}
                      onSelect={(val) => handleSelect('falseAction', val)}
                      isError={isError && userInputs.falseAction !== currentLevel.options.falseAction}
                    />
                  </div>
                </>
              )}
            </div>

            <div className="mt-8">
              {!showSuccess ? (
                <button 
                  onClick={checkAnswer}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl text-xl transition-all shadow-[0_4px_0_0_rgba(22,101,52,1)] active:shadow-none active:translate-y-1 flex items-center justify-center gap-2"
                >
                  <Play size={20} fill="white" /> Запустити Алгоритм
                </button>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-500 p-6 rounded-2xl text-white text-center"
                >
                  <div className="flex items-center justify-center gap-2 mb-2 font-bold text-xl">
                    <CheckCircle2 /> Правильно!
                  </div>
                  <p className="mb-4">{currentLevel.successMessage}</p>
                  <button 
                    onClick={nextLevel}
                    className="w-full bg-white text-green-600 font-extrabold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-green-50 transition-colors"
                  >
                    Далі <ArrowRight size={20} />
                  </button>
                </motion.div>
              )}

              {isError && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex items-center justify-center gap-2 text-red-300 font-bold"
                >
                  <XCircle size={20} /> Перевір свій алгоритм!
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.2s cubic-bezier(.36,.07,.19,.97) both;
          animation-iteration-count: 2;
        }
      `}</style>
    </div>
  );
}
