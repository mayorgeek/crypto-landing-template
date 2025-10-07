import React from "react";
import Header from "./components/Header";
import TokenLanding from "./components/TokenLanding";
import Footer from "./components/Footer";

const App: React.FC = () => (
  <div className="flex flex-col min-h-screen bg-black">
    <Header />
    <main className="flex-1">
      <TokenLanding />
    </main>
    <Footer />
  </div>
);

export default App;
