import { Routes, Route, Navigate } from 'react-router';
import PDPPage from '../pages/PDPPage';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/product/1" replace />} />
      <Route path="/product/:id" element={<PDPPage />} />
      <Route path="*" element={<Navigate to="/product/1" replace />} />
    </Routes>
  );
}
