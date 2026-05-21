"use client";

import { useState } from "react";
import Link from "next/link";
import { AiFillHome } from "react-icons/ai";
import { BsController } from "react-icons/bs";
import { FaFolderOpen, FaEnvelope, FaUser, FaLightbulb, FaReact, FaNodeJs, FaDocker, FaFigma, FaGitAlt, FaHtml5, FaPython } from "react-icons/fa";
import { SiTypescript, SiJavascript, SiNextdotjs, SiTailwindcss, SiThreedotjs, SiExpress, SiMongodb, SiPostgresql, SiFirebase } from "react-icons/si";
import styles from "./page.module.css";

const SKILL_CATEGORIES = ["LANGUAGES", "FRONTEND", "BACKEND", "TOOLS", "DATABASES"];

const SKILL_DATA = {
  LANGUAGES: [
    { name: "JavaScript", level: "85", title: "CORE LANGUAGE", color: "#F7DF1E", icon: SiJavascript },
    { name: "TypeScript", level: "80", title: "TYPED EVOLUTION", color: "#3178C6", icon: SiTypescript },
    { name: "Python", level: "75", title: "SCRIPTING", color: "#3776AB", icon: FaPython },
    { name: "HTML/CSS", level: "90", title: "WEB FOUNDATION", color: "#E34F26", icon: FaHtml5 },
  ],
  FRONTEND: [
    { name: "React", level: "88", title: "UI LIBRARY", color: "#61DAFB", icon: FaReact },
    { name: "Next.js", level: "85", title: "REACT FRAMEWORK", color: "#ffffff", icon: SiNextdotjs },
    { name: "Tailwind", level: "90", title: "CSS FRAMEWORK", color: "#06B6D4", icon: SiTailwindcss },
    { name: "Three.js", level: "60", title: "3D RENDERING", color: "#ffffff", icon: SiThreedotjs },
    { name: "HTML", level: "95", title: "MARKUP", color: "#E34F26", icon: FaHtml5 },
  ],
  BACKEND: [
    { name: "Node.js", level: "80", title: "RUNTIME", color: "#339933", icon: FaNodeJs },
    { name: "Express", level: "75", title: "SERVER FRAMEWORK", color: "#ffffff", icon: SiExpress },
    { name: "MongoDB", level: "70", title: "NOSQL DB", color: "#47A248", icon: SiMongodb },
  ],
  TOOLS: [
    { name: "Git", level: "85", title: "VERSION CONTROL", color: "#F05032", icon: FaGitAlt },
    { name: "Docker", level: "60", title: "CONTAINERIZATION", color: "#2496ED", icon: FaDocker },
    { name: "Figma", level: "70", title: "DESIGN TOOL", color: "#F24E1E", icon: FaFigma },
  ],
  DATABASES: [
    { name: "PostgreSQL", level: "70", title: "RELATIONAL DB", color: "#4169E1", icon: SiPostgresql },
    { name: "Firebase", level: "80", title: "BAAS", color: "#FFCA28", icon: SiFirebase },
  ],
};

