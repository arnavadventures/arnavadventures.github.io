import  { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

/* Route Pages */
import Loading  from "./pages/Loading";
import  ErrorNotFound  from "./pages/ErrorNotFound";
import { Header } from "./components/Header";
import  CV  from "./pages/CV";
import  Research  from "./pages/Research";
import { Blog } from "./pages/Blog";

/* End Route Pages */
const Home = lazy(() => import("./pages/Home/Home"));
const Photography = lazy(() => import("./pages/Photography"));
// const CogSci = lazy(() => import("./pages/CogSci"));
// const ChartSix = lazy(() => import("./pages/ChartSix"));
const TimeVisBlog = lazy(() => import("./pages/TimeVisBlog"));
const JapanTrip = lazy(() => import("./pages/JapanTrip"));

function App() {
  return (
    <div className="App">
      <Suspense fallback={<Loading />}>
        <BrowserRouter>
          <Toaster />
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/404" element={<ErrorNotFound />} />
            <Route path="/photography" element={<Photography />} />
            <Route path="/cv" element={<CV />} />
            <Route path="/research" element={<Research />} />
            <Route path="/blog" element={<Blog />} />
            {/* <Route path="/cogsci" element={<CogSci />} /> */}
            {/* <Route path="/chartsix" element={<ChartSix />} /> */}
            <Route path="/cogtoolsclippings" element={<TimeVisBlog />} />
            <Route path="/japantrip2025" element={<JapanTrip />} />
            <Route path="/cogtoolsclippings/:timestamp" element={<TimeVisBlog />} />
          </Routes>
        </BrowserRouter>
      </Suspense>
    </div>
  );
}

export default App;
