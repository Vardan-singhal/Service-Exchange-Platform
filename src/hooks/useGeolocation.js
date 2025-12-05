export function getCurrentPosition(options = {}) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation not supported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) =>
        resolve({
          lat: p.coords.latitude,
          lng: p.coords.longitude,
          accuracy: p.coords.accuracy
        }),
      (err) => reject(err),
      options
    );
  });
}

export function watchPosition(onUpdate, onError, options = {}) {
  if (!navigator.geolocation) {
    onError && onError(new Error("Geolocation not supported"));
    return () => {};
  }
  const id = navigator.geolocation.watchPosition(
    (p) =>
      onUpdate &&
      onUpdate({
        lat: p.coords.latitude,
        lng: p.coords.longitude,
        accuracy: p.coords.accuracy
      }),
    onError,
    options
  );
  return () => navigator.geolocation.clearWatch(id);
}