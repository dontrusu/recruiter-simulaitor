import { useEffect, useState } from 'react';
import { useWorkspaceStore } from '@/core/store/workspace';
import { cameraLayout, ROOM_HEIGHT, ROOM_WIDTH } from '@/core/engine/camera';
import { Room } from '@/views/room/Room';
import { MonitorScreen } from '@/views/monitor/MonitorScreen';
import { DevPanel } from './DevPanel';

const CAMERA_TRANSITION = 'transform 1500ms ease-in-out, clip-path 1500ms ease-in-out';

function readViewport() {
  return {
    width: globalThis.window?.innerWidth ?? 0,
    height: globalThis.window?.innerHeight ?? 0,
  };
}

/** Composes the workspace and controls how the Room is framed. */
export function Workspace() {
  const isDev =
    import.meta.env.DEV &&
    new URLSearchParams(globalThis.location?.search ?? '').get('dev') === '1';
  const camera = useWorkspaceStore((state) => state.camera);
  const [viewport, setViewport] = useState(readViewport);

  // Only a camera toggle animates; the first paint and every resize are instant.
  // Both flags are adjusted during render so they land in the same commit as the
  // transform they describe — an effect would apply the transition one commit late,
  // after the room has already jumped.
  const [motion, setMotion] = useState(false);
  const [colors, setColors] = useState(false);
  const [wallpaper, setWallpaper] = useState(false);
  const [seen, setSeen] = useState({ camera, ...viewport });

  const resized = seen.width !== viewport.width || seen.height !== viewport.height;
  if (resized || seen.camera !== camera) {
    setSeen({ camera, ...viewport });
    setMotion(!resized);
  }

  useEffect(() => {
    const observer = new ResizeObserver(() => setViewport(readViewport()));
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, []);

  const { screenWidth, screenHeight, transform, clip } = cameraLayout(
    camera,
    viewport.width,
    viewport.height,
  );

  return (
    <div className="flex h-dvh w-screen overflow-hidden bg-background">
      <div className="relative min-w-0 flex-1">
        <div
          className="relative h-full w-full overflow-hidden"
          data-camera={camera}
          style={{ background: camera === 'Room' ? '#c6bdd1' : undefined }}
        >
          <div
            className="absolute top-0 left-0 motion-reduce:!transition-none"
            style={{
              width: ROOM_WIDTH,
              height: ROOM_HEIGHT,
              transform,
              transformOrigin: 'top left',
              // Room composition asks for no clip; `inset(0px)` keeps the reveal animatable.
              clipPath: clip,
              transition: motion ? CAMERA_TRANSITION : 'none',
            }}
            onTransitionEnd={(event) => {
              // Ignore children; only the room's own camera move ends the motion window.
              if (event.target === event.currentTarget) setMotion(false);
            }}
          >
            <Room screenWidth={screenWidth} screenHeight={screenHeight}>
              <MonitorScreen
                width={screenWidth}
                height={screenHeight}
                colors={isDev && colors}
                wallpaper={isDev && wallpaper}
              />
            </Room>
          </div>
        </div>
      </div>
      {isDev && (
        <DevPanel
          colors={colors}
          wallpaper={wallpaper}
          onColorsChange={setColors}
          onWallpaperChange={setWallpaper}
        />
      )}
    </div>
  );
}
