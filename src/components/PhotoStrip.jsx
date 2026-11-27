import React from 'react';
import './PS.css';

function PhotoStrip({ photos }) {
  return (
    <div
      className="frame-container w-[300px] overflow-hidden relative"
      style={{ background: 'linear-gradient(180deg, #ec6a40 0%, #f58e64 55%, #feb994 100%)' }}
    >

      {/* Photo slots */}
      <div className="frame p-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className={`photo-slot photo-${index} rounded-xl overflow-hidden`}>
            {photos[index] ? (
              <img src={photos[index].src} alt={`Photo ${index + 1}`} />
            ) : (
              <div className="placeholder" />
            )}
          </div>
        ))}
      </div>

      {/* Panpan side decorators */}
      <img
        src="/awscc/panpan1.png"
        width={90} height={90}
        alt="Panpan"
        className="absolute top-36 right-[-5px]"
      />
      <img
        src="/awscc/panpan3.png"
        width={90} height={90}
        alt="Panpan"
        className="absolute top-[330px] left-[-5px] scale-x-[-1]"
        style={{ transform: 'scaleX(-1)' }}
      />

      <img
        src="/awscc/panpan5.png"
        width={90} height={90}
        alt="Panpan"
        className="absolute bottom-35 right-[-5px]"
      />

      {/* Bottom branding safe-zone */}
      <div className="strip-branding">
        <div className="strip-primary-logos">
          <img
            src="/awscc/it_summit_logo.png"
            alt="IT Next Summit"
            className="strip-it-logo"
          />
          <img
            src="/awssbg/aws-sbg-logo-transparent.png"
            alt="AWS Student Builder Group"
            className="strip-sbg-logo"
          />
        </div>

        <div className="strip-supporting-logos">
          <img src="/logos/cite-logo.PNG" alt="CITE" className="strip-cite-logo" />
          <img src="/logos/sbo_logo_light.png" alt="Student Body Organization" className="strip-sbo-logo" />
          <img src="/awscc/swudevslogowhite.png" alt="SWUdevs" className="strip-swudevs-logo" />
        </div>
      </div>
    </div>
  );
}

export default PhotoStrip;

