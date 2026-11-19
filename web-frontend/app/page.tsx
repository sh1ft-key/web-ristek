import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AgendaSection from "@/components/AgendaSection";
import RistekPeduli from "@/components/RistekPeduli";
import PostList from "@/components/PostList";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <AgendaSection />
        <RistekPeduli />
        <PostList />
      </main>
      <Footer />
    </div>
  );
}