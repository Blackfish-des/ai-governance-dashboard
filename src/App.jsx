import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ClientList from './components/views/ClientList';
import ClientOverview from './components/views/ClientOverview';
import DimensionDetail from './components/views/DimensionDetail';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/clients" replace />} />
        <Route element={<Layout />}>
          <Route path="/clients" element={<ClientList />} />
          <Route path="/clients/:id" element={<ClientOverview />} />
          <Route path="/clients/:id/dimension/:num" element={<DimensionDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
