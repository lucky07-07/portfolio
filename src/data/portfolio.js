const github = 'https://github.com/lucky07-07'

export const profile = {
  name: 'Anil Kumar',
  email: 'anilkumarlucky07@gmail.com',
  github,
  linkedin: 'https://www.linkedin.com/in/anil-kumar-29884a17a/',
  kaggle: 'https://www.kaggle.com/anilkumarluck',
  resume: '/resume.pdf',
}

const organizers = 'Wispr Flow × Scaler'

export const finalist = {
  organizers,
  event: `${organizers} Hackathon`,
  href: 'https://hackos.scaler.com/wispr/',
  features: ['Voice & text', '6 languages', 'Landmark detection', 'Report review', 'Duplicate detection', 'Ticket tracking'],
}

// The first four entries appear on the homepage. Details and full stacks open on demand.
export const projects = [
  {
    id: 'namma',
    title: 'NammaVoice',
    description: 'Bengaluru residents can report civic issues by voice or text in six languages, review the details and track their tickets.',
    tech: ['FastAPI', 'Bodhan', 'SQLite', 'PostGIS', 'Leaflet'],
    result: 'Wispr Flow × Scaler finalist',
    detail: 'Residents can speak Kannada, English, Hindi, Tamil, Telugu or Malayalam. They confirm the issue and landmark before saving a ticket. The civic desk flags nearby duplicates. The demo simulates submission and status updates.',
    links: {
      github: `${github}/nammavoice-civic-voice-platform`,
      demo: 'https://nammavoice-bengaluru.vercel.app',
    },
  },
  {
    id: 'kavach',
    title: 'Kavach',
    description: 'Kavach listens for scam tactics on calls, warns older listeners in Telugu or Hindi and alerts their families with evidence.',
    tech: ['Gnani Prisma', 'Evon', 'FastAPI', 'Timbre', 'MCP', 'OpenTimestamps', 'llama.cpp'],
    result: '16 of 22 simulated scams caught',
    detail: 'Two agents argue opposite sides using quotes from the caller. A rule-based judge checks their evidence. Across 44 synthetic Telugu–English calls, Kavach left all 22 genuine calls unflagged.',
    links: {
      github: `${github}/kavach-scam-call-guardian`,
      demo: 'https://kavach-scam-call-guardian.vercel.app',
    },
  },
  {
    id: 'mri',
    title: 'Knee MRI Abnormality Detection',
    description: 'A vision model detects 12 knee abnormalities from MRI scans after training on labels extracted from radiology reports in multiple languages.',
    tech: ['PyTorch', 'ConvNeXt', 'Qwen2.5', 'Transformers', 'timm', 'DICOM'],
    result: '0.906 private ROC-AUC in a field of 6,425 teams',
    detail: 'Only 58 of 4,407 training studies had radiologist labels. Blending model predictions and rules with report labels improved label quality from 0.71 to 0.93 macro-AUC against those studies.',
    links: {
      github: `${github}/knee-mri-abnormality-detection`,
    },
  },
  {
    id: 'rice',
    title: 'AgroVision-7',
    description: 'An ensemble of vision models distinguishes seven rice leaf conditions from photographs, reaching 97.48% accuracy on the held-out test set.',
    tech: ['PyTorch', 'ViT', 'Optuna', 'Swin-T', 'ConvNeXt', 'Grad-CAM', 'Focal Loss'],
    result: '0.975 macro-F1 across seven classes',
    detail: 'I combined weighted sampling with focal loss to handle rare conditions. The ensemble reached at least 96% accuracy in every class. ConvNeXt alone reached 96.60% at roughly a third of the cost.',
    links: {
      github: `${github}/rice-leaf-disease-classification`,
      paper: `${github}/rice-leaf-disease-classification/blob/main/docs/main.pdf`,
    },
  },
  {
    id: 'risk',
    title: 'COD Return-Risk Scorer',
    description: 'Indian retailers can estimate return risk on each order and see when to offer cash on delivery or request prepayment.',
    tech: ['CatBoost', 'SHAP', 'scikit-learn', 'FastAPI', 'Docker', 'pytest'],
    result: '₹29,481 estimated savings on 10,000 simulated orders',
    detail: 'I compared 11 models for the Razorpay AI Buildathon. A decision threshold chosen by rupee cost beat a fixed 0.5 threshold. The model reached 0.806 ROC-AUC on held-out orders.',
    links: {
      github: `${github}/rto-return-risk-scorer`,
      demo: 'https://cod-return-risk-scorer.onrender.com/',
      screenshots: `${github}/rto-return-risk-scorer#demo`,
    },
  },
  {
    id: 'kannada',
    title: 'KIC-COCO',
    description: 'A Kannada image captioning benchmark pairs 50,000 images with 250,000 translated captions and compares six architectures on fixed evaluation splits.',
    tech: ['PyTorch', 'CLIP', 'ConvNeXt', 'ViT', 'IndicTrans2', 'IndicBART', 'BERTScore'],
    result: '68.65 character-level SacreBLEU-4',
    detail: 'I used IndicTrans2 to translate MS COCO captions. Character-level scoring captures variation in Kannada word endings. The best model also scored 84.02 on a back-translation check using BERTScore.',
    links: {
      github: `${github}/KIC-COCO-Kannada-Image-Captioning`,
      paper: `${github}/KIC-COCO-Kannada-Image-Captioning/blob/main/paper/paper.md`,
    },
  },
  {
    id: 'sentient',
    title: 'Sentient',
    description: 'An AI research dashboard pulls updates from eight sources and checks each claim against retrieved passages before publishing a cited briefing.',
    tech: ['Next.js', 'RAG', 'LanceDB', 'Groq', 'D3.js', 'TypeScript'],
    result: 'Eight sources, one daily briefing',
    detail: 'A critic checks every section against its sources and sends unsupported claims back for up to three rounds of revision. Readers can inspect the citations in the dashboard.',
    links: {
      github: `${github}/sentient`,
    },
  },
  {
    id: 'sustain',
    title: 'SustainSched',
    description: 'A Kubernetes agent forecasts grid carbon intensity across 14 UK regions and explains when to deploy, delay or move a workload.',
    tech: ['LangGraph', 'XGBoost', 'Kubernetes', 'Ollama', 'Llama 3.2', 'FastAPI', 'Prometheus'],
    result: '0.917 R² on held-out forecasts',
    detail: 'XGBoost outperformed the GRU and LSTM baselines. A local Llama model explains the scheduling decisions, which the agent stores in SQLite and exposes through Grafana.',
    links: {
      github: `${github}/autonomous-carbon-k8s-scheduler`,
      paper: `${github}/autonomous-carbon-k8s-scheduler/tree/main/paper`,
    },
  },
  {
    id: 'geo',
    title: 'Geospatial Monitoring System',
    description: 'A live map brings satellite orbits, aircraft positions and weather into one view with forecasts and anomaly detection for each feed.',
    tech: ['Kafka', 'PySpark', 'PyTorch', 'FastAPI', 'PostGIS', 'React', 'Docker'],
    result: '126 satellites and 1,512 aircraft in one cycle',
    detail: 'Kafka carries incoming data to a PostGIS store and a WebSocket dashboard. The six prediction tasks use physics and statistical baselines. Spark groups hotspots and forecasts risk.',
    links: {
      github: `${github}/geospatial-monitoring-system`,
      demo: `${github}/geospatial-monitoring-system/blob/main/docs/demo.gif`,
    },
  },
  {
    id: 'battery',
    title: 'EV Battery Analytics',
    description: 'A model trained on BMW i3 trips estimates remaining battery charge and shows how winter driving changes energy consumption per kilometre.',
    tech: ['XGBoost', 'LightGBM', 'Optuna', 'DuckDB', 'Power BI', 'Ollama', 'RAG'],
    result: '2.1% mean charge error on 14 unseen trips',
    detail: 'I compared eight models on 1.09 million samples from 70 drives. Winter trips used 43% more energy per kilometre. A local assistant answers questions using the trip data.',
    links: {
      github: `${github}/ev-battery-analytics`,
    },
  },
  {
    id: 'appeal',
    title: 'AppealIQ',
    description: 'An analysis of 42,710 California medical reviews predicts which health plan denials may be overturned and flags unusual decisions for review.',
    tech: ['scikit-learn', 'SHAP', 'NLP', 'Isolation Forest', 'DuckDB', 'Power BI'],
    result: '0.736 ROC-AUC on unseen years',
    detail: 'The model uses only information available before review. Reviewers overturned 90.5% of the highest-risk tenth of cases. A separate text classifier routed appeals across 13 categories with 89.1% accuracy.',
    links: {
      github: `${github}/appealiq-health-plan-appeals-analytics`,
    },
  },
]

