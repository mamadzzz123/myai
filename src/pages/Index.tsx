import { useState } from "react";
import { Header } from "@/components/Header";
import { HomePage } from "@/components/HomePage";
import { ChatBot } from "@/components/ChatBot";
import { Dashboard } from "@/components/Dashboard";
import { DiseaseDatabase } from "@/components/DiseaseDatabase";

const Index = () => {
  const [activeSection, setActiveSection] = useState("home");

  const renderContent = () => {
    switch (activeSection) {
      case "home":
        return <HomePage onSectionChange={setActiveSection} />;
      case "chat":
        return <ChatBot />;
      case "dashboard":
        return <Dashboard />;
      case "diseases":
        return <DiseaseDatabase />;
      default:
        return <HomePage onSectionChange={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <Header activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="pb-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default Index;
