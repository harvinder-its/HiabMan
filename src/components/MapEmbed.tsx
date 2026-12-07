"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/lib/site";

// Loads the Google Maps iframe only when asked, to keep the page fast.
export default function MapEmbed() {
  const [show, setShow] = useState(false);
  return (
    <section className="map" aria-label="HiabMan service area map">
      {show ? (
        <iframe
          src={site.mapEmbed}
          title="HiabMan Auckland on Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="map-facade">
          <MapPin size={36} />
          <p>HiabMan covers the whole Auckland region, from the North Shore to Pukekohe.</p>
          <div className="map-actions">
            <button type="button" className="btn btn-red" onClick={() => setShow(true)}>
              Show map
            </button>
            <a href={site.googleProfile} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Open in Google Maps
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
