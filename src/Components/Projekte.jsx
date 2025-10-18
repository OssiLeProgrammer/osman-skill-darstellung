// src/Projekte.jsx
import React, { Component } from 'react';
import './components.css';

class Projekte extends Component {
  constructor(props) {
    super(props);
    this.canvasRef = React.createRef();
    this.Module = {};
  }

  loadScript = () => {
    return new Promise((resolve, reject) => {
      if (window.CMODULE) return resolve();
      const s = document.createElement('script');
      s.src = '/demo/mk2/MyProject.js';
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Failed to load MyProject.js'));
      document.body.appendChild(s);
    });
  };

  componentDidMount() {
    (async () => {
      try {
        await this.loadScript();
        this.moduleInstance = await window.CMODULE({
          canvas: this.canvasRef.current,
        });
        window.Module = this.moduleInstance;
        console.log('Module initialized:', this.moduleInstance);
        const ctx = document.querySelector('canvas').getContext('webgl2');
      } catch (err) {
        console.error('Failed to init Emscripten Module:', err);
        const ctx = document.querySelector('canvas').getContext('webgl2');
      }
    })();
  }

  componentWillUnmount() {
    setTimeout(() => {
      if (this.Module && this.Module._nfEnd) {
        this.Module.abort();
      }
    }, 100);
  }

  render() {
    return (
      <div id="ProjekteDemo" style={{display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                    }}>
        <p className="h1">1. Project Demo: C/C++</p>
        <canvas
          ref={this.canvasRef}
          id="canvas"
          width={800}
          height={600}
          style={{ border: '1px solid #ccc', justifyContent: 'center' }}
        />
        <p className="h1">Nutzt: Left Shift, Strg und WASD für Bewegungen</p>
        <p className="h1">2. Project Demo: Python</p>
        <video width={800} height={600} src='./proj.mp4' controls='controls' autoPlay="true"></video>
        <p><b>Das erste Projekt habe Ich mit CMake und C++ geschrieben. 
          Diese dann mit Emscripten in Web Assembly konvertiert.</b></p>
        <p className="h3">Weitere Projekte habe Ich auf github</p>
        <p><a href="https://github.com/OssiLeProgrammer/advanced_openGL.git" class="link-underline-warning">Ein Darstellungs Programm für Grafische Modelle und mehr</a></p>
        <p><a href="https://github.com/OssiLeProgrammer/RaspberryPi-Video-Processing.git" class="link-underline-warning">Ein Programm um Daten (compressed/heisst verkleinert) zu übertragen. Hier mit einem Raspberri Pi Kamera und einem Windows PC.</a></p>
      </div>
    );
  }
}

export default Projekte;
