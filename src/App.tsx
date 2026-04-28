/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquareText, Image as ImageIcon, Video, Megaphone } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ActionCard } from './components/ActionCard';
import { ChatInterface } from './components/ChatInterface';

type ViewState = 'landing' | 'caption' | 'image';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-6 w-full py-12 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {view === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-16"
            >
              {/* Hero Section */}
              <div className="text-center mb-16">
                <h2 className="text-3xl font-light text-white tracking-tight mb-2">
                  Anong gagawin natin ngayon?
                </h2>
                <p className="text-white/40 text-sm">
                  Pumili ng isa sa mga tools sa ibaba para magsimula.
                </p>
              </div>

              {/* Grid of Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
                <ActionCard 
                  title="Gawan mo ako ng Caption" 
                  icon={MessageSquareText} 
                  onClick={() => setView('caption')}
                />
                <ActionCard 
                  title="Gawan mo ako ng Image" 
                  icon={ImageIcon} 
                  onClick={() => setView('image')}
                />
                <ActionCard 
                  title="Gawan mo ako ng Video" 
                  icon={Video} 
                  soon 
                  onClick={() => {}}
                />
                <ActionCard 
                  title="Gawan mo ako ng Ads" 
                  icon={Megaphone} 
                  soon 
                  onClick={() => {}}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ChatInterface 
                type={view as 'caption' | 'image'} 
                onBack={() => setView('landing')} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
