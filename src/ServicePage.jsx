import React, { useState } from "react";
import { ArrowLeft, ArrowUpRight, Phone, MapPin } from "lucide-react";
import { services, whyUs, phoneNumbers, servicePath } from "./servicesData";

// Shows the photo, or a soft branded panel if the file isn't there yet.
function ServiceImage({ src, alt, label, className = "", position }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return (
      <div className={`service-image service-image-placeholder ${className}`} role="img" aria-label={alt}>
        <span>{label}</span>
      </div>
    );
  }
  return (
    <div className={`service-image ${className}`}>
      <img src={src} alt={alt} loading="lazy" style={position ? { objectPosition: position } : undefined} onError={() => setMissing(true)} />
    </div>
  );
}

export function WhyUs() {
  return (
    <div className="why-us">
      <p className="eyebrow">WHY JB GROUP?</p>
      <ul className="why-list">
        {whyUs.map((reason) => (
          <li key={reason}>{reason}</li>
        ))}
      </ul>
    </div>
  );
}

export function ServicesCta() {
  return (
    <div className="services-cta">
      <div>
        <p className="eyebrow">LET’S CREATE SOMETHING EXTRAORDINARY!</p>
        <h3>Let’s Connect. Let’s Collaborate. <em>Let’s Create!</em></h3>
        <p className="services-cta-text">
          Whether you want to promote your brand, organize an event, produce a commercial
          advertisement or host a memorable celebration, JB GROUP is ready to make it happen.
        </p>
      </div>
      <div className="services-cta-contact">
        <p className="eyebrow">CONTACT</p>
        {phoneNumbers.map((phone) => (
          <a key={phone} href={`tel:+91${phone}`}><Phone size={14} />{phone}</a>
        ))}
        <p className="eyebrow">LOCATION</p>
        <span><MapPin size={14} />Raipur, Chhattisgarh, India</span>
      </div>
    </div>
  );
}

export default function ServicePage({ slug }) {
  const index = services.findIndex((s) => s.slug === slug);

  if (index === -1) {
    return (
      <section className="service-page section-shell">
        <a className="text-link" href="#services"><ArrowLeft size={15} /> All services</a>
        <h1 className="service-page-title">Service not found</h1>
      </section>
    );
  }

  const service = services[index];
  const next = services[(index + 1) % services.length];
  const [heroImage, ...galleryImages] = service.images;

  return (
    <section className="service-page section-shell">
      <a className="text-link service-back" href="#services"><ArrowLeft size={15} /> All services</a>

      <div className="service-page-head">
        <p className="eyebrow">SERVICE {service.number} / 0{services.length}</p>
        <h1 className="service-page-title">{service.title}</h1>
      </div>

      <ServiceImage
        className="service-page-hero"
        src={heroImage}
        alt={service.title}
        label={service.title}
        position={service.heroPosition}
      />

      <div className="service-page-body">
        <p className="service-page-description">{service.description}</p>
        <div>
          <p className="eyebrow">WHAT WE OFFER</p>
          <ul className="service-offerings">
            {service.offerings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a className="button button-dark" href="#contact">
            Enquire about this service <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      {galleryImages.length > 0 && (
        <div className="service-gallery">
          {galleryImages.map((src, i) => (
            <ServiceImage key={src} src={src} alt={`${service.title} ${i + 2}`} label={service.title} />
          ))}
        </div>
      )}

      <WhyUs />
      <ServicesCta />

      <a className="service-next" href={servicePath(next.slug)}>
        <span className="eyebrow">NEXT SERVICE</span>
        <span className="service-next-title">{next.title} <ArrowUpRight size={22} /></span>
      </a>
    </section>
  );
}
