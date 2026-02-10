import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import Layout from './components/Layout';
import Home from './pages/Home';

export default function App() {
  return (
    <Layout>
      <Home />
      <Analytics />
    </Layout>
  );
}
