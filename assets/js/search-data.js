// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-professional-services",
          title: "Professional Services",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/services/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-misc",
          title: "Misc",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/misc/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-service-serve-as-a-reviewer-for-iclr-26",
          title: '[Service] Serve as a Reviewer for ICLR ’26',
          description: "",
          section: "News",},{id: "news-paper-multi-agent-reinforcement-learning-with-serverless-computing-accepted-by-socc-25",
          title: '[Paper] “Multi-Agent Reinforcement Learning with Serverless Computing” accepted by SoCC ’25',
          description: "",
          section: "News",},{id: "news-talk-invited-to-give-a-talk-at-msra-vancouver",
          title: '[Talk]  Invited to give a talk at MSRA Vancouver',
          description: "",
          section: "News",},{id: "news-paper-accelerating-ml-inference-via-opportunistic-pre-loading-on-serverless-clusters-accepted-by-tpds",
          title: '[Paper] “Accelerating ML Inference via Opportunistic Pre-Loading on Serverless Clusters” accepted by TPDS...',
          description: "",
          section: "News",},{id: "news-service-serve-on-the-program-committee-and-artifact-evaluation-program-committee-for-mlsys-26",
          title: '[Service] Serve on the Program Committee and Artifact Evaluation Program Committee for MLSys...',
          description: "",
          section: "News",},{id: "news-talk-invited-to-give-a-talk-at-utns-lab-ut-austin",
          title: '[Talk]  Invited to give a talk at UTNS Lab @ UT Austin',
          description: "",
          section: "News",},{id: "news-talk-invited-to-give-a-talk-at-sky-computing-lab-uc-berkeley",
          title: '[Talk] Invited to give a talk at Sky Computing Lab @ UC Berkeley...',
          description: "",
          section: "News",},{id: "news-talk-invited-to-give-a-talk-at-computer-systems-seminar-rice-university",
          title: '[Talk] Invited to give a talk at Computer Systems Seminar @ Rice University...',
          description: "",
          section: "News",},{id: "news-career-i-will-be-working-as-a-student-researcher-at-bytedance-seed-training-infrastructure-team-for-the-upcoming-summer",
          title: '[Career] I will be working as a Student Researcher at ByteDance Seed Training...',
          description: "",
          section: "News",},{id: "news-service-serve-on-the-artifact-evaluation-program-committee-for-fast-27",
          title: '[Service] Serve on the Artifact Evaluation Program Committee for FAST ’27',
          description: "",
          section: "News",},{id: "news-service-serve-on-the-program-committee-for-hipc-26",
          title: '[Service] Serve on the Program Committee for HiPC ’26',
          description: "",
          section: "News",},{id: "news-service-serve-on-the-program-committee-for-aaai-27",
          title: '[Service] Serve on the Program Committee for AAAI ’27',
          description: "",
          section: "News",},{id: "news-career-i-am-excited-to-join-the-sky-computing-lab-at-uc-berkeley-as-a-postdoctoral-scholar-working-with-prof-ion-stoica",
          title: '[Career] I am excited to join the Sky Computing Lab at UC Berkeley...',
          description: "",
          section: "News",},{id: "news-service-serve-on-the-artifact-evaluation-program-committee-for-sigcomm-26",
          title: '[Service] Serve on the Artifact Evaluation Program Committee for SIGCOMM ’26',
          description: "",
          section: "News",},{id: "news-paper-unipool-efficient-management-of-pre-provisioned-resources-for-container-platforms-accepted-by-atc-26",
          title: '[Paper] “Unipool: Efficient Management of Pre-Provisioned Resources for Container Platforms” accepted by ATC...',
          description: "",
          section: "News",},{id: "news-paper-xrlhf-efficient-rlhf-with-serverless-rollout-actors-accepted-by-socc-26",
          title: '[Paper] “xRLHF: Efficient RLHF with Serverless Rollout Actors” accepted by SoCC ’26',
          description: "",
          section: "News",},{id: "news-dataset-excited-to-share-that-the-azure-kubernetes-service-aks-traces-accompanying-our-unipool-paper-are-now-publicly-available",
          title: '[Dataset] Excited to share that the Azure Kubernetes Service (AKS) traces accompanying our...',
          description: "",
          section: "News",},{id: "news-paper-xlora-enabling-low-latency-serverless-multi-lora-serving-accepted-by-nsdi-27",
          title: '[Paper] “xLoRA: Enabling Low-Latency Serverless Multi-LoRA Serving” accepted by NSDI ’27',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "projects-reef",
          title: 'REEF',
          description: "Infrastructure for continually self-improving agents",
          section: "Projects",handler: () => {
              window.location.href = "/projects/reef/";
            },},{id: "projects-azure-production-traces",
          title: 'Azure Production Traces',
          description: "Pod traces from Azure Kubernetes Service (AKS)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/unipool/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},];
