import { useEffect, useState } from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { showSpotify } from "../lib/features.js";

const heroText = "ML Systems";
const heroWords = heroText.split(" ");

const email = "alexjinghuang@gmail.com";
const pygdebiasPaper = "https://doi.org/10.1145/3589335.3651239";

const selectedWork = [
  {
    meta: ["Essay", "Substack", "Oct 28, 2026"],
    title: "Running Atari Breakout on a Network of Billiard Ball Collisions",
    description:
      "How a compiler turns Breakout’s 71-bit game logic into a mirror layout and ball schedule for a billiard-ball cellular automaton, where every collision is timed by the circuit’s geometry.",
    href: "https://alexjhuang.substack.com/p/running-atari-breakout-on-a-network",
    cta: "Read the article",
  },
  {
    meta: ["Paper", "WWW ’24 Companion"],
    title: "PyGDebias",
    description:
      "A Python library that packages graph datasets and fairness-aware graph learning algorithms behind one interface, so debiasing methods can be compared side by side.",
    byline: "Co-authored with Yushun Dong et al.",
    href: pygdebiasPaper,
    cta: "Read the paper",
  },
];
const featuredLinks = new Set(selectedWork.map((item) => item.href));

const experiences = [
  {
    company: "Annapurna Labs",
    title: "ML Compiler Engineer",
    dates: "Aug 2026 — Present",
    src: "/artifacts/annapurna-labs-squarelogo-1582700117666.jpg",
    highlight:
      "Own dependency analysis, memory allocation, and instruction scheduling on AWS Trainium accelerators.",
    bullets: [
      "Drive performance across production LLM kernels through kernel profiling and targeted scheduling heuristics.",
      "Architect core compiler algorithms for allocation and dependency analysis on Trainium accelerators.",
      "Lead correctness work across scheduling and dependency analysis, diagnosing and fixing miscompilations involving multi-core synchronization and memory ordering.",
    ],
  },
  {
    company: "Annapurna Labs",
    title: "ML Compiler Engineer Intern — Neuron Kernel Interface",
    dates: "Oct 2025 — Jan 2026",
    src: "/artifacts/annapurna-labs-squarelogo-1582700117666.jpg",
    highlight:
      "Founding engineer on the compiler backend for the Neuron Kernel Interface (NKI), a domain-specific language for writing kernels on AWS Trainium.",
    bullets: [
      // HFU result kept apart from the kernels bullet: the source doesn't say which kernel it was measured on.
      "Tuned tile sizes and buffering to exceed 85% hardware FLOP utilization (HFU) across 1K–8K shapes.",
      "Designed compiler passes for loop scheduling and allocation in MLIR/NISA dialects.",
      "Optimized MatMul and FlashAttention kernels with DMA prefetching and software pipelining.",
    ],
  },
  {
    company: "Tesla — Inference Hardware",
    title: "Autopilot Engineer Intern",
    dates: "Aug 2025 — Oct 2025",
    src: "/artifacts/tesla-logo-tesla-icon-transparent-png-free-vector.jpg",
    highlight:
      "Evaluated multi-chip interconnect topologies for matrix multiplication and convolution workloads.",
    bullets: [
      "Enabled the AI5 chip for large-scale distributed training and inference.",
      "Prototyped agentic-AI–assisted RTL for interconnect adapters and MAC-side FIFOs.",
    ],
  },
  {
    company: "Amazon Web Services — ML Accelerator",
    title: "Software Development Engineer Intern — ML Systems",
    dates: "May 2025 — Aug 2025",
    src: "/artifacts/awslogo.jpg",
    highlight: "Built a Kubernetes node-targeting algorithm with pre-launch diagnostics.",
    bullets: [
      "Maintained orchestration for 1,200+ training and inference workloads per hour.",
      "Implemented resource sharing and priority queuing to boost utilization above 95%.",
    ],
  },
  {
    company: "Amazon Web Services — Elastic Container Service",
    title: "Software Development Engineer Intern",
    dates: "May 2024 — Aug 2024",
    src: "/artifacts/awslogo.jpg",
    highlight: "Automated AMI release notifications to 150,000+ subscribers.",
    bullets: [
      "Built backend infrastructure for functional testing and resource provisioning.",
      "Integrated a continuous testing suite for ECS agent releases.",
    ],
  },
  {
    company: "University of Virginia",
    title: "Undergraduate Machine Learning Researcher",
    dates: "Sep 2022 — Jul 2023",
    src: "/artifacts/UVA-Logo.svg",
    highlight:
      "Co-authored PyGDebias, a Python library for debiasing in graph learning (WWW ’24 Companion).",
    bullets: [
      "Ran hyperparameter tuning via grid and random search.",
      "Built metrics for 6+ graph neural networks and analyzed large datasets.",
    ],
    link: { href: pygdebiasPaper, label: "Read the PyGDebias paper" },
  },
];

