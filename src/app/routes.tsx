import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import Home from "./pages/Home";
import About from "./pages/About";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import LegalAssistance from "./pages/LegalAssistance";
import GovernanceFinancialAudits from "./pages/GovernanceFinancialAudits";
import PolicyAdvocacy from "./pages/PolicyAdvocacy";
import CapacityBuilding from "./pages/CapacityBuilding";
import DisputeResolution from "./pages/DisputeResolution";
import SustainabilityCommunity from "./pages/SustainabilityCommunity";
import Impact from "./pages/Impact";

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-gray-600 mb-6">The page you're looking for doesn't exist.</p>
      <a href="/" className="px-6 py-2.5 rounded-md font-semibold text-white text-sm" style={{ background: "#E6A020" }}>
        Go Home
      </a>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "team", Component: Team },
      { path: "contact", Component: Contact },
      { path: "services/legal-assistance", Component: LegalAssistance },
      { path: "services/governance-financial-audits", Component: GovernanceFinancialAudits },
      { path: "services/policy-advocacy", Component: PolicyAdvocacy },
      { path: "services/capacity-building", Component: CapacityBuilding },
      { path: "services/dispute-resolution", Component: DisputeResolution },
      { path: "services/sustainability-community", Component: SustainabilityCommunity },
      { path: "impact", Component: Impact },
      { path: "*", Component: NotFound },
    ],
  },
]);
