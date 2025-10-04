import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "./contexts/AuthContext";
import PageShell from "./components/PageShell";
import { queryClient } from "./lib/queryClient";
import Dashboard from "./pages/Dashboard";
import AnalysisPage from "./pages/AnalysisPage";
import ClientPage from "./pages/ClientPage";
import CalendarPage from "./pages/CalendarPage";
import SettingsPage from "./pages/SettingsPage";
import ClientConfigPage from "./pages/ClientConfigPage";
import NotFound from "./pages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>
      <Route 
        path="/" 
        element={<Navigate to="/dashboard" replace />} 
      />
      <Route 
        path="/dashboard" 
        element={
          <PageShell>
            <Dashboard />
          </PageShell>
        } 
      />
      <Route 
        path="/analise" 
        element={
          <PageShell>
            <AnalysisPage />
          </PageShell>
        } 
      />
      <Route 
        path="/clients" 
        element={
          <PageShell>
            <ClientPage />
          </PageShell>
        } 
      />
      <Route 
        path="/clients/:clientId" 
        element={
          <PageShell>
            <ClientPage />
          </PageShell>
        } 
      />
      <Route 
        path="/calendar" 
        element={
          <PageShell>
            <CalendarPage />
          </PageShell>
        } 
      />
      <Route 
        path="/settings" 
        element={
          <PageShell>
            <SettingsPage />
          </PageShell>
        } 
      />
      <Route 
        path="/config" 
        element={
          <PageShell>
            <ClientConfigPage />
          </PageShell>
        } 
      />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="nexus-theme" disableTransitionOnChange>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
