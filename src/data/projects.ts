import type { Project } from '@/types/portfolio'

export const projects: readonly Project[] = [
  {
    id: 'clipbotic',
    title: 'Clipbotic',
    tagline: 'AI-powered programmatic YouTube shorts generation platform',
    type: 'Full-Stack',
    description:
      'Transforms ideas and prompts into rendered short-form videos with auto-generated scripts, studio-grade voiceovers, dynamic subtitles, and multiple art styles using Next.js 15, Remotion, and Gemini AI.',
    tech: [
      'Next.js',
      'React',
      'Remotion',
      'Gemini AI',
      'Deepgram',
      'Tailwind CSS',
      'Supabase',
      'Firebase',
      'TypeScript',
    ],
    repoUrl: 'https://github.com/iamdheerajjain/Clipbotic',
    previewImage: '/projects/clipbotic-preview.webp',
    year: 2025,
    sections: {
      problem:
        'Creating high-quality short-form video content manually requires hours of fragmented scriptwriting, audio recording, caption synchronization, and timeline video editing.',
      keyFeatures:
        'Automated prompt-to-script synthesis, neural voiceovers with word-level caption synchronization via Deepgram, and programmatic video rendering in Remotion across multiple visual styles (Cinematic, Anime, Cyberpunk, Realistic).',
      approach:
        'Built an automated pipeline utilizing Next.js 15 with Remotion for programmatic video composition, Google Gemini AI for contextual scripts, and Deepgram for natural speech synthesis.',
      outcome:
        'Streamlined end-to-end video synthesis from idea to downloadable MP4 in under 60 seconds with customizable visual aesthetics (Cinematic, Anime, Cyberpunk, Realistic).',
    },
  },
  {
    id: 'studybuddy',
    title: 'StudyBuddy',
    tagline: 'Intelligent multimodal tutoring system with RAG document understanding',
    type: 'Full-Stack',
    description:
      'An intelligent educational platform featuring Retrieval-Augmented Generation for PDF document comprehension, multimodal image and video analysis, and real-time educational web search.',
    tech: [
      'Next.js',
      'React',
      'Flask',
      'Python',
      'Gemini AI',
      'RAG',
      'Tailwind CSS',
      'FFmpeg',
      'TypeScript',
    ],
    repoUrl: 'https://github.com/iamdheerajjain/StudyBuddy',
    previewImage: '/projects/studybuddy-preview.webp',
    year: 2025,
    sections: {
      problem:
        'Students navigating voluminous course materials and textbooks struggle to retrieve precise answers with verified source citations while avoiding AI hallucinations.',
      keyFeatures:
        'Retrieval-Augmented Generation (RAG) across uploaded PDF textbooks, multimodal vision and audio comprehension for lecture media, verifiable page-level citations, and real-time educational web search augmentation.',
      approach:
        'Architected a full-stack system with a Next.js 15 frontend and Python Flask backend, integrating a vector retrieval pipeline with Gemini multimodal vision and audio processing.',
      outcome:
        'Provides accurate, source-backed answers from uploaded textbooks with support for voice queries, diagram analysis, and lecture video transcript comprehension.',
    },
  },
  {
    id: 'locksmith',
    title: 'Locksmith',
    tagline:
      'Full-stack secure password generator with Passay, Spring Boot, and automated credential dispatch',
    type: 'Full-Stack',
    description:
      'A containerized full-stack credential generation and dispatch platform engineered with Spring Boot 3, Java 17, and React. Delivers rule-based password entropy via Passay, real-time strength verification, multi-format exports (PDF and CSV), and automated SMTP credential delivery.',
    tech: [
      'Spring Boot',
      'Java',
      'React',
      'Docker',
      'Docker Compose',
      'Passay',
      'Tailwind CSS',
      'Vite',
      'REST API',
    ],
    repoUrl: 'https://github.com/iamdheerajjain/Locksmith',
    previewImage: '/projects/locksmith-preview.svg',
    year: 2025,
    sections: {
      problem:
        'Standard password utilities lack configurable enterprise entropy rules, multi-format export capabilities, and secure direct-to-inbox credential transmission without relying on third-party cloud vaults.',
      keyFeatures:
        'Customizable rule-based password generation with Passay, real-time entropy and strength assessment, automated SMTP email delivery, multi-format credential exports (Apache PDFBox and Commons CSV), and full Docker Compose containerization.',
      approach:
        'Architected a decoupled multi-container application combining a high-performance Spring Boot 3 REST API backend with a responsive React and Vite frontend, orchestrated through multi-stage Docker builds and isolated bridge networking.',
      outcome:
        'Delivered an enterprise-ready, containerized password utility providing instant cryptographic rule verification, one-click exports, and secure automated email credential delivery.',
    },
  },
  {
    id: 'gitops',
    title: 'GitOps',
    tagline: 'Continuous delivery pipeline with ArgoCD, Kind, Prometheus, and Grafana',
    type: 'DevOps',
    description:
      'A complete GitOps workflow implementation using ArgoCD for automated continuous deployment to local Kind Kubernetes clusters, monitored by Prometheus metrics and Grafana dashboards.',
    tech: [
      'Kubernetes',
      'ArgoCD',
      'Prometheus',
      'Grafana',
      'Docker',
      'Kind',
      'NGINX Ingress',
      'DevOps',
    ],
    repoUrl: 'https://github.com/iamdheerajjain/gitops',
    previewImage: '/projects/gitops-preview.webp',
    year: 2024,
    sections: {
      problem:
        'Manual application deployments to Kubernetes clusters suffer from configuration drift, lack audit history, and risk downtime during rollouts.',
      keyFeatures:
        'Declarative GitOps continuous delivery via ArgoCD, multi-tenant Kind cluster orchestration with NGINX ingress routing, zero-downtime rolling deployments, and end-to-end telemetry monitoring with Prometheus and Grafana.',
      approach:
        'Established Git as the single source of truth for all Kubernetes manifests, configured ArgoCD for continuous synchronization, and set up Prometheus and Grafana for metrics visualization.',
      outcome:
        'Automated the deployment pipeline so that repository commits trigger instant reconciliation, zero-downtime rolling updates, and real-time cluster health monitoring.',
    },
  },
  {
    id: 'ytdownloader',
    title: 'YT Downloader',
    tagline: 'Containerized REST API with Jenkins CI/CD, Prometheus, and Kubernetes HPA',
    type: 'DevOps',
    description:
      'A Flask-based video metadata and retrieval service engineered with a complete Jenkins automated CI/CD pipeline, Docker containerization, and autoscaling Kubernetes deployment.',
    tech: ['Python', 'Flask', 'Docker', 'Kubernetes', 'Jenkins', 'Prometheus', 'FFmpeg', 'CI/CD'],
    repoUrl: 'https://github.com/iamdheerajjain/YtDownloader',
    previewImage: '/projects/ytdownloader-preview.svg',
    year: 2024,
    sections: {
      problem:
        'Video metadata processing APIs experience unpredictable traffic spikes and require reliable autoscaling without manual container intervention.',
      keyFeatures:
        'Asynchronous video metadata extraction with streaming download capabilities, automated Jenkins CI/CD pipeline with Docker image delivery, dynamic traffic autoscaling via Kubernetes HPA, and real-time Prometheus metrics exposure.',
      approach:
        'Containerized a Flask application with Prometheus metrics instrumentation, health and readiness probes, and a Jenkins pipeline that runs automated testing and Kubernetes deployments.',
      outcome:
        'Delivered an autoscaling service capable of handling burst requests via Kubernetes Horizontal Pod Autoscaler while maintaining complete CI/CD automation.',
    },
  },
  {
    id: 'logmetrix',
    title: 'LogMetrix',
    tagline: 'Self-hosted Linux system monitoring and log aggregation pipeline',
    type: 'DevOps',
    description:
      'An open-source telemetry and observability stack built on Linux utilizing Prometheus for system metrics, Grafana for visualization, and Loki with Promtail for centralized log aggregation.',
    tech: ['Prometheus', 'Grafana', 'Loki', 'Promtail', 'Node Exporter', 'Linux', 'DevOps'],
    repoUrl: 'https://github.com/iamdheerajjain/LogMetrix',
    previewImage: '/projects/logmetrix-preview.webp',
    year: 2024,
    sections: {
      problem:
        'System administrators frequently deal with isolated log files across servers, making root-cause analysis during incidents tedious and time-consuming.',
      keyFeatures:
        'Lightweight telemetry streaming via Node Exporter and Prometheus, centralized log aggregation using Promtail agents and Loki backends, unified Grafana dashboards correlating error spikes, and automated system threshold alerting.',
      approach:
        'Configured Node Exporter and Promtail agents to continuously ship hardware performance metrics and system logs into central Prometheus and Loki backends.',
      outcome:
        'Created a unified monitoring dashboard in Grafana that correlates CPU/memory utilization spikes directly with system log events.',
    },
  },
  {
    id: 'novadb',
    title: 'NovaDB',
    tagline: 'Lightweight educational relational database engine written in C++',
    type: 'Systems',
    description:
      'A minimal relational database engine built from scratch in C++ supporting dynamic schema definition, binary file record persistence, and interactive terminal data manipulation.',
    tech: ['C++', 'Database Internals', 'Binary Storage', 'Data Structures', 'Linux'],
    repoUrl: 'https://github.com/iamdheerajjain/NovaDB',
    previewImage: '/projects/novadb-preview.webp',
    year: 2024,
    sections: {
      problem:
        'Understanding low-level database concepts like binary serialization, record alignment, and catalog indexing is challenging when interacting only with high-level ORMs.',
      keyFeatures:
        'Custom disk storage format with binary record alignment, dynamic table schema catalog definition, interactive command-line REPL for querying and manipulation, and page-aligned memory buffer management.',
      approach:
        'Implemented a zero-dependency C++ database engine supporting dynamic table schemas, binary file serialization, and interactive terminal command execution.',
      outcome:
        'Successfully constructed a disk-persisted relational database engine demonstrating table management, record creation, reading, and deletion.',
    },
  },
  {
    id: 'fluxshell',
    title: 'FluxShell',
    tagline: 'System-level command interpreter and process manager in C++',
    type: 'Systems',
    description:
      'A lightweight Unix shell clone written in C++ using POSIX system APIs (fork, execvp) for directory navigation, process management, and native Linux command execution.',
    tech: ['C++', 'Linux', 'POSIX APIs', 'Systems Programming'],
    repoUrl: 'https://github.com/iamdheerajjain/FluxShell',
    previewImage: '/projects/fluxshell-preview.webp',
    year: 2023,
    sections: {
      problem:
        'Modern developers frequently use shell environments without understanding how child process forking, command path resolution, and I/O redirection operate at the OS level.',
      keyFeatures:
        'Interactive shell REPL (`newbash$`) with command tokenization and path searching, process lifecycle control using POSIX fork and execvp, native directory navigation and permission handling, and job signal management.',
      approach:
        'Built an interactive shell interpreter (`newbash$`) in modern C++ handling built-in commands (`cd`, `chmod`) and executing system utilities via POSIX `fork()` and `execvp()`.',
      outcome:
        'Produced a functional, lightweight terminal shell capable of launching processes, executing package managers, and managing system permissions natively.',
    },
  },
] as const
