import { useState, useEffect } from "react";
import { Store, MapPin, Clock, ShieldCheck, Car } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(true);
  const [statusText, setStatusText] = useState("");
  const [currentTimeText, setCurrentTimeText] = useState("");

  useEffect(() => {
    const checkOpenStatus = () => {
      // Get Manchester time (UK)
      // Since Manchester is in the UK, let's approximate or just use the local time
      const now = new Date();
      const options = { timeZone: 'Europe/London', hour: 'numeric' as const, minute: 'numeric' as const, hour12: false };
      const ukTimeStr = now.toLocaleTimeString('en-US', options);
      const [hourStr, minStr] = ukTimeStr.split(':');
      const hour = parseInt(hourStr, 10);
      const min = parseInt(minStr, 10);
      const floatTime = hour + min / 60;
      
      const day = now.toLocaleDateString('en-US', { timeZone: 'Europe/London', weekday: 'short' });

      let openTime = 8;
      let closeTime = 21;
      let displayHours = "Mon-Fri: 8am - 9pm";

      if (day === "Sat") {
        openTime = 7.5; // 7:30 AM
        closeTime = 21.5; // 9:30 PM
        displayHours = "Sat: 7:30am - 9:30pm";
      } else if (day === "Sun") {
        openTime = 9; // 9:00 AM
        closeTime = 20; // 8:00 PM
        displayHours = "Sun: 9:00am - 8:00pm";
      }

      const isStoreOpen = floatTime >= openTime && floatTime < closeTime;
      setIsOpen(isStoreOpen);

      const hour12 = hour % 12 || 12;
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const formattedMin = min < 10 ? '0' + min : min;
      setCurrentTimeText(`${hour12}:${formattedMin} ${ampm} UK Time (${day})`);

      if (isStoreOpen) {
        const hoursLeft = Math.floor(closeTime - floatTime);
        const minsLeft = Math.floor(((closeTime - floatTime) % 1) * 60);
        if (hoursLeft === 0) {
          setStatusText(`Open now • Closes in ${minsLeft} mins`);
        } else {
          setStatusText(`Open now • Closes at ${closeTime === 21.5 ? '9:30 PM' : closeTime === 20 ? '8:00 PM' : '9:00 PM'}`);
        }
      } else {
        setStatusText("We are currently Closed. We'd love to see you when we open next!");
      }
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative bg-emerald-800 text-white rounded-2xl overflow-hidden shadow-lg border border-emerald-700/60 mb-8" id="header-container">
      {/* Decorative subtle texture matching the minimal sleek guide */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/40 via-transparent to-emerald-900/40 opacity-70 pointer-events-none"></div>
      
      <div className="p-6 md:p-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          {/* Main Store Identity - matching the sleek round GB avatar banner logo layout */}
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-800 font-black text-xl tracking-tight shadow-md shrink-0">
                GB
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-emerald-200 font-semibold block font-mono">
                  88-94 Stretford Road, Hulme
                </span>
                <h1 className="text-xl md:text-2xl font-sans font-extrabold tracking-tight text-white mt-0.5" id="store-title">
                  Global Bazaar Manchester
                </h1>
              </div>
            </div>
            
            <p className="text-emerald-100 text-xs md:text-sm max-w-2xl leading-relaxed">
              Serving our diverse Manchester community with fine, authentic halal meats, fresh ethnic produce, 
              and global groceries. Hand-butchered meats & whole fish prepared precisely to your order.
            </p>
          </div>

          {/* Quick Info Block styling aligned with the Sleek design theme */}
          <div className="flex flex-col gap-3 min-w-[245px] bg-emerald-750/60 border border-emerald-600/50 p-4 rounded-xl backdrop-blur-xs shadow-sm">
            
            {/* Hour badges */}
            <div className="flex items-start gap-2.5 text-xs text-emerald-50">
              <Clock className="w-4.5 h-4.5 text-lime-400 shrink-0 mt-0.5" id="clock-icon" />
              <div>
                <p className="font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse"></span>
                  {statusText}
                </p>
                <p className="text-emerald-200/90 font-mono text-[11px] mt-0.5">{currentTimeText}</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-2.5 text-xs text-emerald-50 border-t border-emerald-700/50 pt-2.5">
              <MapPin className="w-4.5 h-4.5 text-emerald-200 shrink-0 mt-0.5" id="map-pin-icon" />
              <div>
                <p className="font-semibold">88-94 Stretford Road, Hulme</p>
                <p className="text-emerald-200/80">Manchester, M15 6DD</p>
              </div>
            </div>

            {/* Free parking status */}
            <div className="flex items-center gap-2 text-xs text-emerald-100 border-t border-emerald-700/50 pt-2.5 font-bold">
              <Car className="w-4 h-4 text-lime-400 shrink-0" id="car-icon"/>
              <span>🅿️ FREE On-site Parking</span>
            </div>
          </div>
        </div>

        {/* Operating Hours banner */}
        <div className="mt-6 pt-4 border-t border-emerald-700/40 flex flex-wrap gap-x-6 gap-y-2 text-xs text-emerald-100/90 justify-between items-center">
          <div className="flex gap-4 flex-wrap text-emerald-200 font-medium">
            <span><strong>Mon-Fri:</strong> 8 AM - 9 PM</span>
            <span><strong>Sat:</strong> 7:30 AM - 9:30 PM</span>
            <span><strong>Sun:</strong> 9 AM - 8 PM</span>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-900/60 text-emerald-200 px-3.5 py-1 rounded-full border border-emerald-600/40 font-semibold shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-lime-400" />
            <span>100% Halal Butcher Counter</span>
          </div>
        </div>

      </div>
    </header>
  );
}
