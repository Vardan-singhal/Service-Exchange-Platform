export function registerSW() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((reg) => {
        console.log("SW registered", reg);
      })
      .catch((err) => console.warn("SW register failed", err));
  }
}