import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import './ModuleAnimation.css';

export default function ModuleAnimation({ scene: sceneModule, onComplete }) {
  const mountRef = useRef(null);
  const frameRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  // Audio references
  const audioRef = useRef(null);
  const activeCaptionIndexRef = useRef(-1);
  const elapsedRef = useRef(0);
  const lastFrameTimeRef = useRef(null);
  const isPlayingRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [captionText, setCaptionText] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  // Keep the latest onComplete without re-running the whole Three.js setup
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);
  // Keep the latest play/pause state available to the animation
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || !sceneModule) return undefined;

    let finished = false;

    // Reset animation timing when the scene changes
    elapsedRef.current = 0;
    lastFrameTimeRef.current = null;
    activeCaptionIndexRef.current = -1;

    setProgress(0);
    setCaptionText('');

    const width = mount.clientWidth || 640;
    const height = mount.clientHeight || Math.round(width * (9 / 16));

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 4, 13);
    camera.lookAt(0, 1, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));

    const directional = new THREE.DirectionalLight(0xffffff, 0.8);
    directional.position.set(5, 8, 5);
    scene.add(directional);

    const refs = sceneModule.init(THREE, { scene, camera });

    const resizeObserver = new ResizeObserver(() => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;

      if (!w || !h) return;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });

    resizeObserver.observe(mount);

    const finish = () => {
      if (finished) return;

      finished = true;
      onCompleteRef.current?.();
    };

    const tick = (now) => {
      // Calculate time passed since the previous frame
      const delta =
        lastFrameTimeRef.current === null
          ? 0
          : (now - lastFrameTimeRef.current) / 1000;

      lastFrameTimeRef.current = now;

      // Increase animation time only when playing
      if (isPlayingRef.current) {
        elapsedRef.current = Math.min(
          sceneModule.duration,
          elapsedRef.current + delta
        );
      }

      const elapsed = elapsedRef.current;

      sceneModule.animate(THREE, {
        scene,
        camera,
        elapsed,
        delta: isPlayingRef.current ? delta : 0,
        refs,
      });

      const activeIndex = sceneModule.captions.findIndex(
  (c) => elapsed >= c.start && elapsed < c.end
);

const active = activeIndex >= 0
  ? sceneModule.captions[activeIndex]
  : null;

setCaptionText(active ? active.text : '');

// Switch narration when the caption changes
if (activeIndex !== activeCaptionIndexRef.current) {
  activeCaptionIndexRef.current = activeIndex;

  const audioPath = sceneModule.audioFiles?.[activeIndex];

  if (audioPath && audioRef.current) {
    audioRef.current.pause();
    audioRef.current.src = audioPath;
    audioRef.current.currentTime = 0;

    if (isPlayingRef.current) {
      audioRef.current.play().catch((error) => {
        console.error('Audio playback error:', error);
      });
    }
  } else if (audioRef.current) {
    audioRef.current.pause();
  }
}

      setProgress(
        Math.min(100, (elapsed / sceneModule.duration) * 100)
      );

      renderer.render(scene, camera);

      if (elapsed >= sceneModule.duration) {
        setProgress(100);
        finish();
        return;
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      finished = true;

      cancelAnimationFrame(frameRef.current);
      resizeObserver.disconnect();

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();

        if (obj.material) {
          const mats = Array.isArray(obj.material)
            ? obj.material
            : [obj.material];

          mats.forEach((m) => m.dispose());
        }
      });

      renderer.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneModule]);

  // Play or pause animation and voice
const handlePlayPause = async () => {
 if (isPlaying) {
  audioRef.current?.pause();
  isPlayingRef.current = false;
  setIsPlaying(false);
  return;
}
  const activeIndex = sceneModule.captions.findIndex(
    (c) =>
      elapsedRef.current >= c.start &&
      elapsedRef.current < c.end
  );

  const audioPath = sceneModule.audioFiles?.[activeIndex];

  if (audioPath) {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }

    if (audioRef.current.getAttribute('src') !== audioPath) {
      audioRef.current.src = audioPath;
      audioRef.current.currentTime = 0;
    }

    activeCaptionIndexRef.current = activeIndex;

    try {
      await audioRef.current.play();
    } catch (error) {
      console.error('Audio playback error:', error);
      return;
    }
  }

  isPlayingRef.current = true;
  setIsPlaying(true);
};
  
  
  const secondsLeft = sceneModule
    ? Math.max(0, Math.ceil(sceneModule.duration * (1 - progress / 100)))
    : 0;

  return (
    <div className="module-animation">
      <div className="module-animation__canvas" ref={mountRef} />

      <span className="module-animation__tag">
        <i className="module-animation__dot" aria-hidden="true" />
        Now playing
      </span>
          <button
  type="button"
  className="module-animation__play-button"
  onClick={handlePlayPause}
>
  {isPlaying ? 'Pause' : 'Play'}
</button>

      {captionText && (
        <div className="module-animation__caption" aria-live="polite">
          {captionText}
        </div>
      )}

      <div className="module-animation__footer">
        <div
          className="module-animation__progress-track"
          role="progressbar"
          aria-label="Animation progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
          className="module-animation__progress-fill"
          style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
        <span className="module-animation__time">{secondsLeft}s</span>
        
      </div>
    </div>
  );
}