const educationItems = [
  {
    school: "University of Virginia",
    title: "B.S. Computer Science & Mathematics",
    dates: "Aug 2022 — May 2026",
    src: "/artifacts/UVA-Logo.svg",
    csCourses: [
      { name: "Learning in Robotics", code: "CS 6501" },
      { name: "Compilers", code: "CS 4620" },
      { name: "Computer Vision", code: "CS 4501" },
      { name: "Reinforcement Learning", code: "CS 4501" },
      { name: "Natural Language Processing", code: "CS 4501" },
      { name: "Computer Networks", code: "CS 4457" },
      { name: "Advanced Computer Architecture", code: "CS 4330" },
      { name: "Introduction to Cybersecurity", code: "CS 3710" },
      { name: "Software Development Essentials", code: "CS 3140" },
      { name: "Computer Systems and Organization 2", code: "CS 3130" },
      { name: "Discrete Math and Theory 2", code: "CS 3120" },
      { name: "Data Structures and Algorithms 2", code: "CS 3100" },
      { name: "Computer Systems and Organization 1", code: "CS 2130" },
      { name: "Discrete Math and Theory 1", code: "CS 2120" },
      { name: "Introduction to Programming", code: "CS 1110" },
    ],
    mathCourses: [
      { name: "Advanced Linear Algebra", code: "MATH 4651" },
      { name: "Calculus on Manifolds", code: "MATH 4330" },
      { name: "Survey of Algebra", code: "MATH 3354" },
      { name: "Elementary Linear Algebra", code: "MATH 3351" },
      { name: "Complex Variables", code: "MATH 3340" },
      { name: "Basic Real Analysis", code: "MATH 3310" },
      { name: "Ordinary Differential Equations", code: "MATH 3250" },
      { name: "Introduction to Probability", code: "MATH 3100" },
      { name: "Calculus III", code: "MATH 2310" },
      { name: "Calculus II", code: "MATH 1320" },
      { name: "Calculus I", code: "MATH 1310" },
    ],
  },
  {
    school: "Thomas Jefferson High School for Science and Technology",
    title: "STEM Focus",
    dates: "Aug 2018 — May 2022",
    src: "/artifacts/TJlogo.jpg",
  },
];

const hobbies = ["Climbing", "Basketball", "Tennis", "Reading", "Traveling", "Food"];

const contactLinks = [
  { label: "GitHub", href: "https://github.com/alexjhuang" },
  { label: "LinkedIn", href: "https://linkedin.com/in/alexjhuang" },
  { label: "Substack", href: "https://substack.com/@alexjhuang" },
];

const defaultSpotifyWave = [
  { label: "Mon", energy: 0 },
  { label: "Tue", energy: 0 },
  { label: "Wed", energy: 0 },
  { label: "Thu", energy: 0 },
  { label: "Fri", energy: 0 },
  { label: "Sat", energy: 0 },
  { label: "Sun", energy: 0 },
];

const defaultSpotifyData = {
  updatedAt: "",
  listeningTodayMinutes: 0,
  weeklyEnergy: defaultSpotifyWave,
  topTracks: [],
  topArtists: [],
  currentlyPlaying: null,
};