const getDistributedSkills = (skillsArray) => {
  const slots = [null, null, null, null, null];
  const len = Math.min(skillsArray.length, 5);
  
  if (len === 1) { 
    slots[2] = skillsArray[0]; 
  } else if (len === 2) { 
    slots[2] = skillsArray[0]; slots[3] = skillsArray[1]; 
  } else if (len === 3) { 
    slots[1] = skillsArray[0]; slots[2] = skillsArray[1]; slots[3] = skillsArray[2]; 
  } else if (len === 4) { 
    slots[1] = skillsArray[0]; slots[2] = skillsArray[1]; slots[3] = skillsArray[2]; slots[4] = skillsArray[3]; 
  } else if (len === 5) { 
    slots[0] = skillsArray[0]; slots[1] = skillsArray[1]; slots[2] = skillsArray[2]; slots[3] = skillsArray[3]; slots[4] = skillsArray[4]; 
  }
  
  return slots;
};

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState("FRONTEND");

  const currentSkills = SKILL_DATA[activeCategory] || [];
  
  // Hardcoded rank list inside component for simplicity
  const RANKS = [
    "Ascendant_1_Rank.png", "Ascendant_2_Rank.png", "Ascendant_3_Rank.png",
    "Bronze_1_Rank.png", "Bronze_2_Rank.png", "Bronze_3_Rank.png",
    "Diamond_1_Rank.png", "Diamond_2_Rank.png", "Diamond_3_Rank.png",
    "Gold_1_Rank.png", "Gold_2_Rank.png", "Gold_3_Rank.png",
    "Immortal_1_Rank.png", "Immortal_2_Rank.png", "Immortal_3_Rank.png",
    "Iron_1_Rank.png", "Iron_2_Rank.png", "Iron_3_Rank.png",
    "Platinum_1_Rank.png", "Platinum_2_Rank.png", "Platinum_3_Rank.png",
    "Radiant_Rank.png",
    "Silver_1_Rank.png", "Silver_2_Rank.png", "Silver_3_Rank.png"
  ];

  // Attach a static seeded random image to every skill so it functions exactly 
  // like the React/HTML cards but for all data.
  const imagedSkills = currentSkills.map((skill, index) => {
    const rankSeed = skill.name.charCodeAt(0) + index * 3;
    const assignedRank = RANKS[rankSeed % RANKS.length];
    return {
      ...skill,
      image: `https://picsum.photos/seed/${skill.name}/300/600`, // random seeded fallback if local unavailable
      rankImage: `/valorant_ranks/${assignedRank}`
    };
  });

  // Distribute the list into the centered 5-slot grid
  const distributedSlots = getDistributedSkills(imagedSkills);

  return (
    <div className={styles.skillsPage}>
      {/* TOP LEFT BACK BUTTON */}
      <Link href="/" className={styles.topLeftBack}>
        <img src="/back.png" alt="Back" className={styles.backImage} />
        <span className={styles.backTextWrap}>
          <span className={styles.backWord}>BACK</span> 
          <span className={styles.backHighlight}>//</span> 
          <span className={styles.skillsWord}>SKILLS</span>
        </span>
      </Link>

      {/* 50% WIDTH CENTER NAV DIV */}
      <div className={styles.centerNavDiv}>
        {/* Left 3 Icons */}
        <div className={styles.iconGroup}>
          <AiFillHome className={styles.centerNavIcon} />
          <FaFolderOpen className={styles.centerNavIcon} />
          <FaLightbulb className={styles.centerNavIcon} />
        </div>
        
        {/* PLAY Button */}
        <div className={styles.centerPlayWrapper}>
          <button className={styles.centerPlayBtn}>PLAY</button>
        </div>

        {/* Right 3 Icons */}
        <div className={styles.iconGroup}>
          <BsController className={styles.centerNavIcon} />
          <FaUser className={styles.centerNavIcon} />
          <FaEnvelope className={styles.centerNavIcon} />
        </div>
      </div>

      {/* TOP CATEGORY NAV */}
      <div className={styles.categoryNav}>
        {SKILL_CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`${styles.categoryBtn} ${activeCategory === cat ? styles.activeCat : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* CENTER SKILLS CARDS */}
      <div className={styles.cardsContainer}>
        {distributedSlots.map((skill, idx) => {
          let yOffset = 0;
          if (idx === 0 || idx === 4) yOffset = 10;
          else if (idx === 1 || idx === 3) yOffset = 0;
          else if (idx === 2) yOffset = -10;

          return (
          <div 
            key={idx} 
            className={`${styles.playerCard} ${skill ? styles.filled : styles.empty}`}
            style={{ '--y-offset': `${yOffset}px` }}
          >
            {skill ? (
              <>
                {/* Cover image filling the card */}
                {skill.image && (
                  <img src={skill.image} alt={skill.name} className={styles.cardCharacter} />
                )}

                {/* Frame on top */}
                <img src="/frame.png" alt="frame" className={styles.cardFrame} />

                {/* Random Rank Image at bottom diamond */}
                {skill.rankImage && (
                  <img src={skill.rankImage} alt="Rank" className={styles.cardRankImage} />
                )}

                {/* Level Text */}
                <div className={styles.cardLevelText}>
                  {skill.level}
                </div>
                
                {/* Skill Name on the yellow bar */}
                <div className={styles.cardNameBar}>
                  {skill.name}
                </div>
              </>
            ) : (
              <span className={styles.emptyPlus}>+</span>
            )}
          </div>
          );
        })}
      </div>

      {/* BOTTOM ACTION BUTTONS */}
      <div className={styles.bottomActionArea}>
        {/* LEFT COMPONENT: Practice */}
        <Link href="/play" className={styles.practiceBtn}>
          <span>PRACTICE</span>
          <img src="/crosshair.png" alt="practice" className={styles.practiceIcon} />
        </Link>
        
        {/* CENTER COMPONENT: Projects (Start button styled) */}
        <Link href="/projects" className={styles.valoButtonWrapper}>
          <p className={styles.valoBtnP}>
            <span className={styles.valoBtnBg}></span>
            <span className={styles.valoBtnBase}></span>
            <span className={styles.valoBtnText}>PROJECTS</span>
          </p>
        </Link>
        
        {/* RIGHT COMPONENT: Download CV (Leave party styled) */}
        <button 
          className={styles.leavePartyBtn} 
          onClick={() => alert('Download CV functionality coming soon!')}
        >
          DOWNLOAD CV
        </button>
      </div>
    </div>
  );
}
