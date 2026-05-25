import { useState, useEffect, useRef } from 'react';
import { getSocket } from '../lib/socket';
import type { AdminProduct, AdminService, AdminArt } from '../admin/types';

export interface LiveStore {
  products: AdminProduct[];
  services: AdminService[];
  arts: AdminArt[];
  loading: boolean;
  connected: boolean;
}

export function useStore(): LiveStore {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [services, setServices] = useState<AdminService[]>([]);
  const [arts, setArts] = useState<AdminArt[]>([]);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    // Initial HTTP fetch for fast first render
    fetch('/api/data')
      .then((r) => r.json())
      .then((data) => {
        if (!initialized.current) {
          setProducts(data.products ?? []);
          setServices(data.services ?? []);
          setArts(data.arts ?? []);
          initialized.current = true;
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));

    // Socket.io for real-time updates
    const socket = getSocket();

    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);

    const onInit = (data: { products: AdminProduct[]; services: AdminService[]; arts: AdminArt[] }) => {
      setProducts(data.products ?? []);
      setServices(data.services ?? []);
      setArts(data.arts ?? []);
      initialized.current = true;
      setLoading(false);
    };

    const onUpdate = ({ type, data }: { type: string; data: unknown }) => {
      if (type === 'products') setProducts(data as AdminProduct[]);
      if (type === 'services') setServices(data as AdminService[]);
      if (type === 'arts') setArts(data as AdminArt[]);
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('store:init', onInit);
    socket.on('store:update', onUpdate);

    if (socket.connected) setConnected(true);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('store:init', onInit);
      socket.off('store:update', onUpdate);
    };
  }, []);

  return { products, services, arts, loading, connected };
}
