import { useEffect, useState } from 'react';

const USER_ID = '1429093326505640016';

const initial = {
  loading: true,
  connected: false,
  data: null,
  error: null
};

export function useLanyard() {
  const [state, setState] = useState(initial);

  useEffect(() => {
    let alive = true;
    let socket;
    let heartbeat;
    let retryTimer;
    let retryDelay = 2000;

    const update = data => {
      if (!alive || !data) return;
      setState({ loading: false, connected: true, data, error: null });
    };

    const fallback = async () => {
      try {
        const response = await fetch('https://api.lanyard.rest/v1/users/' + USER_ID, { cache: 'no-store' });
        if (!response.ok) throw new Error('Presence request failed');
        const payload = await response.json();
        if (payload.success) update(payload.data);
        else throw new Error(payload.error?.message || 'Presence unavailable');
      } catch (error) {
        if (alive) setState(current => ({ ...current, loading: false, error: error.message || 'Presence unavailable' }));
      }
    };

    const connect = () => {
      if (!alive) return;
      try {
        socket = new WebSocket('wss://api.lanyard.rest/socket');
        socket.onmessage = event => {
          let message;
          try {
            message = JSON.parse(event.data);
          } catch {
            return;
          }
          if (message.op === 1) {
            clearInterval(heartbeat);
            heartbeat = setInterval(() => {
              if (socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ op: 3 }));
            }, message.d.heartbeat_interval);
            socket.send(JSON.stringify({ op: 2, d: { subscribe_to_id: USER_ID } }));
          }
          if (message.op === 0 && message.t === 'PRESENCE_UPDATE') {
            retryDelay = 2000;
            update(message.d);
          }
        };
        socket.onopen = () => fallback();
        socket.onerror = () => socket?.close();
        socket.onclose = () => {
          clearInterval(heartbeat);
          if (!alive) return;
          retryTimer = setTimeout(connect, retryDelay);
          retryDelay = Math.min(30000, retryDelay * 1.7);
        };
      } catch {
        fallback();
        retryTimer = setTimeout(connect, retryDelay);
        retryDelay = Math.min(30000, retryDelay * 1.7);
      }
    };

    fallback();
    connect();

    return () => {
      alive = false;
      clearInterval(heartbeat);
      clearTimeout(retryTimer);
      if (socket) {
        socket.onclose = null;
        socket.close();
      }
    };
  }, []);

  const data = state.data;
  const user = data?.discord_user;
  const custom = data?.activities?.find(activity => activity.type === 4);
  const activities = (data?.activities || []).filter(activity => activity.type !== 4 && activity.name !== 'Spotify');
  const spotify = data?.listening_to_spotify ? data.spotify : null;
  const avatar = user?.avatar
    ? 'https://cdn.discordapp.com/avatars/' + user.id + '/' + user.avatar + '.' + (user.avatar.startsWith('a_') ? 'gif' : 'png') + '?size=256'
    : null;

  return {
    ...state,
    user,
    username: user?.global_name || user?.display_name || user?.username || null,
    handle: user?.username || null,
    avatar,
    status: data?.discord_status || 'offline',
    customStatus: custom?.state || null,
    activities,
    spotify
  };
}