import HeroSection from "@/components/sections/HeroSection";
import TopBarSection from "@/components/sections/TopBarSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import GalleryCarousel from "@/components/sections/GalleryCarousel";
import CalculatorSection from "@/components/sections/CalculatorSection";
import GallerySection from "@/components/sections/GallerySection";
import AdvantagesSection from "@/components/sections/AdvantagesSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import ArticlesSection from "@/components/sections/ArticlesSection";
import RegionSection from "@/components/sections/RegionSection";
import VideoSection from "@/components/sections/VideoSection";
import ContactsSection from "@/components/sections/ContactsSection";
import ContactFormSection from "@/components/sections/ContactFormSection";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div>
      <Header />
      <div>
        <div className="bg-background"><HeroSection /></div>
        <div className="bg-background"><TopBarSection /></div>
        <div className="bg-dark-surface"><AboutSection /></div>
        <div className="bg-dark-surface"><VideoSection /></div>
        <div className="bg-background"><ProjectsSection /></div>
        <GalleryCarousel />
        <div className="bg-dark-surface"><CalculatorSection /></div>
        <div className="bg-background"><GallerySection /></div>
        <div className="bg-dark-surface"><AdvantagesSection /></div>
        <div className="bg-background"><RegionSection /></div>
        <div className="bg-dark-surface"><ArticlesSection /></div>
        <div className="bg-background"><FAQSection /></div>
        <div className="bg-background"><ReviewsSection /></div>
        <div className="bg-dark-surface"><ContactFormSection /></div>
        <div className="bg-background"><ContactsSection /></div>
      </div>
      <Footer />
    </div>
  );
}
