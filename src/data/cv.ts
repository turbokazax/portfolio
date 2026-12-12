// Keep shared facts in sync with public/arnur-jumabekov-cv.pdf.
export const profile = {
  email: "arnur.jumabekov@link.cuhk.edu.hk",
  linkedin: "https://www.linkedin.com/in/arnurjumabekov/",
  github: "https://github.com/turbokazax",
  orcid: "https://orcid.org/0009-0006-2199-6865",
  university: "The Chinese University of Hong Kong",
  introduction: "I’m Arnur Jumabekov, a first-year Mathematics and Information Engineering student at CUHK.",
  description: "I study Mathematics and Information Engineering at CUHK. My projects include pneumonia detection, robot control and subscription churn prediction.",
};

const doi = "10.1109/ICICIP64458.2025.10898141";
const paperUrl = `https://doi.org/${doi}`;

export const publication = {
  title: "WeCAViT: A Weighted CNN model for Pneumonia Detection in Chest X-rays",
  authors: "Arnur Jumabekov and Maryam Yashtini",
  venue: "IEEE ICICIP 2025 · Muscat, Oman · pp. 300–307",
  url: paperUrl,
  desc: "As first author, I compared ten models for detecting pneumonia in chest X-rays. WeCAViT reached 97.95% recall and 86.33% specificity on PneumoniaMNIST. The next-highest specificity was 81.62%.",
  bibtex: `@inproceedings{jumabekov2025wecavit,
  author    = {Jumabekov, Arnur and Yashtini, Maryam},
  title     = {{WeCAViT}: A Weighted {CNN} model for Pneumonia Detection in Chest X-rays},
  booktitle = {2025 13th International Conference on Intelligent Control and Information Processing (ICICIP)},
  address   = {Muscat, Oman},
  year      = {2025},
  pages     = {300--307},
  doi       = {${doi}},
  url       = {${paperUrl}}
}`,
};

export const education = [
  {
    title: "BSc in Mathematics and Information Engineering",
    org: profile.university,
    dates: "Year 1 · Expected Jul 2030",
    desc: "I hold CUHK Admission and Engineering Faculty scholarships.",
    scoreGroups: [
      { label: "Coursework", scores: ["Honours Mathematics", "Statistics", "Programming in C"] },
    ],
  },
  {
    title: "High School Diploma (International A-Levels)",
    org: "Haileybury Almaty",
    dates: "Aug 2023 – Jun 2025",
    desc: "I attended Haileybury on a full merit scholarship.",
    scoreGroups: [
      { label: "A-Levels", scores: ["Further Mathematics: A*", "Mathematics: A*", "Computer Science: A*", "Physics: A"] },
      { label: "Standardized Tests", scores: ["SAT: 1550 (Math 800)", "IELTS: 8.0"] },
      { label: "AP Exams", scores: ["Calc BC: 5", "CS A: 5"] },
    ],
  },
];

export const experience = [
  {
    title: "Robotics Research Intern",
    org: "ARMS Lab, Nazarbayev University",
    dates: "Aug 2025 – May 2026",
    desc: "I built a Python API for an autonomous pipe-inspection robot. It batches Dynamixel reads, synchronizes motors and streams telemetry over UDP. I also wrote the arm’s path-following algorithm and built a YOLOv8 detector for welds, porosity and corrosion.",
    code: `${profile.github}/Inpipe`,
    codeLabel: "Pipe inspection controls and telemetry",
  },
  {
    title: "Lead Programmer",
    org: "FIRST Tech Challenge · Nyx Pardus #24784 and Initium Robotics #21063",
    dates: "Aug 2023 – Jun 2025",
    desc: "I wrote Java controls, used OpenCV to detect objects and mentored junior programmers. I qualified twice for the Central Asia FIRST Championship. Initium placed second for the Think Award at the 2025 Cyprus Championship.",
    code: `${profile.github}/NYX_PEDROS_intothedeep_v1.0`,
    codeLabel: "Nyx Pardus",
  },
  {
    title: "Student Researcher",
    org: "Pioneer Academics",
    dates: "May 2024 – Oct 2024",
    desc: "With Prof. Maryam Yashtini of Georgetown University, I studied how to combine features from different neural networks to detect pneumonia. This work became WeCAViT.",
  },
  {
    title: "Robotics Research Intern",
    org: "ISSAI, Nazarbayev University",
    dates: "May 2024 – Jul 2024",
    desc: "I led C++ firmware development for a tensegrity robot’s six linear actuators. Position error stayed below 5% of each actuator’s target. I built a separate Python pipeline to compare serial readings with OptiTrack motion capture.",
    code: `${profile.github}/tensegrity_oldstuff`,
    codeLabel: "Tensegrity robot firmware",
  },
];

