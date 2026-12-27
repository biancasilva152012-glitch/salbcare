import { forwardRef, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/contexts/AuthContext";
import ProfessionalRoute from "@/components/ProfessionalRoute";
import ProRoute from "@/components/pro/ProRoute";
import RedirectIfAuthed from "@/components/RedirectIfAuthed";

import PremiumRoute from "@/components/PremiumRoute";
import BottomNav from "@/components/BottomNav";
import CookieConsent from "./components/CookieConsent";
import PageSkeleton from "@/components/PageSkeleton";
import PageContainer from "@/components/PageContainer";
import GlobalErrorBoundary from "@/components/GlobalErrorBoundary";
import ScrollToTop from "@/components/ScrollToTop";
import GlobalDemoMigration from "@/components/GlobalDemoMigration";
import GuestDataSyncRedirector from "@/components/GuestDataSyncRedirector";
import DiagnosticAccountSync from "@/components/financeiro/DiagnosticAccountSync";
import GlobalStatusBanner from "@/components/GlobalStatusBanner";
import FreemiumDebugPanel from "@/components/FreemiumDebugPanel";
import { lazyWithRetry } from "@/utils/lazyWithRetry";
import { useTracking } from "@/hooks/useTracking";
import { useLocation, useParams } from "react-router-dom";

const TrackingProvider = forwardRef<HTMLDivElement>((_, ref) => {
  useTracking();
  return <div ref={ref} className="contents" aria-hidden />;
});
TrackingProvider.displayName = "TrackingProvider";

// Generic redirect helper that preserves a single :slug param.
const SlugRedirect = ({ to }: { to: (slug: string) => string }) => {
  const { slug } = useParams();
  return <Navigate to={to(slug ?? "")} replace />;
};


// Hide the freemium debug widget on public routes and in production.
const FreemiumDebugPanelGate = () => {
  const { pathname } = useLocation();
  if (!import.meta.env.DEV) return null;
  if (pathname === "/") return null;
  return <FreemiumDebugPanel />;
};

// Eager: login, register, landing (entry points)
import Login from "./pages/Login";
import Register from "./pages/Register";


// Lazy with auto-retry
const ForgotPassword = lazyWithRetry(() => import("./pages/ForgotPassword"), "ForgotPassword");
const ResetPassword = lazyWithRetry(() => import("./pages/ResetPassword"), "ResetPassword");
const Dashboard = lazyWithRetry(() => import("./pages/Dashboard"), "Dashboard");
const DashboardFinanceiro = lazyWithRetry(() => import("./pages/DashboardFinanceiro"), "DashboardFinanceiro");
const DashboardMentoria = lazyWithRetry(() => import("./pages/DashboardMentoria"), "DashboardMentoria");
const DashboardTeleconsulta = lazyWithRetry(() => import("./pages/DashboardTeleconsulta"), "DashboardTeleconsulta");
const Financial = lazyWithRetry(() => import("./pages/Financial"), "Financial");
const FinanceiroPublico = lazyWithRetry(() => import("./pages/Financeiro"), "FinanceiroPublico");
const Accounting = lazyWithRetry(() => import("./pages/Accounting"), "Accounting");
const Agenda = lazyWithRetry(() => import("./pages/Agenda"), "Agenda");
const Agendamentos = lazyWithRetry(() => import("./pages/Agendamentos"), "Agendamentos");
const Patients = lazyWithRetry(() => import("./pages/Patients"), "Patients");
const Legal = lazyWithRetry(() => import("./pages/Legal"), "Legal");
const Telehealth = lazyWithRetry(() => import("./pages/Telehealth"), "Telehealth");
const Profile = lazyWithRetry(() => import("./pages/Profile"), "Profile");

const ProfileBlocks = lazyWithRetry(() => import("./pages/ProfileBlocks"), "ProfileBlocks");
const SalbScore = lazyWithRetry(() => import("./pages/SalbScore"), "SalbScore");
const SalbScoreDiagnostico = lazyWithRetry(() => import("./pages/SalbScoreDiagnostico"), "SalbScoreDiagnostico");
const SalbScoreSeloPreview = lazyWithRetry(() => import("./pages/SalbScoreSeloPreview"), "SalbScoreSeloPreview");
const PublicSalbScore = lazyWithRetry(() => import("./pages/PublicSalbScore"), "PublicSalbScore");
const SalbScoreSelo = lazyWithRetry(() => import("./pages/SalbScoreSelo"), "SalbScoreSelo");
const VerifyDocument = lazyWithRetry(() => import("./pages/VerifyDocument"), "VerifyDocument");
const Subscription = lazyWithRetry(() => import("./pages/Subscription"), "Subscription");
const Upgrade = lazyWithRetry(() => import("./pages/Upgrade"), "Upgrade");
const DashboardLimits = lazyWithRetry(() => import("./pages/DashboardLimits"), "DashboardLimits");
const SyncGuestData = lazyWithRetry(() => import("./pages/SyncGuestData"), "SyncGuestData");
const SyncGuestDataDone = lazyWithRetry(() => import("./pages/SyncGuestDataDone"), "SyncGuestDataDone");
const Experimente = lazyWithRetry(() => import("./pages/Experimente"), "Experimente");
const EditProfile = lazyWithRetry(() => import("./pages/EditProfile"), "EditProfile");
const MeuPainel = lazyWithRetry(() => import("./pages/MeuPainel"), "MeuPainel");
const GuestEntry = lazyWithRetry(() => import("./pages/GuestEntry"), "GuestEntry");
const NotFound = lazyWithRetry(() => import("./pages/NotFound"), "NotFound");
const Bio = lazyWithRetry(() => import("./pages/Bio"), "Bio");
const OAuthConsent = lazyWithRetry(() => import("./pages/OAuthConsent"), "OAuthConsent");
const CeoDashboard = lazyWithRetry(() => import("./pages/CeoDashboard"), "CeoDashboard");
const AdminOverviewPage = lazyWithRetry(() => import("./pages/admin/AdminOverviewPage"), "AdminOverviewPage");
const AdminUsersPage = lazyWithRetry(() => import("./pages/admin/AdminUsersPage"), "AdminUsersPage");
const AdminSubscriptionsPage = lazyWithRetry(() => import("./pages/admin/AdminSubscriptionsPage"), "AdminSubscriptionsPage");
const AdminPlaceholder = lazyWithRetry(() => import("./pages/admin/AdminPlaceholder"), "AdminPlaceholder");
const AdminDatabasePage = lazyWithRetry(() => import("./pages/admin/AdminDatabasePage"), "AdminDatabasePage");
const AdminLogsPage = lazyWithRetry(() => import("./pages/admin/AdminLogsPage"), "AdminLogsPage");
const AdminFinancePage = lazyWithRetry(() => import("./pages/admin/AdminFinancePage"), "AdminFinancePage");
const AdminSettingsPage = lazyWithRetry(() => import("./pages/admin/AdminSettingsPage"), "AdminSettingsPage");
const AdminPartnersPage = lazyWithRetry(() => import("./pages/admin/AdminPartnersPage"), "AdminPartnersPage");
const AdminRolesPage = lazyWithRetry(() => import("./pages/admin/AdminRolesPage"), "AdminRolesPage");
const AdminRlsAuditPage = lazyWithRetry(() => import("./pages/admin/AdminRlsAuditPage"), "AdminRlsAuditPage");
const AdminLgpdAuditPage = lazyWithRetry(() => import("./pages/admin/AdminLgpdAuditPage"), "AdminLgpdAuditPage");
const AdminLgpdRequestsPage = lazyWithRetry(() => import("./pages/admin/AdminLgpdRequestsPage"), "AdminLgpdRequestsPage");
const AdminQrGeneratorPage = lazyWithRetry(() => import("./pages/admin/AdminQrGeneratorPage"), "AdminQrGeneratorPage");
const AdminQrPrintPage = lazyWithRetry(() => import("./pages/admin/AdminQrPrintPage"), "AdminQrPrintPage");
const AdminKiteBookingsPage = lazyWithRetry(() => import("./pages/admin/AdminKiteBookingsPage"), "AdminKiteBookingsPage");
const AdminKiteBookingDetailPage = lazyWithRetry(() => import("./pages/admin/AdminKiteBookingDetailPage"), "AdminKiteBookingDetailPage");
const AdminLocalPartnersPage = lazyWithRetry(() => import("./pages/admin/AdminLocalPartnersPage"), "AdminLocalPartnersPage");
const AdminProAccountsPage = lazyWithRetry(() => import("./pages/admin/AdminProAccountsPage"), "AdminProAccountsPage");
const AdminAcademyPage = lazyWithRetry(() => import("./pages/admin/AdminAcademyPage"), "AdminAcademyPage");
const AdminAcademySalesPage = lazyWithRetry(() => import("./pages/admin/AdminAcademySalesPage"), "AdminAcademySalesPage");
const AdminOperationsPage = lazyWithRetry(() => import("./pages/admin/AdminOperationsPage"), "AdminOperationsPage");
const AdminHelpPage = lazyWithRetry(() => import("./pages/admin/AdminHelpPage"), "AdminHelpPage");
const AdminLogin = lazyWithRetry(() => import("./pages/AdminLogin"), "AdminLogin");
const Pro = lazyWithRetry(() => import("./pages/Pro"), "Pro");
const Academy = lazyWithRetry(() => import("./pages/Academy"), "Academy");
const AcademyProduct = lazyWithRetry(() => import("./pages/AcademyProduct"), "AcademyProduct");
const AcademyObrigado = lazyWithRetry(() => import("./pages/AcademyObrigado"), "AcademyObrigado");
const AcademyGame = lazyWithRetry(() => import("./pages/AcademyGame"), "AcademyGame");
const AcademyCertificate = lazyWithRetry(() => import("./pages/AcademyCertificate"), "AcademyCertificate");
const QuickCard = lazyWithRetry(() => import("./pages/QuickCard"), "QuickCard");
const Install = lazyWithRetry(() => import("./pages/Install"), "Install");
const Offline = lazyWithRetry(() => import("./pages/Offline"), "Offline");
const ProObrigado = lazyWithRetry(() => import("./pages/ProObrigado"), "ProObrigado");
const ProOnboarding = lazyWithRetry(() => import("./pages/ProOnboarding"), "ProOnboarding");
const Welcome = lazyWithRetry(() => import("./pages/Welcome"), "Welcome");
const ProDashboard = lazyWithRetry(() => import("./pages/ProDashboard"), "ProDashboard");

const About = lazyWithRetry(() => import("./pages/About"), "About");
const Contact = lazyWithRetry(() => import("./pages/Contact"), "Contact");
const Terms = lazyWithRetry(() => import("./pages/Terms"), "Terms");
const Privacy = lazyWithRetry(() => import("./pages/Privacy"), "Privacy");
// Index é eager (rota raiz)
const BookingPublic = lazyWithRetry(() => import("./pages/BookingPublic"), "BookingPublic");
const DiagnosticResult = lazyWithRetry(() => import("./pages/Financeiro/Resultado"), "DiagnosticResult");
const FinancialBlogIndex = lazyWithRetry(() => import("./pages/blog/FinancialBlogIndex"), "FinancialBlogIndex");
const FinancialBlogArticle = lazyWithRetry(() => import("./pages/blog/FinancialBlogArticle"), "FinancialBlogArticle");
const Parcerias = lazyWithRetry(() => import("./pages/Parcerias"), "Parcerias");
const Checkout = lazyWithRetry(() => import("./pages/Checkout"), "Checkout");
const PaymentSuccess = lazyWithRetry(() => import("./pages/PaymentSuccess"), "PaymentSuccess");
const Sucesso = lazyWithRetry(() => import("./pages/Sucesso"), "Sucesso");
const SubscriptionSuccess = lazyWithRetry(() => import("./pages/SubscriptionSuccess"), "SubscriptionSuccess");
const Cancelado = lazyWithRetry(() => import("./pages/Cancelado"), "Cancelado");

const Pricing = lazyWithRetry(() => import("./pages/Pricing"), "Pricing");
const BlogIndex = lazyWithRetry(() => import("./pages/blog/BlogIndex"), "BlogIndex");
const BlogConsultaPsicologo = lazyWithRetry(() => import("./pages/blog/BlogConsultaPsicologo"), "BlogConsultaPsicologo");
const BlogProntuarioDentista = lazyWithRetry(() => import("./pages/blog/BlogProntuarioDentista"), "BlogProntuarioDentista");
const BlogTeleconsultaMedica = lazyWithRetry(() => import("./pages/blog/BlogTeleconsultaMedica"), "BlogTeleconsultaMedica");
const BlogProntuarioEletronico = lazyWithRetry(() => import("./pages/blog/BlogProntuarioEletronico"), "BlogProntuarioEletronico");
const BlogMentoraFinanceira = lazyWithRetry(() => import("./pages/blog/BlogMentoraFinanceira"), "BlogMentoraFinanceira");
const BlogGestaoFinanceira = lazyWithRetry(() => import("./pages/blog/BlogGestaoFinanceira"), "BlogGestaoFinanceira");
const BlogNutricionistaOnline = lazyWithRetry(() => import("./pages/blog/BlogNutricionistaOnline"), "BlogNutricionistaOnline");
const BlogAgendaMedica = lazyWithRetry(() => import("./pages/blog/BlogAgendaMedica"), "BlogAgendaMedica");
const BlogReceituarioDigital = lazyWithRetry(() => import("./pages/blog/BlogReceituarioDigital"), "BlogReceituarioDigital");
const BlogCnpjMedico = lazyWithRetry(() => import("./pages/blog/BlogCnpjMedico"), "BlogCnpjMedico");
const BlogPrecoMinimoConsulta = lazyWithRetry(() => import("./pages/blog/BlogPrecoMinimoConsulta"), "BlogPrecoMinimoConsulta");
const BlogHome = lazyWithRetry(() => import("./pages/blog/BlogHome"), "BlogHome");
const BlogHub = lazyWithRetry(() => import("./pages/blog/BlogHub"), "BlogHub");
const PublicationHome = lazyWithRetry(() => import("./pages/blog/PublicationHome"), "PublicationHome");
const BlogArticle = lazyWithRetry(() => import("./pages/blog/BlogArticle"), "BlogArticle");
const AuthorPage = lazyWithRetry(() => import("./pages/blog/AuthorPage"), "AuthorPage");
const AdminBlogListPage = lazyWithRetry(() => import("./pages/admin/AdminBlogListPage"), "AdminBlogListPage");
const AdminBlogEditorPage = lazyWithRetry(() => import("./pages/admin/AdminBlogEditorPage"), "AdminBlogEditorPage");


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 2 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const LazyFallback = forwardRef<HTMLDivElement>((_, ref) => (
  <PageContainer ref={ref}>
    <PageSkeleton variant="list" />
  </PageContainer>
));
LazyFallback.displayName = "LazyFallback";

// Pré-carrega as telas principais do app quando o navegador fica ocioso,
// para que trocar de aba no app instalado seja instantâneo.
if (typeof window !== "undefined") {
  const preload = () => {
    [
      () => import("./pages/Dashboard"),
      () => import("./pages/Agenda"),
      () => import("./pages/Agendamentos"),
      () => import("./pages/Patients"),
      () => import("./pages/Financial"),
      () => import("./pages/Academy"),
      () => import("./pages/Profile"),
    ].forEach((load) => load().catch(() => undefined));
  };
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  window.addEventListener("load", () => (ric ? ric(preload) : setTimeout(preload, 1500)), { once: true });
}

const App = () => (
  <GlobalErrorBoundary>
  <HelmetProvider>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <ScrollToTop />
          <TrackingProvider />
          <GlobalDemoMigration />
          <GuestDataSyncRedirector />
          <DiagnosticAccountSync />
          <GlobalStatusBanner />
          {/* FreemiumDebugPanelGate removed — debug widget no longer rendered globally */}
          <Suspense fallback={<LazyFallback />}>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<RedirectIfAuthed><Pro /></RedirectIfAuthed>} />
              {/* Brand hub + alias for current SaaS landing (Index) */}
              <Route path="/hub" element={<Navigate to="/" replace />} />
              <Route path="/pro" element={<Pro />} />
              <Route path="/academy" element={<Academy />} />
              <Route path="/academy/obrigado" element={<AcademyObrigado />} />
              <Route path="/academy/jogo" element={<AcademyGame />} />
              <Route path="/certificado/:codigo" element={<AcademyCertificate />} />
              <Route path="/academy/:slug" element={<AcademyProduct />} />
              <Route path="/quick-card" element={<QuickCard />} />
              <Route path="/instalar" element={<Install />} />
              <Route path="/offline" element={<Offline />} />
              <Route path="/pro/obrigado" element={<ProObrigado />} />
              <Route path="/pro/onboarding" element={<ProRoute><ProOnboarding /></ProRoute>} />
              <Route path="/pro/bem-vindo" element={<ProRoute><ProOnboarding /></ProRoute>} />
              <Route path="/pro/painel" element={<ProRoute><ProDashboard /></ProRoute>} />

              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<RedirectIfAuthed><Login /></RedirectIfAuthed>} />
              <Route path="/register" element={<RedirectIfAuthed><Register /></RedirectIfAuthed>} />
              <Route path="/cadastro" element={<RedirectIfAuthed><Register /></RedirectIfAuthed>} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              {/* /para-profissionais e /index → redirect 301-like para a raiz unificada */}
              <Route path="/para-profissionais" element={<Navigate to="/" replace />} />
              <Route path="/index" element={<Navigate to="/" replace />} />
              {/* Public booking link (replaces old public profile /p/:slug and /profissionais directory) */}
              <Route path="/agendar/:token" element={<BookingPublic />} />
              <Route path="/p/:slug" element={<SlugRedirect to={(s) => `/agendar/${s}`} />} />
              <Route path="/profissionais" element={<Navigate to="/" replace />} />
              <Route path="/diagnostico" element={<FinanceiroPublico />} />
              <Route path="/app/diagnostico" element={<DiagnosticResult />} />
              <Route path="/diagnostico/resultado" element={<DiagnosticResult />} />
              <Route path="/parcerias" element={<Parcerias />} />
              <Route path="/planos" element={<Pricing />} />
              <Route path="/precos" element={<Pricing />} />
              <Route path="/experimente" element={<Navigate to="/login" replace />} />
              <Route path="/guest" element={<Navigate to="/login" replace />} />
              <Route path="/dashboard/editar-perfil" element={<ProfessionalRoute><EditProfile /></ProfessionalRoute>} />
              <Route path="/dashboard/meu-painel" element={<ProfessionalRoute><MeuPainel /></ProfessionalRoute>} />
              <Route path="/upgrade" element={<Upgrade />} />
              <Route path="/kite" element={<Navigate to="/" replace />} />
              <Route path="/international" element={<Navigate to="/" replace />} />
              <Route path="/kitecare" element={<Navigate to="/" replace />} />
              <Route path="/kite/confirmed" element={<Navigate to="/" replace />} />
              <Route path="/international/confirmed" element={<Navigate to="/" replace />} />
              <Route path="/kitecare/confirmed" element={<Navigate to="/" replace />} />
              <Route path="/bio" element={<Bio />} />

              {/* ============================================================ */}
              {/* JOURNAL (formerly /blog) — canonical routes                  */}
              {/* ============================================================ */}

              {/* Static legacy SEO articles (PT) — now under /journal */}
              <Route path="/journal/consulta-online-psicologo" element={<BlogConsultaPsicologo />} />
              <Route path="/journal/prontuario-digital-dentista" element={<BlogProntuarioDentista />} />
              <Route path="/journal/teleconsulta-medica" element={<BlogTeleconsultaMedica />} />
              <Route path="/journal/gestao-financeira-profissional-saude" element={<BlogGestaoFinanceira />} />
              <Route path="/journal/prontuario-eletronico" element={<BlogProntuarioEletronico />} />
              <Route path="/journal/organizacao-financeira-mentora" element={<BlogMentoraFinanceira />} />
              <Route path="/journal/nutricionista-online" element={<BlogNutricionistaOnline />} />
              <Route path="/journal/agenda-medica-digital" element={<BlogAgendaMedica />} />
              <Route path="/journal/receituario-digital" element={<BlogReceituarioDigital />} />
              <Route path="/journal/como-abrir-cnpj-medico" element={<BlogCnpjMedico />} />
              <Route path="/journal/preco-minimo-consulta" element={<BlogPrecoMinimoConsulta />} />

              {/* Hub — presents both publications */}
              <Route path="/journal" element={<BlogHub />} />
              <Route path="/pt/journal" element={<BlogHub />} />
              <Route path="/es/journal" element={<BlogHub />} />
              <Route path="/en/journal" element={<BlogHub />} />

              {/* Author page */}
              <Route path="/journal/author/:slug" element={<AuthorPage />} />
              <Route path="/pt/journal/author/:slug" element={<AuthorPage />} />
              <Route path="/es/journal/author/:slug" element={<AuthorPage />} />
              <Route path="/en/journal/author/:slug" element={<AuthorPage />} />

              {/* SalbCare Pro publication */}
              <Route path="/journal/pro" element={<PublicationHome publication="pro" />} />
              <Route path="/pt/journal/pro" element={<PublicationHome publication="pro" />} />
              <Route path="/es/journal/pro" element={<PublicationHome publication="pro" />} />
              <Route path="/en/journal/pro" element={<PublicationHome publication="pro" />} />
              <Route path="/journal/pro/:slug" element={<BlogArticle publicationSlug="pro" />} />
              <Route path="/pt/journal/pro/:slug" element={<BlogArticle publicationSlug="pro" forcedLang="pt" />} />
              <Route path="/es/journal/pro/:slug" element={<BlogArticle publicationSlug="pro" forcedLang="es" />} />
              <Route path="/en/journal/pro/:slug" element={<BlogArticle publicationSlug="pro" forcedLang="en" />} />

              {/* The SalbCare Journal (international) — URL segment "main" */}
              <Route path="/journal/main" element={<PublicationHome publication="journal" />} />
              <Route path="/pt/journal/main" element={<PublicationHome publication="journal" />} />
              <Route path="/es/journal/main" element={<PublicationHome publication="journal" />} />
              <Route path="/en/journal/main" element={<PublicationHome publication="journal" />} />
              <Route path="/journal/main/:slug" element={<BlogArticle publicationSlug="journal" />} />
              <Route path="/pt/journal/main/:slug" element={<BlogArticle publicationSlug="journal" forcedLang="pt" />} />
              <Route path="/es/journal/main/:slug" element={<BlogArticle publicationSlug="journal" forcedLang="es" />} />
              <Route path="/en/journal/main/:slug" element={<BlogArticle publicationSlug="journal" forcedLang="en" />} />

              {/* ============================================================ */}
              {/* 301-style redirects from old /blog/* paths → /journal/*       */}
              {/* ============================================================ */}
              <Route path="/blog" element={<FinancialBlogIndex />} />
              <Route path="/blog/:slug" element={<FinancialBlogArticle />} />
              <Route path="/pt/blog" element={<Navigate to="/pt/journal" replace />} />
              <Route path="/es/blog" element={<Navigate to="/es/journal" replace />} />
              <Route path="/en/blog" element={<Navigate to="/en/journal" replace />} />

              <Route path="/blog/journal" element={<Navigate to="/journal/main" replace />} />
              <Route path="/pt/blog/journal" element={<Navigate to="/pt/journal/main" replace />} />
              <Route path="/es/blog/journal" element={<Navigate to="/es/journal/main" replace />} />
              <Route path="/en/blog/journal" element={<Navigate to="/en/journal/main" replace />} />
              <Route path="/blog/journal/:slug" element={<SlugRedirect to={(s) => `/journal/main/${s}`} />} />
              <Route path="/pt/blog/journal/:slug" element={<SlugRedirect to={(s) => `/pt/journal/main/${s}`} />} />
              <Route path="/es/blog/journal/:slug" element={<SlugRedirect to={(s) => `/es/journal/main/${s}`} />} />
              <Route path="/en/blog/journal/:slug" element={<SlugRedirect to={(s) => `/en/journal/main/${s}`} />} />

              <Route path="/blog/pro" element={<Navigate to="/journal/pro" replace />} />
              <Route path="/pt/blog/pro" element={<Navigate to="/pt/journal/pro" replace />} />
              <Route path="/es/blog/pro" element={<Navigate to="/es/journal/pro" replace />} />
              <Route path="/en/blog/pro" element={<Navigate to="/en/journal/pro" replace />} />
              <Route path="/blog/pro/:slug" element={<SlugRedirect to={(s) => `/journal/pro/${s}`} />} />
              <Route path="/pt/blog/pro/:slug" element={<SlugRedirect to={(s) => `/pt/journal/pro/${s}`} />} />
              <Route path="/es/blog/pro/:slug" element={<SlugRedirect to={(s) => `/es/journal/pro/${s}`} />} />
              <Route path="/en/blog/pro/:slug" element={<SlugRedirect to={(s) => `/en/journal/pro/${s}`} />} />

              <Route path="/blog/author/:slug" element={<SlugRedirect to={(s) => `/journal/author/${s}`} />} />
              <Route path="/pt/blog/author/:slug" element={<SlugRedirect to={(s) => `/pt/journal/author/${s}`} />} />
              <Route path="/es/blog/author/:slug" element={<SlugRedirect to={(s) => `/es/journal/author/${s}`} />} />
              <Route path="/en/blog/author/:slug" element={<SlugRedirect to={(s) => `/en/journal/author/${s}`} />} />

              {/* Legacy static articles — redirect old /blog paths to new /journal paths */}
              <Route path="/blog/consulta-online-psicologo" element={<Navigate to="/journal/consulta-online-psicologo" replace />} />
              <Route path="/blog/prontuario-digital-dentista" element={<Navigate to="/journal/prontuario-digital-dentista" replace />} />
              <Route path="/blog/teleconsulta-medica" element={<Navigate to="/journal/teleconsulta-medica" replace />} />
              <Route path="/blog/gestao-financeira-profissional-saude" element={<Navigate to="/journal/gestao-financeira-profissional-saude" replace />} />
              <Route path="/blog/nutricionista-online" element={<Navigate to="/journal/nutricionista-online" replace />} />
              <Route path="/blog/agenda-medica-digital" element={<Navigate to="/journal/agenda-medica-digital" replace />} />
              <Route path="/blog/receituario-digital" element={<Navigate to="/journal/receituario-digital" replace />} />
              <Route path="/blog/como-abrir-cnpj-medico" element={<Navigate to="/journal/como-abrir-cnpj-medico" replace />} />
              <Route path="/blog/preco-minimo-consulta" element={<Navigate to="/journal/preco-minimo-consulta" replace />} />

              {/* Legacy fallbacks */}
              <Route path="/journal/legacy-home" element={<BlogHome />} />
              <Route path="/journal/index" element={<BlogIndex />} />

              


              

              {/* Public patient routes */}
              <Route path="/consulta-online" element={<Navigate to="/" replace />} />
              <Route path="/consulta-online/:specialty" element={<Navigate to="/" replace />} />
              <Route path="/pronto-atendimento" element={<Navigate to="/" replace />} />
              <Route path="/pronto-atendimento/servico" element={<Navigate to="/" replace />} />
              <Route path="/pronto-atendimento/historico" element={<Navigate to="/" replace />} />

              {/* Professional-only routes */}
              <Route path="/checkout" element={<ProfessionalRoute><Checkout /></ProfessionalRoute>} />
              <Route path="/payment-success" element={<ProfessionalRoute><PaymentSuccess /></ProfessionalRoute>} />
              <Route path="/sucesso" element={<ProfessionalRoute><Sucesso /></ProfessionalRoute>} />
              <Route path="/subscription-success" element={<ProfessionalRoute><SubscriptionSuccess /></ProfessionalRoute>} />
              <Route path="/cancelado" element={<ProfessionalRoute><Cancelado /></ProfessionalRoute>} />
              {/* Guest-friendly: localStorage-backed UI when !user */}
              <Route path="/primeiros-passos" element={<ProfessionalRoute><Welcome /></ProfessionalRoute>} />
              <Route path="/welcome" element={<Navigate to="/primeiros-passos" replace />} />
              <Route path="/dashboard" element={<ProfessionalRoute allowGuest><Dashboard /></ProfessionalRoute>} />
              <Route path="/agenda" element={<Navigate to="/dashboard/agenda" replace />} />
              <Route path="/patients" element={<Navigate to="/dashboard/pacientes" replace />} />
              <Route path="/pacientes" element={<Navigate to="/dashboard/pacientes" replace />} />
              <Route path="/financial" element={<Navigate to="/dashboard/financial" replace />} />
              <Route path="/financeiro" element={<FinanceiroPublico />} />
              <Route path="/dashboard/agendamentos" element={<ProfessionalRoute><Agendamentos /></ProfessionalRoute>} />
              <Route path="/dashboard/agenda" element={<ProfessionalRoute allowGuest><Agenda /></ProfessionalRoute>} />
              <Route path="/dashboard/pacientes" element={<ProfessionalRoute allowGuest><Patients /></ProfessionalRoute>} />
              {/* Guest-paywall rendered inside the page when !user */}
              <Route path="/dashboard/financeiro" element={<ProfessionalRoute allowGuest><DashboardFinanceiro /></ProfessionalRoute>} />
              <Route path="/dashboard/financial" element={<ProfessionalRoute allowGuest><Financial /></ProfessionalRoute>} />
              <Route path="/dashboard/contabilidade" element={<PremiumRoute module="accounting"><Accounting /></PremiumRoute>} />
              <Route path="/dashboard/juridico" element={<PremiumRoute module="legal"><Legal /></PremiumRoute>} />
              <Route path="/dashboard/teleconsulta" element={<ProfessionalRoute allowGuest><DashboardTeleconsulta /></ProfessionalRoute>} />
              <Route path="/dashboard/telehealth" element={<ProfessionalRoute allowGuest><Telehealth /></ProfessionalRoute>} />
              <Route path="/dashboard/mentoria" element={<ProfessionalRoute allowGuest><DashboardMentoria /></ProfessionalRoute>} />
              <Route path="/dashboard/limites" element={<ProfessionalRoute allowGuest><DashboardLimits /></ProfessionalRoute>} />
              <Route path="/sync-guest-data" element={<ProfessionalRoute><SyncGuestData /></ProfessionalRoute>} />
              <Route path="/sync-guest-data/done" element={<ProfessionalRoute><SyncGuestDataDone /></ProfessionalRoute>} />
              <Route path="/profile" element={<ProfessionalRoute allowGuest><Profile /></ProfessionalRoute>} />
              <Route path="/complete-profile" element={<Navigate to="/profile" replace />} />
              
              
              <Route path="/profile/blocks" element={<ProfessionalRoute><ProfileBlocks /></ProfessionalRoute>} />
              <Route path="/perfil/salbscore" element={<ProfessionalRoute><SalbScore /></ProfessionalRoute>} />
              <Route path="/perfil/salbscore/diagnostico" element={<ProfessionalRoute><SalbScoreDiagnostico /></ProfessionalRoute>} />
              <Route path="/perfil/salbscore/selo-exemplo" element={<ProfessionalRoute><SalbScoreSeloPreview /></ProfessionalRoute>} />
              <Route path="/salbscore" element={<Navigate to="/" replace />} />
              <Route path="/verificar" element={<VerifyDocument />} />
              <Route path="/verificar/:hash" element={<VerifyDocument />} />
              <Route path="/verificado/:slug" element={<Navigate to="/" replace />} />
              <Route path="/subscription" element={<ProfessionalRoute><Subscription /></ProfessionalRoute>} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminOverviewPage />} />
              <Route path="/admin/pro-accounts" element={<AdminProAccountsPage />} />
              <Route path="/admin/academy" element={<AdminAcademyPage />} />
              <Route path="/admin/academy-sales" element={<AdminAcademySalesPage />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
              <Route path="/admin/subscriptions" element={<AdminSubscriptionsPage />} />
              <Route path="/admin/operacao" element={<AdminOperationsPage />} />
              <Route path="/admin/ajuda" element={<AdminHelpPage />} />
              <Route path="/admin/finance" element={<AdminFinancePage />} />
              <Route path="/admin/database" element={<AdminDatabasePage />} />
              <Route path="/admin/logs" element={<AdminLogsPage />} />
              <Route path="/admin/settings" element={<AdminSettingsPage />} />
              <Route path="/admin/partners" element={<AdminPartnersPage />} />
              <Route path="/admin/roles" element={<AdminRolesPage />} />
              <Route path="/admin/rls-audit" element={<AdminRlsAuditPage />} />
              <Route path="/admin/lgpd-audit" element={<AdminLgpdAuditPage />} />
              <Route path="/admin/lgpd-requests" element={<AdminLgpdRequestsPage />} />
              <Route path="/admin/qr-generator" element={<AdminQrGeneratorPage />} />
              <Route path="/admin/qr-generator/print/:id" element={<AdminQrPrintPage />} />
              <Route path="/admin/kite-bookings" element={<AdminKiteBookingsPage />} />
              <Route path="/admin/kite-bookings/:id" element={<AdminKiteBookingDetailPage />} />
              <Route path="/admin/blog" element={<AdminBlogListPage />} />
              <Route path="/admin/blog/:id" element={<AdminBlogEditorPage />} />
              <Route path="/admin/local-partners" element={<AdminLocalPartnersPage />} />
              <Route path="/partnership" element={<Navigate to="/" replace />} />
              <Route path="/admin-legacy" element={<CeoDashboard />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <BottomNav />
          <CookieConsent />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </HelmetProvider>
  </GlobalErrorBoundary>
);

export default App;
