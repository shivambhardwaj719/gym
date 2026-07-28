import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import MarqueeTicker from "@/components/sections/MarqueeTicker";
import AboutSection from "@/components/sections/AboutSection";
import MuscleExplorerSection from "@/components/sections/MuscleExplorerSection";
import ProgramsSection from "@/components/sections/ProgramsSection";
import EquipmentSection from "@/components/sections/EquipmentSection";
import ExerciseLibrarySection from "@/components/sections/ExerciseLibrarySection";
import VirtualTourSection from "@/components/sections/VirtualTourSection";
import TrainersSection from "@/components/sections/TrainersSection";
import TransformationsSection from "@/components/sections/TransformationsSection";
import CalculatorsSection from "@/components/sections/CalculatorsSection";
import ScheduleSection from "@/components/sections/ScheduleSection";
import MembershipSection from "@/components/sections/MembershipSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <MarqueeTicker />
      <AboutSection />
      <MuscleExplorerSection />
      <ProgramsSection />
      <EquipmentSection />
      <ExerciseLibrarySection />
      <VirtualTourSection />
      <TrainersSection />
      <TransformationsSection />
      <CalculatorsSection />
      <ScheduleSection />
      <MembershipSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
