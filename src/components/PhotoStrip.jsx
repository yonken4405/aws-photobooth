import React from 'react';
import ThemeLogo from './ThemeLogo';
import './PS.css';

function PhotoStrip({ photos, theme = 'classic' }) {
  return (
    <div
      className={`frame-container strip-theme-${theme} w-[300px] overflow-hidden relative`}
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
        className="strip-mascot absolute top-36 right-[-5px]"
      />
      <img
        src="/awscc/panpan3.png"
        width={90} height={90}
        alt="Panpan"
        className="strip-mascot absolute top-[330px] left-[-5px] scale-x-[-1]"
        style={{ transform: 'scaleX(-1)' }}
      />

      <img
        src="/awscc/panpan5.png"
        width={90} height={90}
        alt="Panpan"
        className="strip-mascot absolute bottom-35 right-[-5px]"
      />

      {/* Bottom branding safe-zone */}
      <div className="strip-branding">
        <div className="strip-primary-logos">
          <ThemeLogo
            theme={theme}
            classicSrc="/awscc/it_summit_logo.png"
            summitSrc="/awscc/it_summit_logo.png"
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
          <img
            src={theme === 'summit' ? '/logos/sbo_logo_dark.png' : '/awscc/sbo_logo_dark.png'}
            alt="Student Body Organization"
            className="strip-sbo-logo"
          />
          <img src="/awscc/swudevslogowhite.png" alt="SWUdevs" className="strip-swudevs-logo" />
        </div>
      </div>
    </div>
  );
}

export default PhotoStrip;

