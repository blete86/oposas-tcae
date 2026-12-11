import React, { useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { SyllabusPage } from './pages/SyllabusPage';
import { ExamEnginePage } from './pages/ExamEnginePage';
import { ClinicalCasesPage } from './pages/ClinicalCasesPage';
import { StudyPlannerPage } from './pages/StudyPlannerPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { ClinicalLabPage } from './pages/ClinicalLabPage';
import { LibraryAdminPage } from './pages/LibraryAdminPage';
import { TutorGeminiPage } from './pages/TutorGeminiPage';
import { UpdatesCenterPage } from './pages/UpdatesCenterPage';
import { ensureSeedData } from './db/database';

export const App: React.FC = () => {
  useEffect(() => {
    ensureSeedData();
  }, []);

  return (
    <HashRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/temario" element={<SyllabusPage />} />
          <Route path="/entrenamiento" element={<ExamEnginePage />} />
          <Route path="/supuestos" element={<ClinicalCasesPage />} />
          <Route path="/planificador" element={<StudyPlannerPage />} />
          <Route path="/tarjetas" element={<FlashcardsPage />} />
          <Route path="/laboratorio" element={<ClinicalLabPage />} />
          <Route path="/tutor" element={<TutorGeminiPage />} />
          <Route path="/biblioteca" element={<LibraryAdminPage />} />
          <Route path="/actualizaciones" element={<UpdatesCenterPage />} />
        </Routes>
      </AppShell>
    </HashRouter>
  );
};

export default App;
