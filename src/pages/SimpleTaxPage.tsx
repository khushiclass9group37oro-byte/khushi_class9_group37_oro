import { useState } from 'react';
import {
  AlertCircle,
  Bus,
  GraduationCap,
  HeartPulse,
  Landmark,
  ReceiptText,
  Route,
  ShieldCheck,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';

interface SimpleTaxPageProps {
  onTaxExplored: () => void;
}

const PUBLIC_SERVICES = [
  { title: 'Government schools', desc: 'Classrooms, teachers, and textbooks for children.', icon: GraduationCap, bg: 'bg-[#FEF9C3] border-[#FACC15] text-[#713F12]' },
  { title: 'Hospitals and healthcare', desc: 'Clinics, doctors, vaccines, and medicines.', icon: HeartPulse, bg: 'bg-[#FCE7F3] border-[#F472B6] text-[#831843]' },
  { title: 'Roads and infrastructure', desc: 'Bridges, highways, water supply, and streetlights.', icon: Route, bg: 'bg-[#E0F2FE] border-[#38BDF8] text-[#0C4A6E]' },
  { title: 'Public transport', desc: 'City buses, metros, and safe rail networks.', icon: Bus, bg: 'bg-[#DCFCE7] border-[#34D399] text-[#065F46]' },
  { title: 'Safety and emergency services', desc: 'Police, fire stations, and rescue teams.', icon: ShieldCheck, bg: 'bg-[#FEF9C3] border-[#FACC15] text-[#713F12]' },
];

export function SimpleTaxPage({ onTaxExplored }: SimpleTaxPageProps) {
  const [productPrice, setProductPrice] = useState(100);
  const gstRate = 18;
  const gstAmount = (Math.max(0, productPrice) * gstRate) / 100;
  const totalPrice = Math.max(0, productPrice) + gstAmount;

  const handlePriceChange = (value: number) => {
    setProductPrice(Math.max(0, value));
    onTaxExplored();
  };

  return (
    <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
            <p className="text-xs font-bold text-[#0C4A6E] mb-1">Blue Box · Tax Basics</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B]">
              Where Does Our Tax Money Go?
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Tax is money collected by the government to help fund public services and government activities that everyone shares every day.
            </p>
            <div className="mt-5 rounded-2xl bg-[#E0F2FE] border-2 border-[#38BDF8] p-4 text-sm text-[#0C4A6E]">
              <p className="font-extrabold">What is Tax?</p>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed">
                Think of tax like a whole neighbourhood chipping in together to build a playground, keep streetlights shining, and run schools and hospitals!
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 bg-[#E0F2FE]/50 border-t lg:border-t-0 lg:border-l border-slate-200 flex items-center">
            <SafeImage
              src="/src/assets/images/tax_public_services_1798551026978.jpg"
              alt="Cheerful Indian town with a government school, hospital, paved roads, yellow school bus, blue city bus, park, and streetlights"
              className="w-full h-full object-cover aspect-[16/9]"
              fallbackLabel="Taxes help build schools, hospitals, roads, and parks"
            />
          </div>
        </div>
      </div>

      {/* Why is Tax Important? */}
      <section>
        <div className="mb-5">
          <p className="text-xs font-bold text-[#0C4A6E] mb-1">Why is Tax Important?</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
            Taxes Help Fund Public Services
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PUBLIC_SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.title}
                className={`rounded-3xl border-2 p-5 shadow-xs flex flex-col gap-3 ${srv.bg}`}
              >
                <div className="w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center shadow-xs">
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold leading-snug">{srv.title}</h3>
                  <p className="text-xs opacity-90 mt-1 leading-relaxed">{srv.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Two Types of Taxes */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-[#FEF9C3] border-2 border-[#FACC15] p-6 sm:p-7 space-y-3 shadow-xs">
          <div className="w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center text-[#713F12]">
            <Landmark className="w-5.5 h-5.5" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#713F12]">Direct Tax</h2>
          <p className="text-sm text-[#713F12] leading-relaxed">
            Tax paid <strong>directly</strong> by an individual or organisation to the government, such as <strong>income tax</strong>.
          </p>
          <p className="text-xs bg-white/75 rounded-xl p-3 font-medium text-[#713F12]">
            Good to know: School pocket money from parents is NOT taxed! Only higher incomes are taxed.
          </p>
        </div>

        <div className="rounded-3xl bg-[#E0F2FE] border-2 border-[#38BDF8] p-6 sm:p-7 space-y-3 shadow-xs">
          <div className="w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center text-[#0C4A6E]">
            <ReceiptText className="w-5.5 h-5.5" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#0C4A6E]">Indirect Tax</h2>
          <p className="text-sm text-[#0C4A6E] leading-relaxed">
            Tax collected through purchases of certain goods and services, such as <strong>GST</strong> (Goods and Services Tax).
          </p>
          <p className="text-xs bg-white/75 rounded-xl p-3 font-medium text-[#0C4A6E]">
            You pay indirect tax when shopping at a store or restaurant, and the shop passes it to the government.
          </p>
        </div>
      </section>

      {/* Interactive GST Demo */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-bold text-[#0C4A6E] mb-1">Interactive Demo</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
            What is GST? Try Changing the Price!
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            <strong>GST</strong> stands for <strong>Goods and Services Tax</strong>. It is a tax applied to many goods and services purchased in India. Below is a simple demo using a <strong>fictional 18% example rate</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-4">
            <label htmlFor="gst-price" className="block text-sm font-bold text-[#1E293B]">
              Product Price (₹)
            </label>
            <input
              id="gst-price"
              type="number"
              min={0}
              step={10}
              value={productPrice}
              onChange={(e) => handlePriceChange(Number(e.target.value) || 0)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-[#38BDF8] font-mono text-2xl font-extrabold text-[#0C4A6E] focus:outline-none"
            />
            <input
              type="range"
              min={10}
              max={2000}
              step={10}
              value={Math.min(2000, productPrice)}
              onChange={(e) => handlePriceChange(Number(e.target.value))}
              className="w-full accent-[#0EA5E9]"
              aria-label="Slide to change product price"
            />
            <div className="flex flex-wrap gap-2">
              {[100, 250, 500, 1000].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handlePriceChange(val)}
                  className="px-3.5 py-1.5 rounded-xl bg-[#E0F2FE] hover:bg-[#bae6fd] text-[#0C4A6E] text-xs font-bold font-mono"
                >
                  ₹{val}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#FEF9C3] border-2 border-[#FACC15] p-4 text-center">
              <p className="text-xs font-bold text-[#713F12]">Product Price</p>
              <p className="text-2xl font-extrabold font-mono text-[#713F12] tabular-nums mt-1">
                ₹{productPrice.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-2xl bg-[#E0F2FE] border-2 border-[#38BDF8] p-4 text-center">
              <p className="text-xs font-bold text-[#0C4A6E]">Illustrative GST (18%)</p>
              <p className="text-2xl font-extrabold font-mono text-[#0C4A6E] tabular-nums mt-1">
                ₹{gstAmount.toFixed(2).replace(/\.00$/, '')}
              </p>
            </div>
            <div className="rounded-2xl bg-[#DCFCE7] border-2 border-[#34D399] p-4 text-center">
              <p className="text-xs font-bold text-[#065F46]">Total Price</p>
              <p className="text-2xl font-extrabold font-mono text-[#065F46] tabular-nums mt-1">
                ₹{totalPrice.toFixed(2).replace(/\.00$/, '')}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-2.5 text-xs text-slate-700">
          <AlertCircle className="w-4 h-4 text-[#0C4A6E] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Disclaimer:</strong> Actual GST rates in India vary depending on the goods or services (for example, some essential items are lower or 0%, while other goods carry different rates). This 18% demo and our ₹100 exhibition box are <strong>fictional learning examples</strong>, not official tax rates.
          </p>
        </div>
      </section>
    </div>
  );
}
