import React, { useState, useEffect } from 'react';
import { Sun, Zap, Leaf, DollarSign, ArrowRight, ShieldCheck } from 'lucide-react';

export default function SolarCalculator() {
  const [bill, setBill] = useState(4000); // Monthly bill in INR
  const [area, setArea] = useState(500);  // Roof area in Sq Ft
  const [rate, setRate] = useState(8);    // INR per Unit

  const [results, setResults] = useState({
    systemSize: 0,
    panelsCount: 0,
    annualSavings: 0,
    systemCost: 0,
    paybackYears: 0,
    co2Savings: 0,
    treesPlanted: 0
  });

  useEffect(() => {
    // 1 kW solar system produces ~4 units (kWh) per day. So 120 units per month.
    const monthlyUnits = bill / rate;
    const requiredSizeBasedOnBill = monthlyUnits / 120; // kW

    // 1 kW solar system needs ~90-100 sq ft of space
    const maxSystemSizeByArea = area / 90; // kW

    // Final recommended system size (rounded to 1 decimal place)
    let systemSize = Math.min(requiredSizeBasedOnBill, maxSystemSizeByArea);
    systemSize = Math.max(1, Math.round(systemSize * 10) / 10); // Minimum 1 kW

    // standard solar panels are ~400W (0.4 kW) each
    const panelsCount = Math.ceil(systemSize / 0.4);

    // Annual savings in INR (system size * 4 units/day * 365 days * rate)
    const annualSavings = Math.round(systemSize * 4 * 365 * rate);

    // Approximate cost of solar installation in India (INR)
    // 1-3 kW: ~65,000 per kW, 4-10 kW: ~55,000 per kW, >10 kW: ~50,000 per kW
    let ratePerkW = 65000;
    if (systemSize > 10) ratePerkW = 50000;
    else if (systemSize > 3) ratePerkW = 55000;

    const systemCost = Math.round(systemSize * ratePerkW);

    // Payback period in years
    const paybackYears = Math.round((systemCost / annualSavings) * 10) / 10;

    // Environmental impact (1 kW offset ~ 1.2 Tons of CO2/year)
    const co2Savings = Math.round(systemSize * 1.2 * 10) / 10; // Tons per year
    const treesPlanted = Math.round(co2Savings * 45); // 1 ton of CO2 offset ≈ 45 trees matured

    setResults({
      systemSize,
      panelsCount,
      annualSavings,
      systemCost,
      paybackYears,
      co2Savings,
      treesPlanted
    });
  }, [bill, area, rate]);

  const handleApplyToForm = () => {
    // Dispatch a custom event to notify App.jsx contact form
    const event = new CustomEvent('solarCalculatorApply', {
      detail: {
        bill,
        area,
        systemSize: results.systemSize,
        annualSavings: results.annualSavings
      }
    });
    window.dispatchEvent(event);

    // Smooth scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="calculator-container glass" style={{
      padding: '40px',
      marginTop: '30px',

      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
    }}>
      <div className="calc-grid">
        {/* Left Side: Inputs */}
        <div className="calc-inputs">
          <h3 style={{ fontSize: '1.8rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sun className="animate-float" style={{ color: 'var(--color-accent-gold)' }} />
            Solar Savings Estimator
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '0.95rem' }}>
            Adjust the sliders below based on your current utility bill and roof space to see how much you can save by switching to Karwal Solar.
          </p>

          {/* Bill Input */}
          <div className="input-group-slider" style={{ marginBottom: '35px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              <label htmlFor="bill-range" style={{ margin: 0 }}>Monthly Electricity Bill</label>
              <span style={{ color: 'var(--color-accent-green)', fontWeight: '700', fontSize: '1.1rem' }}>
                ₹{bill.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              id="bill-range"
              min="500"
              max="30000"
              step="500"
              value={bill}
              onChange={(e) => setBill(Number(e.target.value))}
              style={{
                accentColor: 'var(--color-accent-green)',
                height: '6px',
                cursor: 'pointer'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>
              <span>₹500</span>
              <span>₹15,000</span>
              <span>₹30,000+</span>
            </div>
          </div>

          {/* Area Input */}
          <div className="input-group-slider" style={{ marginBottom: '35px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              <label htmlFor="area-range" style={{ margin: 0 }}>Available Roof Area</label>
              <span style={{ color: 'var(--color-accent-teal)', fontWeight: '700', fontSize: '1.1rem' }}>
                {area} Sq. Ft.
              </span>
            </div>
            <input
              type="range"
              id="area-range"
              min="100"
              max="2500"
              step="50"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              style={{
                accentColor: 'var(--color-accent-teal)',
                height: '6px',
                cursor: 'pointer'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>
              <span>100 Sq. Ft.</span>
              <span>1,300 Sq. Ft.</span>
              <span>2,500+ Sq. Ft.</span>
            </div>
          </div>

          {/* Rate Input */}
          <div className="input-group-slider" style={{ marginBottom: '25px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              <label htmlFor="rate-range" style={{ margin: 0 }}>Average Electricity Tariff</label>
              <span style={{ color: 'var(--color-accent-gold)', fontWeight: '700', fontSize: '1.1rem' }}>
                ₹{rate} / Unit
              </span>
            </div>
            <input
              type="range"
              id="rate-range"
              min="5"
              max="15"
              step="0.5"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              style={{
                accentColor: 'var(--color-accent-gold)',
                height: '6px',
                cursor: 'pointer'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>
              <span>₹5/unit</span>
              <span>₹10/unit</span>
              <span>₹15/unit</span>
            </div>
          </div>
        </div>

        {/* Right Side: Outputs */}
        <div className="calc-outputs" style={{
          background: 'rgba(2, 6, 23, 0.6)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          padding: '30px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '20px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '12px' }}>
              Your Custom Solar Solution
            </h4>

            {/* Key Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px',
              marginBottom: '30px'
            }}>
              {/* Card 1 */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '10px',
                padding: '16px',
                textAlign: 'center'
              }}>
                <Zap style={{ color: 'var(--color-accent-green)', margin: '0 auto 8px auto' }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block' }}>System Capacity</span>
                <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff' }}>{results.systemSize} kW</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                  ({results.panelsCount} x 400W Panels)
                </span>
              </div>

              {/* Card 2 */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '10px',
                padding: '16px',
                textAlign: 'center'
              }}>
                <DollarSign style={{ color: 'var(--color-accent-gold)', margin: '0 auto 8px auto' }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block' }}>Annual Savings</span>
                <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--color-accent-green)' }}>
                  ₹{results.annualSavings.toLocaleString('en-IN')}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                  Saved on bills
                </span>
              </div>

              {/* Card 3 */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '10px',
                padding: '16px',
                textAlign: 'center'
              }}>
                <ShieldCheck style={{ color: 'var(--color-accent-teal)', margin: '0 auto 8px auto' }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block' }}>Payback Period</span>
                <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff' }}>{results.paybackYears} Yrs</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                  Return on Investment
                </span>
              </div>

              {/* Card 4 */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '10px',
                padding: '16px',
                textAlign: 'center'
              }}>
                <Leaf style={{ color: '#10b981', margin: '0 auto 8px auto' }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block' }}>Carbon Offset</span>
                <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#34d399' }}>{results.co2Savings} t/yr</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                  ≈ {results.treesPlanted} Trees
                </span>
              </div>
            </div>

            {/* Financial Estimates Banner */}
            <div style={{
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px dashed rgba(16, 185, 129, 0.25)',
              borderRadius: '8px',
              padding: '12px 16px',
              marginBottom: '24px',
              fontSize: '0.85rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ color: 'var(--text-secondary)' }}>Estimated Setup Cost:</span>
              <span style={{ fontWeight: '700', color: '#fff', fontSize: '1rem' }}>
                ₹{results.systemCost.toLocaleString('en-IN')}*
              </span>
            </div>
          </div>

          <button
            onClick={handleApplyToForm}
            className="btn btn-primary btn-glow"
            style={{ width: '100%', padding: '16px' }}
          >
            Get Custom Quote for {results.systemSize} kW
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Embedded CSS for Calculator Grid */}
      <style>{`
        .calculator-container {
          overflow: hidden;
        }
        .calc-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 40px;
        }
        .calc-inputs, .calc-outputs {
          min-width: 0;
          width: 100%;
        }
        input[type="range"] {
          padding: 0 !important;
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
        @media (max-width: 992px) {
          .calc-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          .calculator-container {
            padding: 24px !important;
          }
        }
        @media (max-width: 576px) {
          .calculator-container {
            padding: 16px !important;
          }
        }
      `}</style>
    </div>
  );
}
