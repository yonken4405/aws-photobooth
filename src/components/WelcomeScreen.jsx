import { Link } from 'react-router-dom';
import './WS.css';

function WelcomeScreen() {
  return (
    <div className="welcome-page flex flex-col items-center justify-center min-h-screen overflow-hidden relative">


      {/* Panpan mascots */}
      <img src="/awscc/panpan1.png" width={180} height={180} className="icon absolute right-[45%] top-10" alt="Panpan" />
      <img src="/awscc/panpan3.png" width={180} height={180} className="icon absolute right-25 bottom-45" alt="Panpan" />
      <img src="/awscc/panpan2.png" width={180} height={180} className="icon absolute right-20 top-25" alt="Panpan" />
      <img src="/awscc/panpan4.png" width={180} height={180} className="icon absolute left-20 top-25" alt="Panpan" />
      <img src="/awscc/panpan5.png" width={180} height={180} className="icon absolute left-40 bottom-40" alt="Panpan" />

      {/* Center content */}
      <div className="welcome-content flex flex-col justify-center items-center text-center z-10">
        <img
          src="/awscc/it_summit_logo.png"
          height={52}
          width={300}
          alt="IT Next Summit Logo"
          className="mb-2"
          style={{ filter: 'drop-shadow(0 10px 8px rgba(236, 106, 64, 0.35))' }}
        />
        <p className="text-[#f58e64] text-2xl font-bold tracking-[0.3em]">2026 · PHOTOBOOTH</p>
        <Link to="/camera">
          <button className="start-btn mt-8"><span>START →</span></button>
        </Link>
      </div>

      {/* Footer */}
      <div className="powered-by flex items-center gap-2 justify-center absolute bottom-8 text-center text-sm font-semibold z-10">
        <p className="text-[#ec6a40]/80 inline-flex items-center gap-2">
          <span>Powered by</span>
          <img src="/awssbg/aws-sbg-logo-transparent.png" alt="AWS Student Builder Group" className="sbg-footer-logo" />
        </p>
      </div>

    </div>
  );
}

export default WelcomeScreen;
