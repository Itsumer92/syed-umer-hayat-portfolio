import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative w-full max-w-[1120px] mx-auto px-6 md:px-8 py-16 md:py-22 border-t border-white/[0.06]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4 space-y-2">
          <p className="text-xs sm:text-sm font-medium text-[#A362FF]">FAQ</p>
          <h2
            id="faq-heading"
            className="font-display text-3xl sm:text-[36px] font-medium tracking-[-0.02em] text-white"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#C7BDD9] leading-relaxed">
            Before you reach out – here are some common questions.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id} className="py-1">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left min-h-[56px] text-white hover:text-[#D8BEFF] transition-colors cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-medium leading-snug">
                      {item.question}
                    </span>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1A0B2E] border border-white/[0.1] text-[#C59BFF] shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-5 pr-12 text-sm sm:text-[15px] text-[#D4CBE7] leading-[1.72]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
