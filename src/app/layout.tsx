'use client';

import { Provider as ReduxProvider } from 'react-redux';
import { store } from '@/store';
import { Toaster } from 'react-hot-toast';
import { APP_CONFIG } from '@/config/app.config';
import AuthProvider from '@/components/providers/AuthProvider';
import '@/styles/globals.css';


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>{APP_CONFIG.seo.title}</title>
        <meta name="description" content={APP_CONFIG.seo.description} />
        <meta name="keywords" content={APP_CONFIG.seo.keywords} />
        <meta name="author" content={APP_CONFIG.seo.author} />
        <meta property="og:title" content={APP_CONFIG.seo.title} />
        <meta property="og:description" content={APP_CONFIG.seo.description} />
        <meta property="og:image" content={APP_CONFIG.seo.ogImage} />
        <link rel="icon" href={APP_CONFIG.branding.favicon} />
      </head>
      
      <body>
        <ReduxProvider store={store}>
          <AuthProvider>
            {children}
          </AuthProvider>
          
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </ReduxProvider>
      </body>
    </html>
  );
}
