export type PublicationStatus = "Peer-reviewed" | "Preprint" | "Accepted"

export interface Experience {
  id: string
  organization: string
  role: string
  location?: string
  start: string
  end?: string
  url: string
  bullets: string[]
}

export interface Publication {
  id: string
  title: string
  venue: string
  year: number
  status: PublicationStatus
  url: string
  repository?: string
  summary: string
}

export interface Project {
  id: string
  name: string
  description: string
  highlights: string[]
  url: string
  repository?: string
}

export const profile = {
  basics: {
    name: "Roger González March",
    label: "Research Engineer & PhD Researcher | Applied ML, Multimodal AI & Network Science",
    image: "/me.webp",
    email: "rogergonzalezmarch@gmail.com",
    professionalEmail: "roger.gonzalez@bsc.es",
    location: "Barcelona, Spain",
    website: "https://rogergmarch-cv.pages.dev/",
    summary:
      "Research engineer and PhD researcher building applied machine learning systems across multimodal AI, natural language processing, network science, and urban data. I combine rigorous experimentation with end-to-end data, model, and visualization pipelines that make research usable beyond the lab.",
    profiles: [
      { network: "LinkedIn", url: "https://www.linkedin.com/in/roger-gonz%C3%A1lez-march" },
      { network: "GitHub", url: "https://github.com/RogerGMarch" },
      { network: "Medium", url: "https://medium.com/@rogergmarch" },
    ],
  },
  experience: [
    {
      id: "bsc",
      organization: "Barcelona Supercomputing Center",
      role: "Research Engineer II (RE2), Data Analytics & Visualization",
      location: "Barcelona, Spain",
      start: "2024-07",
      url: "https://www.bsc.es/gonzalez-march-roger",
      bullets: [
        "Build end-to-end research systems for Horizon Europe initiatives including vCity and RELISH, connecting analytical workflows with interactive applications.",
        "Implemented a SimClusters-based recommendation algorithm for audience profiling across Barcelona's public library system, covering approximately 2 million users.",
        "Use GLiNER and PydanticAI agents in RELISH to standardize and analyze historical recipe collections, then model their relationships through graph analysis.",
        "Integrate PostgreSQL/PostGIS, DuckDB, and Neo4j with Python services, APIs, and web visualizations for urban, cultural, and scientific data.",
        "Contributed spatial analysis and interactive tooling to a peer-reviewed study of equitable access to Barcelona's climate shelters.",
        "Developed real-time visuals for Expanded Voices using TouchDesigner, YOLO object detection, and monocular depth estimation on NVIDIA Jetson hardware.",
      ],
    },
    {
      id: "eurecat",
      organization: "Eurecat",
      role: "Data Science Research Intern",
      location: "Barcelona, Spain",
      start: "2024-03",
      end: "2024-07",
      url: "https://eurecat.org/ambits-de-coneixement/big-data/",
      bullets: [
        "Studied information dynamics and disinformation diffusion in social networks.",
        "Reviewed deep-learning approaches for disinformation detection and developed models for content-virality prediction.",
        "Created network visualizations to support exploratory analysis and communicate emerging patterns.",
      ],
    },
    {
      id: "upf",
      organization: "Universitat Pompeu Fabra",
      role: "Machine Learning Researcher, Planetary Wellbeing",
      location: "Barcelona, Spain",
      start: "2023-10",
      end: "2024-07",
      url: "https://www.upf.edu/web/wellbeing",
      bullets: [
        "Applied transformer-based NLP, topic modeling, and network analysis to academic and research datasets.",
        "Mapped relationships between Sustainable Development Goals and UPF research outputs using reproducible data-mining workflows.",
        "Built interactive visualizations that made model outputs explorable by non-technical stakeholders.",
      ],
    },
    {
      id: "sdg",
      organization: "SDG Group",
      role: "Data Analyst & Tableau Developer",
      location: "Barcelona, Spain",
      start: "2022-02",
      end: "2023-10",
      url: "https://www.linkedin.com/company/sdg-group-spain/",
      bullets: [
        "Delivered analytics and visualization work for an international pharmaceutical client using Tableau, SQL, and Python.",
        "Translated business and technical requirements into dashboards, reports, and data-access improvements.",
        "Collaborated with international engineering and analytics teams in an Agile environment.",
      ],
    },
    {
      id: "cern",
      organization: "Universitat Politècnica de Catalunya / CERN n_TOF",
      role: "Research Data Analyst",
      location: "Barcelona, Spain",
      start: "2021-09",
      end: "2022-07",
      url: "https://inte.upc.edu/en/research/groups/ANT",
      bullets: [
        "Implemented digital signal-processing algorithms in C++ and ROOT for neutron-detector measurements at CERN's n_TOF facility.",
        "Developed digital filters and reconstructed spectra under high-pileup conditions to evaluate detector electronics.",
      ],
    },
    {
      id: "ccitub",
      organization: "CCiTUB, Universitat de Barcelona",
      role: "Raman Spectroscopy Researcher",
      location: "Barcelona, Spain",
      start: "2020-02",
      end: "2022-03",
      url: "https://www.ccit.ub.edu/EN/home.html",
      bullets: [
        "Conducted experimental research with Raman spectroscopy and scientific instrumentation.",
      ],
    },
  ] satisfies Experience[],
  education: [
    {
      institution: "Universitat Pompeu Fabra",
      degree: "PhD in Information and Communication Technologies",
      start: "2025",
      end: "Present",
      location: "Barcelona, Spain",
    },
    {
      institution: "Universitat Pompeu Fabra",
      degree: "MSc in Intelligent Interactive Systems",
      start: "2023",
      end: "2024",
      location: "Barcelona, Spain",
    },
    {
      institution: "Universitat de Barcelona",
      degree: "BSc in Physics",
      start: "2017",
      end: "2021",
      location: "Barcelona, Spain",
    },
  ],
  publications: [
    {
      id: "climate-shelters-paper",
      title: "Are Barcelona's Climate Shelters Accessible to Vulnerable Residents? A Mobility Justice Analysis",
      venue: "Cities, 168, 106487",
      year: 2026,
      status: "Peer-reviewed",
      url: "https://doi.org/10.1016/j.cities.2025.106487",
      summary: "Spatial accessibility and mobility-justice analysis combining shelter availability, demographic vulnerability, and walking access.",
    },
    {
      id: "expanded-voices-paper",
      title: "Expanded Voices: Voice Cloning, Latent Spaces, and Embodied Translation",
      venue: "Proceedings of the ACM on Computer Graphics and Interactive Techniques, 9(3)",
      year: 2026,
      status: "Peer-reviewed",
      url: "https://s2026.conference-schedule.org/contributors/",
      summary: "SIGGRAPH Art Paper on voice cloning, latent-space visualization, and embodied interactive performance.",
    },
    {
      id: "comorbidity-paper",
      title: "Characterization of Diseases in Temporal Comorbidity Networks",
      venue: "arXiv:2506.22136",
      year: 2025,
      status: "Preprint",
      url: "https://arxiv.org/abs/2506.22136",
      repository: "https://github.com/RogerGMarch/diseases-in-temporal-comorbidity-networks",
      summary: "Network-science study of age-dependent disease centrality using public comorbidity networks derived from 45 million hospital stays.",
    },
    {
      id: "multiplex-paper",
      title: "Multiplex Link Prediction for Interdisciplinary Collaboration Networks",
      venue: "32nd International Conference on Collaboration Technologies and Social Computing",
      year: 2026,
      status: "Accepted",
      url: "https://www.upf.edu/web/tide/home/-/asset_publisher/Ld8TYlfVJaAm/content/tide-in-collabtech-2026/maximized",
      summary: "Multiplex-network methods for predicting interdisciplinary scientific collaborations.",
    },
    {
      id: "mere-paper",
      title: "Evaluating ChatGPT for Improving Scientific Writing Based on Readability",
      venue: "MERE 2023",
      year: 2023,
      status: "Peer-reviewed",
      url: "https://repositori.upf.edu/bitstream/handle/10230/59586/HernandezLeo_MERE_23.pdf?sequence=1&isAllowed=y",
      summary: "Evaluation of prompting strategies for scientific-writing readability using statistical and coherence measures.",
    },
  ] satisfies Publication[],
  projects: [
    {
      id: "expanded-voices",
      name: "Expanded Voices",
      description: "Interactive art-and-science work exploring synthetic voice and identity. Built real-time visual systems with object and depth tracking for live performance on NVIDIA Jetson.",
      highlights: ["Multimodal AI", "YOLO", "Depth estimation", "TouchDesigner", "NVIDIA Jetson"],
      url: "https://www.bsc.es/viz/expandedvoices",
      repository: "https://github.com/RogerGMarch/YOLO-3D",
    },
    {
      id: "rampa",
      name: "Rampa - Accessible Routes",
      description: "First-prize, deployed web application that combines deep learning, accessible-routing algorithms, and Madrid open data. Its private production system includes a DuckDB backend, model and routing logic, and an API.",
      highlights: ["Deep learning", "Routing algorithms", "DuckDB", "API", "Next.js"],
      url: "https://www.rampa.space/",
    },
    {
      id: "climate-shelters",
      name: "Barcelona Climate Shelters",
      description: "Spatial analysis and interactive story examining whether vulnerable residents can reach climate shelters during extreme heat.",
      highlights: ["Geospatial analysis", "PostGIS", "CARTO", "Mobility justice"],
      url: "https://www.vcity.tech/studies/shelters/",
      repository: "https://github.com/RogerGMarch/Climate_Shelters_Slides",
    },
    {
      id: "temporal-comorbidity",
      name: "Temporal Comorbidity Networks",
      description: "Reproducible network-science workflow for analyzing how disease connectivity and high-mortality bridge conditions change across age groups.",
      highlights: ["Network science", "Python", "Statistical analysis", "Reproducible research"],
      url: "https://arxiv.org/abs/2506.22136",
      repository: "https://github.com/RogerGMarch/diseases-in-temporal-comorbidity-networks",
    },
    {
      id: "multiplex-collaboration",
      name: "Interdisciplinary Collaboration Prediction",
      description: "Multiplex-network research for predicting new links across scientific collaboration layers, accepted at CollabTech 2026.",
      highlights: ["Link prediction", "Multiplex networks", "Computational social science"],
      url: "https://www.upf.edu/web/tide/home/-/asset_publisher/Ld8TYlfVJaAm/content/tide-in-collabtech-2026/maximized",
    },
    {
      id: "bizkaia",
      name: "Bizkaia Beach Review Analysis",
      description: "End-to-end analysis of 20,000 visitor reviews using scraping, sentiment analysis, and an interactive Mapbox scrollytelling interface.",
      highlights: ["NLP", "Sentiment analysis", "Data product", "JavaScript"],
      url: "https://las-mejores-playas-de-bizkaia.pages.dev/",
      repository: "https://github.com/RogerGMarch/las-mejores-playas-de-bizkaia",
    },
    {
      id: "stance-detection",
      name: "Rumor Stance Detection",
      description: "BERTweet adapter experiments for classifying the stance of social-media posts toward rumors.",
      highlights: ["NLP", "BERTweet", "Transfer learning", "PyTorch"],
      url: "https://medium.com/@rogergmarch/deciphering-stances-on-twitter-enhancing-sentiment-analysis-with-bert-adapters-14389fc3e71c",
      repository: "https://github.com/RogerGMarch/Stance_Detection_SemEval_2017",
    },
    {
      id: "smartcap",
      name: "SmartCAP",
      description: "Hackathon-finalist prototype that monitors healthcare-facility saturation and flags local outbreak signals, helping predict peak times and improve access for elderly patients.",
      highlights: ["Real-time monitoring", "Digital twin", "Mapbox", "OpenRouteService", "R Shiny"],
      url: "https://smart-cap-rogergmarchs-projects.vercel.app/",
    },
    {
      id: "traffic-cam",
      name: "Traffic Cam Photobooth BCN",
      description: "Web app that finds the nearest traffic camera in Catalonia so you can take a selfie with it, raising awareness of everyday urban surveillance.",
      highlights: ["Web application", "Geolocation", "Urban surveillance", "Public awareness"],
      url: "https://traffic-cam-photobooth-bcn.pages.dev/es/",
      repository: "https://github.com/RogerGMarch/traffic_cam_photobooth_bcn",
    },
    {
      id: "find-my-kebab",
      name: "Find My Kebab",
      description: "Interactive map that ranks Barcelona kebab shops into colour-coded tiers using scraped reviews, sentiment analysis, and topic modeling.",
      highlights: ["Web scraping", "Sentiment analysis", "Topic modeling", "Mapbox"],
      url: "http://findmykebab.com",
    },
    {
      id: "he3-detectors",
      name: "Data Analysis of 3He Gas-Filled Detectors",
      description: "Digital pulse-analysis methodology for 3He neutron counters at CERN's n_TOF facility, using fast digitizers and high-throughput computing for event identification and calibration.",
      highlights: ["Signal processing", "CERN n_TOF", "C++", "ROOT", "HTCondor/SLURM"],
      url: "https://diposit.ub.edu/dspace/bitstream/2445/188721/1/GONZ%C3%81LEZ%20MARCH%20ROGER_6057630_assignsubmission_file_TFG-Gonzalez-March-Roger.pdf",
    },
  ] satisfies Project[],
  awards: [
    {
      title: "First Prize, Madrid Open Data Reuse Contest - Visualization",
      year: 2025,
      awarder: "Ayuntamiento de Madrid",
      summary: "Won for Rampa, an accessible-routing and visualization application built with Madrid open data.",
      url: "https://www.rampa.space/",
    },
    {
      title: "Winner, Open Data Bizkaia AI Datathon",
      year: 2024,
      awarder: "Lantik and Diputación Foral de Bizkaia",
      summary: "Built an interactive ranking from sentiment analysis of 20,000 beach reviews.",
      url: "https://las-mejores-playas-de-bizkaia.pages.dev/",
    },
    {
      title: "Finalist, Sahlgrenska Global Health Hackathon",
      year: 2025,
      awarder: "Sahlgrenska Global Health Hackathon",
      summary: "Developed SmartCAP, a prototype for monitoring healthcare-facility saturation and local outbreak signals.",
      url: "https://smart-cap-rogergmarchs-projects.vercel.app/",
    },
  ],
  skillGroups: [
    { id: "programming", name: "Programming", skills: ["Python", "SQL", "C++", "JavaScript", "TypeScript", "Bash"] },
    { id: "ml", name: "Machine Learning", skills: ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face", "Transformers", "GLiNER", "NLP", "Computer Vision", "Recommendation systems"] },
    { id: "data", name: "Data & Systems", skills: ["PostgreSQL/PostGIS", "DuckDB", "Neo4j", "Pandas", "GeoPandas", "NetworkX", "OSMnx", "SLURM", "Git"] },
    { id: "product", name: "Applications & Visualization", skills: ["PydanticAI", "FastAPI", "API design", "Next.js", "React", "Mapbox", "CARTO", "Tableau", "TouchDesigner"] },
    { id: "research", name: "Research", skills: ["Experimental design", "Statistical analysis", "Network science", "Scientific writing", "Data visualization"] },
    { id: "languages", name: "Languages", skills: ["Spanish (native)", "Catalan (native)", "English (C1)"] },
  ],
  portfolioProjectIds: [
    "expanded-voices",
    "rampa",
    "climate-shelters",
    "temporal-comorbidity",
    "multiplex-collaboration",
    "smartcap",
    "bizkaia",
    "traffic-cam",
    "stance-detection",
    "find-my-kebab",
    "he3-detectors",
  ],
}

export const byId = <T extends { id: string }>(items: T[], ids: string[]) =>
  ids.map((id) => items.find((item) => item.id === id)).filter((item): item is T => Boolean(item))

export const formatPeriod = (start: string, end?: string) => {
  const startYear = start.slice(0, 4)
  const endYear = end ? end.slice(0, 4) : "Present"
  return startYear === endYear ? startYear : `${startYear} - ${endYear}`
}
