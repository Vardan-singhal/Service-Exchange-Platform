import useWebSocket from "../hooks/useWebSocket";

export function useChatSocket(onMessage) {
  const WS_URL = (import.meta.env.VITE_WS_URL || "ws://localhost:9999") + "/ws";
  const { send, connected } = useWebSocket(WS_URL, { onMessage });
  return { send, connected };
}