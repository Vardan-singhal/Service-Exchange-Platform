import { useEffect, useRef, useState } from "react";

export default function useWebSocket(url, { onMessage, protocols } = {}) {
  const wsRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const reconnectRef = useRef(0);

  useEffect(() => {
    let ws;
    let mounted = true;
    function connect() {
      ws = new WebSocket(url, protocols);
      wsRef.current = ws;
      ws.onopen = () => {
        if (!mounted) return;
        reconnectRef.current = 0;
        setConnected(true);
      };
      ws.onclose = () => {
        if (!mounted) return;
        setConnected(false);
        const t = Math.min(10000, 1000 * 2 ** reconnectRef.current);
        reconnectRef.current += 1;
        setTimeout(connect, t);
      };
      ws.onerror = () => {
        // allow onclose to handle reconnect
      };
      ws.onmessage = (evt) => onMessage && onMessage(JSON.parse(evt.data));
    }

    connect();
    return () => {
      mounted = false;
      try {
        wsRef.current && wsRef.current.close();
      } catch {}
    };
  }, [url]);

  const send = (obj) => {
    try {
      wsRef.current && wsRef.current.readyState === WebSocket.OPEN && wsRef.current.send(JSON.stringify(obj));
    } catch (e) {
      console.warn("ws send failed", e);
    }
  };

  return { send, connected, socketRef: wsRef };
}