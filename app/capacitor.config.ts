import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.knockout.debt',
  appName: 'Knockout Debt',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
