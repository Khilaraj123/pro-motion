export interface BlenderStatus {
  installed: boolean;
  path: string | null;
  version: string | null;
  mode: 'blender-native' | 'threejs-procedural';
}

/**
 * Checks runtime Blender availability.
 * In browser/Remotion rendering contexts, defaults to 'threejs-procedural' fallback.
 */
export function getBlenderStatus(): BlenderStatus {
  // In Node.js environment:
  if (typeof process !== 'undefined' && process.env) {
    if (process.env.BLENDER_PATH) {
      return {
        installed: true,
        path: process.env.BLENDER_PATH,
        version: process.env.BLENDER_VERSION || '4.x',
        mode: 'blender-native',
      };
    }
  }

  // Fallback for Remotion browser context
  return {
    installed: false,
    path: null,
    version: null,
    mode: 'threejs-procedural',
  };
}
