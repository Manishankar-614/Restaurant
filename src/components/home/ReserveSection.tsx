import React from 'react';
import { useApp } from '../../context/AppContext';
import { FloorBlueprint } from '../reservations/FloorBlueprint';
import { FLOOR_TABLES, TIME_SLOTS, OCCASIONS } from '../../data/restaurantData';
import confetti from 'canvas-confetti';
import { Plus, Minus } from 'lucide-react';

export const ReserveSection: React.FC = () => {
  const {
    reservation,
    updateReservation,
    setConfirmedReservation,
    showToast,
  } = useApp();

  const selectedTable = FLOOR_TABLES.find((t) => t.id === reservation.tableId) || FLOOR_TABLES[1]; // Default C2

  const handlePartyChange = (delta: number) => {
    const newSize = Math.max(1, Math.min(10, reservation.partySize + delta));
    updateReservation({ partySize: newSize });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#f3d999', '#ff5a1f', '#d4af37', '#ffffff'],
    });

    const code = 'EMBERFREE';
    const confirmed = {
      ...reservation,
      vipConfirmationCode: code,
      tableId: reservation.tableId || 'C2',
      guestName: reservation.guestName || 'Celebrated Guest',
    };

    setConfirmedReservation(confirmed);
    showToast(`Table ${confirmed.tableId} reserved! VIP Pass Unlocked!`, 'sparkles');
  };

  return (
    <section id="reserve-section" className="relative py-20 lg:py-28 bg-obsidian border-b border-bone/10 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[400px] bg-emberOrange/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header matching Reference 4 */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.32em] text-champagne font-bold block">
            VIP CONCIERGE RESERVATIONS
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-bone mt-2">
            Select Your Table
          </h2>
          <p className="text-muted text-sm sm:text-base mt-3 font-light leading-relaxed">
            Click any pulsing table on our architectural blueprint to reserve your exact vantage point.
          </p>
        </div>

        {/* 2-Column Split matching Reference 4: Form on Left, Blueprint on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Reservation Form matching Reference 4 */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleBookingSubmit}
              className="p-6 sm:p-8 rounded-[2rem] bg-charcoal/95 border border-champagne/25 backdrop-blur-xl shadow-2xl space-y-6"
            >
              {/* Row 1: Date & Party Size */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. DATE */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-muted font-bold mb-2">
                    1. DATE
                  </label>
                  <input
                    type="date"
                    required
                    value={reservation.date}
                    onChange={(e) => updateReservation({ date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-obsidian border border-bone/15 font-mono text-xs sm:text-sm text-bone focus:outline-none focus:border-champagne"
                  />
                </div>

                {/* 2. PARTY SIZE */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-muted font-bold mb-2">
                    2. PARTY SIZE
                  </label>
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-obsidian border border-bone/15">
                    <button
                      type="button"
                      onClick={() => handlePartyChange(-1)}
                      className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted hover:text-bone transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <div className="text-center font-mono text-xs font-bold text-bone">
                      <span>{reservation.partySize}</span>
                      <span className="block text-[8px] uppercase tracking-widest text-muted">
                        GUESTS
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handlePartyChange(1)}
                      className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted hover:text-bone transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 3. SEATING TIME (8 Pill Buttons) */}
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-muted font-bold mb-2">
                  3. SEATING TIME
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map((time) => {
                    const isSelected = reservation.time === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => updateReservation({ time })}
                        className={`py-2 px-1 rounded-xl text-center font-mono text-xs font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-r from-goldLight via-champagne to-amber-300 text-obsidian font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                            : 'bg-obsidian border border-bone/12 text-muted hover:border-bone/30 hover:text-bone'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. SPECIAL OCCASION (5 Pill Buttons) */}
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-muted font-bold mb-2">
                  4. SPECIAL OCCASION
                </label>
                <div className="flex flex-wrap gap-2">
                  {OCCASIONS.map((occ) => {
                    const isSelected = reservation.occasion === occ;
                    return (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => updateReservation({ occasion: occ })}
                        className={`py-2 px-3.5 rounded-xl font-mono text-xs transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-charcoal border-2 border-goldLight text-goldLight font-bold shadow-sm'
                            : 'bg-obsidian border border-bone/12 text-muted hover:border-bone/30 hover:text-bone'
                        }`}
                      >
                        {occ}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SELECTED TABLE SYNC CARD matching Reference 4 */}
              <div className="p-3.5 rounded-2xl bg-obsidian border border-champagne/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-charcoal border border-amber-400/50 flex items-center justify-center font-mono text-xs font-bold text-amber-300">
                    {selectedTable.id}
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-muted block">
                      SELECTED TABLE
                    </span>
                    <h4 className="font-editorial text-sm font-bold text-bone">
                      {selectedTable.zone} &bull; Table {selectedTable.id}
                    </h4>
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                  Synced with Map
                </span>
              </div>

              {/* Guest Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-muted font-bold mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={reservation.guestName}
                    onChange={(e) => updateReservation({ guestName: e.target.value })}
                    placeholder="Elena Vance"
                    className="w-full px-4 py-2.5 rounded-xl bg-obsidian border border-bone/15 text-xs text-bone focus:outline-none focus:border-champagne"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-muted font-bold mb-1.5">
                    Email or Phone *
                  </label>
                  <input
                    type="text"
                    required
                    value={reservation.guestEmail}
                    onChange={(e) => updateReservation({ guestEmail: e.target.value })}
                    placeholder="elena@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-obsidian border border-bone/15 text-xs text-bone focus:outline-none focus:border-champagne"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="btn-sheen w-full py-4 rounded-xl bg-gradient-to-r from-goldLight via-champagne to-emberOrange text-obsidian font-mono font-extrabold text-xs uppercase tracking-[0.18em] shadow-[0_0_20px_rgba(255,90,31,0.4)] hover:shadow-[0_0_30px_rgba(255,90,31,0.7)] transition-all cursor-pointer"
              >
                Confirm VIP Hearth Reservation
              </button>
            </form>
          </div>

          {/* Right Column: Architectural Blueprint Map matching Reference 4 */}
          <div className="lg:col-span-6">
            <FloorBlueprint
              selectedTableId={reservation.tableId}
              onSelectTable={(id) => updateReservation({ tableId: id })}
              partySize={reservation.partySize}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