export const mentoring = [
  {
    title: "Haileybury Math Olympiad Club — Senior Mentor",
    org: "Haileybury Almaty",
    dates: "Sep 2024 – Mar 2025",
    desc: "I coached five students in Euclidean geometry and number theory each week. Three earned regional Euler Olympiad awards.",
  },
  {
    title: "Robotics Mentor",
    org: "FIRST Tech Challenge · Ultron #23551, Morocco (remote)",
    dates: "Feb 2024 – Jun 2024",
    desc: "I taught Java robot programming in weekly online sessions and annotated code examples for the team.",
    code: `${profile.github}/ultron-ftc-1.0`,
    codeLabel: "Ultron",
  },
  {
    title: "Android Development Course — Founder and Course Lead",
    org: "American Space, Almaty",
    dates: "Aug 2022 – Nov 2022",
    desc: "I wrote the Android curriculum, recruited three mentors and taught Java twice a week to 15+ students. Everyone completed the course.",
  },
];

export const projects = [
  {
    title: "The Retention Architect",
    stack: "Python, CatBoost, Optuna, SHAP",
    dates: "Apr 2026",
    desc: "We placed in the top 15 of 60 teams in HackNU’s Higgsfield AI track. We built a CatBoost model to predict retention, voluntary cancellation or involuntary churn from the first 14 days of activity. We joined six event tables to derive 217 features for 90,000 users.",
    detail: "We trained on August–October sign-ups and tuned the model over 50 Optuna trials. Weighted F1 rose from 0.5236 to 0.5355 on the November validation cohort. On a separate blind test of 7,000 users, weighted F1 was 0.4733. We used SHAP to explain individual predictions.",
    code: `${profile.github}/higgsfield_user_retention_hackathon`,
  },
  {
    title: "WeCAViT",
    stack: "Python, PyTorch, CBAM, Swin Transformer",
    dates: "Jun 2024 – May 2025",
    desc: "I used weighted fusion to combine features from VGG-16, ResNet-50 and MobileNetV3 with CBAM attention and a Swin Transformer. The model reached an F1 score of 0.9502 on PneumoniaMNIST.",
    detail: "I ran 17 ablations. Moving batch normalization before attention raised accuracy from 89.58% to 93.59%, a gain of 4.01 percentage points. I then fine-tuned the model on a separate COVID-19 dataset and evaluated it with five-fold cross-validation.",
    code: `${profile.github}/wecavit`,
  },
  {
    title: "QuantaSoil",
    stack: "Python, scikit-learn, OpenAI API, React",
    dates: "Sep 2023 – Nov 2023",
    desc: "I compared four classifiers for crop recommendations using 2,200 soil and climate records. A random forest reached 99.32% accuracy on the held-out split. I built a React app that used GPT-4 to explain each recommendation.",
  },
];

export const certifications = [
  {
    title: "Samsung Innovation Campus — Android Development Track",
    meta: "Java, Google Firebase SDK · 2020–2021",
  },
  {
    title: "Microsoft AI Challenge — Machine Learning Track",
    meta: "Python, PyTorch, scikit-learn, pandas, NumPy, Matplotlib · 2023",
  },
];

export const honors = [
  {
    title: "Regeneron ISEF — Special Award",
    meta: "2025",
    desc: "I received a Special Award for WeCAViT that included a full scholarship to KFUPM.",
  },
  {
    title: "Republican Science Projects Fair — Gold",
    meta: "Kazakhstan · 2025",
    desc: "My project placed joint first among 433 projects and first of 50 in Informatics.",
  },
  {
    title: "Republican Math Olympiad — Bronze",
    meta: "Kazakhstan · 2022",
    desc: "I placed in the top 20 nationally out of 7,000+ initial entrants.",
  },
  {
    title: "Asian Pacific Mathematics Olympiad (APMO)",
    meta: "Kazakhstan · 2022–2023",
    desc: "In 2023, I placed in the top 54 of 2,000+ students in Kazakhstan’s national round.",
  },
  {
    title: "Iranian Geometry Olympiad — Silver",
    meta: "Kazakhstan round · 2024",
  },
  {
    title: "Sharygin Geometry Olympiad — Silver",
    meta: "Senior League · 2022",
  },
  {
    title: "International Zhautykov Olympiad — Qualifier",
    meta: "2022–2024",
  },
  {
    title: "British Physics Olympiad — Silver",
    meta: "Round 1 · 2024",
  },
  {
    title: "Fizmat AI Olympiad — Bronze",
    meta: "2024",
    desc: "I placed in the top 13% of 299 in this national machine-learning and competitive-programming olympiad.",
  },
];
