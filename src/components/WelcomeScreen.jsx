import { Link } from 'react-router-dom';
import ThemeLogo from './ThemeLogo';
import './WS.css';

function WelcomeScreen({ theme }) {
  return (
    <div className="welcome-page flex flex-col items-center justify-center min-h-screen overflow-hidden relative">

      <div className="classic-constellation" aria-hidden="true">
        <span className="constellation-line line-a" />
        <span className="constellation-line line-b" />
        <span className="constellation-line line-c" />
        <span className="constellation-line line-d" />
        <span className="constellation-line line-e" />
        <span className="constellation-node node-a" />
        <span className="constellation-node node-b" />
        <span className="constellation-node node-c" />
        <span className="constellation-node node-d" />
        <span className="constellation-node node-e" />
        <span className="constellation-node node-f" />
      </div>

      {/* Panpan mascots */}
      <img src="/awscc/panpan1.png" width={180} height={180} className="icon absolute right-[45%] top-10" alt="Panpan" />
      <img src="/awscc/panpan3.png" width={180} height={180} className="icon absolute right-25 bottom-45" alt="Panpan" />
      <img src="/awscc/panpan2.png" width={180} height={180} className="icon absolute right-20 top-25" alt="Panpan" />
      <img src="/awscc/panpan4.png" width={180} height={180} className="icon absolute left-20 top-25" alt="Panpan" />
      <img src="/awscc/panpan5.png" width={180} height={180} className="icon absolute left-40 bottom-40" alt="Panpan" />

      {/* Center content */}
      <div className="welcome-content flex flex-col justify-center items-center text-center z-10">
        <ThemeLogo
          theme={theme}
          height={52}
          width={300}
          className="summit-main-logo mb-2"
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
