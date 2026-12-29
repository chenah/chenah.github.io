export interface AuthorPart {
  t: string;
  bold?: boolean;
}

export interface Publication {
  id: string;
  badges: { text: string; highlight?: boolean; role?: boolean }[];
  title: string;
  authors: AuthorPart[];
  /** Scholar listing year; falls back to the publisher when Scholar omits it. */
  year: number;
  /** Formal publication year when it differs from the conference/Scholar year. */
  publicationYear?: number;
  venue: string;
  venueFull: string;
  topic: "Multimodal AI" | "Agentic AI & HCI" | "AI in Education" | "Virtual Reality";
  citations?: number;
  role?: "First author" | "Co-first author";
  link?: string;
  scholarLink: string;
  sourceUrl: string;
  bibtex: string;
}

export interface ExperienceItem {
  date: string;
  role: string;
  org: string;
  detail?: string;
  location: string;
  link?: string;
  current?: boolean;
}

export interface Milestone {
  date: string;
  category: string;
  text: string;
  href?: string;
}

export interface ProjectFigure {
  label: string;
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  desc: string;
  tags: string[];
  venue: string;
  year: string;
  role?: string;
  metrics?: { value: string; label: string }[];
  /** Primary real figure extracted from the paper (lives in /public/figures). */
  figure: string;
  /** Optional alternate figures for interactive inspection (e.g., overview vs. method). */
  figures?: ProjectFigure[];
  link: string;
  featured?: boolean;
}

export const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "experience", label: "Journey" },
] as const;

export const brand = "CHEN Guang";

export const hero = {
  eyebrow: "PHD STUDENT · SCUT SCHOOL OF FUTURE TECHNOLOGY",
  chineseName: "陈光",
  name: ["CHEN", "GUANG"],
  sub: "Turning frontier AI into efficient, trustworthy, and human-centered applications.",
  now: "SCUT · HUMAN-CENTERED AI LAB · GUANGZHOU",
};

/** Verified snapshot, not a live citation counter. See docs/research/scholar-update.md. */
export const scholarProfile = {
  profileUrl: "https://scholar.google.com/citations?user=vT5MqNYAAAAJ&hl=en",
  checkedAt: "2026-12-29",
  displayDate: "29 Dec 2026",
  status: "verified",
  publicationCount: 8,
  citations: 60,
  hIndex: 3,
  i10Index: 1,
  note: "Publication list and citation counts verified against Google Scholar on 29 Dec 2026.",
} as const;

export const about = {
  statement: "TURNING AI POSSIBILITY INTO REAL-WORLD APPLICATIONS.",
  lead: "I am a PhD student in Intelligent Science and Technology at SCUT’s School of Future Technology, working within the Human-Centered AI Lab.",
  detail:
    "My research bridges efficient multimodal AI systems and human-centered interactive applications—from reusable video KV-cache compression to agentic UX moderation, AI-assisted education, and collaborative virtual environments.",
  skills: [
    "Human-Centered AI",
    "Agentic AI",
    "Multimodal & Video LLMs",
    "AI in Education",
    "Mixed Methods & RCTs",
    "Virtual Reality",
  ],
  stats: [
    { num: String(scholarProfile.publicationCount), label: "Scholar publications" },
    { num: String(scholarProfile.citations), label: "Scholar citations" },
    { num: String(scholarProfile.hIndex), label: "h-index" },
  ],
};

export const milestones: Milestone[] = [
  {
    date: "Dec 2026",
    category: "Preprint",
    text: "Co-first authored MoMA on query-anchored moment merging for reusable video KV caches (arXiv:2612.24377).",
    href: "https://arxiv.org/abs/2612.24377",
  },
  {
    date: "Nov 2026",
    category: "OzCHI ’26",
    text: "Published VR teleportation visualisation study for observer reacquisition in ACM OzCHI 2026.",
    href: "https://doi.org/10.1145/3847401.3847440",
  },
  {
    date: "Sep 2026",
    category: "Chapter",
    text: "Joined the School of Future Technology (Human-Centered AI Lab) at SCUT in Guangzhou as a PhD student.",
    href: "https://scuthcc.top/",
  },
  {
    date: "May 2026",
    category: "Publication",
    text: "First-author paper on theory-informed vs. example-driven LLM qualitative coding published in Springer BESC proceedings.",
    href: "https://doi.org/10.1007/978-981-95-7141-3_21",
  },
  {
    date: "Apr 2026",
    category: "CHI ’26",
    text: "Randomized controlled trial on Agentic Audio Moderator in think-aloud usability testing published at ACM CHI 2026.",
    href: "https://doi.org/10.1145/3772318.3791653",
  },
];

