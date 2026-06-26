import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Trophy,
  ShieldCheck,
  Users,
  Zap,
  Upload,
  BadgeCheck
} from 'lucide-react';

const SLIDER_IMAGES = [
  {
    img: "https://images.pexels.com/photos/37604739/pexels-photo-37604739.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
    tag: "SEASON 5 • LIVE AUCTION",
    title: "CRICKBRO PREMIER LEAGUE",
    subtitle: "INDIA'S TRUSTED CRICKET AUCTION PLATFORM",
    note: "Digital Trials • 8 Cities • 12 Franchises • Live HD Broadcast"
  },
  {
    img: "https://images.pexels.com/photos/31131696/pexels-photo-31131696.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
    tag: "PLAYER REGISTRATION OPEN",
    title: "FROM NET TRIALS TO STADIUM LIGHTS",
    subtitle: "GET AUCTIONED INTO PROFESSIONAL FRANCHISES",
    note: "Base Price ₹10,000 • OVR Rating Card • Colored Team Kits Included"
  },
  {
    img: "https://images.pexels.com/photos/32897236/pexels-photo-32897236.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
    tag: "BCCI CERTIFIED SELECTORS",
    title: "REAL-TIME TRANSPARENT BIDDING",
    subtitle: "1,247 PLAYERS • 100+ AUCTIONS • 12 TEAMS",
    note: "YouTube & FanCode Live Streaming • Professional Commentary"
  }
];

const FEATURES = [
  {
    icon: <Trophy className="w-7 h-7" />,
    title: "Live Auction System",
    desc: "12 franchise owners bid on you in real-time with transparent digital wallets. Watch your base price climb live.",
    color: "emerald"
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: "HD Match Broadcast",
    desc: "Every CrickBro match is streamed live in Full HD with multi-camera replays and dynamic score graphics.",
    color: "amber"
  },
  {
    icon: <ShieldCheck className="w-7 h-7" />,
    title: "Expert Scout Rating",
    desc: "BCCI Level-3 certified coaches evaluate your batting, bowling, and fitness to generate your official OVR card.",
    color: "emerald"
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Premium Team Kits",
    desc: "Selected players receive custom colored jerseys, trousers, caps, and personalized player bags – all included.",
    color: "amber"
  }
];

const GALLERY_PHOTOS = [
  { url: "https://images.pexels.com/photos/37604739/pexels-photo-37604739.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=420&w=600", cap: "Stadium Final – Season 4", cat: "Match" },
  { url: "https://images.pexels.com/photos/31131696/pexels-photo-31131696.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=420&w=600", cap: "Trophy Unveiling Ceremony", cat: "Event" },
  { url: "https://images.pexels.com/photos/35903110/pexels-photo-35903110.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=420&w=600", cap: "Power Hitting – Net Trial", cat: "Trial" },
  { url: "https://images.pexels.com/photos/32897236/pexels-photo-32897236.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=420&w=600", cap: "Fast Bowler – Speed Gun 138 km/h", cat: "Match" },
  { url: "https://images.pexels.com/photos/37169819/pexels-photo-37169819.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=420&w=600", cap: "Bengaluru Digital Trials", cat: "Trial" },
  { url: "https://images.pexels.com/photos/36293970/pexels-photo-36293970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=420&w=600", cap: "Delhi Shortlisted Squad", cat: "Trial" }
];