export const competitions = [
  { title: 'Amazon ML Challenge 2026', result: 'Top 3% overall' },
  { title: 'RSNA Knee Abnormality Detection', result: '0.906 private AUC', project: 'mri', href: 'https://www.kaggle.com/competitions/rsna-knee-abnormality-detection' },
  { title: 'Gnani AI Great Indian AI Internship Challenge', result: 'Kavach', project: 'kavach' },
  { title: 'Razorpay AI Buildathon', result: 'COD Return-Risk Scorer', project: 'risk' },
]

export const papers = [
  {
    title: 'Wildfire Occurrence Analysis Using Meteorological Data: A Comparative Study of Statistical Methods and Learning Models',
    venue: 'ICICT 2026 · 9th Int. Conf. on Inventive Computation Technologies',
    status: 'Published',
    links: [],
  },
  {
    title: 'KIC-COCO: A Benchmark Dataset for Kannada Image Captioning and Architecture Comparison',
    venue: 'ICMLDE 2026 · 5th Int. Conf. on Machine Learning and Data Engineering',
    status: 'Under review',
    links: [
      { label: 'Paper', href: `${github}/KIC-COCO-Kannada-Image-Captioning/blob/main/paper/paper.md` },
      { label: 'Code', href: `${github}/KIC-COCO-Kannada-Image-Captioning` },
    ],
  },
  {
    title: 'AgroVision-7: Lightweight Deep Learning for Fine-Grained Rice Leaf Disease Recognition',
    venue: 'IEEE-format conference paper · M.Tech thesis',
    status: 'Preprint',
    links: [
      { label: 'Paper PDF', href: `${github}/rice-leaf-disease-classification/blob/main/docs/main.pdf` },
      { label: 'Thesis', href: `${github}/rice-leaf-disease-classification/blob/main/docs/thesis.pdf` },
      { label: 'Poster', href: `${github}/rice-leaf-disease-classification/blob/main/docs/poster/poster.pdf` },
      { label: 'Code', href: `${github}/rice-leaf-disease-classification` },
    ],
  },
  {
    title: 'SustainSched: An Autonomous Agent for Carbon-Aware Kubernetes Scheduling',
    venue: 'IEEE-format paper',
    status: 'Manuscript',
    links: [
      { label: 'Paper', href: `${github}/autonomous-carbon-k8s-scheduler/tree/main/paper` },
      { label: 'Code', href: `${github}/autonomous-carbon-k8s-scheduler` },
    ],
  },
]

