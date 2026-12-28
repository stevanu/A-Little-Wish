import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AudioProvider } from "./audio/AudioProvider";
import NavigationProgress from "./components/NavigationProgress";
import MusicPlayer from "./components/MusicPlayer";
import OpeningScene from "./sections/OpeningScene";
import EnvelopeLetter from "./sections/EnvelopeLetter";
import LittleThings from "./sections/LittleThings";
import MemoryGallery from "./sections/MemoryGallery";
import StarMessages from "./sections/StarMessages";
import BirthdayWish from "./sections/BirthdayWish";
import MusicExperience from "./sections/MusicExperience";
import NextChapter from "./sections/NextChapter";
import FinalLetter from "./sections/FinalLetter";

export default function App() {
  const reduce = useReducedMotion();

  useEffect(() => {
    document.documentElement.style.scrollBehavior = reduce ? "auto" : "smooth";
  }, [reduce]);

  return (
    <AudioProvider>
      <div className="grain relative min-h-screen bg-midnight text-ivory antialiased">
        <NavigationProgress />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        >
          <OpeningScene />
          <EnvelopeLetter />
          <LittleThings />
          <MemoryGallery />
          <StarMessages />
          <BirthdayWish />
          <MusicExperience />
          <NextChapter />
          <FinalLetter />
        </motion.main>

        <MusicPlayer />
      </div>
    </AudioProvider>
  );
}
