import React from 'react';
import { AppProvider, useApp } from './store/AppContext';
import { AppShell } from './components/layout/AppShell';
import { ToastContainer } from './components/common/UIPrimitives';
import { McpActivityPanel } from './components/common/McpActivityPanel';
import { ChallengeModal } from './components/demo/ChallengeModal';

import { StudentOverview } from './components/student/StudentOverview';
import { AiFoodGenieView } from './components/student/AiFoodGenieView';
import { SmartSquadView } from './components/student/SmartSquadView';
import { BudgetGenieView } from './components/student/BudgetGenieView';
import { CampusRadarView } from './components/student/CampusRadarView';
import { BreakTimeAndHubView } from './components/student/BreakTimeAndHubView';
import {
  CommunityView,
  DineoutSquadView,
  StudentEventsView,
  PassportView,
} from './components/student/CommunityAndDineoutViews';

import { RestaurantDashboard } from './components/restaurant/RestaurantDashboard';
import { OrganizerDashboard } from './components/organizer/OrganizerDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';

const WorkspaceContent: React.FC = () => {
  const { role, studentTab } = useApp();

  if (role === 'RESTAURANT') return <RestaurantDashboard />;
  if (role === 'ORGANIZER') return <OrganizerDashboard />;
  if (role === 'ADMIN') return <AdminDashboard />;

  switch (studentTab) {
    case 'overview':
      return <StudentOverview />;
    case 'ai-genie':
      return <AiFoodGenieView />;
    case 'squad':
      return <SmartSquadView />;
    case 'budget':
      return <BudgetGenieView />;
    case 'radar':
      return <CampusRadarView />;
    case 'pickup':
      return <BreakTimeAndHubView />;
    case 'community':
      return <CommunityView />;
    case 'dineout':
      return <DineoutSquadView />;
    case 'events':
      return <StudentEventsView />;
    case 'passport':
      return <PassportView />;
    default:
      return <StudentOverview />;
  }
};

export function App() {
  return (
    <AppProvider>
      <AppShell>
        <WorkspaceContent />
      </AppShell>
      <McpActivityPanel />
      <ChallengeModal />
      <ToastContainer />
    </AppProvider>
  );
}

export default App;
