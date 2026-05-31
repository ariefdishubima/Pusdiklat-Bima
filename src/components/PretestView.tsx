/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { KMD_PRETEST_QUESTIONS } from '../data_kmd_pretest';
import { CheckCircle2, ChevronRight, RotateCcw, X } from 'lucide-react';
import { motion } from 'motion/react';

interface PretestViewProps {
  onClose: () => void;
}

export default function PretestView({ onClose }: PretestViewProps) {
  const [answers, setAnswers] = useState<number[]>(new Array(KMD_PRETEST_QUESTIONS.length).fill(-1));
  const [showResult, setShowResult] = useState(false);

  const handleSelectOption = (qIdx: number, oIdx: number) => {
    const newAnswers = [...answers];
    newAnswers[qIdx] = oIdx;
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    let score = 0;
    answers.forEach((ans, idx) => {
        if (ans === KMD_PRETEST_QUESTIONS[idx].correctAnswer) {
            score++;
        }
    });
    return (score / KMD_PRETEST_QUESTIONS.length) * 100;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
      <div className="w-full max-w-4xl h-[90vh] bg-[#FDFCF8] rounded-md border border-[#3D2B1F]/30 shadow-2xl flex flex-col overflow-hidden">
        
        <div className="p-4 bg-density-brown text-[#FDFCF8] flex items-center justify-between">
          <h2 className="text-sm font-extrabold uppercase tracking-wider">Pretest KMD (50 Soal)</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10"><X size={18} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!showResult ? (
            KMD_PRETEST_QUESTIONS.map((q, qIdx) => (
              <div key={qIdx} className="bg-white p-3 rounded border border-density-border shadow-3xs">
                <p className="text-[11px] font-bold text-density-text mb-2">{qIdx + 1}. {q.question}</p>
                <div className="space-y-1">
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => handleSelectOption(qIdx, oIdx)}
                      className={`w-full text-left text-[10px] p-2 rounded border ${answers[qIdx] === oIdx ? 'bg-density-brown text-white border-density-brown' : 'hover:bg-amber-50'}`}
                    >
                      {String.fromCharCode(65 + oIdx)}. {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10">
              <h2 className="text-2xl font-bold">Skor Anda: {calculateScore().toFixed(1)}</h2>
              <button onClick={() => {setShowResult(false); setAnswers(new Array(KMD_PRETEST_QUESTIONS.length).fill(-1))}} className="mt-4 px-4 py-2 bg-density-brown text-white rounded">Ulangi</button>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t flex justify-end">
          <button 
            onClick={() => setShowResult(true)}
            className="px-4 py-2 bg-density-brown text-white text-xs font-bold rounded"
          >
            Selesaikan Pretest
          </button>
        </div>
      </div>
    </div>
  );
}
