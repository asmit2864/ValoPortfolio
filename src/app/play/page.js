'use client';

import { useState, useCallback, useRef } from 'react';
import GridshotGame from './GridshotGame';
import styles from './page.module.css';

const DURATION_GAME = 60; // seconds

export default function PlayPage() {
  const [phase, setPhase] = useState('playing'); // 'playing' | 'paused' | 'ended'
  const [sensitivity, setSensitivity] = useState(10); // 1–30 like reference
  const [mode,        setMode]        = useState('classic');
  const [targetCount, setTargetCount] = useState(3);
  const [targetSize,  setTargetSize]  = useState(0.55);
  const [duration,    setDuration]    = useState(60);
  const [results,     setResults]     = useState(null);
  const [gameKey,     setGameKey]     = useState(0);

  // Track slider display values
  const [sensDisplay, setSensDisplay] = useState('10.0');
  const [tgtDisplay,  setTgtDisplay]  = useState('3');
  const [tszDisplay,  setTszDisplay]  = useState('0.55');
  const [durDisplay,  setDurDisplay]  = useState('60s');

  const handleGameEnd = useCallback((data) => {
    setResults(data);
    setPhase('ended');
  }, []);

  const handlePause = useCallback(() => setPhase('paused'), []);
  const resume  = () => setPhase('playing');
  const restart = () => { setResults(null); setGameKey(k => k + 1); setPhase('playing'); };

  return (
    <div className={styles.root}>
      {/* Game canvas — always mounted while playing or paused */}
      {(phase === 'playing' || phase === 'paused') && (
        <GridshotGame
          key={gameKey}
          sensitivity={sensitivity}
          mode={mode}
          targetCount={targetCount}
          targetSize={targetSize}
          duration={duration}
          paused={phase === 'paused'}
          onEnd={handleGameEnd}
          onPause={handlePause}
        />
      )}

      {/* ── Pause / settings overlay ── */}
      {phase === 'paused' && (
        <div className={styles.pauseOverlay}>
          <div className={styles.card}>
            <p className={styles.cardLabel}>Training Suspended</p>
            <h1 className={styles.cardTitle} style={{ fontSize: '2rem' }}>PAUSED</h1>

            <div className={styles.divider} />

            <div className={styles.secLabel}>Mouse Sensitivity</div>
            <div className={styles.sliderRow}>
              <span className={styles.sliderRowLabel}>Sensitivity</span>
              <input
                type="range" min="1" max="30" value={sensitivity} step="0.5"
                className={styles.slider}
                onChange={e => { setSensitivity(+e.target.value); setSensDisplay(parseFloat(e.target.value).toFixed(1)); }}
              />
              <span className={styles.sliderRowVal}>{sensDisplay}</span>
            </div>

            <div className={styles.divider} />

            <button
              className={styles.startBtn}
              style={{ background: '#0cf', borderColor: '#0cf', color: '#000' }}
              onClick={resume}
            >RESUME</button>
            <button className={styles.secondaryBtn} onClick={restart}>RESTART</button>
            <button className={styles.dangerBtn}><a href="/" style={{ color: 'inherit', textDecoration: 'none' }}>QUIT TO MENU</a></button>
          </div>
        </div>
      )}

      {/* ── Results screen ── */}
      {phase === 'ended' && results && (
        <div className={styles.screen}>
          <div className={styles.card} style={{ minWidth: '460px' }}>
            <p className={styles.cardLabel}>{mode.charAt(0).toUpperCase() + mode.slice(1)} · {duration}s</p>
            <h1 className={styles.cardTitle}>RESULTS</h1>
            <div className={styles.divider} />

            <div className={styles.statsGrid}>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Score</div>
                <div className={styles.statValue}>{results.score.toLocaleString()}</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Hits</div>
                <div className={`${styles.statValue} ${styles.green}`}>{results.hits}</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Best Streak</div>
                <div className={styles.statValue}>{results.bestStreak}</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>Misses</div>
                <div className={`${styles.statValue} ${styles.red}`}>{results.misses}</div>
              </div>
            </div>

            <div className={styles.secLabel} style={{ marginTop: 8 }}>Accuracy</div>
            <div className={styles.accBar}>
              <div className={styles.accFill} id="raccbar" style={{ width: results.accuracy + '%' }} />
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', width:'100%', marginBottom: 16 }}>
              <span style={{ fontSize: 10, color: '#345' }}>0%</span>
              <span style={{ fontSize: 20, color: '#0cf', fontFamily: 'monospace' }}>{results.accuracy}%</span>
              <span style={{ fontSize: 10, color: '#345' }}>100%</span>
            </div>

            {results.pb && (
              <div style={{ color: '#0f9', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8 }}>
                🏆 New Personal Best!
              </div>
            )}

            <div className={styles.resultsBtns}>
              <button className={styles.startBtn} style={{ marginTop: 0 }} onClick={restart}>PLAY AGAIN</button>
            </div>
            <a href="/" className={styles.backLink}>← Back to Portfolio</a>
          </div>
        </div>
      )}

      {/* ── Initial "menu" replaced by going straight into game — paused shows settings ── */}
    </div>
  );
}
