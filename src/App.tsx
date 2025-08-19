import LightRays from './components/LightRays';
import Dock from './components/Dock';
import { Github } from 'lucide-react';
import Nav from './components/Nav';

function App() {
  return (
    <div >
      <Nav />

      <div className="App" style={{ width: '100%', height: '600px', minHeight: '100vh', position: 'relative' }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />

        <Dock 
          items={[
            { icon: <Github size={18} />, label: 'Home', onClick: () => alert('Home!') },
            { icon: <Github size={18} />, label: 'Archive', onClick: () => alert('Archive!') },
            { icon: <Github size={18} />, label: 'Profile', onClick: () => alert('Profile!') },
            { icon: <Github size={18} />, label: 'Settings', onClick: () => alert('Settings!') },
          ]}
          panelHeight={68}
          baseItemSize={50}
          magnification={70}
        />
      </div>
    </div>
  );
}

export default App;
