import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Route, Routes} from 'react-router-dom';
import { QuestionnaireProvider } from './context/QuestionnaireContext'; 
import Onboarding from './pages/Onboarding';
import AuthSelection from './pages/auth/AuthSelection';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Dashboard from './pages/dashboard/Dashboard';
import DebtQuestion from './pages/questionnaire/DebtQuestion';
import SubscriptionQuestion from './pages/questionnaire/SubscriptionQuestion';
import SavingsGoalQuestion from './pages/questionnaire/SavingsGoalQuestion';
import FinanceFeelQuestion from './pages/questionnaire/FinanceFeelQuestion';
import SpendingQuestion from './pages/questionnaire/SpendingQuestion';
import ExpenditureQuestion from './pages/questionnaire/ExpenditureQuestion';
import BudgetAllocation from './pages/questionnaire/BudgetAllocation';
import SummaryPage from './pages/questionnaire/SummaryPage';
import NotificationPage from './pages/notifications/NotificationPage';
import UserAccountPage from './components/features/UserAccountPage';
import SupportPage from "./components/features/Support";
import BudgetPage from "./pages/budget/BudgetPage";

function App() {
  return (
    <BrowserRouter>
      <QuestionnaireProvider>
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/auth-selection" element={<AuthSelection />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/questions/debt" element={<DebtQuestion />} />
          <Route path="/questions/subscriptions" element={<SubscriptionQuestion />} />
          <Route path="/questions/savings-goals" element={<SavingsGoalQuestion />} />
          <Route path="/questions/finance-feel" element={<FinanceFeelQuestion />} />
          <Route path="/questions/spendings" element={<SpendingQuestion />} />
          <Route path="/questions/expenditures" element={<ExpenditureQuestion />} />
          <Route path="/questions/budget-allocations" element={<BudgetAllocation />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/summary" element={<SummaryPage />} />
          <Route path="/notifications" element={<NotificationPage />} />
          <Route path="*" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/account" element={<UserAccountPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/budget" element={<BudgetPage />} />
        </Routes>
      </QuestionnaireProvider>
    </BrowserRouter>
  );
}

export default App;