export const contributions = [
  {
    repo: 'milind-soni/OpenMausBot #4290',
    title: 'Skill commands run only from words a person typed',
    status: 'Merged',
    href: 'https://github.com/milind-soni/OpenMausBot/pull/4290',
  },
  {
    repo: 'milind-soni/OpenMausBot #4289',
    title: 'Cycle bots with Ctrl+Shift+] / [ on Windows and Linux',
    status: 'Merged',
    href: 'https://github.com/milind-soni/OpenMausBot/pull/4289',
  },
  {
    repo: 'milind-soni/OpenMausBot #4285',
    title: 'Open bots in sidebar order with Cmd+1..9',
    status: 'Merged',
    href: 'https://github.com/milind-soni/OpenMausBot/pull/4285',
  },
  {
    repo: 'kornia/kornia #6222',
    title: 'Default the hub cache directories to an absolute per-user path',
    status: 'Merged',
    href: 'https://github.com/kornia/kornia/pull/6222',
  },
  {
    repo: 'jax-ml/jax #41861',
    title: 'jnp.spacing returns a negative value for -0.0',
    status: 'Open issue',
    href: 'https://github.com/jax-ml/jax/issues/41861',
  },
  {
    repo: 'huggingface/lerobot #5039',
    title: 'berkeley_autolab_ur5 v3.0: 28 episodes assigned to the wrong video file',
    status: 'Open issue',
    href: 'https://github.com/huggingface/lerobot/issues/5039',
  },
]

export const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    href: 'https://www.credly.com/badges/f46bd25d-9a60-45c8-9128-f1b91df28c22/public_url',
    post: 'https://www.linkedin.com/posts/anil-kumar-29884a17a_aws-certified-cloud-practitioner-was-issued-share-7464999106919239680-kZ9L',
  },
  { title: 'AWS Academy Graduate — Cloud Foundations', issuer: 'Amazon Web Services · Feb 2026' },
  { title: 'Deep Learning Onramp', issuer: 'MathWorks', href: 'https://matlabacademy.mathworks.com/' },
  { title: 'Image Processing Onramp', issuer: 'MathWorks', href: 'https://matlabacademy.mathworks.com/' },
]

export const education = [
  { title: 'M.Tech in Data Science', school: 'Amrita Vishwa Vidyapeetham, Bengaluru', years: '2025 – Present', score: '8.16 CGPA' },
  { title: 'B.Tech in Computer Science', school: 'Vel Tech R&D Institute of Science and Technology, Chennai', years: '2017 – 2021', score: '7.44 CGPA' },
  { title: 'Class XII', school: 'Sri Chaitanya Junior College, Tirupati', years: '2017', score: '94.4%' },
]
