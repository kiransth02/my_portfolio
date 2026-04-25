// import Nav from "./components/Nav";
// import SectionTitle from "./components/SectionTitle";
// import ProjectCard from "./components/ProjectCard";

// const projects = [
//   {
//     title: "DKT-based AR framework for predictive color learning assessment in children with Autism in Nepal",
//     year: "2025",
//     summary:
//       "Adaptive AR learning platform integrated with Deep Knowledge Tracing (LSTM) to predict mastery level; field-tested with 11 children.",
//     tech: ["AR", "Deep Learning", "LSTM", "DKT", "Python"],
//   },
//   {
//     title: "Inclusive Mixed Reality Math Experience Design Using ML-Based Models",
//     year: "2024–2025",
//     summary:
//       "Mixed Reality educational platform integrating ML(PC-BKT) with AR; gesture recognition using MediaPipe  and adaptive difficulty adjustment for counting.",
//     tech: ["MediaPipe", "Computer Vision", "ML-MODEL"],
//   },
//   {
//     title: "Spam vs Ham Email Classification using Machine Learning",
//     year: "2025",
//     summary:
//       "Text classification with TF‑IDF preprocessing; compared multiple ML models. Best precision 99% (ETC) and highest recall 0.89 (MNB).",
//     tech: ["Python", "scikit-learn", "NLP", "TF-IDF"],
//   },
// ];

// export default function Page() {
//   return (
//     <main id="home">
//       <Nav />

//       {/* HERO */}
//       <section className="section" style={{ paddingTop: 34 }}>
//         <div
//           className="glass"
//           style={{
//             padding: 26,
//             display: "grid",
//             gridTemplateColumns: "1.1fr 0.9fr",
//             gap: 18,
//             alignItems: "center",
//           }}
//         >
//           <div>
//             <div className="badge">AI/ML • Data Science  • AR/MR</div>

//             <h1 className="h2" style={{ marginTop: 14 }}>
//               Kiran <span style={{ color: "var(--accent)" }}>Shrestha</span>
//             </h1>

//             <p className="p" style={{ marginTop: 12 }}>
//               Electronics & Communication Engineering student (Nepal Engineering College, Pokhara University) focused on
//               deep learning-based gesture recognition and immersive AR/MR learning systems.
//             </p>

//             <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
//               <a className="btn btn-accent" href="#projects">View Projects</a>
//               <a className="btn btn-outline" href="/cv.pdf" target="_blank" rel="noreferrer">
//                 Download CV
//               </a>
//             </div>

//             <div style={{ display: "flex", gap: 14, marginTop: 14, fontSize: 13, color: "var(--muted)", flexWrap: "wrap" }}>
//               <a href="mailto:kirans021414@nec.edu.np">kirans021414@nec.edu.np</a>
//               <a href="mailto:kiransth970@gmail.com">kiransth970@gmail.com</a>
//             </div>
//           </div>

//           <div style={{ display: "flex", justifyContent: "center" }}>
//   <div
//     style={{
//       width: 260,
//       height: 260,
//       borderRadius: "50%",
//       overflow: "hidden",
//       border: "2px solid rgba(255,255,255,0.2)",
//     }}
//   >
//     <img
//       src="/avatar.jpeg"
//       alt="Kiran Shrestha"
//       style={{
//         width: "100%",
//         height: "100%",
//         objectFit: "cover",
//       }}
//     />
//   </div>
// </div>
// </div>
// </section>
//       {/* ABOUT */}
//       <section id="about" className="section">
//         <SectionTitle
//           title="About Me"
//           subtitle="Research interests: deep learning-based hand gesture recognition for real-time AR interaction, combining AI, computer vision, and immersive technology with predictive learning performance."
//         />

//         <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 16 }}>
//           <div className="glass" style={{ padding: 20 }}>
//             <p className="p">
//               BE in Electronics and Communication Engineering (2021–03/2026), CGPA 3.75, full-tuition scholarship.
//               Relevant coursework: Machine Learning, AI, DSP, Data Science with Python, Wireless Communication, Embedded Systems.
//             </p>

//             <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 18 }}>
//               <div className="stat"><b>3.75</b><span>CGPA</span></div>
//               <div className="stat"><b>2026</b><span>IEEE ICTP Paper</span></div>
//               <div className="stat"><b>3+</b><span>Key Projects</span></div>
//             </div>

//             <div style={{ marginTop: 16 }}>
//               <a className="btn btn-outline" href="#skills">Learn More</a>
//             </div>
//           </div>

//           <div className="glass" style={{ padding: 20 }}>
//             <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900 }}>Honors & Awards</h3>
//             <ul className="p" style={{ marginTop: 10, paddingLeft: 18 }}>
//               <li>Full‑tuition Scholarship Awardee (2021 – Present)</li>
//               <li>Paper acceptance at IEEE ICTP 2026</li>
//               <li>Best Paper Award (Track 2: AI and Machine Learning, TILED)</li>
//             </ul>
//           </div>
//         </div>
//       </section>

