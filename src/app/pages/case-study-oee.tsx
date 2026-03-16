import { CaseStudyTemplate } from "../components/case-study-template";
import { Gauge, TrendingUp, Clock, DollarSign, AlertTriangle, Activity, Zap, BarChart3 } from "lucide-react";

// OEE improvement case study
const oeeImprovementCaseStudy = {
  // Meta
  title: "Wzrost OEE z 67% do 86% w 4 miesiące",
  industry: "Zakład produkcyjny",
  location: "Polska",
  timeframe: "4 miesiące",
  date: "Luty - Maj 2025",
  
  // Problem
  problemTitle: "Niska efektywność i brak danych o przyczynach przestojów",
  problemDescription: "Polski zakład produkcyjny componentów automotive osiągał OEE na poziomie 67%, znacznie poniżej światowych standardów (85%+). Częste nieplanowane przestoje, wolne przezbrojenia i straty jakościowe wpływały na wyniki, ale brak było precyzyjnych danych o źródłach problemów. Decyzje opierały się na intuicji, nie na faktach.",
  
  painPoints: [
    {
      title: "OEE poniżej 70%",
      description: "Dostępność 78%, Wydajność 82%, Jakość 95% - wszystkie wskaźniki poniżej potencjału przy braku widoczności przyczyn.",
      icon: Gauge,
    },
    {
      title: "Częste nieplanowane przestoje",
      description: "Średnio 23 przestoje tygodniowo o łącznym czasie 18.5 godzin, bez systematycznej analizy przyczyn źródłowych.",
      icon: AlertTriangle,
    },
    {
      title: "Długie przezbrojenia",
      description: "Średni czas przezbrojenia 47 minut vs 25 minut benchmark branżowy, brak standardów i procedur.",
      icon: Clock,
    },
  ],
  
  // Data Collection
  dataPoints: [
    {
      name: "Status maszyn",
      description: "Tracking stanów: praca, przestój, przezbrojenie, konserwacja z precyzją do sekundy.",
      frequency: "Real-time",
    },
    {
      name: "Liczniki produkcji",
      description: "Automatyczne zliczanie wyprodukowanych jednostek i reject rate z czujników jakości.",
      frequency: "Co sztuka",
    },
    {
      name: "Kody przestojów",
      description: "Kategoryzacja przestojów przez operatorów z touchscreen paneli (awaria, brak materiału, jakość, itp.).",
      frequency: "Przy każdym zdarzeniu",
    },
    {
      name: "Parametry procesu",
      description: "Temperatura, ciśnienie, prędkość - kluczowe parametry wpływające na jakość i wydajność.",
      frequency: "Co 1 sekunda",
    },
  ],
  
  // Analysis - Before/After Data (Monthly OEE)
  beforeData: [
    { name: "Paź", value: 64 },
    { name: "Lis", value: 67 },
    { name: "Gru", value: 65 },
    { name: "Sty", value: 68 },
    { name: "Lut", value: 67 },
    { name: "Mar", value: 66 },
  ],
  
  afterData: [
    { name: "Kwi", value: 72 },
    { name: "Maj", value: 78 },
    { name: "Cze", value: 83 },
    { name: "Lip", value: 85 },
    { name: "Sie", value: 86 },
    { name: "Wrz", value: 87 },
  ],
  
  patterns: [
    {
      title: "Top 3 przyczyny przestojów stanowiły 71% strat",
      finding: "Awarie pneumatyki (28%), brak materiału w buforze (24%), problemy z czujnikami jakości (19%). Skupienie na tych trzech obszarach dało największy efekt.",
    },
    {
      title: "Przezbrojenia trwały 2x dłużej niż powinny",
      finding: "Średni czas 47 min vs 25 min benchmark. Główne straty: szukanie narzędzi (12 min), trial & error przy ustawieniach (18 min). Brak standardowych procedur.",
    },
    {
      title: "Wieczorna zmiana miała 23% niższe OEE",
      finding: "OEE zmiana dzienna: 73%, wieczorna: 56%. Przyczyna: brak doświadczonych operatorów i słabsze wsparcie techniczne po godzinach.",
    },
  ],
  
  // Solution
  solutionSteps: [
    {
      phase: "Faza 1",
      title: "Deployment systemu monitoringu",
      description: "Instalacja czujników PLC, touchscreen paneli do rejestracji przestojów, integracja z systemem MES poprzez TMS Cortex. Live dashboardy OEE na produkcji.",
      duration: "2 tygodnie",
    },
    {
      phase: "Faza 2",
      title: "Analiza wąskich gardeł",
      description: "4-tygodniowa analiza danych z pełną kategoryzacją przestojów. Identyfikacja top przyczyn strat i budowa Pareto chart dla priorytetyzacji działań.",
      duration: "4 tygodnie",
    },
    {
      phase: "Faza 3",
      title: "Quick wins - utrzymanie ruchu",
      description: "Preventive maintenance plan dla pneumatyki, wymiana czujników jakości, buffer management dla materiałów. Zespoły TPM dla najkrytyczniejszych maszyn.",
      duration: "3 tygodnie",
    },
    {
      phase: "Faza 4",
      title: "Standardyzacja przezbrojeń",
      description: "SMED workshops, tool shadow boards, laminated setup guides przy każdej maszynie. Video training dla operatorów. Cel: 50% redukcja czasu przezbrojenia.",
      duration: "5 tygodni",
    },
  ],
  
  // Results
  kpis: [
    {
      label: "Overall Equipment Effectiveness",
      before: "67%",
      after: "86%",
      change: "+28%",
      trend: "up" as const,
      icon: Gauge,
    },
    {
      label: "Dostępność (Availability)",
      before: "78%",
      after: "93%",
      change: "+19%",
      trend: "up" as const,
      icon: Activity,
    },
    {
      label: "Wydajność (Performance)",
      before: "82%",
      after: "91%",
      change: "+11%",
      trend: "up" as const,
      icon: TrendingUp,
    },
    {
      label: "Jakość (Quality)",
      before: "95%",
      after: "98.7%",
      change: "+3.9%",
      trend: "up" as const,
      icon: BarChart3,
    },
    {
      label: "Średni czas przezbrojenia",
      before: "47 min",
      after: "26 min",
      change: "-45%",
      trend: "down" as const,
      icon: Clock,
    },
    {
      label: "Wzrost produkcji",
      before: "1,247 szt/h",
      after: "1,602 szt/h",
      change: "+28%",
      trend: "up" as const,
      icon: Zap,
    },
  ],
  
  roi: {
    investment: "€67,000",
    savings: "€890k",
    payback: "< 4 mies.",
  },
  
  testimonial: {
    quote: "Największa zmiana to przejście od zgadywania do wiedzenia. Dziś widzimy w czasie rzeczywistym co dzieje się na linii, gdzie tracimy czas i dlaczego. To kompletnie zmieniło sposób zarządzania produkcją. OEE 86% to nie koniec — widzimy jeszcze potencjał do 90%+.",
    author: "Piotr Kowalski",
    role: "Kierownik Produkcji, AutoParts Manufacturing Polska",
  },
};

export function CaseStudyOEE() {
  return (
    <div className="pt-20 min-h-screen">
      <CaseStudyTemplate data={oeeImprovementCaseStudy} />
    </div>
  );
}
