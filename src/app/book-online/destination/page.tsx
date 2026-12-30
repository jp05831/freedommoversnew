"use client";

import { draftInquiry, InquiryDelivery, staticSite } from "@/components/InquiryDelivery";

import { useBooking } from "@/context/BookingContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { sendInquiry } from "@/components/InquiryForm";
import AddressAutocomplete from "@/components/AddressAutocomplete";

import { isFloridaZip } from "@/lib/florida-quote";

export default function DestinationPage() {
  const [draft, setDraft] = useState("");
  const { data, update } = useBooking();
  const router = useRouter();
  const [showManual, setShowManual] = useState(data.destUseManual);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const canProceed = showManual
    ? data.destManualAddress.trim() && data.destManualCity.trim() && isFloridaZip(data.destManualZip)
    : data.destAddress.trim();

  const handleSubmit = async () => {
    if (!canProceed || submitting) return;

    setError("");
    try {
      const details = {
        kind: "booking", name: `${data.firstName} ${data.lastName}`, phone: data.phone, email: data.email,
        from: data.useManualAddress ? [data.manualAddress, data.apartment, data.manualCity, "FL", data.manualZip].filter(Boolean).join(", ") : [data.address, data.apartment].filter(Boolean).join(", "),
        to: showManual ? [data.destManualAddress, data.destApartment, data.destManualCity, "FL", data.destManualZip].filter(Boolean).join(", ") : [data.destAddress, data.destApartment].filter(Boolean).join(", "),
        date: data.moveDate, type: data.propertyType,
        message: [data.floorLevel && `Floor: ${data.floorLevel}`, data.bedrooms && `Bedrooms: ${data.bedrooms}`].filter(Boolean).join(", "),
      };
      if (staticSite) {
        setDraft(draftInquiry(details));
        return;
      }
      setSubmitting(true);
      const reference = await sendInquiry(details);
      update({ destUseManual: showManual, destManualState: "FL", reference });
      router.push("/book-online/confirmation");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Unable to save your request.");
      setSubmitting(false);
    }
  };

  if (submitting) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-lg font-semibold text-dark animate-pulse">Processing your request...</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-dark tracking-tight leading-tight">
        WHAT ADDRESS ARE YOU MOVING TO?
      </h1>

      <div className="mt-8 space-y-4" onChange={() => setDraft("")}>
        {!showManual && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <AddressAutocomplete
              value={data.destAddress}
              onChange={(val) => update({ destAddress: val })}
              onPlaceSelect={(place) => {
                setDraft("");
                update({ destAddress: place.formatted });
              }}
              placeholder="Start typing your destination address..."
            />
            <button
              type="button"
              onClick={() => { setDraft(""); setShowManual(true); }}
              className="text-sm text-gray-500 underline mt-2 hover:text-primary transition"
            >
              I don&apos;t see my address
            </button>
          </div>
        )}

        {showManual && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
              <input
                type="text"
                value={data.destManualAddress}
                onChange={(e) => update({ destManualAddress: e.target.value })}
                placeholder="123 Main St"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition outline-none text-base"
              />
            </div>
          </>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Apartment / Suite</label>
          <input
            type="text"
            value={data.destApartment}
            onChange={(e) => update({ destApartment: e.target.value })}
            placeholder="Apt, Suite, Unit (optional)"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition outline-none text-base"
          />
        </div>

        {showManual && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  value={data.destManualCity}
                  onChange={(e) => update({ destManualCity: e.target.value })}
                  placeholder="City"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition outline-none text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State
                  <input value="Florida" readOnly className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50" />
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Zip / Postal Code</label>
                <input
                  type="text"
                  value={data.destManualZip}
                  onChange={(e) => update({ destManualZip: e.target.value.replace(/\D/g, "").slice(0, 5) })}
                  placeholder="33025"
                  maxLength={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary transition outline-none text-base"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => { setDraft(""); setShowManual(false); }}
              className="text-sm text-gray-500 underline hover:text-primary transition"
            >
              Search for my address instead
            </button>
          </>
        )}
      </div>

      <div className="mt-8 flex gap-3">
        <button
          onClick={() => router.push("/book-online/move-details")}
          className="px-6 py-3.5 rounded-lg border border-gray-300 text-gray-600 font-semibold hover:bg-gray-50 transition"
        >
          Back
        </button>
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <button
          onClick={handleSubmit}
          disabled={!canProceed}
          className="flex-1 bg-primary text-white font-bold py-3.5 rounded-lg hover:bg-primary-dark transition shadow-sm text-lg disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {staticSite ? "Prepare request" : "Submit"}
        </button>
      </div>
      {staticSite && <div className="mt-4"><InquiryDelivery draft={draft} /></div>}
    </div>
  );
}
