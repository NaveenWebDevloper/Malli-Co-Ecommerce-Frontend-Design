import React from 'react';
import { Truck, Clock, ShieldCheck, ArrowsCounterClockwise } from '@phosphor-icons/react';

export const ValueBar: React.FC = () => {
  const values = [
    {
      icon: <Truck size={32} weight="light" className="text-accent" />,
      title: "Fast Delivery",
      description: "Free on orders over ₹1500"
    },
    {
      icon: <Clock size={32} weight="light" className="text-accent" />,
      title: "24/7 Support",
      description: "Contact us 24 hours a day"
    },
    {
      icon: <ShieldCheck size={32} weight="light" className="text-accent" />,
      title: "Pay Security",
      description: "100% secure payment gateways"
    },
    {
      icon: <ArrowsCounterClockwise size={32} weight="light" className="text-accent" />,
      title: "Easy Return",
      description: "Within 30 days for exchange"
    }
  ];

  return (
    <section className="bg-secondary border-y border-border-warm py-8">
      <div className="mx-auto max-w-[1200px] px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center gap-4 py-2 sm:px-4"
            >
              {/* Line Style Icon */}
              <div className="flex-shrink-0">
                {item.icon}
              </div>
              
              {/* Label Text */}
              <div className="text-left">
                <h3 className="font-serif text-sm font-semibold uppercase text-neutral-dark tracking-wide">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-muted mt-0.5 font-light">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