export const ctas = [
  {
    href: "#publications",
    kicker: "Academic output",
    title: "Publications",
    desc: "Multimodal AI, HCI and virtual reality research",
  },
  {
    href: "#projects",
    kicker: "Applied research",
    title: "Projects",
    desc: "From papers to efficient, interactive systems",
  },
];

const scholarBase =
  "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=vT5MqNYAAAAJ";

export const publications: Publication[] = [
  {
    id: "moma-2026",
    badges: [
      { text: "arXiv 2026" },
      { text: "Co-first author", role: true },
      { text: "1 citation", highlight: true },
    ],
    title: "MoMA: Query-Anchored Moment Merging for Reusable Video KV Caches",
    authors: [
      { t: "X. Ying*, " },
      { t: "G. Chen*", bold: true },
      { t: ", Y. Rao, Y. Ye, X. Li, X. Wang, Z. Jin, Y. Gao" },
    ],
    year: 2026,
    venue: "arXiv · Preprint",
    venueFull: "arXiv preprint arXiv:2612.24377 (cs.CV)",
    topic: "Multimodal AI",
    citations: 1,
    role: "Co-first author",
    link: "https://arxiv.org/abs/2612.24377",
    scholarLink: `${scholarBase}&citation_for_view=vT5MqNYAAAAJ:zYLM7Y9cAGgC`,
    sourceUrl: "https://arxiv.org/abs/2612.24377",
    bibtex: `@article{ying2026moma,
  title={MoMA: Query-Anchored Moment Merging for Reusable Video KV Caches},
  author={Ying, Xiongfeng and Chen, Guang and Rao, Yutao and Ye, Yiwen and Li, Xiaohai and Wang, Xiuheng and Jin, Zhanpeng and Gao, Yang},
  journal={arXiv preprint arXiv:2612.24377},
  year={2026}
}`,
  },
  {
    id: "ozchi-2026-teleport",
    badges: [{ text: "OzCHI 2026" }, { text: "Virtual Reality", highlight: true }],
    title:
      "Teleport Visualisations for Observer Reacquisition under Scenario-Level Interference: An Information-Centred Comparison",
    authors: [
      { t: "Y. Dai, Q. Wu, " },
      { t: "G. Chen", bold: true },
      { t: ", Y. Jia, Y. Wang, C. Li, S. Lukosch, Q. Li" },
    ],
    year: 2026,
    venue: "ACM OzCHI",
    venueFull:
      "Proceedings of the 38th Australasian Conference on Human-Computer Interaction (OzCHI '26), pp. 95–119",
    topic: "Virtual Reality",
    link: "https://doi.org/10.1145/3847401.3847440",
    scholarLink: `${scholarBase}&citation_for_view=vT5MqNYAAAAJ:Tyk-4Ss8FVUC`,
    sourceUrl: "https://doi.org/10.1145/3847401.3847440",
    bibtex: `@inproceedings{dai2026teleport,
  title={Teleport Visualisations for Observer Reacquisition under Scenario-Level Interference: An Information-Centred Comparison},
  author={Dai, Yixin and Wu, Qinyang and Chen, Guang and Jia, Ye and Wang, Yao and Li, Chen and Lukosch, Stephan and Li, Qing},
  booktitle={Proceedings of the 38th Australasian Conference on Human-Computer Interaction (OzCHI '26)},
  pages={95--119},
  year={2026},
  publisher={ACM},
  doi={10.1145/3847401.3847440}
}`,
  },
  {
    id: "chi-2026-audio",
    badges: [{ text: "CHI 2026" }, { text: "2 citations", highlight: true }],
    title:
      "Agentic Audio Moderator vs Human Moderator in Think-Aloud Usability Testing: Results from a Randomized Controlled Trial",
    authors: [
      { t: "W. Zhu, " },
      { t: "G. Chen", bold: true },
      { t: ", Y. Wang, P. An, J. Du, C. Li" },
    ],
    year: 2026,
    venue: "ACM CHI",
    venueFull:
      "Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems (CHI '26)",
    topic: "Agentic AI & HCI",
    citations: 2,
    link: "https://doi.org/10.1145/3772318.3791653",
    scholarLink: `${scholarBase}&citation_for_view=vT5MqNYAAAAJ:UeHWp8X0CEIC`,
    sourceUrl:
      "https://research.polyu.edu.hk/en/publications/agentic-audio-moderator-vs-human-moderator-in-think-aloud-usabili/",
    bibtex: `@inproceedings{zhu2026agentic,
  title={Agentic Audio Moderator vs Human Moderator in Think-Aloud Usability Testing: Results from a Randomized Controlled Trial},
  author={Zhu, Wangda and Chen, Guang and Wang, Yao and An, Pengcheng and Du, Jiachun and Li, Chen},
  booktitle={Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems (CHI '26)},
  year={2026},
  doi={10.1145/3772318.3791653}
}`,
  },
  {
    id: "besc-2025-coding",
    badges: [
      { text: "BESC 2025" },
      { text: "First author", role: true },
      { text: "AI + Education", highlight: true },
    ],
    title:
      "Theory-Informed vs. Example-Driven Prompting for LLM-Based Qualitative Data Coding in Educational Research",
    authors: [
      { t: "G. Chen", bold: true },
      { t: ", W. Zhu, Y. N. Yang, D. Sun, Z. Wen" },
    ],
    year: 2025,
    publicationYear: 2026,
    venue: "BESC · Springer",
    venueFull:
      "International Conference on Behavioural and Social Computing (BESC 2025), pp. 324–337",
    topic: "AI in Education",
    role: "First author",
    link: "https://doi.org/10.1007/978-981-95-7141-3_21",
    scholarLink: `${scholarBase}&citation_for_view=vT5MqNYAAAAJ:IjCSPb-OGe4C`,
    sourceUrl: "https://link.springer.com/chapter/10.1007/978-981-95-7141-3_21",
    bibtex: `@inproceedings{chen2025theory,
  title={Theory-Informed vs. Example-Driven Prompting for LLM-Based Qualitative Data Coding in Educational Research},
  author={Chen, Guang and Zhu, Wangda and Yang, Yin Nicole and Sun, Daner and Wen, Zhiyuan},
  booktitle={International Conference on Behavioural and Social Computing (BESC 2025)},
  pages={324--337},
  year={2026},
  publisher={Springer},
  doi={10.1007/978-981-95-7141-3_21}
}`,
  },
  {
    id: "arxiv-2025-math",
    badges: [{ text: "arXiv 2025" }, { text: "4 citations", highlight: true }],
    title:
      "Investigating Students' Preferences for AI Roles in Mathematical Modelling: Evidence from a Randomized Controlled Trial",
    authors: [
      { t: "W. Zhu, " },
      { t: "G. Chen", bold: true },
      { t: ", Y. Zhu, L. Cai, X. Hu" },
    ],
    year: 2025,
    venue: "arXiv · Preprint",
    venueFull: "arXiv preprint arXiv:2510.06617",
    topic: "AI in Education",
    citations: 4,
    link: "https://arxiv.org/abs/2510.06617",
    scholarLink: `${scholarBase}&citation_for_view=vT5MqNYAAAAJ:2osOgNQ5qMEC`,
    sourceUrl: "https://arxiv.org/abs/2510.06617",
    bibtex: `@article{zhu2025investigating,
  title={Investigating Students' Preferences for AI Roles in Mathematical Modelling: Evidence from a Randomized Controlled Trial},
  author={Zhu, Wangda and Chen, Guang and Zhu, Yumeng and Cai, Lei and Hu, Xiangen},
  journal={arXiv preprint arXiv:2510.06617},
  year={2025}
}`,
  },
  {
    id: "chb-2025-avatar",
    badges: [{ text: "CHB 2025" }, { text: "46 citations", highlight: true }],
    title:
      "Avatar-mediated communication in collaborative Virtual Environments: A study on users' attention allocation and perception of social interactions",
    authors: [
      { t: "C. Li, Y. Dai, " },
      { t: "G. Chen", bold: true },
      { t: ", J. Liu, P. Li, H. H. Ip" },
    ],
    year: 2025,
    venue: "Computers in Human Behavior",
    venueFull: "Computers in Human Behavior, Vol. 167, 108598 (June 2025)",
    topic: "Virtual Reality",
    citations: 46,
    link: "https://doi.org/10.1016/j.chb.2025.108598",
    scholarLink: `${scholarBase}&citation_for_view=vT5MqNYAAAAJ:u-x6o8ySG0sC`,
    sourceUrl: "https://www.sciencedirect.com/science/article/pii/S0747563225000457",
    bibtex: `@article{li2025avatar,
  title={Avatar-mediated communication in collaborative Virtual Environments: A study on users' attention allocation and perception of social interactions},
  author={Li, Chen and Dai, Yixin and Chen, Guang and Liu, J. and Li, P. and Ip, Horace Ho Shing},
  journal={Computers in Human Behavior},
  volume={167},
  pages={108598},
  year={2025},
  doi={10.1016/j.chb.2025.108598}
}`,
  },
  {
    id: "fvr-2025-arousal",
    badges: [{ text: "Frontiers in VR 2025" }, { text: "5 citations", highlight: true }],
    title:
      "Assessing the Effect of Arousal on Performance in a Virtual Reality Narrative Scenario Using Biological Signals",
    authors: [
      { t: "D. Archer, C. Li, " },
      { t: "G. Chen", bold: true },
      { t: ", Y. Dai, A. Steed" },
    ],
    year: 2025,
    venue: "Frontiers in Virtual Reality",
    venueFull: "Frontiers in Virtual Reality, Vol. 6, 1458191 (June 2025)",
    topic: "Virtual Reality",
    citations: 5,
    link: "https://doi.org/10.3389/frvir.2025.1458191",
    scholarLink: `${scholarBase}&citation_for_view=vT5MqNYAAAAJ:d1gkVwhDpl0C`,
    sourceUrl:
      "https://www.frontiersin.org/journals/virtual-reality/articles/10.3389/frvir.2025.1458191/full",
    bibtex: `@article{archer2025assessing,
  title={Assessing the Effect of Arousal on Performance in a Virtual Reality Narrative Scenario Using Biological Signals},
  author={Archer, Daniel and Li, Chen and Chen, Guang and Dai, Yixin and Steed, Anthony},
  journal={Frontiers in Virtual Reality},
  volume={6},
  pages={1458191},
  year={2025},
  doi={10.3389/frvir.2025.1458191}
}`,
  },
  {
    id: "sete-2024-edumetaverse",
    badges: [{ text: "SETE 2024" }, { text: "2 citations", highlight: true }],
    title:
      "Towards Effective Collaborative Learning in Edu-Metaverse: A Study on Learners' Anxiety, Perception, and Behaviour",
    authors: [
      { t: "Y. Lu, Y. Jia, " },
      { t: "G. Chen", bold: true },
      { t: ", Y. Wang, P. H. F. Ng, L. Zhou, Q. Li, C. Li" },
    ],
    year: 2024,
    publicationYear: 2025,
    venue: "SETE · Springer",
    venueFull:
      "International Symposium on Emerging Technologies for Education (SETE 2024), pp. 44–58",
    topic: "Virtual Reality",
    citations: 2,
    link: "https://doi.org/10.1007/978-981-96-4407-0_4",
    scholarLink: `${scholarBase}&citation_for_view=vT5MqNYAAAAJ:u5HHmVD_uO8C`,
    sourceUrl: "https://link.springer.com/chapter/10.1007/978-981-96-4407-0_4",
    bibtex: `@inproceedings{lu2024towards,
  title={Towards Effective Collaborative Learning in Edu-Metaverse: A Study on Learners' Anxiety, Perception, and Behaviour},
  author={Lu, Y. and Jia, Y. and Chen, Guang and Wang, Y. and Ng, Peter H. F. and Zhou, L. and Li, Q. and Li, Chen},
  booktitle={International Symposium on Emerging Technologies for Education (SETE 2024)},
  pages={44--58},
  year={2025},
  publisher={Springer},
  doi={10.1007/978-981-96-4407-0_4}
}`,
  },
];

