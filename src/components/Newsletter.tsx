import React, { useState } from 'react';
import { EnvelopeSimple, ArrowRight, CheckCircle } from '@phosphor-icons/react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Email address is required.');
      return;
    }
    // simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please provide a valid email address.');
      return;
    }

    setError('');
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <section className="bg-neutral-dark text-white py-16 md:py-24 border-b border-white/5">
      <div className="mx-auto max-w-[1200px] px-4 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Headline & Subtext Column */}
          <div className="lg:col-span-6 max-w-lg">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-4">
              Join Our Circle
            </h2>
            <p className="text-secondary/70 text-sm md:text-base font-light leading-relaxed">
              Subscribe to receive early notice of new collections, stories about our artisan weavers, and private seasonal offerings.
            </p>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-6 w-full">
            {isSubmitted ? (
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-6 rounded-card text-success animate-fade-in">
                <CheckCircle size={28} weight="fill" className="text-white" />
                <div>
                  <h3 className="font-serif font-bold text-base text-white">Subscription Successful</h3>
                  <p className="text-xs text-secondary/60 mt-0.5 font-light">Thank you! Welcome to the Malli &amp; Co. newsletter family.</p>
                </div>
              </div>
            ) : (
              <form 
                onSubmit={handleSubscribe} 
                className="flex flex-col gap-2 w-full"
              >
                {/* Desktop: Inline row. Mobile: Stacked */}
                <div className="flex flex-col sm:flex-row gap-4 items-end w-full">
                  <div className="relative flex-grow w-full">
                    <input
                      type="email"
                      id="newsletter-email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      className="w-full bg-transparent border-b-2 border-white/20 focus:border-terracotta transition-colors text-white py-3 pl-1 pr-10 focus:outline-none placeholder-white/30 text-sm"
                      aria-label="Email Address"
                    />
                    <div className="absolute right-2 bottom-3.5 text-white/30">
                      <EnvelopeSimple size={18} />
                    </div>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-white text-neutral-dark hover:bg-terracotta hover:text-white font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-button transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span>Subscribe</span>
                    <ArrowRight size={12} weight="bold" />
                  </button>
                </div>

                {/* Error Banner */}
                {error && (
                  <p className="text-xs text-error font-medium mt-2 animate-fade-in pl-1">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
