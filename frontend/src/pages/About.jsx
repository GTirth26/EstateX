import React from 'react';

export const About = () => {
  return (
    <section className="featured" style={{ paddingTop: '140px', minHeight: '80vh' }}>
      <div className="section-title">
        <p>Manifesto</p>
        <h2>Spatial Integrity</h2>
        <span>Bridging real luxury investments and AI telemetry.</span>
      </div>

      <div className="property-card" style={{ padding: '50px', maxWidth: '800px', margin: '0 auto', background: '#101d30', borderRadius: '25px', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
        <h3 style={{ fontSize: '24px', color: 'white', marginBottom: '20px', textAlign: 'center' }}>Our Vision</h3>
        <p style={{ color: '#c8c8c8', lineHeight: '2.0', fontSize: '15px', marginBottom: '20px' }}>
          In 2032, real estate is no longer about static imagery or geographic speculation. It is about spatial telemetry, verified digital twin ledger nodes, and semantic intelligence routing.
        </p>
        <p style={{ color: '#c8c8c8', lineHeight: '2.0', fontSize: '15px' }}>
          EstateX AI bridges the physical and virtual investment planes. Every mansion, penthouse, and duplex listed inside our registry is verified by municipal ledger consensus and spatial light-detection scans.
        </p>
      </div>
    </section>
  );
};
