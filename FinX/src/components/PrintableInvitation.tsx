import { Calendar, Clock, MapPin, Building2 } from "lucide-react";

/**
 * Printable Invitation Component
 * This component renders a print-optimized layout for PDF export
 * Optimized for A4 (210x297mm) and US Letter (8.5x11") sizes
 * 
 * Usage: Trigger window.print() or use a PDF library like jsPDF
 */

export function PrintableInvitation() {
  return (
    <div className="print-invitation hidden print:block">
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          
          body {
            margin: 0;
            padding: 0;
          }
          
          .print-invitation {
            display: block !important;
            width: 210mm;
            height: 297mm;
            padding: 20mm;
            background: white;
            font-family: 'Inter', sans-serif;
          }
          
          .print-hide {
            display: none !important;
          }
        }
      `}</style>

      <div className="w-full h-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded" style={{ backgroundColor: '#042A52' }}>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center" 
                    style={{ backgroundColor: '#2FA044' }}
                  >
                    <span className="text-white" style={{ fontSize: '16px', fontWeight: '800' }}>F</span>
                  </div>
                  <span className="text-white tracking-wide" style={{ fontSize: '22px', fontWeight: '700' }}>
                    FinX
                  </span>
                </div>
              </div>
            </div>
            <div className="text-sm" style={{ color: '#042A52' }}>
              <p className="font-semibold">Max DSA Business Services Private Limited</p>
              <p className="text-xs text-gray-600">4A, Sreevatsa Appt, Patel Road, RamNagar, Coimbatore</p>
              <p className="text-xs text-gray-600">+91 90039 12395 | partner@maxdsa.com | www.maxdsa.com</p>
            </div>
          </div>
          
          <div className="text-right text-sm text-gray-600">
            <p>2nd November 2025</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Recipient */}
          <div className="mb-6">
            <p className="font-semibold mb-1" style={{ color: '#042A52' }}>Mr. Atanu Chakraborty</p>
            <p className="text-sm text-gray-600">Chairman, HDFC Bank Ltd.</p>
            <p className="text-sm text-gray-600">Mumbai</p>
          </div>

          <p className="mb-6 text-sm" style={{ color: '#1F2937' }}>Dear Sir,</p>
          
          <p className="mb-4 text-sm" style={{ color: '#1F2937' }}>Warm greetings from MaxDSA.com</p>

          {/* Subject */}
          <p className="mb-6 font-semibold" style={{ color: '#042A52' }}>
            <span className="text-sm text-gray-600">Subject: </span>
            Invitation to be the Chief Guest for FinX – Bank & NBFC Channel Partners Meet 2026
          </p>

          {/* Theme */}
          <div className="mb-6">
            <p 
              className="text-lg mb-4"
              style={{ 
                fontFamily: "'Montserrat', sans-serif",
                color: '#2FA044',
                fontWeight: '600'
              }}
            >
              Theme: "Collaborate. Connect. Create Growth."
            </p>
          </div>

          {/* Event Details */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div>
              <p className="text-xs text-gray-600 mb-1">Date</p>
              <p className="font-semibold text-sm" style={{ color: '#042A52' }}>
                7th January 2026
              </p>
              <p className="text-xs text-gray-600">10:00 AM to 5:00 PM</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Venue</p>
              <p className="font-semibold text-sm" style={{ color: '#042A52' }}>
                The Residency Hotel
              </p>
              <p className="text-xs text-gray-600">Coimbatore</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Expected Attendees</p>
              <p className="font-semibold text-sm" style={{ color: '#042A52' }}>
                300+ Partners
              </p>
              <p className="text-xs text-gray-600">Banks, NBFCs & DSAs</p>
            </div>
          </div>

          {/* Main Message */}
          <div className="mb-6 text-sm leading-relaxed" style={{ color: '#1F2937' }}>
            <p className="mb-3">
              We are delighted to inform you that we are organizing a prestigious event — <strong>FinX 2026: Bank & NBFC – Channel Partners Meet</strong>, scheduled on Wednesday, 7th January 2026, from 10:00 AM to 5:00 PM at The Residency Hotel, Coimbatore.
            </p>
            <p className="mb-4">
              We would be greatly honoured if you could kindly grace the occasion as our <strong>Chief Guest</strong> and deliver the Inaugural Address, setting the tone for an engaging day of dialogue, collaboration, and industry networking.
            </p>
          </div>

          {/* About the Event */}
          <div 
            className="p-4 rounded-lg mb-6"
            style={{ backgroundColor: '#F5F7FA' }}
          >
            <h3 
              className="mb-3 text-sm font-semibold"
              style={{ color: '#042A52' }}
            >
              About FinX 2026
            </h3>
            <p className="text-xs leading-relaxed mb-3" style={{ color: '#1F2937' }}>
              FinX 2026 is the first-ever large-scale networking and knowledge-sharing event to be hosted in a Tier 2 city, focusing exclusively on strengthening partnerships between Banks, NBFCs, Fintechs, and Channel Partners.
            </p>
            <ul className="space-y-2 text-xs" style={{ color: '#1F2937' }}>
              <li className="flex items-start gap-2">
                <span style={{ color: '#2FA044' }}>•</span>
                <span>Direct access to 300+ active channel partners and DSAs</span>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: '#2FA044' }}>•</span>
                <span>Knowledge exchange on digital transformation and financial inclusion</span>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: '#2FA044' }}>•</span>
                <span>Accelerating business conversions in the JFM quarter</span>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: '#2FA044' }}>•</span>
                <span>Platform for unlocking growth in Tier 2 and Tier 3 markets</span>
              </li>
            </ul>
          </div>

          {/* Closing */}
          <div className="mb-6 text-sm leading-relaxed" style={{ color: '#1F2937' }}>
            <p className="mb-3">
              Your presence as the Chief Guest would be a great honour and inspiration to the entire banking fraternity. Your address would undoubtedly motivate participants to align with India's evolving financial vision and contribute meaningfully to growth and inclusion.
            </p>
            <p className="mb-3">
              We sincerely hope you will accept our invitation and bless the inaugural edition of FinX 2026 with your valuable presence.
            </p>
          </div>

          <div className="mb-8 text-sm">
            <p className="mb-1" style={{ color: '#1F2937' }}>Yours sincerely,</p>
            <p className="font-semibold mb-0.5" style={{ color: '#042A52' }}>Arun Kumar Manickam</p>
            <p className="text-xs text-gray-600">Founder & Promoter</p>
            <p className="text-xs text-gray-600">MaxDSA Business Services Private Limited</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-gray-200">
          <div 
            className="p-3 rounded text-center"
            style={{ backgroundColor: '#042A52', color: 'white' }}
          >
            <p className="text-xs mb-1">
              <strong>RSVP:</strong> Please confirm your attendance
            </p>
            <p className="text-xs opacity-90">
              +91 90039 12395 | partner@maxdsa.com | www.maxdsa.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
