"use client";

import { useBooking } from "@/context/BookingContext";
import Link from "next/link";
import { business, phoneHref } from "@/data/business";

export default function ConfirmationPage() {
  const { data, reset } = useBooking();

  const serviceAddress = data.useManualAddress
    ? `${data.manualAddress}${data.apartment ? `, ${data.apartment}` : ""}, ${data.manualCity} ${data.manualZip}`
    : `${data.address}${data.apartment ? `, ${data.apartment}` : ""}`;

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-dark">Your move details</h1>
      <p className="mx-auto mt-4 max-w-lg text-gray-700">Review the details below, then call to confirm availability and request an estimate. This summary stays on this page until you leave the planner.</p>
      <a className="mt-4 inline-block rounded-lg bg-[#465b2c] px-5 py-3 font-bold text-white" href={phoneHref}>Call {business.phone}</a>

      {/* Request Summary */}
      <div className="mt-8 bg-gray-50 rounded-xl border border-gray-200 p-6 max-w-md mx-auto text-left">
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
          Request Summary
        </h2>
        <div className="space-y-3">
          {serviceAddress && (
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Service Address</span>
              <span className="text-sm font-medium text-dark text-right max-w-[60%]">{serviceAddress}</span>
            </div>
          )}
          {data.phone && (
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Phone</span>
              <span className="text-sm font-medium text-dark">{data.phone}</span>
            </div>
          )}
{/* Only showing service address and phone */}
        </div>
      </div>

      {/* Action buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/"
          className="px-6 py-3.5 rounded-lg border border-gray-300 text-gray-600 font-semibold hover:bg-gray-50 transition text-center"
        >
          Back to Main Site
        </Link>
        <Link
          href="/book-online"
          onClick={() => reset()}
          className="px-6 py-3.5 rounded-lg bg-primary text-white font-bold hover:bg-primary-dark transition shadow-sm text-center"
        >
          Book Another Service
        </Link>
      </div>
    </div>
  );
}
