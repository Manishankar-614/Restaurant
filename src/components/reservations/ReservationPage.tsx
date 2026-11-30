import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TIME_SLOTS, OCCASIONS, FLOOR_TABLES } from '../../data/restaurantData';
import { FloorBlueprint } from './FloorBlueprint';
import { VipPassModal } from './VipPassModal';
import { sound } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { Calendar, Users, Clock, Flame, Sparkles, ChevronRight } from 'lucide-react';

export const ReservationPage: React.FC = () => {
  const {
    reservation,
    updateReservation,
    confirmedReservation,
    setConfirmedReservation,
    showToast
  } = useApp();

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const selectedTable = FLOOR_TABLES.find((t) => t.id === reservation.tableId) || FLOOR_TABLES[0];

  const handlePartyChange = (delta: number) => {
    sound.playClick();
    const newSize = Math.max(1, Math.min(10, reservation.partySize + delta));
    updateReservation({ partySize: newSize });
  };

  const handleTimeSelect = (slot: string) => {
    sound.playClick();
    updateReservation({ time: slot });
  };

  const handleOccasionSelect = (occ: string) => {
    sound.playClick();
    updateReservation({ occasion: occ });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const errors: Record<string, string> = {};
    if (!reservation.guestName.trim()) errors.guestName = 'Name is required';
    if (!reservation.guestEmail.trim()) errors.guestEmail = 'Email is required';
    if (!reservation.guestPhone.trim()) errors.guestPhone = 'Phone number is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      showToast('Please fill out all contact fields', 'fire');
      return;
    }

    setFormErrors({});
    sound.playChime();

    // Trigger celebration burst
    confetti({
      particleCount: 110,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#E5A93C', '#FF5A1F', '#FCD34D', '#FFF1CC']
    });

    const code = 'EMB-' + Math.floor(1000 + Math.random() * 9000);
    const confirmed = {
      ...reservation,
      vipConfirmationCode: code
    };

    setConfirmedReservation(confirmed);
    showToast(`VIP Table ${reservation.tableId} reserved for ${reservation.guestName}!`, 'check');
  };

  return (
    <div className="min-h-screen pt-28 pb-32 bg-obsidian text-champagne relative">
      {/* Background Glow */}
      <div className="absolute top-44 right-1/4 w-[700px] h-[450px] bg-emberOrange/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-charcoal border border-moltenGold/30 text-[11px] font-bold uppercase tracking-[0.25em] text-moltenGold">
            <Calendar className="w-3.5 h-3.5" />
            <span>Interactive Table Selection</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-champagne tracking-tight">
            Reserve Your Hearth Experience
          </h1>
          <p className="text-base text-muted max-w-xl mx-auto font-light leading-relaxed">
            Select your precise seat directly from the architectural blueprint. Front-row chef interaction, candlelit center hall, or private starlight terrace.
          </p>
        </div>

        {/* 2-Column Booking Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Blueprint and Table Details */}
          <div className="lg:col-span-7 space-y-6">
            <FloorBlueprint
              selectedTableId={reservation.tableId}
              onSelectTable={(id) => updateReservation({ tableId: id })}
              partySize={reservation.partySize}
            />

            {/* Selected Table Callout */}
            <div className="p-6 rounded-3xl bg-charcoal/90 border border-moltenGold/30 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-moltenGold block">
                  Active Table Selection
                </span>
                <h3 className="font-editorial text-2xl font-bold text-champagne">
                  Table {selectedTable.id} &bull; {selectedTable.zone}
                </h3>
                <p className="text-xs text-muted mt-1">{selectedTable.vibe}</p>
              </div>

              <div className="text-right flex-shrink-0">
                <span className="text-[10px] uppercase tracking-wider text-muted block">
                  Capacity
                </span>
                <span className="font-editorial text-2xl font-bold text-champagne">
                  Up to {selectedTable.cap} Guests
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Parameters & Guest Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-[2.5rem] bg-charcoal/90 border border-champagne/15 backdrop-blur-md shadow-2xl space-y-6"
            >
              <h2 className="font-editorial text-2xl font-bold text-champagne border-b border-champagne/10 pb-4">
                Reservation Details
              </h2>

              {/* Party Size Stepper & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Party Stepper */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted uppercase tracking-wider flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-moltenGold" />
                    <span>Guests</span>
                  </label>
                  <div className="flex items-center justify-between p-2.5 rounded-2xl bg-surface border border-champagne/15">
                    <button
                      type="button"
                      onClick={() => handlePartyChange(-1)}
                      className="w-8 h-8 rounded-full bg-charcoal text-champagne hover:border-moltenGold border border-champagne/20 flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <span className="font-editorial text-xl font-bold text-champagne">
                      {reservation.partySize} {reservation.partySize === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handlePartyChange(1)}
                      className="w-8 h-8 rounded-full bg-charcoal text-champagne hover:border-moltenGold border border-champagne/20 flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Date Picker */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-moltenGold" />
                    <span>Date</span>
                  </label>
                  <input
                    type="date"
                    value={reservation.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => updateReservation({ date: e.target.value })}
                    className="w-full p-3 rounded-2xl bg-surface border border-champagne/15 text-xs text-champagne focus:outline-none focus:border-moltenGold"
                  />
                </div>
              </div>

              {/* Time Slots */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-moltenGold" />
                  <span>Seating Time</span>
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = reservation.time === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleTimeSelect(slot)}
                        data-cursor="TIME"
                        className={`py-2 px-1 text-center rounded-xl text-xs font-semibold transition-all ${
                          isSelected
                            ? 'bg-moltenGold text-obsidian font-bold shadow-[0_0_12px_rgba(229,169,60,0.4)]'
                            : 'bg-surface hover:bg-charcoal border border-champagne/10 text-muted hover:text-champagne'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Occasion Selection */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-moltenGold" />
                  <span>Occasion</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {OCCASIONS.map((occ) => {
                    const isSelected = reservation.occasion === occ;
                    return (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => handleOccasionSelect(occ)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                          isSelected
                            ? 'bg-emberOrange/20 border border-emberOrange text-emberOrange shadow-[0_0_10px_rgba(255,90,31,0.3)]'
                            : 'bg-surface border border-champagne/10 text-muted hover:text-champagne'
                        }`}
                      >
                        {occ}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest Information */}
              <div className="space-y-3 pt-3 border-t border-champagne/10">
                <div>
                  <input
                    type="text"
                    value={reservation.guestName}
                    onChange={(e) => updateReservation({ guestName: e.target.value })}
                    placeholder="Full Name *"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface border border-champagne/15 text-xs text-champagne placeholder:text-muted/60 focus:outline-none focus:border-moltenGold"
                  />
                  {formErrors.guestName && (
                    <span className="text-[10px] text-red-400 mt-1 block">
                      {formErrors.guestName}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="email"
                      value={reservation.guestEmail}
                      onChange={(e) => updateReservation({ guestEmail: e.target.value })}
                      placeholder="Email Address *"
                      className="w-full px-4 py-2.5 rounded-xl bg-surface border border-champagne/15 text-xs text-champagne placeholder:text-muted/60 focus:outline-none focus:border-moltenGold"
                    />
                    {formErrors.guestEmail && (
                      <span className="text-[10px] text-red-400 mt-1 block">
                        {formErrors.guestEmail}
                      </span>
                    )}
                  </div>
                  <div>
                    <input
                      type="tel"
                      value={reservation.guestPhone}
                      onChange={(e) => updateReservation({ guestPhone: e.target.value })}
                      placeholder="Phone Number *"
                      className="w-full px-4 py-2.5 rounded-xl bg-surface border border-champagne/15 text-xs text-champagne placeholder:text-muted/60 focus:outline-none focus:border-moltenGold"
                    />
                    {formErrors.guestPhone && (
                      <span className="text-[10px] text-red-400 mt-1 block">
                        {formErrors.guestPhone}
                      </span>
                    )}
                  </div>
                </div>

                <textarea
                  rows={2}
                  value={reservation.guestNotes}
                  onChange={(e) => updateReservation({ guestNotes: e.target.value })}
                  placeholder="Special culinary or seating requests (optional)..."
                  className="w-full px-4 py-2.5 rounded-xl bg-surface border border-champagne/15 text-xs text-champagne placeholder:text-muted/60 focus:outline-none focus:border-moltenGold resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                data-cursor="RESERVE"
                className="w-full py-4 rounded-full bg-gradient-to-r from-moltenGold via-amber-400 to-emberOrange text-obsidian text-xs font-bold uppercase tracking-[0.2em] shadow-[0_6px_25px_rgba(229,169,60,0.4)] hover:shadow-[0_8px_32px_rgba(255,90,31,0.6)] transition-all flex items-center justify-center gap-2 btn-sheen"
              >
                <Flame className="w-4 h-4" />
                <span>Confirm VIP Reservation</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Holographic VIP Pass Modal when reservation is confirmed */}
      {confirmedReservation && (
        <VipPassModal
          reservation={confirmedReservation}
          onClose={() => setConfirmedReservation(null)}
        />
      )}
    </div>
  );
};