export const experience: ExperienceItem[] = [
  {
    date: "Sep 2026 — Present",
    role: "PhD Student in Intelligent Science and Technology",
    org: "School of Future Technology · South China University of Technology",
    detail: "Human-Centered AI Lab (HCC Lab) — multimodal AI systems & human-centered interaction",
    location: "Guangzhou",
    link: "https://scuthcc.top/",
    current: true,
  },
  {
    date: "2024 — 2026",
    role: "Research Assistant",
    org: "The Hong Kong Polytechnic University",
    detail: "School of Design & Department of Computing — agentic AI, UX testing, educational AI & VR",
    location: "Hong Kong",
  },
  {
    date: "2022 — 2024",
    role: "MSc in Data Science and Analytics",
    org: "The Hong Kong Polytechnic University",
    detail: "Statistical modelling, machine learning, and human-centered empirical data analysis",
    location: "Hong Kong",
  },
  {
    date: "2021 — 2022",
    role: "Research Assistant",
    org: "Southern University of Science and Technology",
    detail: "Early research training in computing systems and collaborative engineering",
    location: "Shenzhen",
  },
  {
    date: "2017 — 2021",
    role: "BEng in Computer Science and Technology",
    org: "Southwest University",
    detail: "Foundations in algorithms, software systems, and computational thinking",
    location: "Chongqing",
  },
];

