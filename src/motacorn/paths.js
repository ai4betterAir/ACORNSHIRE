// The standalone preview supplies an asset table at bundle time. The normal
// website build uses its existing relative art paths.
export const assetURL = (path) =>
  typeof MOTACORN_LOCAL_ART === "undefined"
    ? path
    : MOTACORN_LOCAL_ART[path] || path;
