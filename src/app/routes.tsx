import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/root-layout";
import { Home } from "./pages/home";
import { Platform } from "./pages/platform";
import { HowItWorks } from "./pages/how-it-works";
import { Applications } from "./pages/applications";
import { CaseStudies } from "./pages/case-studies";
import { CaseStudyDetail } from "./pages/case-study-detail";
import { Blog } from "./pages/blog";
import { About } from "./pages/about";
import { Contact } from "./pages/contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "platforma", Component: Platform },
      { path: "jak-dziala", Component: HowItWorks },
      { path: "zastosowania", Component: Applications },
      { path: "case-studies", Component: CaseStudies },
      { path: "case-studies/:slug", Component: CaseStudyDetail },
      { path: "blog", Component: Blog },
      { path: "blog/:slug", Component: CaseStudyDetail },
      { path: "o-firmie", Component: About },
      { path: "kontakt", Component: Contact },
    ],
  },
]);