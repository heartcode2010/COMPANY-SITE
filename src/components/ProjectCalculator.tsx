import { useState } from 'react';
import { ArrowUpRight, Check, Code, Cpu, Globe, Smartphone } from 'lucide-react';

interface ProjectCalculatorProps {
  onSelectEstimatedProject: (summary: string) => void;
}

const PROJECT_TYPES = [
  { id: 'web', name: 'Web Application / Portal', baseWeeks: '6–10 weeks', icon: Globe },
  { id: 'mobile', name: 'Mobile App (iOS & Android)', baseWeeks: '8–12 weeks', icon: Smartphone },
  { id: 'ai', name: 'AI Workflow / Automation', baseWeeks: '3–6 weeks', icon: Cpu },
  { id: 'academy', name: 'Corporate Team Upskilling', baseWeeks: '4–8 weeks', icon: Code },
];

const ADDONS = [
  'User Authentication & Role Permissions',
  'Payment Gateway Integration (Paystack / Flutterwave)',
  'Automated Email & WhatsApp Notifications',
  'Admin Analytics Dashboard & CSV Exports',
  'Custom AI Chat or Document Parsing',
];

export function ProjectCalculator({ onSelectEstimatedProject }: ProjectCalculatorProps) {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    ADDONS[0],
    ADDONS[1],
  ]);

  const toggleAddon = (addon: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]
    );
  };

  const handleRequestScope = () => {
    const summary = `Project Scope Estimate:\n- Type: ${selectedType.name}\n- Estimated Timeline: ${selectedType.baseWeeks}\n- Included Modules:\n${selectedAddons.map((a) => `  * ${a}`).join('\n')}`;
    onSelectEstimatedProject(summary);
  };

  return (
    <div className="hc-brand-card rounded-2xl p-6 md:p-8 shadow-[0_25px_60px_-20px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div>
          <span className="text-xs font-semibold text-[#E6007A] uppercase tracking-wider">
            Interactive Scope Estimator
          </span>
          <h3 className="font-display font-bold text-xl text-white mt-0.5">
            Plan your project timeline & deliverables
          </h3>
        </div>
        <span className="font-mono text-xs font-semibold px-3 py-1 bg-[#E6007A]/15 text-[#E6007A] rounded-full border border-[#E6007A]/30">
          Instant Estimate
        </span>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2.5">
            1. Select Solution Category
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PROJECT_TYPES.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType.id === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`text-left p-3.5 rounded-xl border transition-all duration-150 cursor-pointer flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#0052FF] to-[#E6007A] border-transparent text-white shadow-[0_10px_25px_-5px_rgba(230,0,122,0.4)]'
                      : 'bg-[#101629] border-white/10 text-slate-200 hover:border-white/20'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-white/5 text-[#E6007A]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm truncate">{type.name}</div>
                    <div
                      className={`text-xs mt-0.5 ${
                        isSelected ? 'text-pink-100' : 'text-slate-400'
                      }`}
                    >
                      {type.baseWeeks}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2.5">
            2. Select Required Features & Capabilities
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ADDONS.map((addon) => {
              const included = selectedAddons.includes(addon);
              return (
                <button
                  key={addon}
                  type="button"
                  onClick={() => toggleAddon(addon)}
                  className={`text-left p-3 rounded-lg border text-xs font-medium transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    included
                      ? 'bg-[#E6007A]/10 border-[#E6007A]/40 text-white'
                      : 'bg-[#101629] border-white/10 text-slate-300 hover:border-white/20'
                  }`}
                >
                  <span>{addon}</span>
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                      included ? 'bg-[#E6007A] border-[#E6007A] text-white' : 'border-white/20 bg-white/5'
                    }`}
                  >
                    {included && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400">Estimated Delivery Window</div>
            <div className="font-display font-extrabold text-lg text-white">
              {selectedType.baseWeeks} ({selectedAddons.length} modules selected)
            </div>
          </div>

          <button
            type="button"
            onClick={handleRequestScope}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0052FF] to-[#E6007A] hover:opacity-95 rounded-lg transition-opacity whitespace-nowrap cursor-pointer shadow-[0_10px_25px_-5px_rgba(230,0,122,0.4)]"
          >
            Submit Estimated Scope to Heartcode
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