export const featuredProject: Project = {
  id: "moma-video-kv",
  title: "MoMA: Query-Anchored Moment Merging for Reusable Video KV Caches",
  subtitle: "One-shot, question-agnostic KV compression for long-video multimodal assistants",
  desc: "Retaining a 1024-frame video KV cache rivals model weights in size (14.8 GB on Qwen3-VL-8B). MoMA compresses visual caches once using calibrated query-anchored attention moments and bounded readouts (MoMA-Tc & MoMA-S), preserving answer fidelity across unseen future questions without per-video fitting.",
  tags: ["Video MLLMs", "KV Cache Compression", "Efficient Inference"],
  venue: "arXiv",
  year: "Dec 2026",
  role: "Co-first author",
  metrics: [
    { value: "4×–8×", label: "Cache compression" },
    { value: "53.4%", label: "LVBench (1024 frames)" },
    { value: "−43%", label: "Answer KL vs. selector" },
  ],
  figure: "/figures/moma-overview.png",
  figures: [
    {
      label: "Fig. 1 · Overview",
      src: "/figures/moma-overview.png",
      alt: "Figure 1 from MoMA comparing full cache, token selection, mean merge, and MoMA at 8x compression on video QA",
      caption:
        "One-shot compression at 8× budget: MoMA adapts token group weighting to unseen questions while selection and mean merge miss critical visual cues.",
    },
    {
      label: "Fig. 2 · Method",
      src: "/figures/moma-method.png",
      alt: "Figure 2 from MoMA illustrating key grouping, query-anchor weighting, compact cache storage, and clipped Taylor readout",
      caption:
        "Query-anchored moment merging pipeline: group visual keys, store weighted moments around calibrated query center m, and read out dynamically for new query q.",
    },
  ],
  link: "https://arxiv.org/abs/2612.24377",
  featured: true,
};

