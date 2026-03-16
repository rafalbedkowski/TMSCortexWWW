import { CaseStudyTemplate } from "../components/case-study-template";
import { Fuel, TrendingDown, Gauge, DollarSign, Clock, AlertTriangle, Zap, Activity } from "lucide-react";

// Example case study data - Fuel optimization in mining
const fuelOptimizationCaseStudy = {
  // Meta
  title: "Optymalizacja zużycia paliwa w flocie 42 maszyn",
  industry: "Górnictwo odkrywkowe",
  location: "Niemcy",
  timeframe: "6 miesięcy",
  date: "Styczeń - Czerwiec 2025",
  
  // Problem
  problemTitle: "Brak widoczności i kontroli nad zużyciem paliwa",
  problemDescription: "Kopalnia odkrywkowa w Niemczech zarządzała flotą 42 ciężkich maszyn bez systemu monitoringu zużycia paliwa w czasie rzeczywistym. Koszty paliwa stanowiły 35% wszystkich kosztów operacyjnych, ale nie istniał sposób na identyfikację nieefektywnych maszyn lub operatorów. Decyzje podejmowano na podstawie miesięcznych raportów, które były zbyt późne, aby pozwolić na szybką reakcję.",
  
  painPoints: [
    {
      title: "Brak danych w czasie rzeczywistym",
      description: "Raporty zużycia paliwa dostępne tylko raz w miesiącu, uniemożliwiające szybką reakcję na problemy.",
      icon: Clock,
    },
    {
      title: "Wysokie koszty operacyjne",
      description: "€487,000 miesięcznie na paliwo dla 42 maszyn, bez widoczności gdzie występują największe straty.",
      icon: DollarSign,
    },
    {
      title: "Nieefektywne trasy i procedury",
      description: "Brak optymalizacji tras i czasu pracy w trybie jałowym, prowadzące do marnotrawstwa paliwa.",
      icon: AlertTriangle,
    },
  ],
  
  // Data Collection
  dataPoints: [
    {
      name: "Poziom paliwa",
      description: "Monitoring pojemności zbiornika i zużycia w czasie rzeczywistym dla każdej maszyny.",
      frequency: "Co 30 sekund",
    },
    {
      name: "Lokalizacja GPS",
      description: "Pozycja, prędkość i trasa każdej maszyny dla optymalizacji tras roboczych.",
      frequency: "Co 10 sekund",
    },
    {
      name: "Parametry silnika",
      description: "Obroty, temperatura, obciążenie i czas pracy w trybie jałowym.",
      frequency: "Co 5 sekund",
    },
    {
      name: "Czas pracy operatora",
      description: "Identyfikacja operatora, zmiany, nawyki jazdy i efektywność paliwowa.",
      frequency: "Ciągły tracking",
    },
  ],
  
  // Analysis - Before/After Data
  beforeData: [
    { name: "Sty", value: 2847 },
    { name: "Lut", value: 2891 },
    { name: "Mar", value: 2823 },
    { name: "Kwi", value: 2965 },
    { name: "Maj", value: 2754 },
    { name: "Cze", value: 2901 },
  ],
  
  afterData: [
    { name: "Lip", value: 2234 },
    { name: "Sie", value: 2012 },
    { name: "Wrz", value: 1897 },
    { name: "Paź", value: 1823 },
    { name: "Lis", value: 1879 },
    { name: "Gru", value: 1856 },
  ],
  
  patterns: [
    {
      title: "Ekstremalne zużycie w trybie jałowym",
      finding: "15 maszyn spędzało średnio 47% czasu pracy w trybie jałowym, marnując 23% całkowitego zużycia paliwa. Większość przypadków występowała podczas oczekiwania na załadunek.",
    },
    {
      title: "Nieoptymalne trasy transportowe",
      finding: "Analiza GPS ujawniła, że 8 maszyn regularnie korzystało z tras o 18% dłuższych niż optymalne, zwiększając zużycie paliwa o około 340 litrów miesięcznie na maszynę.",
    },
    {
      title: "Różnice w stylu jazdy operatorów",
      finding: "Top 10 najbardziej efektywnych operatorów zużywało średnio 22% mniej paliwa niż dolna dziesiątka, przy tej samej pracy. Kluczowe różnice: agresywne przyspieszanie i hamowanie.",
    },
  ],
  
  // Solution
  solutionSteps: [
    {
      phase: "Faza 1",
      title: "Integracja z flotą maszyn",
      description: "Montaż urządzeń pomiarowych poziomu paliwa, GPS i parametrów silnika na wszystkich 42 maszynach. Połączenie z platformą TMS Cortex poprzez gateway LTE.",
      duration: "2 tygodnie",
    },
    {
      phase: "Faza 2",
      title: "Wdrożenie dashboardów",
      description: "Konfiguracja dashboardów czasu rzeczywistego dla kierowników operacyjnych i dyspozytorów. Automatyczne alerty przy przekroczeniu progów zużycia.",
      duration: "1 tydzień",
    },
    {
      phase: "Faza 3",
      title: "Optymalizacja tras",
      description: "Analiza danych GPS i wdrożenie rekomendacji tras. Redukcja czasu w trybie jałowym poprzez optymalizację kolejek i harmonogramów załadunku.",
      duration: "3 tygodnie",
    },
    {
      phase: "Faza 4",
      title: "Szkolenia operatorów",
      description: "Program szkoleń dla operatorów z wykorzystaniem danych o efektywności paliwowej. Comiesięczne rankingi i benchmarking z najlepszymi praktykami.",
      duration: "Ciągły proces",
    },
  ],
  
  // Results
  kpis: [
    {
      label: "Zużycie paliwa na maszynę",
      before: "2,847 L/mies.",
      after: "1,879 L/mies.",
      change: "-34%",
      trend: "down" as const,
      icon: Fuel,
    },
    {
      label: "Koszty paliwa miesięcznie",
      before: "€487,000",
      after: "€322,000",
      change: "-€165k",
      trend: "down" as const,
      icon: DollarSign,
    },
    {
      label: "Czas w trybie jałowym",
      before: "47%",
      after: "18%",
      change: "-62%",
      trend: "down" as const,
      icon: Clock,
    },
    {
      label: "Efektywność operacyjna",
      before: "71%",
      after: "89%",
      change: "+25%",
      trend: "up" as const,
      icon: Gauge,
    },
    {
      label: "Długość tras",
      before: "8.4 km śr.",
      after: "6.9 km śr.",
      change: "-18%",
      trend: "down" as const,
      icon: Activity,
    },
    {
      label: "Emisja CO₂",
      before: "7,580 t/rok",
      after: "5,003 t/rok",
      change: "-34%",
      trend: "down" as const,
      icon: Zap,
    },
  ],
  
  roi: {
    investment: "€89,000",
    savings: "€1.98M",
    payback: "< 3 mies.",
  },
  
  testimonial: {
    quote: "W ciągu trzech miesięcy system się zwrócił. Dziś nie wyobrażam sobie zarządzania flotą bez widoczności w czasie rzeczywistym. Cortex nie tylko zredukował koszty — zmienił sposób, w jaki myślimy o efektywności operacyjnej.",
    author: "Klaus Bergmann",
    role: "Dyrektor Operacyjny, Deutsche Bergbau GmbH",
  },
};

export function CaseStudyDetail() {
  return (
    <div className="pt-20 min-h-screen">
      <CaseStudyTemplate data={fuelOptimizationCaseStudy} />
    </div>
  );
}