function formatMinutes(minutes) {
  const safeMinutes = Math.max(0, Number(minutes || 0));
  const hours = Math.floor(safeMinutes / 60);
  const mins = safeMinutes % 60;
  if (hours === 0) return `${mins}m`;
  return `${hours}h ${String(mins).padStart(2, "0")}m`;
}

function getTodayLabel() {
  const labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return labels[new Date().getDay()];
}

function Chevron() {
  return (
    <svg
      className="entry-chevron-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Role({ role, index }) {
  const [open, setOpen] = useState(index === 0);
  const detailsId = `role-${index}-details`;

  return (
    <li className={`entry${open ? " is-open" : ""}`}>
      <h3>
        <button
          type="button"
          className="entry-head role-toggle"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen(!open)}
        >
          <img className="entry-logo" src={role.src} alt="" />
          <span className="entry-name">
            <span className="entry-title">{role.title}</span>
            <span className="sr-only">, </span>
            <span className="entry-sub">{role.company}</span>
            <span className="sr-only">, </span>
          </span>
          <span className="entry-dates">{role.dates}</span>
          <span className="entry-chevron">
            <Chevron />
          </span>
        </button>
      </h3>
      <div className="entry-body">
        <p className="role-highlight">{role.highlight}</p>
        <div className="role-details" id={detailsId} hidden={!open}>
          <ul>
            {role.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          {role.link && (
            <a className="text-link mt-4" href={role.link.href}>
              {role.link.label}
              <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

function CourseList({ heading, courses }) {
  return (
    <div>
      <p className="edu-heading">{heading}</p>
      <ul>
        {courses.map((course) => (
          <li key={`${course.name}-${course.code}`}>
            <span className="edu-course-name">{course.name}</span>
            <span className="edu-course-code">{course.code}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Home() {
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const [spotifyActive, setSpotifyActive] = useState(true);
  const [posts, setPosts] = useState([]);
  const [spotifyData, setSpotifyData] = useState(defaultSpotifyData);

  useEffect(() => {
    let frame = 0;
    const handleMove = (event) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth) * 100;
        const y = (event.clientY / window.innerHeight) * 100;
        setGlow({ x, y });
        frame = 0;
      });
    };

    window.addEventListener("pointermove", handleMove);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    // Committed snapshot first, then live list from the worker (see cloudflare/worker.js).
    fetch("/substack.json")
      .then((response) => response.json())
      .then(setPosts)
      .catch(() => {});
    fetch("https://floral-water-0f68.alexjinghuang.workers.dev/api/substack")
      .then((response) => (response.ok ? response.json() : []))
      .then((live) => live.length && setPosts(live))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!showSpotify) return;
    fetch("/spotify-stats.json")
      .then((response) => response.json())
      .then((data) => setSpotifyData({ ...defaultSpotifyData, ...data }))
      .catch(() => setSpotifyData(defaultSpotifyData));
  }, []);

  useEffect(() => {
    // The browser's own jump to a URL fragment happens before React renders the sections.
    // Must run before the reveal effect below so the target isn't marked pending.
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView();
  }, []);

  useEffect(() => {
    // Only sections still below the fold are hidden, and only until they first scroll in,
    // so content stays readable if the observer never fires. CSS skips this under reduced motion.
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    document.querySelectorAll("[data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add("reveal-pending");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const spotifySection = document.getElementById("spotify");
    if (!spotifySection) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setSpotifyActive(entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(spotifySection);
    return () => observer.disconnect();
  }, []);

  const spotifyWave = spotifyData.weeklyEnergy?.length
    ? spotifyData.weeklyEnergy
    : defaultSpotifyWave;
  const topTracks = spotifyData.topTracks || [];
  const topArtists = spotifyData.topArtists || [];
  const todayLabel = getTodayLabel();
  const morePosts = posts.filter((post) => !featuredLinks.has(post.link));

  return (
    <div className="min-h-screen bg-ink text-fog">
      <SiteHeader />

      <main>
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            <div className="absolute inset-0 mesh-bg mesh-bg--far" />
            <div className="absolute inset-0 mesh-bg" />
            <div className="absolute inset-0 mesh-light" />
            <div
              className="absolute inset-0 mesh-highlight"
              style={{
                "--glow-x": `${glow.x}%`,
                "--glow-y": `${glow.y}%`,
              }}
            />
            <div className="absolute inset-0 bg-halo opacity-30" />
            <div className="absolute -right-32 top-12 h-72 w-72 rounded-full bg-ember/10 blur-[120px] motion-safe:animate-pulseSlow" />
          </div>

          <div className="relative mx-auto w-full max-w-3xl px-5 text-center sm:px-8">
            <p className="text-xs uppercase tracking-[0.3em] text-fog/75 sm:text-sm">
              Compilers <span aria-hidden="true">·</span> Kernels{" "}
              <span aria-hidden="true">·</span> Clusters
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-tight text-fog md:text-7xl">
              {heroWords.map((word, index) => (
                <span className="hero-word" key={`${word}-${index}`}>
                  {word}
                  {index < heroWords.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="hero-copy mx-auto mt-6 max-w-[36rem] text-lg leading-relaxed text-fog/90 md:text-xl">
              At Annapurna Labs, I work on dependency analysis, memory
              allocation, and instruction scheduling for the{" "}
              <a className="inline-link" href="https://awsdocs-neuron.readthedocs-hosted.com/en/latest/nki/index.html">
                NKI
              </a>{" "}
              and graph compilers on{" "}
              <a className="inline-link" href="https://aws.amazon.com/ai/machine-learning/trainium/">
                AWS Trainium
              </a>
              .
            </p>
            <a className="text-link mt-7 text-base md:text-lg" href="#experience">
              Explore my compiler work
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section id="substack" className="section" data-reveal>
          <h2 className="section-header">Selected work</h2>
          <ul className="work-list">
            {selectedWork.map((item) => (
              <li className="work-item" key={item.href}>
                <p className="work-meta">
                  {item.meta.map((part, index) => (
                    <span key={part}>
                      {part}
                      {index < item.meta.length - 1 && " ·"}
                    </span>
                  ))}
                </p>
                <div>
                  <h3 className="work-title">{item.title}</h3>
                  <p className="work-description">{item.description}</p>
                  {item.byline && <p className="work-byline">{item.byline}</p>}
                  <a className="text-link mt-3" href={item.href}>
                    {item.cta}
                    <span className="sr-only">: {item.title}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
          {morePosts.length > 0 && (
            <div className="more-posts">
              <p className="edu-heading">More writing</p>
              <ul>
                {morePosts.map((post) => (
                  <li key={post.link}>
                    <a href={post.link}>{post.title}</a>
                    <span className="more-posts-date">{post.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <a className="secondary-link mt-6" href="https://substack.com/@alexjhuang">
            All posts on Substack
            <span aria-hidden="true">→</span>
          </a>
        </section>

        <section id="experience" className="section" data-reveal>
          <h2 className="section-header">Experience</h2>
          <ol className="entry-list">
            {experiences.map((role, index) => (
              <Role role={role} index={index} key={role.title} />
            ))}
          </ol>
        </section>

        <section id="about" className="section" data-reveal>
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-14">
            <div className="space-y-6">
              <h2 className="section-header">About</h2>
              <p className="text-xl leading-relaxed text-fog/90 md:text-2xl">
                I enjoy building fast, scalable systems for ML workloads, from
                Kubernetes clusters to compilers to kernels.
              </p>
              <div className="max-w-[60ch] space-y-4 text-lg text-fog/75">
                <p>
                  I've been lucky to work with some of the brightest people in
                  the space, and I do my best work in scrappy environments
                  where teams move fast and iterate through organized chaos.
                </p>
                <p>
                  Outside of work, I write about fun problems, like whether you
                  can build a computer out of billiard balls.
                </p>
              </div>
              <div className="space-y-3">
                <p className="edu-heading">Hobbies</p>
                <ul className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.25em] text-fog/75">
                  {hobbies.map((hobby) => (
                    <li className="rounded-full border border-fog/20 px-4 py-2" key={hobby}>
                      {hobby}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[32px] border border-fog/15 bg-fog/5 md:max-w-none">
              <img
                src="/artifacts/processed_full_body.png"
                alt="Portrait of Alex Huang"
                className="h-full w-full object-cover object-[center_0%]"
              />
            </div>
          </div>
        </section>

        <section id="education" className="section" data-reveal>
          <h2 className="section-header">Education</h2>
          <ul className="entry-list">
            {educationItems.map((item) => (
              <li className="entry" key={item.school}>
                <div className="entry-head">
                  <img className="entry-logo" src={item.src} alt="" />
                  <div className="entry-name">
                    <h3 className="entry-title">{item.school}</h3>
                    <p className="entry-sub">{item.title}</p>
                  </div>
                  <p className="entry-dates">{item.dates}</p>
                </div>
                {item.csCourses && (
                  <div className="entry-body">
                    <details className="coursework">
                      <summary>
                        Coursework <Chevron />
                      </summary>
                      <div className="edu-columns">
                        <CourseList heading="Computer Science" courses={item.csCourses} />
                        <CourseList heading="Mathematics" courses={item.mathCourses} />
                      </div>
                    </details>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="section" data-reveal>
          <h2 className="section-header">Contact</h2>
          <p className="mt-6 max-w-[40ch] text-xl leading-relaxed text-fog/90 md:text-2xl">
            If you're interested in working together, feel free to reach out.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a className="contact-primary" href={`mailto:${email}`}>
              Email me
            </a>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a className="secondary-link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm text-fog/70">{email}</p>
        </section>

        {showSpotify && <section
          id="spotify"
          className="section"
          data-reveal
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="spotify-dot" />
              <h2 className="section-header">Spotify</h2>
            </div>
            <div className={`spotify-card ${spotifyActive ? "" : "is-paused"}`}>
              <div className="spotify-meta">
                <div>
                  <p className="spotify-label">Listening today</p>
                  <p className="spotify-value">
                    {formatMinutes(spotifyData.listeningTodayMinutes)}
                  </p>
                </div>
                <div className="spotify-tags">
                  <span>Top tracks</span>
                  <span>Top artists</span>
                  {spotifyData.currentlyPlaying?.name && <span>Now playing</span>}
                </div>
              </div>
              <div className="spotify-wave">
                {spotifyWave.map((day, index) => {
                  const isToday = day.label === todayLabel;
                  return (
                    <div
                      className={`spotify-bar ${isToday ? "is-today" : ""}`}
                      key={day.label}
                      aria-label={`${day.label}${isToday ? ", today" : ""}`}
                    >
                      <div
                        className="spotify-bar-inner"
                        style={{
                          "--bar-height": `${8 + day.energy * 106}px`,
                          "--bar-delay": `${index * 120}ms`,
                        }}
                      />
                      <span>{day.label}</span>
                    </div>
                  );
                })}
              </div>
              <div className="spotify-lists">
                <div>
                  <p>Top tracks (last 4 weeks)</p>
                  <ul>
                    {topTracks.length > 0 ? (
                      topTracks.map((track) => (
                        <li key={`${track.name}-${track.artist}`}>
                          {track.artist ? `${track.name} — ${track.artist}` : track.name}
                        </li>
                      ))
                    ) : (
                      <li>No listening data yet.</li>
                    )}
                  </ul>
                </div>
                <div>
                  <p>Top artists (last 4 weeks)</p>
                  <ul>
                    {topArtists.length > 0 ? (
                      topArtists.map((artist) => (
                        <li key={artist.name}>{artist.name}</li>
                      ))
                    ) : (
                      <li>No listening data yet.</li>
                    )}
                  </ul>
                </div>
              </div>
              <p className="spotify-note">
                Updates nightly with the latest listening stats
                {spotifyData.updatedAt ? ` (last sync: ${spotifyData.updatedAt}).` : "."}
              </p>
            </div>
          </div>
        </section>}
      </main>

      <SiteFooter />
    </div>
  );
}

export default Home;
