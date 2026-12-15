import React, { useEffect, useState } from "react";
import "./App.css";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import About from "./pages/About";
import Journey from "./pages/Journey";
import Academic from "./pages/Academic";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Vision from "./pages/Vision";
import Contact from "./pages/Contact";
import Certificates from "./pages/Certificates";
import LearnHub from "./pages/LearnHub";

const routes = {
  "/": Home,
  "/about": About,
  "/journey": Journey,
  "/academic": Academic,
  "/skills": Skills,
  "/projects": Projects,
  "/vision": Vision,
  "/contact": Contact,
  "/certificates": Certificates,
  "/learnhub": LearnHub
};

export default function App() {
  const normalize = () => {
    const path = window.location.pathname.replace(/\/+$/, "");
    return path || "/";
  };

  const [path, setPath] = useState(normalize);

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalize());
      window.scrollTo(0, 0);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (to) => {
    if (to === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    window.history.pushState({}, "", to);
    setPath(to);
    window.scrollTo(0, 0);
  };

  const Page = routes[path] || Home;

  return (
    <Layout path={path} navigate={navigate}>
      <Page navigate={navigate} />
    </Layout>
  );
}
