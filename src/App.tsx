import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { AppLayout } from '@/layouts/AppLayout';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AdminPage } from '@/pages/AdminPage';
import { OnboardingPage, SignInPage, SignUpPage } from '@/pages/AuthPages';
import { MessagesPage, NotificationsPage } from '@/pages/CommunicationPages';
import { CommunitiesPage, CommunityDetailsPage } from '@/pages/CommunityPages';
import { CreateMatchPage } from '@/pages/CreateMatchPage';
import { DiscoverMatchesPage } from '@/pages/DiscoverMatchesPage';
import { DiscoverPage } from '@/pages/DiscoverPage';
import { HomePage } from '@/pages/HomePage';
import { LandingPage } from '@/pages/LandingPage';
import { MatchDetailsPage } from '@/pages/MatchDetailsPage';
import { MyMatchesPage } from '@/pages/MyMatchesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import {
  AvailabilityPage,
  EditProfilePage,
  FriendsPage,
  PlayerProfilePage,
  SettingsPage,
} from '@/pages/ProfilePages';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/sign-in/*" element={<SignInPage />} />
          <Route path="/sign-up/*" element={<SignUpPage />} />
          <Route
            path="/onboarding"
            element={
              <ProtectedRoute requireOnboardingComplete={false}>
                <OnboardingPage />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Protected Application Shell Routes */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/home" element={<HomePage />} />
          <Route
            path="/discover"
            element={<Navigate to="/discover/matches" replace />}
          />
          <Route path="/discover/players" element={<DiscoverPage />} />
          <Route path="/discover/matches" element={<DiscoverMatchesPage />} />
          <Route
            path="/matches"
            element={<Navigate to="/discover/matches" replace />}
          />

          <Route path="/matches/create" element={<CreateMatchPage />} />
          <Route path="/matches/:id" element={<MatchDetailsPage />} />
          <Route path="/my-matches" element={<MyMatchesPage />} />

          <Route path="/profile" element={<PlayerProfilePage />} />
          <Route path="/players/:id" element={<PlayerProfilePage />} />
          <Route path="/profile/edit" element={<EditProfilePage />} />
          <Route path="/profile/availability" element={<AvailabilityPage />} />
          <Route
            path="/availability"
            element={<Navigate to="/profile/availability" replace />}
          />

          <Route path="/friends" element={<FriendsPage />} />
          <Route path="/communities" element={<CommunitiesPage />} />
          <Route path="/communities/:id" element={<CommunityDetailsPage />} />

          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
