import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import HomePage from "./pages/Home";
import ResultsPage from "./pages/Results";
import StudentsPage from "./pages/Students";
import AdminChangePasswordPage from "./pages/admin/ChangePassword";
import AdminClassesPage from "./pages/admin/Classes";
import AdminDashboardPage from "./pages/admin/Dashboard";
import AdminLoginPage from "./pages/admin/Login";
import AdminNoticesPage from "./pages/admin/Notices";
import AdminResultsPage from "./pages/admin/Results";
import AdminStudentsPage from "./pages/admin/Students";
import AdminSubjectsPage from "./pages/admin/Subjects";

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster richColors />
    </>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const studentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/students",
  component: StudentsPage,
});

const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/results",
  validateSearch: (search: Record<string, string>) => ({
    rollId: (search.rollId as string) ?? "",
    classId: (search.classId as string) ?? "",
  }),
  component: ResultsPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: Outlet,
});

const adminIndexRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/",
  component: AdminLoginPage,
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/dashboard",
  component: AdminDashboardPage,
});

const adminClassesRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/classes",
  component: AdminClassesPage,
});

const adminSubjectsRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/subjects",
  component: AdminSubjectsPage,
});

const adminStudentsRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/students",
  component: AdminStudentsPage,
});

const adminResultsRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/results",
  component: AdminResultsPage,
});

const adminNoticesRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/notices",
  component: AdminNoticesPage,
});

const adminPasswordRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: "/password",
  component: AdminChangePasswordPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  studentsRoute,
  resultsRoute,
  adminRoute.addChildren([
    adminIndexRoute,
    adminDashboardRoute,
    adminClassesRoute,
    adminSubjectsRoute,
    adminStudentsRoute,
    adminResultsRoute,
    adminNoticesRoute,
    adminPasswordRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
