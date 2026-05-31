import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import ForgotPassword from "./pages/ForgotPassword";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import Conversations from "./pages/Conversations";
import Profile from "./pages/Profile";
import DeliverySetup from "./pages/DeliverySetup";
import LinkAccount from "./pages/LinkAccount";
import Subscriptions from "./pages/Subscriptions";
import Checkout from "./pages/Checkout";
import ManualPayment from "./pages/ManualPayment";
import SatimPayment from "./pages/SatimPayment";
import SettingsDashboard from "./pages/SettingsDashboard";
import SocialMediaIntegration from "./pages/SocialMediaIntegration";
import MerchantSettings from "./pages/MerchantSettings";
import PaymentSettings from "./pages/PaymentSettings";
import DeliverySettings from "./pages/DeliverySettings";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/auth"} component={Auth} />
      <Route path={"/forgot-password"} component={ForgotPassword} />
      <Route path={"/onboarding"} component={Onboarding} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/orders"} component={Orders} />
      <Route path={"/products"} component={Products} />
      <Route path={"/conversations"} component={Conversations} />
      <Route path={"/profile"} component={Profile} />
      <Route path={"/delivery-setup"} component={DeliverySetup} />
      <Route path={"/link-account"} component={LinkAccount} />
      <Route path={"/subscriptions"} component={Subscriptions} />
      <Route path={"/checkout"} component={Checkout} />
      <Route path={"/manual-payment"} component={ManualPayment} />
      <Route path={"/satim-payment"} component={SatimPayment} />
      <Route path={"/settings"} component={SettingsDashboard} />
      <Route path={"/social-media"} component={SocialMediaIntegration} />
      <Route path={"/merchant-settings"} component={MerchantSettings} />
      <Route path={"/payments"} component={PaymentSettings} />
      <Route path={"/delivery"} component={DeliverySettings} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
