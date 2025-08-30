import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  getNoraPath,
  getUseAutoTiling,
  getAutoTilingWebSocketUri,
  getMediaMaxWidth
} from '../utils/getFromEnv';

interface ConfigContextType {
  // flowLauncherPath removed
  useAutoTiling: boolean;
  autoTilingWebSocketUri: string;
  mediaMaxWidth: string;
  noraPath: string;
  isLoading: boolean;
}

const defaultConfig: ConfigContextType = {
  // flowLauncherPath removed
  useAutoTiling: false,
  autoTilingWebSocketUri: 'ws://localhost:6123',
  mediaMaxWidth: '400',
  noraPath: 'C:\\Users\\ek\\AppData\\Local\\Programs\\Nora\\Nora.exe',
  isLoading: true
};

const ConfigContext = createContext<ConfigContextType>(defaultConfig);

export const useConfig = () => useContext(ConfigContext);

interface ConfigProviderProps {
  children: ReactNode;
}

export const ConfigProvider: React.FC<ConfigProviderProps> = ({ children }) => {
  const [config, setConfig] = useState<ConfigContextType>(defaultConfig);

  useEffect(() => {
    const loadConfig = async () => {
      try {
        const [useAutoTiling, autoTilingWebSocketUri, mediaMaxWidth, noraPath] = await Promise.all([
          getUseAutoTiling(),
          getAutoTilingWebSocketUri(),
          getMediaMaxWidth(),
          getNoraPath(),
        ]);

        setConfig({
          useAutoTiling,
          autoTilingWebSocketUri,
          mediaMaxWidth,
          noraPath,
          isLoading: false
        });
      } catch (error) {
        console.error('Failed to load configuration:', error);
        setConfig(prev => ({ ...prev, isLoading: false }));
      }
    };

    loadConfig();
  }, []);

  return (
    <ConfigContext.Provider value={config}>
      {children}
    </ConfigContext.Provider>
  );
};