//       {/* SKILLS */}
//       <section id="skills" className="section">
//         <SectionTitle title="Skills" subtitle="Tools and technologies from my coursework and projects." />

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
//           <div className="glass" style={{ padding: 18 }}>
//             <h3 style={{ margin: 0, fontWeight: 900 }}>Programming</h3>
//             <p className="p" style={{ marginTop: 10 }}>Python, C/C++, MATLAB, HTML/CSS</p>
//           </div>

//           <div className="glass" style={{ padding: 18 }}>
//             <h3 style={{ margin: 0, fontWeight: 900 }}>ML/DL Libraries</h3>
//             <p className="p" style={{ marginTop: 10 }}>
//               TensorFlow, Keras, PyTorch, scikit-learn, Pandas, NumPy, OpenCV, MediaPipe
//             </p>
//           </div>

//           <div className="glass" style={{ padding: 18 }}>
//             <h3 style={{ margin: 0, fontWeight: 900 }}>Tools</h3>
//             <p className="p" style={{ marginTop: 10 }}>Google Colab, Unity3D, VS Code</p>
//           </div>

//           <div className="glass" style={{ padding: 18 }}>
//             <h3 style={{ margin: 0, fontWeight: 900 }}>Core Areas</h3>
//             <p className="p" style={{ marginTop: 10 }}>
//               Machine Learning, Deep Learning, AI, Computer Vision, Data Science, AR/MR Development
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* PROJECTS */}
//       <section id="projects" className="section">
//         <SectionTitle title="Projects" subtitle="Selected work from research and coursework." />

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
//           {projects.map((p) => (
//             <ProjectCard key={p.title} {...p} />
//           ))}
//         </div>
//       </section>

//       {/* CONTACT */}
//       <section id="contact" className="section" style={{ paddingBottom: 90 }}>
//         <SectionTitle title="Contact" subtitle="Let’s connect for research, internships, or collaboration." />

//         <div
//           className="glass"
//           style={{
//             padding: 20,
//             display: "flex",
//             justifyContent: "space-between",
//             gap: 14,
//             flexWrap: "wrap",
//           }}
//         >
//           <div>
//             <div style={{ fontWeight: 900 }}>Email</div>
//             <div className="p" style={{ marginTop: 6 }}>
//               <a href="mailto:kirans021414@nec.edu.np">kirans021414@nec.edu.np</a>
//               {" · "}
//               <a href="mailto:kiransth970@gmail.com">kiransth970@gmail.com</a>
//             </div>
//           </div>

//           <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
//             <a className="btn btn-accent" href="mailto:kirans021414@nec.edu.np">Send Email</a>
//             <a className="btn btn-outline" href="/cv.pdf" target="_blank" rel="noreferrer">CV</a>
//           </div>
//         </div>

//         <footer style={{ marginTop: 22, color: "var(--muted)", fontSize: 12 }}>
//           © {new Date().getFullYear()} Kiran Shrestha. Built with Next.js.
//         </footer>
//       </section>
//     </main>
//   );
// }
import Nav from "./components/Nav";
import SectionTitle from "./components/SectionTitle";
import ProjectCard from "./components/ProjectCard";

const projects = [
  {
    title: "DKT-based AR framework for predictive color learning assessment in children with Autism in Nepal",
    year: "2025",
    summary:
      "Adaptive AR learning platform integrated with Deep Knowledge Tracing (LSTM) to predict mastery level; field-tested with 11 children.",
    tech: ["AR", "Deep Learning", "LSTM", "DKT", "Python"],
  },
  {
    title: "Inclusive Mixed Reality Math Experience Design Using ML-Based Models",
    year: "2024–2025",
    summary:
      "Mixed Reality educational platform integrating ML(PC-BKT) with AR; gesture recognition using MediaPipe  and adaptive difficulty adjustment for counting.",
    tech: ["MediaPipe", "Computer Vision", "ML-MODEL"],
  },
  {
    title: "Spam vs Ham Email Classification using Machine Learning",
    year: "2025",
    summary:
      "Text classification with TF-IDF preprocessing; compared multiple ML models. Best precision 99% (ETC) and highest recall 0.89 (MNB).",
    tech: ["Python", "scikit-learn", "NLP", "TF-IDF"],
  },
];