export const projects: Project[] = [
  {
    id: "audio-moderator",
    title: "Agentic Audio Moderator for Usability Testing",
    desc: "A randomized controlled trial comparing an empathetic agentic voice moderator against human moderators in think-aloud UX testing.",
    tags: ["Agentic AI", "UX Research", "RCT"],
    venue: "ACM CHI",
    year: "2026",
    role: "2 citations",
    figure: "/figures/audio.jpg",
    link: "https://doi.org/10.1145/3772318.3791653",
  },
  {
    id: "llm-qualitative-coding",
    title: "LLM Prompting for Qualitative Research Coding",
    desc: "Comparing theory-informed zero-shot and example-driven few-shot prompting for qualitative educational data coding with LLMs.",
    tags: ["LLM", "Qualitative Coding", "EdTech"],
    venue: "BESC · Springer",
    year: "2025",
    role: "First author",
    figure: "/figures/coding.png",
    link: "https://doi.org/10.1007/978-981-95-7141-3_21",
  },
  {
    id: "avatar-vr",
    title: "Avatar-Mediated Communication in Collaborative VR",
    desc: "Investigating eye-tracked attention allocation and perceived social interactions in avatar-mediated collaborative virtual environments.",
    tags: ["Virtual Reality", "Eye Tracking", "Social HCI"],
    venue: "CHB",
    year: "2025",
    role: "46 citations",
    figure: "/figures/avatar.jpg",
    link: "https://doi.org/10.1016/j.chb.2025.108598",
  },
  {
    id: "ai-math-modelling",
    title: "AI Role Preferences in Mathematical Modelling",
    desc: "Randomized controlled evidence on how learners choose AI roles (tutor, tool, collaborator, peer) and how those choices shape self-efficacy.",
    tags: ["AI in Education", "Human-AI Interaction", "RCT"],
    venue: "arXiv",
    year: "2025",
    role: "4 citations",
    figure: "/figures/network.png",
    link: "https://arxiv.org/abs/2510.06617",
  },
];

export const marqueeItems = [
  "SCUT",
  "Human-Centered AI Lab",
  "Video MLLMs",
  "Agentic AI",
  "Human-Centered AI",
  "ACM CHI",
  "CHB",
];

export const contact = {
  email: "ftguang.chen@mail.scut.edu.cn",
  scholar: scholarProfile.profileUrl,
  github: "https://github.com/chenah",
  lab: "https://scuthcc.top/",
};
