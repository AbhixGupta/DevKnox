import React from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';
import siteContent from './siteContent';

const TechAuditSection = ({ activeTrack = 'school' }) => {
  const audit = siteContent.audit[activeTrack];

  return (
    <section className="py-24 px-4 bg-[#0A0E27]">
      <div className="max-w-5xl mx-auto">
        <div className="glass-card glass-card-hover rounded-3xl p-12 border-2 border-primary/30">
          {/* Header */}
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              {audit.heading}
            </h2>
            <p className="text-lg text-[#8B92A8] max-w-3xl mx-auto leading-relaxed">
              {audit.bodyText.split('**').map((part, idx) => (
                idx % 2 === 1 ? (
                  <strong key={idx} className="text-white font-bold">{part}</strong>
                ) : (
                  part
                )
              ))}
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {audit.benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 bg-[#0A0E27] border border-[#1E2447] rounded-xl"
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[#8B92A8]">{benefit}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="group px-8 py-4 gradient-primary rounded-xl font-bold text-lg text-[#0A0E27] shadow-primary hover:shadow-[0_0_60px_rgba(var(--color-primary-rgb),0.6)] transition-all duration-300 flex items-center gap-3">
              <Calendar className="w-5 h-5" />
              <span>{audit.ctaButton}</span>
            </button>
            <div className="text-center md:text-left">
              <p className="text-sm text-[#8B92A8]">
                {audit.duration} • {audit.format}
              </p>
              <p className="text-xs text-primary font-mono mt-1">
                100% Free. Zero Commitment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechAuditSection;