const GUEST_LIST = [
  { n: "Virat Singh", r: "Brand Ambassador", q: "", p: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=300&q=80" },
  { n: "Aakash Joshi", r: "Auction Host", q: "", p: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" },
  { n: "Priya Kapoor", r: "Celebrity Guest", q: "", p: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80" },
  { n: "Ravi Patel", r: "Chief Guest", q: "", p: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=300&q=80" }
];

const FAQS = [
  { q: "What is CrickBro Player Auction and how does it work?", a: "CrickBro is a premium cricket tournament platform. Players register, attend digital/physical trials to get their OVR rating card, and then 12 franchise owners bid on them in a live auction." },
  { q: "What is the registration fee and what does it include?", a: "The registration fee is just ₹499. This includes city-level trial entry, professional coaching evaluation, a hydration kit, and your guaranteed digital video profile." },
  { q: "What is the age limit and eligibility criteria?", a: "All players aged 15 and above are eligible. Academy players, domestic players, and street cricket talent are all welcome. You just need passion and basic cricket gear." },
  { q: "How will I get details about the trial date and venue?", a: "Immediately after submitting the registration form, you will receive a Player ID on WhatsApp. Three days before the trial, the city coordinator will send you the exact venue coordinates and timing." },
  { q: "Will the matches be broadcasted live?", a: "Yes! All CrickBro Premier League matches will be broadcasted live in Full HD on YouTube and FanCode, complete with professional commentary and digital scoreboards." },
  { q: "When will my Jersey number and size be confirmed?", a: "Once you are selected in the auction, a custom team kit will be prepared within 7 days according to the Jersey Name, Number, and Sizes you provided during registration." }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [ruleTab, setRuleTab] = useState<'auction'|'points'|'match'>('auction');
  const [faqOpen, setFaqOpen] = useState<number>(0);
  const [galleryFilter, setGalleryFilter] = useState('All');

  // registration form
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    dob: '',
    city: 'Mumbai',
    playerRole: '',
    battingStyle: '',
    bowlingStyle: '',
    jerseyNumber: '',
    jerseyName: '',
    jerseySize: '',
    lowerSize: '',
    experience: '',
    agree: false
  });

  const [photoFileName, setPhotoFileName] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string|null>(null);
  const [aadharFileName, setAadharFileName] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['','','','','','']);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successCard, setSuccessCard] = useState<any>(null);
  const [errors, setErrors] = useState<Record<string,string>>({});

  // slider autoplay
  useEffect(() => {
    const t = setInterval(() => {
      setCurrentSlide(s => (s + 1) % SLIDER_IMAGES.length);
    }, 5500);
    return () => clearInterval(t);
  }, []);

  // otp countdown
  useEffect(() => {
    if (otpTimer <= 0) return;
    const tm = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
    return () => clearTimeout(tm);
  }, [otpTimer]);

  const sendOtp = () => {
    if (!form.mobile || form.mobile.length < 10) {
      setErrors(e => ({...e, mobile: "Enter Valid 10-digit Mobile Number"}));
      return;
    }
    setErrors(e => ({...e, mobile: ''}));
    setOtpSent(true);
    setOtpTimer(45);
    setOtpVerified(false);
  };

  const handleOtpChange = (idx: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[idx] = val;
    setOtp(newOtp);
    if (val && idx < 5) {
      const next = document.getElementById(`otp-${idx+1}`);
      (next as HTMLInputElement)?.focus();
    }
    if (newOtp.every(d => d !== '') && newOtp.join('').length === 6) {
      setTimeout(() => setOtpVerified(true), 450);
    }
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>, type: 'photo' | 'aadhar') => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (type === 'photo') {
      setPhotoFileName(file.name);
      const r = new FileReader();
      r.onloadend = () => setPhotoPreview(r.result as string);
      r.readAsDataURL(file);
    } else {
      setAadharFileName(file.name);
    }
  };

  const validateForm = () => {
    const er: Record<string,string> = {};
    if (!form.fullName.trim()) er.fullName = "Enter Full Name";
    if (!form.mobile.trim() || form.mobile.length < 10) er.mobile = "Enter Valid Mobile Number";
    // if (!otpVerified) er.otp = "Enter Mobile OTP verify";
    if (!form.email.trim() || !form.email.includes('@')) er.email = "Enter Valid Email ID";
    if (!form.dob) er.dob = "Enter Date of Birth";
    if (!form.playerRole) er.playerRole = "Please Select Player Role";
    if (!form.battingStyle) er.battingStyle = "Please Select city slot";
    // if (!form.bowlingStyle) er.bowlingStyle = "Please Select your role";
    if (!form.jerseyNumber) er.jerseyNumber = "Enter Jersey Number";
    if (!form.jerseyName) er.jerseyName = "Enter Jersey Name";
    if (!form.jerseySize) er.jerseySize = "Enter Jersey Size";
    if (!form.lowerSize) er.lowerSize = "Enter Lower Size";
    if (!photoFileName) er.photo = "Please Upload Player Photo";
    if (!aadharFileName) er.aadhar = "Please Upload Player Aadhar Card";
    // if (!form.agree) er.agree = "Terms accept करना आवश्यक है";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      document.getElementById('reg-card')?.scrollIntoView({behavior:'smooth', block:'center'});
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      const rating = 79 + Math.floor(Math.random()*18);
      const base = ["₹499","₹799","₹999","₹1199"][Math.floor(Math.random()*4)];
      setSuccessCard({
        id: "CB-" + Math.floor(499 + Math.random()*899999),
        name: form.fullName,
        role: form.playerRole,
        city: form.city,
        jerseyNo: form.jerseyNumber,
        jerseyName: form.jerseyName,
        batting: form.battingStyle,
        bowling: form.bowlingStyle,
        size: `${form.jerseySize} / ${form.lowerSize}`,
        rating,
        base,
        photo: photoPreview || "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300"
      });
      setIsSubmitting(false);
    }, 1700);
  };

  const filteredGallery = galleryFilter === 'All'
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter(g => g.cat === galleryFilter);

  // Reusable dark input/select class builder
  const fieldCls = (err?: string) =>
    `w-full px-4 py-[14px] rounded-lg border text-[13px] transition-colors outline-none focus:ring-2 focus:ring-[#e7a504] ${
      err ? 'border-red-500/70 bg-red-950/30 text-red-100 placeholder-red-400/60'
          : 'border-white-900/70 bg-[#10152F] text-white-50 placeholder-white-600/70 focus:border-[#370063]'
    }`;

  return (
    <div className="min-h-screen bg-[#000d21] text-slate-100 antialiased" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Rajdhani:wght@600;700&display=swap');
        .font-display { font-family: 'Rajdhani', 'Plus Jakarta Sans', sans-serif; }
        .marquee-track { animation: marqueeScroll 38s linear infinite; }
        @keyframes marqueeScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.8) sepia(1) saturate(2) hue-rotate(50deg); cursor: pointer; }
        select option { background:#10152F; color:#e6fff1; }
        body { color-scheme: dark; }
      `}</style>

    {/* TOP CONTACT BAR – Email / Phone left, Social right */}

<div className="bg-[#071426] border-b border-[#1E3A5F] text-[13px] sm:text-[14px]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-[10px] flex items-center justify-between gap-4">
    {/* Left aligned contact */}
    <div className="flex items-center gap-3 sm:gap-5 whitespace-nowrap">
      <a 
        href="mailto:support@crickbro.com" 
        className="flex items-center gap-2 text-gray-300 hover:text-white-400 transition-colors"
      >
        <Mail className="w-[15px] h-[15px] text-[#e7a504]" />
        <span className="font-medium tracking-wide">
          support@crickbro.com
        </span>
      </a>
      <span className="hidden sm:inline hidden sm:block text-white-500/40">
        |
      </span>
      <a 
        href="tel:+919876543210" 
        className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
      >
        <Phone className="w-[15px] h-[15px] text-[#e7a504]" />
        <span className="font-semibold tracking-wide">
          +91 98765 43210
        </span>
      </a>
    </div>

    {/* Right aligned social */}
    <div className="hidden sm:flex items-center gap-4">
      <span className="hidden md:inline text-[#e7a504] text-[11px] uppercase tracking-wider mr-1">
        Follow Us :
      </span>
      {[
        {
          n:'fb',
          p:"M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"
        },

        {
          n:'ig',
          p:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.66.014-4.947.072-4.358.2-6.78 2.618-6.98 6.78-.059 1.281-.073 1.682-.073 4.948 0 3.266.014 3.667.072 4.947.2 4.153 2.618 6.577 6.78 6.78 1.281.058 1.682.072 4.948.072 3.266 0 3.667-.014 4.947-.072 4.154-.2 6.577-2.618 6.78-6.78.058-1.281.072-1.682.072-4.947 0-3.266-.014-3.667-.072-4.947-.2-4.154-2.617-6.577-6.78-6.78-1.281-.058-1.682-.072-4.947-.072zm0 5.838c-3.403 0-5.838 2.763-5.838 5.838s2.763 5.838 5.838 5.838 5.838-2.763 5.838-5.838-2.763-5.838-5.838-5.838zm0 9.676c-2.083 0-3.838-1.673-3.838-3.838 0-2.083 1.673-3.838 3.838-3.838s3.838 1.673 3.838 3.838c0 2.083-1.673 3.838-3.838 3.838z"
        },

        {
          n:'yt',
          p:"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
        },

        {
          n:'x',
          p:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
        }
      ].map(s => (
        <a
          key={s.n}
          href="#"
          className="text-white-400 hover:text-yellow-400 transition-colors"
          aria-label={s.n}
        >
          <svg 
            width="15" 
            height="15" 
            viewBox="0 0 24 24" 
            fill="currentColor"
          >
            <path d={s.p}/>
          </svg>
        </a>
      ))}
    </div>
  </div>
</div>

      {/* LOGO HEADER – menu names removed */}
      <header className="bg-[#040b31]/95 backdrop-blur-md border-b border-[#1E3A5F] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[74px] py-3 flex items-center justify-between gap-3">

          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#fff] hidden sm:flex items-center justify-center shadow-md shadow-purple-900/50 shrink-0">
              <span className="font-display text-[22px] font-bold text-[#090D20] tracking-tight">
                <img  src={'https://images.pexels.com/photos/35903110/pexels-photo-35903110.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=420&w=600'} alt="Crickbro Logo"  className="w-[150px] h-auto object-contain"/>
              </span>
            </div>
            <div>
              <div className="font-display text-[18px] sm:text-[26px] leading-tight font-bold tracking-tight text-slate-100">
                Tennis Madhya Pradesh Cricket League 2026
              </div>
              <div className="text-[10px] sm:text-[11px] text-[#fff] uppercase tracking-widest font-semibold">Auction • Season 5</div>
            </div>
          </div>

          {/* No menu names – only CTA */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block text-right mr-3">
              <div className="text-[11px] text-white-500 uppercase tracking-wide font-semibold">Player Registrations</div>
              <div className="text-[13px] font-bold text-[#e7a504]">1,247+ Verified • LIVE</div>
            </div>
            <a href="#registration" className="bg-[#370063] text-[#fff] font-bold text-[13px] sm:text-[14px] px-5 py-[10px] rounded-lg transition-all">
              Register Player
            </a>
          </div>
        </div>
      </header>

      {/* HERO – Slider image left, Form right */}
      <section id="registration" className="relative bg-gradient-to-b from-[#000a1ff2] via-[#001a45f2] to-[#000a1ff2] pb-12 lg:pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12 relative">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">

            {/* Left: Big Image Slider */}
            <div className="xl:col-span-7">
              <div className="relative rounded-[22px] overflow-hidden shadow-2xl border border-purple-900/70 bg-[#050817]">
                <div className="relative h-[470px] md:h-[570px] lg:h-[650px]">
                  {SLIDER_IMAGES.map((s, i) => (
                    <div
                      key={i}
                      className={`absolute inset-0 transition-opacity duration-700 ${i===currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                    >
                      <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050817]/95 via-[#050817]/55 to-[#050817]/20"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10 text-white">
                        <div className="inline-block bg-amber-400 text-[#090D20] font-display font-bold text-[11px] md:text-[13px] tracking-wider px-3 py-1 rounded-md mb-3 shadow-lg">
                          {s.tag}
                        </div>
                        <h1 className="font-display text-[30px] sm:text-[40px] md:text-[46px] leading-[1.04] font-bold drop-shadow-xl">
                          {s.title}
                        </h1>
                        <p className="text-[16px] md:text-[18px] font-semibold text-purple-300 mt-2 font-display tracking-wide">
                          {s.subtitle}
                        </p>
                        <p className="text-[13px] md:text-[14px] text-slate-200/90 mt-2 max-w-xl">
                          {s.note}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* slider arrows */}
                  <button onClick={()=>setCurrentSlide(c=>(c-1+SLIDER_IMAGES.length)%SLIDER_IMAGES.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/60 hover:bg-black/80 backdrop-blur p-2.5 rounded-full shadow text-slate-200 border border-purple-800/50 transition">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={()=>setCurrentSlide(c=>(c+1)%SLIDER_IMAGES.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/60 hover:bg-black/80 backdrop-blur p-2.5 rounded-full shadow text-slate-200 border border-purple-800/50 transition">
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                    {SLIDER_IMAGES.map((_,i)=>(
                      <button key={i} onClick={()=>setCurrentSlide(i)}
                        className={`h-[8px] rounded-full transition-all ${i===currentSlide ? 'w-9 bg-amber-400':'w-[8px] bg-white/50'}`} />
                    ))}
                  </div>
                </div>
              </div>

              {/* 3 stats strip */}
              <div className="grid grid-cols-3 gap-3 md:gap-4 mt-4">
                {[
                  {l:"Registered Players", v:"1,247+", s:"Verified Profiles"},
                  {l:"Completed Auctions", v:"100+ Done", s:"BCCI Guideline"},
                  {l:"Active Franchises", v:"12 Teams", s:"Ready to Bid"}
                ].map((st,idx)=>(
                  <div key={idx} className="bg-[#151A3A] rounded-xl border border-purple-900/70 p-3 md:p-4 text-center shadow-md">
                    <div className="text-[10px] md:text-[11px] uppercase tracking-wider text-slate-100 font-semibold">{st.l}</div>
                    <div className="text-[17px] md:text-[20px] font-display font-bold text-purple-400 mt-0.5">{st.v}</div>
                    <div className="text-[10px] md:text-[11px] text-purple-300 font-medium">{st.s}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Registration Form – labels removed, placeholders only */}
            <div className="xl:col-span-5" id="reg-card">
              <div className="bg-gradient-to-b from-[#190063] to-[#081237] rounded-[22px] shadow-2xl border border-purple-800/50 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-800 via-purple-900 to-purple-800 px-6 py-4 text-white">
                  <div className="text-[11px] uppercase tracking-widest font-bold text-slate-100/90">Official Player Enrollment</div>
                  <div className="font-display text-[22px] font-bold">PLAYER REGISTRATION FORM</div>
                </div>

                <div className="p-5 md:p-7">
                  {!successCard ? (
                    <form onSubmit={handleSubmit} className="space-y-4 text-[12px]">
                      {/* Full Name – placeholder only */}
                      <div>
                        <input
                          type="text"
                          value={form.fullName}
                          onChange={e=>setForm({...form, fullName:e.target.value})}
                          placeholder="Enter Full Name *"
                           className={`${fieldCls(errors.fullName)} text-[13px] placeholder:text-[13px]`}
                        />
                        {errors.fullName && <p className="text-red-400 text-[12px] mt-1">{errors.fullName}</p>}
                      </div>

                      {/* Mobile + OTP */}
                      <div>
                        <div className="flex gap-2">
                          <input
                            type="tel"
                            maxLength={10}
                            value={form.mobile}
                            onChange={e=>setForm({...form, mobile:e.target.value.replace(/\D/g,'')})}
                            placeholder="10-digit Phone/WhatsApp Number *"
                            className={fieldCls(errors.mobile)}
                          />
                          <button
                            type="button"
                            onClick={sendOtp}
                            disabled={otpTimer>0}
                            className={`px-4 py-[14px] rounded-lg text-[13px] font-bold whitespace-nowrap transition ${otpVerified ? 'bg-purple-500 text-white' : otpTimer>0 ? 'bg-[#13271b] text-slate-100' : 'bg-amber-400 text-[#090D20] hover:bg-amber-300'}`}
                          >
                            {otpVerified ? '✓ Verified' : otpTimer>0 ? `Resend ${otpTimer}s` : otpSent ? 'Resend OTP' : 'Send OTP'}
                          </button>
                        </div>
                        {errors.mobile && <p className="text-red-400 text-[12px] mt-1">{errors.mobile}</p>}

                        {otpSent && !otpVerified && (
                          <div className="mt-3 bg-[#151A3A] border border-purple-800/70 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[13px] font-semibold text-slate-300">Enter 6-digit OTP sent to +91 {form.mobile}</span>
                              <span className="text-[11px] text-purple-400">Auto-verify enabled</span>
                            </div>
                            <div className="flex gap-2 justify-center">
                              {otp.map((d,i)=>(
                                <input
                                  key={i}
                                  id={`otp-${i}`}
                                  value={d}
                                  onChange={e=>handleOtpChange(i, e.target.value)}
                                  maxLength={1}
                                  className="w-11 h-12 text-center text-[18px] font-bold border-2 border-purple-600 rounded-lg focus:outline-none focus:border-purple-400 bg-[#090D20] text-purple-300"
                                />
                              ))}
                            </div>
                            <p className="text-[11px] text-slate-100 mt-2 text-center">Demo OTP auto-accepts any 6 digits</p>
                          </div>
                        )}
                        {otpVerified && (
                          <p className="text-purple-400 text-[12px] mt-1.5 font-semibold flex items-center gap-1"><CheckCircle2 className="w-[14px] h-[14px]" /> Mobile number verified successfully</p>
                        )}
                        {errors.otp && <p className="text-red-400 text-[12px] mt-1">{errors.otp}</p>}
                      </div>

                      {/* Email / DOB */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}
                            placeholder="Email ID *"
                            className={fieldCls(errors.email)}/>
                          {errors.email && <p className="text-red-400 text-[12px] mt-1">{errors.email}</p>}
                        </div>
                        <div>
                          <input type="date" value={form.dob} onChange={e=>setForm({...form, dob:e.target.value})}
                            placeholder="Date of Birth *"
                            className={fieldCls(errors.dob)}/>
                          {errors.dob && <p className="text-red-400 text-[12px] mt-1">{errors.dob}</p>}
                        </div>
                      </div>

                      {/* City */}
                      <select value={form.city} onChange={e=>setForm({...form, city:e.target.value})}
                        className={`${fieldCls()} appearance-none cursor-pointer`}>
                        <option>Select City</option><option>Indore</option><option>Bengaluru</option><option>Chennai</option><option>Kolkata</option><option>Hyderabad</option><option>Pune</option><option>Ahmedabad</option>
                      </select>

                      {/* Player Role / Batting / Bowling */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <select value={form.battingStyle} onChange={e=>setForm({...form, battingStyle:e.target.value})}
                            className={`${fieldCls(errors.battingStyle)} appearance-none cursor-pointer`}>
                            <option value="">Select Slot *</option>
                            <option>Indore</option>
                            <option>Bhopal</option>
                          </select>
                          {errors.battingStyle && <p className="text-red-400 text-[12px] mt-1">{errors.battingStyle}</p>}
                        </div>
                        <div>
                          <select value={form.playerRole} onChange={e=>setForm({...form, playerRole:e.target.value})}
                            className={`${fieldCls(errors.playerRole)} appearance-none cursor-pointer`}>
                            <option value="">Player Role *</option>
                            <option>Batsman</option>
                            <option>Bowler</option>
                            <option>All-Rounder</option>
                            <option>Wicketkeeper Batsman</option>
                          </select>
                          {errors.playerRole && <p className="text-red-400 text-[12px] mt-1">{errors.playerRole}</p>}
                        </div>
                        {/* <div>
                          <select value={form.bowlingStyle} onChange={e=>setForm({...form, bowlingStyle:e.target.value})}
                            className={`${fieldCls(errors.bowlingStyle)} appearance-none cursor-pointer`}>
                            <option value="">Select session *</option>
                            <option>Indore Trails</option>
                          </select>
                          {errors.bowlingStyle && <p className="text-red-400 text-[12px] mt-1">{errors.bowlingStyle}</p>}
                        </div> */}
                      </div>

                      {/* Jersey Number / Jersey Name */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input type="number" min="1" max="999" value={form.jerseyNumber}
                            onChange={e=>setForm({...form, jerseyNumber:e.target.value})}
                            placeholder="Jersey Number * (e.g. 18)"
                            className={fieldCls(errors.jerseyNumber)}/>
                          {errors.jerseyNumber && <p className="text-red-400 text-[12px] mt-1">{errors.jerseyNumber}</p>}
                        </div>
                        <div>
                          <input type="text" value={form.jerseyName}
                            onChange={e=>setForm({...form, jerseyName:e.target.value.toUpperCase()})}
                            placeholder="Jersey Name * (e.g. VIRAT)"
                            className={`${fieldCls(errors.jerseyName)} uppercase tracking-wider font-semibold`}/>
                          {errors.jerseyName && <p className="text-red-400 text-[12px] mt-1">{errors.jerseyName}</p>}
                        </div>
                      </div>

                      {/* Jersey Size / Lower Size */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <select value={form.jerseySize} onChange={e=>setForm({...form, jerseySize:e.target.value})}
                            className={`${fieldCls(errors.jerseySize)} appearance-none cursor-pointer`}>
                            <option value="">Jersey Size *</option>
                            <option value="S">S – 36 inch</option>
                            <option value="M">M – 38 inch</option>
                            <option value="L">L – 40 inch</option>
                            <option value="XL">XL – 42 inch</option>
                            <option value="XXL">XXL – 44 inch</option>
                            <option value="3XL">3XL – 46 inch</option>
                          </select>
                          {errors.jerseySize && <p className="text-red-400 text-[12px] mt-1">{errors.jerseySize}</p>}
                        </div>
                        <div>
                          <select value={form.lowerSize} onChange={e=>setForm({...form, lowerSize:e.target.value})}
                            className={`${fieldCls(errors.lowerSize)} appearance-none cursor-pointer`}>
                            <option value="">Lower Size *</option>
                            <option value="28">28</option>
                            <option value="30">30</option>
                            <option value="32">32</option>
                            <option value="34">34</option>
                            <option value="36">36</option>
                            <option value="38">38</option>
                            <option value="40">40</option>
                            <option value="42">42</option>
                          </select>
                          {errors.lowerSize && <p className="text-red-400 text-[12px] mt-1">{errors.lowerSize}</p>}
                        </div>
                      </div>

                      {/* Photo + Aadhar Upload */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={`flex items-center justify-between gap-2 px-4 py-[14px] rounded-lg border-2 border-dashed cursor-pointer transition ${errors.photo ? 'border-red-500/70 bg-red-950/30' : 'border-purple-500/40 bg-[#10152F] hover:border-purple-400 hover:bg-[#151A3A]'}`}>
                            <span className="text-[13px] text-slate-300 truncate">
                              {photoFileName ? photoFileName : 'Upload Player Photo *'}
                            </span>
                            <Upload className="w-4 h-4 text-purple-400 shrink-0" />
                            <input type="file" accept="image/*" onChange={(e)=>handlePhoto(e,'photo')} className="hidden"/>
                          </label>
                          {photoPreview && <img src={photoPreview} alt="preview" className="mt-2 w-16 h-16 object-cover rounded-lg border border-purple-500/40" />}
                          {errors.photo && <p className="text-red-400 text-[12px] mt-1">{errors.photo}</p>}
                        </div>
                        <div>
                          <label className={`flex items-center justify-between gap-2 px-4 py-[14px] rounded-lg border-2 border-dashed cursor-pointer transition ${errors.aadhar ? 'border-red-500/70 bg-red-950/30' : 'border-amber-500/40 bg-[#10152F] hover:border-amber-400 hover:bg-[#14100a]'}`}>
                            <span className="text-[13px] text-slate-300 truncate">
                              {aadharFileName ? aadharFileName : 'Upload Aadhar Card *'}
                            </span>
                            <BadgeCheck className="w-4 h-4 text-amber-400 shrink-0" />
                            <input type="file" accept="image/*,.pdf" onChange={(e)=>handlePhoto(e,'aadhar')} className="hidden"/>
                          </label>
                          {errors.aadhar && <p className="text-red-400 text-[12px] mt-1">{errors.aadhar}</p>}
                          <p className="text-[11px] text-purple-500 mt-1">JPG / PNG / PDF – Max 2 MB</p>
                        </div>
                      </div>

                     
                      {/* <label className="flex items-start gap-3 cursor-pointer pt-1">
                        <input type="checkbox" checked={form.agree} onChange={e=>setForm({...form, agree:e.target.checked})}
                          className="mt-1 w-[18px] h-[18px] accent-purple-400"/>
                        <span className="text-[13px] text-slate-300/90 leading-snug">
                          I confirm all cricket details and uploaded documents are genuine. I agree to attend CrickBro selection trials.
                        </span>
                      </label>
                      {errors.agree && <p className="text-red-400 text-[12px]">{errors.agree}</p>} */}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#fff] to-slate-100 hover:from-purple-300 hover:to-purple-300 text-[#090D20] font-bold text-[16px] py-[14px] rounded-xl shadow-lg shadow-purple-500/20 transition-all active:scale-[0.99]"
                      >
                        {isSubmitting ? 'Generating Your Auction Card…' : 'SUBMIT REGISTRATION'}
                      </button>

                      <p className="text-center text-[12px] text-white-500">🔒 SSL Secure • CrickBro Verified Tournament Partner</p>
                    </form>
                  ) : (
                    // SUCCESS CARD VIEW
                    <div className="text-center py-2">
                      <div className="inline-flex items-center gap-2 bg-emerald-950/60 text-purple-300 px-4 py-2 rounded-full text-[13px] font-bold mb-4 border border-purple-500/40">
                        <CheckCircle2 className="w-4 h-4"/> Registration Successful!
                      </div>

                      <div className="mx-auto w-full max-w-[340px] rounded-[20px] bg-gradient-to-b from-[#020527] to-[#150758] text-white p-5 shadow-2xl border-[3px] border-amber-400 relative overflow-hidden">
                        <div className="flex justify-between items-center text-[11px] font-bold tracking-widest">
                          <span className="text-amber-300">TMPCL</span>
                          <span className="bg-amber-400 text-[#090D20] px-2 py-[2px] rounded font-display">OVR {successCard.rating}</span>
                        </div>

                        <div className="my-4 flex flex-col items-center">
                          <div className="w-28 h-28 rounded-2xl bg-white/10 border-2 border-amber-300/60 overflow-hidden">
                            <img src={successCard.photo} alt="player" className="w-full h-full object-cover"/>
                          </div>
                          <div className="mt-3 bg-amber-400 text-[#090D20] font-display font-bold px-3 py-1 rounded-full text-[13px] uppercase tracking-wide">
                            #{successCard.jerseyNo} • {successCard.jerseyName}
                          </div>
                        </div>

                        <div className="bg-black/30 rounded-xl p-3 text-left border border-white/10">
                          <div className="text-center font-display text-[18px] font-bold tracking-wide">{successCard.name}</div>
                          <div className="text-center text-[11px] text-slate-300 font-mono">{successCard.id} • {successCard.city}</div>
                          <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-white/10 text-[11px]">
                            <div><span className="text-slate-300/70 block">Role</span><span className="font-semibold">{successCard.role}</span></div>
                            <div><span className="text-slate-300/70 block">Kit Size</span><span className="font-semibold text-amber-300">{successCard.size}</span></div>
                            <div><span className="text-slate-300/70 block">Batting</span><span className="font-semibold">{successCard.batting}</span></div>
                            <div><span className="text-slate-300/70 block">Bowling</span><span className="font-semibold">{successCard.bowling}</span></div>
                          </div>
                          <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                            <span className="text-[10px] uppercase tracking-wider text-slate-300">Registration Fee*</span>
                            <span className="text-[16px] font-display font-bold text-amber-300">{successCard.base}</span>
                          </div>
                        </div>
                      </div>


                      <div className="mt-5 space-y-2 max-w-[340px] mx-auto">
                        <button onClick={()=>alert('Card download started! Check WhatsApp.')} className="w-full bg-gradient-to-b from-[#b58300] to-[#fa0] hover:from-purple-300 hover:to-purple-300 text-[#090D20] py-2.5 rounded-lg text-[14px] font-bold">Download Player Card (PNG)</button>
                        <button onClick={()=>{ setSuccessCard(null); }} className="w-full text-[13px] text-purple-300 underline">Register another player</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Tickertape – live registrations */}
      <div className="bg-[#0B1026] text-slate-200 py-2.5 overflow-hidden border-y border-purple-900/70">
        <div className="marquee-track flex whitespace-nowrap text-[13px] font-medium">
          {[...Array(2)].map((_,rep)=>(
            <div key={rep} className="flex items-center gap-8 pr-8">
              {["Aarav Patel – Mumbai – All-Rounder • Just now", "Kabir Sharma – Delhi NCR – Batsman • 2 min ago", "Sai Karthik – Bengaluru – Wicketkeeper • 5 min ago", "Pranav Nair – Chennai – Bowler • 9 min ago", "Rohan Deshmukh – Pune – All-Rounder • 12 min ago"].map((t,i)=>(
                <span key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                  <span>{t}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>


<section className="py-16 bg-[#070B1A] border-b border-purple-900/70">
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
         <div>
            <div className="text-[12px] font-bold uppercase tracking-widest text-amber-400 mb-2">About The Tournament</div>
            <h2 className="font-display text-[32px] md:text-[42px] font-bold text-emerald-50 leading-tight mb-4">TMPCL – TENNIS MADHYA PRADESH <span className="text-[#e7a504]">CRICKET LEAGUE</span></h2>
            <p className="text-slate-400/80 text-[15px] leading-relaxed mb-4">TMPCL is a premier state-level tennis cricket league organized in Shivpuri, Madhya Pradesh, bringing together talented players from across the state to compete on a professional platform.</p>
            <p className="text-slate-400/80 text-[15px] leading-relaxed mb-4">The tournament follows the exclusive <strong className="text-[#e7a504] font-semibold">TMPCL The Fifty format</strong>, featuring 50 legal balls per innings, strategic floating powerplay, impact players, and exciting Super Set tie-breakers. Players will participate in professional trials for a chance to be selected by franchise teams.</p>
            <p className="text-slate-400/80 text-[15px] leading-relaxed mb-6">With a massive <strong className="text-amber-400 font-semibold">₹20,00,000 Winner Prize</strong>, premium awards including a Royal Enfield Bike for the Most Valuable Player, and cash rewards for outstanding performances, TMPCL aims to redefine tennis cricket in Madhya Pradesh.</p>
            <div className="flex items-center gap-2 text-purple-300 font-semibold text-[14px] bg-[#151A3A] w-fit px-4 py-2 rounded-lg border border-emerald-900/50">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-map-pin w-5 h-5" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                  <circle cx="12" cy="10" r="3"></circle>
               </svg>
               <span>Shivpuri, Madhya Pradesh</span>
            </div>
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-[#151A3A] to-[#111633] border border-amber-500/30 p-5 rounded-2xl flex items-start gap-4 shadow-lg shadow-amber-900/10">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-trophy w-8 h-8 text-amber-400 shrink-0" aria-hidden="true">
                  <path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"></path>
                  <path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"></path>
                  <path d="M18 9h1.5a1 1 0 0 0 0-5H18"></path>
                  <path d="M4 22h16"></path>
                  <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path>
                  <path d="M6 9H4.5a1 1 0 0 1 0-5H6"></path>
               </svg>
               <div>
                  <div className="text-amber-400 font-bold text-[20px] leading-none mb-1">₹20,00,000</div>
                  <div className="text-emerald-100 text-[11px] uppercase tracking-wider">Winner Prize + Trophy</div>
               </div>
            </div>
            <div className="bg-gradient-to-br from-[#151A3A] to-[#111633] border border-slate-500/30 p-5 rounded-2xl flex items-start gap-4">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-medal w-8 h-8 text-slate-300 shrink-0" aria-hidden="true">
                  <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"></path>
                  <path d="M11 12 5.12 2.2"></path>
                  <path d="m13 12 5.88-9.8"></path>
                  <path d="M8 7h8"></path>
                  <circle cx="12" cy="17" r="5"></circle>
                  <path d="M12 18v-2h-.5"></path>
               </svg>
               <div>
                  <div className="text-slate-200 font-bold text-[20px] leading-none mb-1">₹10,00,000</div>
                  <div className="text-emerald-100 text-[11px] uppercase tracking-wider">Runner-Up Prize</div>
               </div>
            </div>
            <div className="bg-gradient-to-br from-[#151A3A] to-[#111633] border border-lime-500/30 p-5 rounded-2xl flex items-start gap-4 sm:col-span-2">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-star w-8 h-8 text-slate-100 shrink-0" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
               </svg>
               <div>
                  <div className="text-slate-100 font-bold text-[20px] leading-none mb-1">Royal Enfield Bike</div>
                  <div className="text-slate-200 text-[11px] uppercase tracking-wider">Most Valuable Player (MVP)</div>
               </div>
            </div>
            <div className="bg-gradient-to-r from-[#151A3A] to-[#111633] border border-emerald-800/60 p-5 rounded-2xl flex flex-col gap-3 sm:col-span-2 shadow-inner">
               <div className="text-[11px] uppercase tracking-widest text-purple-300 font-bold">Additional Match Rewards</div>
               <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-[13px] text-emerald-50">
                  <div className="flex justify-between items-center border-b border-emerald-900/50 pb-1.5"><span className="text-slate-100/80">Man of the Match</span><span className="font-bold text-amber-400">₹10,000</span></div>
                  <div className="flex justify-between items-center border-b border-emerald-900/50 pb-1.5"><span className="text-slate-100/80">Super Striker</span><span className="font-bold text-amber-400">₹50,000</span></div>
                  <div className="flex justify-between items-center border-b border-emerald-900/50 pb-1.5"><span className="text-slate-100/80">Super Fours</span><span className="font-bold text-amber-400">₹50,000</span></div>
                  <div className="flex justify-between items-center border-b border-emerald-900/50 pb-1.5"><span className="text-slate-100/80">Super Sixes</span><span className="font-bold text-amber-400">₹50,000</span></div>
               </div>
            </div>
            <div className="bg-gradient-to-br from-[#151A3A] to-[#111633] border border-emerald-900/50 p-4 rounded-xl flex items-center gap-3">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-target w-6 h-6 text-amber-400 shrink-0" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
               </svg>
               <div className="text-[12px] font-semibold text-emerald-100">Open Category Tennis Cricket</div>
            </div>
            <div className="bg-gradient-to-br from-[#151A3A] to-[#111633] border border-emerald-900/50 p-4 rounded-xl flex items-center gap-3">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-circle-check w-6 h-6 text-[#e7a504] shrink-0" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="m9 12 2 2 4-4"></path>
               </svg>
               <div className="text-[12px] font-semibold text-emerald-100"><span className="text-[#e7a504] font-bold">₹999</span> Professional Trials</div>
            </div>
         </div>
      </div>
   </div>
</section>


      {/* KEY FEATURED */}
      <section className="py-16 bg-[#070B1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-[12px] font-bold uppercase tracking-widest text-purple-400">Why CrickBro Stands Out</div>
            <h2 className="font-display text-[32px] md:text-[44px] font-bold text-slate-100 mt-1">KEY FEATURED <span className="text-amber-400">ADVANTAGES</span></h2>
            <p className="text-slate-400/80 text-[15px] max-w-2xl mx-auto mt-2">Professional technology, BCCI certified scouts, and live-broadcast standard cameras – exactly like an IPL franchise setup.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f,i)=>(
              <div key={i} className="bg-gradient-to-b from-[#151A3A] to-[#111633] border border-purple-900/70 rounded-[18px] p-6 shadow-md hover:shadow-purple-900/40 hover:border-purple-500/40 transition-all">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color==='emerald' ? 'bg-purple-900/60 text-purple-400' : 'bg-amber-950/50 text-amber-400'}`}>
                  {f.icon}
                </div>
                <h3 className="font-display text-[18px] font-bold text-slate-100">{f.title}</h3>
                <p className="text-[14px] text-slate-400/80 leading-relaxed mt-2">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RULES */}
      <section className="py-16 bg-[#0B1026] border-y border-purple-900/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="text-[12px] font-bold uppercase tracking-widest text-purple-400">Official Guidelines</div>
            <h2 className="font-display text-[32px] md:text-[42px] font-bold text-slate-100">TOURNAMENT & <span className="text-purple-300">AUCTION RULES</span></h2>
          </div>
          <div className="flex justify-center gap-2 mb-6 flex-wrap">
            {[
              {k:'auction', l:'Auction Rules'},
              {k:'points', l:'Player Points'},
              {k:'match', l:'Match Rules'}
            ].map(tab=>(
              <button key={tab.k} onClick={()=>setRuleTab(tab.k as any)}
                className={`px-5 py-[10px] rounded-full text-[13px] font-bold transition ${ruleTab===tab.k ? 'bg-gradient-to-r from-[#7600de] to-[#380065] text-[#fff] shadow' : 'bg-[#151A3A] text-slate-400 border border-purple-900/70 hover:border-purple-500/50'}`}>
                {tab.l}
              </button>
            ))}
          </div>
          <div className="bg-gradient-to-b from-[#151A3A] to-[#111633] rounded-[18px] border border-purple-900/70 shadow-md p-6 md:p-8">
            <ul className="space-y-4 text-[15px] text-slate-300/90 leading-relaxed">
              {(ruleTab==='auction' ? [
                "Base Price Bracket: A-Grade ₹25,000 • B-Grade ₹15,000 • C-Grade ₹10,000 – based on trial statistics and OVR rating.",
                "Franchise Wallet Cap: Each of the 12 franchise owners starts with 10,00,000 digital bidding points to build a 15-player squad.",
                "Bid Increments: ₹2,000 up to ₹50,000 • ₹5,000 up to ₹1 Lakh • ₹10,000 above ₹1 Lakh.",
                "Unsold Recovery: Unsold players in Round-1 enter Accelerated Auction Round-2 with base price reduced by 25%."
              ] : ruleTab==='points' ? [
                "Batting Points: 1 Run = 1 Point • Four Bonus +2 • Six Bonus +5 • Half-Century +20 • Strike Rate >150 +8.",
                "Bowling Points: 1 Wicket = 25 Points • Maiden Over = +15 Points • Economy <6.0 = +10 Points.",
                "Fielding Points: Catch / Stumping = +8 Points • Direct Hit Run-Out = +12 Points.",
                "MVP Award: Season’s top fantasy points leader wins CrickBro MVP Trophy + ₹1,00,000 cash reward."
              ] : [
                "15-Over League Format: League matches 15 overs per innings • Semi-Finals & Finals 20 overs.",
                "Professional Umpiring: Certified state-panel umpires govern all matches • Zero-tolerance code of conduct.",
                "Colored Kits Mandatory: White heavy tennis / semi-leather balls • Full colored team jerseys provided.",
                "Super Over Tie-Breaker: Tied matches go straight to a Super Over – top 3 batters nominated."
              ]).map((r,i)=>(
                <li key={i} className="flex gap-3">
                  <span className="mt-[2px] w-6 h-6 rounded-full bg-emerald-950/70 text-purple-400 text-[12px] font-bold flex items-center justify-center shrink-0 border border-purple-500/40">{i+1}</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SPONSOR */}
      <section className="py-16 bg-[#070B1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-[12px] font-bold uppercase tracking-widest text-purple-400">Partners & Associates</div>
            <h2 className="font-display text-[32px] md:text-[42px] font-bold text-slate-100">OFFICIAL <span className="text-amber-400">SPONSORS</span></h2>
            <p className="text-slate-400/80 text-[15px] max-w-2xl mx-auto mt-2">Proudly supported by India’s leading sports infrastructure and athletic brands powering CrickBro Premier League Season 5.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {[
              {url:"https://cdn.worldvectorlogo.com/logos/mrf-1.svg", alt:"MRF"},
              {url:"https://crickbro.com/cb-logo.png", alt:"Crickbro"},
              {url:"https://cdn.worldvectorlogo.com/logos/adidas-1.svg", alt:"ADIDAS"},
              {url:"https://cdn.worldvectorlogo.com/logos/puma-logo.svg", alt:"Puma"},
              {url:"https://cdn.worldvectorlogo.com/logos/tata-logo.svg", alt:"Tata"},
              {url:"https://cdn.worldvectorlogo.com/logos/paytm-1.svg", alt:"Paytm"},
              {url:"https://smtlabs.io/images/web-logo.avif", alt:"SMT Labs"},
              {url:"https://cdn.worldvectorlogo.com/logos/redbullenergydrink.svg", alt:"Red Bull"},
            ].map((s,i)=>(
              <div key={i} className="bg-gradient-to-b from-[#151A3A] to-[#111633] border border-purple-900/40 rounded-2xl p-6 flex items-center justify-center h-[110px] shadow-md hover:border-purple-500/40 hover:bg-[#0c2616] transition-all group">
                <img src={s.url} alt={s.alt} className="max-w-[120px] max-h-[45px] object-contain opacity-60 brightness-0 invert group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>

          <div className="mt-10 bg-gradient-to-r from-[#151A3A] to-[#111633] border border-purple-500/30 rounded-2xl p-6 md:p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-display text-[20px] font-bold text-slate-100">Become a Corporate Partner</div>
              <p className="text-[13px] text-slate-400/80 mt-1">Jersey branding • Pitch perimeter • Live stream overlays • Social reach 2M+</p>
            </div>
            <button onClick={()=>alert('Sponsor deck request sent! Our partnerships team will contact you within 24 hours.')}
              className="bg-gradient-to-r from-purple-400 to-slate-100 hover:from-purple-300 hover:to-purple-300 text-[#090D20] font-bold text-[14px] px-6 py-3 rounded-lg shadow-md">
              Request Sponsor Deck
            </button>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-16 bg-[#0B1026]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-widest text-purple-400">Moments On Camera</div>
              <h2 className="font-display text-[32px] md:text-[40px] font-bold text-slate-100">OFFICIAL <span className="text-amber-400">GALLERY</span></h2>
            </div>
            <div className="flex gap-2 flex-wrap">
              {['All','Match','Trial','Event'].map(c=>(
                <button key={c} onClick={()=>setGalleryFilter(c)}
                  className={`px-4 py-[7px] rounded-full text-[12px] font-bold border transition ${galleryFilter===c?'bg-gradient-to-r from-purple-400 to-slate-100 text-[#090D20] border-transparent':'bg-[#151A3A] text-slate-400 border-purple-900/70 hover:border-purple-500/50'}`}>{c}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGallery.map((g,i)=>(
              <div key={i} className="group bg-[#151A3A] rounded-[16px] overflow-hidden border border-purple-900/70 shadow-md hover:shadow-purple-900/50 hover:border-purple-500/40 transition-all">
                <div className="relative h-52 overflow-hidden">
                  <img src={g.url} alt={g.cap} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090D20] via-transparent to-transparent opacity-90"></div>
                  <div className="absolute top-3 left-3 bg-black/70 text-purple-400 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider border border-purple-500/30">{g.cat}</div>
                </div>
                <div className="p-4">
                  <div className="text-[15px] font-bold text-slate-100">{g.cap}</div>
                  <div className="text-[12px] text-slate-100 mt-1">CrickBro Season 5 • Official Coverage</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUEST GALLERY */}
      <section className="py-16 bg-[#070B1A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="text-[12px] font-bold uppercase tracking-widest text-amber-400">Honoured VIP Advisors</div>
            <h2 className="font-display text-[32px] md:text-[42px] font-bold text-slate-100">GUEST <span className="text-purple-400">GALLERY</span></h2>
            <p className="text-slate-400/80 text-[15px] max-w-2xl mx-auto mt-0">Legends, celebrities, and cricket icons who have graced our events.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 justify-items-center">
            {GUEST_LIST.map((g,i)=>(
              <div key={i} className="relative group w-full  max-w-[100%] rounded-[22px] overflow-hidden border border-purple-900/50 hover:border-amber-400/50 transition-all duration-500 shadow-xl bg-[#070B1A]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#050817] via-[#060a192e]/80 to-transparent z-10"></div>
                <img src={g.p} alt={g.n} className="w-full h-[360px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-left">
                  <div className="text-[11px] font-bold text-amber-400 uppercase tracking-widest mb-1">{g.r}</div>
                  <div className="font-display text-[22px] font-bold text-slate-100 leading-tight">{g.n}</div>
                  {/* <p className="text-[13px] text-slate-300/80 mt-2 line-clamp-3">"{g.q}"</p> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#0B1026]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="text-[12px] font-bold uppercase tracking-widest text-purple-400">Frequently Asked Questions</div>
            <h2 className="font-display text-[32px] md:text-[40px] font-bold text-slate-100">FAQ & <span className="text-amber-400">INFO PORTAL</span></h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((f,i)=>(
              <div key={i} className="bg-[#151A3A] border border-purple-900/70 rounded-xl overflow-hidden">
                <button onClick={()=>setFaqOpen(faqOpen===i ? -1 : i)} className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[#0d2618] transition">
                  <span className="font-semibold text-slate-100 text-[15px] pr-4">{f.q}</span>
                  <ChevronRight className={`w-4 h-4 text-purple-400 transition-transform shrink-0 ${faqOpen===i ? 'rotate-90':''}`} />
                </button>
                <div className={`grid transition-all ${faqOpen===i?'grid-rows-[1fr] opacity-100':'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <div className="px-5 pb-4 text-[14px] text-slate-400/80 leading-relaxed border-t border-purple-900/70 pt-3">{f.a}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#010a1b] border-t border-purple-900/50 pt-10 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 text-[14px] mb-6">
            
            {/* Col 1: Brand & Desc */}
           
              <div className="space-y-4 md:col-span-6">
              <div className="flex items-center gap-2 mb-0">
                <span className="text-[20px]"><img src="https://auction.crickbro.com/assets/Crickbro_auction_logo-3-D4sRt_OZ.png" alt="" width={'100px'}/></span>
                <div>
                  <div className="font-display text-[40px] font-bold text-white leading-tight">CrickBro</div>
                  <div className="font-display text-[14px] text-slate-100 leading-tight">Professional Auction Platform</div>
                </div>
              </div>
              <p className="text-slate-400/70 text-[13px] leading-relaxed">
                Revolutionizing cricket auctions with intelligent technology. Trusted by leagues, teams, and players across India for professional auction management.
              </p>
               <div className="store-badges flex gap-3">
                  <a href="https://play.google.com/store/apps/details?id=com.crickbroapp&amp;hl=en_IN" target="_blank" rel="noopener noreferrer" className="store-badge-link" aria-label="Get it on Google Play">
                  <img src="https://auction.crickbro.com/google-play-badge.svg" alt="" width="135" height="40" decoding="async" draggable="false"/></a>
                  <a href="https://apps.apple.com/in/app/crickbro-cricket-scoring-app/id6740860359" target="_blank" rel="noopener noreferrer" className="store-badge-link" aria-label="Download on the App Store">
                  <img src="https://auction.crickbro.com/app-store-badge.svg" alt="" width="135" height="40" decoding="async" draggable="false"/></a>
                </div>

              <div className="flex items-center gap-3 pt-2">
                <a href="#" className="text-slate-100 transition-colors p-2 bg-[#1E3A5F] w-10 h-10 text-center rounded-full text-base">
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
                <a href="#" className="text-slate-100 transition-colors p-2 bg-[#1E3A5F] w-10 h-10 text-center rounded-full text-base">
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>
                <a href="#" className="text-slate-100 transition-colors p-2 bg-[#1E3A5F] w-10 h-10 text-center rounded-full text-base">
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a href="#" className="text-slate-100 transition-colors p-2 bg-[#1E3A5F] w-10 h-10 text-center rounded-full text-base">
                  <i className="fa-brands fa-youtube"></i>
                </a>
                <a href="#" className="text-slate-100 transition-colors p-2 bg-[#1E3A5F] w-10 h-10 text-center rounded-full text-base">
                  <i className="fa-solid fa-globe"></i>
                </a>
              </div>
            </div>
          

            {/* Col 2: Quick Links */}
            <div className="md:col-span-2">
              <div className="text-amber-500 font-bold uppercase tracking-wider text-[13px] mb-5">QUICK LINKS</div>
              <ul className="space-y-3 text-slate-300/80 text-[14px]">
                <li><a href="#" className="hover:text-purple-400 transition-colors">Key Features</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Auction Rules</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Gallery</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">FAQ</a></li>
                <li><a href="#registration" className="hover:text-purple-400 transition-colors">Register Now</a></li>
              </ul>
            </div>

            {/* Col 3: Contact Us */}
            <div className="md:col-span-2">
              <div className="text-amber-500 font-bold uppercase tracking-wider text-[13px] mb-5">CONTACT US</div>
              <ul className="space-y-4 text-slate-300/80 text-[14px]">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-slate-100" />
                  <span>+91 7000742081</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-slate-100" />
                  <span>info@crickbro.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-slate-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Indore, India</span>
                </li>
              </ul>
            </div>

            {/* Col 4: Legal */}
            <div className="md:col-span-2">
              <div className="text-amber-500 font-bold uppercase tracking-wider text-[13px] mb-5">LEGAL</div>
              <ul className="space-y-3 text-slate-300/80 text-[14px]">
                <li><a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Refund Policy</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>

          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-purple-900/50 pt-4 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-slate-100">
            <span>© 2026 CrickBro. All Rights Reserved.</span>
            <span>Made for <span className="text-red-500">❤️</span> for cricket lovers across India</span>
          </div>
        </div>
      </footer>
    </div>
  );
}