export default function Page() {
  return (
    <main id="home">
      <Nav />

      {/* HERO */}
      <section className="section" style={{ paddingTop: 34 }}>
        <div
          className="glass"
          style={{
            padding: 26,
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 18,
            alignItems: "center",
          }}
        >
          <div>
            <div className="badge">AI/ML • Data Science • AR/MR</div>

            <h1 className="h2" style={{ marginTop: 14 }}>
              Kiran <span style={{ color: "var(--accent)" }}>Shrestha</span>
            </h1>

            <p className="p" style={{ marginTop: 12 }}>
              Electronics & Communication Engineering student (Nepal Engineering College, Pokhara University) focused on
              deep learning-based gesture recognition and immersive AR/MR learning systems.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
              <a className="btn btn-accent" href="#projects">View Projects</a>
              <a className="btn btn-outline" href="/cv.pdf" target="_blank" rel="noreferrer">
                Download CV
              </a>
            </div>

            <div style={{ display: "flex", gap: 14, marginTop: 14, fontSize: 13, color: "var(--muted)", flexWrap: "wrap" }}>
              <a href="mailto:kirans021414@nec.edu.np">kirans021414@nec.edu.np</a>
              <a href="mailto:kiransth970@gmail.com">kiransth970@gmail.com</a>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <div
              style={{
                width: 260,
                height: 260,
                borderRadius: "50%",
                overflow: "hidden",
                border: "2px solid rgba(255,255,255,0.2)",
              }}
            >
              <img
                src="/avatar.jpeg"
                alt="Kiran Shrestha"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <SectionTitle
          title="About Me"
          subtitle="Research interests: deep learning-based hand gesture recognition for real-time AR interaction, combining AI, computer vision, and immersive technology with predictive learning performance."
        />

        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 16 }}>
          <div className="glass" style={{ padding: 20 }}>
            <p className="p">
              BE in Electronics and Communication Engineering (2021–03/2026), CGPA 3.75, full-tuition scholarship.
              Relevant coursework: Machine Learning, AI, DSP, Data Science with Python, Wireless Communication, Embedded Systems.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 18 }}>
              <div className="stat"><b>3.75</b><span>CGPA</span></div>
              <div className="stat"><b>2026</b><span>IEEE ICTP Paper</span></div>
              <div className="stat"><b>3+</b><span>Key Projects</span></div>
            </div>

            <div style={{ marginTop: 16 }}>
              <a className="btn btn-outline" href="#skills">Learn More</a>
            </div>
          </div>

          <div className="glass" style={{ padding: 20 }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900 }}>Honors & Awards</h3>
            <ul className="p" style={{ marginTop: 10, paddingLeft: 18 }}>
              <li>Full-tuition Scholarship Awardee (2021 – Present)</li>
              <li>Paper acceptance at IEEE ICTP 2026</li>
              <li>Best Paper Award (Track 2: AI and Machine Learning, TILED)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <SectionTitle title="Skills" subtitle="Tools and technologies from my coursework and projects." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
          <div className="glass" style={{ padding: 18 }}>
            <h3 style={{ margin: 0, fontWeight: 900 }}>Programming</h3>
            <p className="p" style={{ marginTop: 10 }}>Python, C/C++, MATLAB, HTML/CSS</p>
          </div>

          <div className="glass" style={{ padding: 18 }}>
            <h3 style={{ margin: 0, fontWeight: 900 }}>ML/DL Libraries</h3>
            <p className="p" style={{ marginTop: 10 }}>
              TensorFlow, Keras, PyTorch, scikit-learn, Pandas, NumPy, OpenCV, MediaPipe
            </p>
          </div>

          <div className="glass" style={{ padding: 18 }}>
            <h3 style={{ margin: 0, fontWeight: 900 }}>Tools</h3>
            <p className="p" style={{ marginTop: 10 }}>Google Colab, Unity3D, VS Code</p>
          </div>

          <div className="glass" style={{ padding: 18 }}>
            <h3 style={{ margin: 0, fontWeight: 900 }}>Core Areas</h3>
            <p className="p" style={{ marginTop: 10 }}>
              Machine Learning, Deep Learning, AI, Computer Vision, Data Science, AR/MR Development
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <SectionTitle title="Projects" subtitle="Selected work from research and coursework." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section" style={{ paddingBottom: 90 }}>
        <SectionTitle title="Contact" subtitle="Let’s connect for research, internships, or collaboration." />

        <div
          className="glass"
          style={{
            padding: 20,
            display: "flex",
            justifyContent: "space-between",
            gap: 14,
            flexWrap: "wrap",
          }}
        >
          {/* ✅ UPDATED CONTACT BLOCK */}
          <div>
            <div style={{ fontWeight: 900 }}>Contact</div>

            <div className="p" style={{ marginTop: 6 }}>
              <div>
                📧 <a href="mailto:kirans021414@nec.edu.np">kirans021414@nec.edu.np</a>
              </div>

              <div>
                📧 <a href="mailto:kiransth970@gmail.com">kiransth970@gmail.com</a>
              </div>

              <div>
                📞 <a href="tel:+9779842460032">+977-9842460032</a>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <a className="btn btn-accent" href="mailto:kirans021414@nec.edu.np">Send Email</a>
            <a className="btn btn-outline" href="/cv.pdf" target="_blank" rel="noreferrer">CV</a>
          </div>
        </div>

        <footer style={{ marginTop: 22, color: "var(--muted)", fontSize: 12 }}>
          © {new Date().getFullYear()} Kiran Shrestha. Built with Next.js.
        </footer>
      </section>
    </main>
  );
}