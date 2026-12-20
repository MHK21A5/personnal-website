// Native anchor links work without JavaScript; track the current section as enhancement.
(() => {
  const links = [...document.querySelectorAll('.portfolio-dock a[href^="#"]')];
  const sections = links.map(link => document.querySelector(link.hash));
  const compact = matchMedia('(max-width: 1023.98px)');
  let scheduled = false;
  function update() {
    const marker = window.innerHeight * 0.4;
    let active = 0;
    let nearest = -Infinity;
    sections.forEach((section, index) => {
      const top = section?.getBoundingClientRect().top;
      if (top <= marker && (!compact.matches || top >= nearest)) {
        active = index;
        nearest = top;
      }
    });
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  }
  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
})();

// Progressive project-gallery scaffold: current team portraits are temporary gallery content.
(() => {
  const cards = [...document.querySelectorAll('#crew .crew__card')];
  if (!cards.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'people-gallery';
  dialog.setAttribute('aria-labelledby', 'people-gallery-title');
  dialog.innerHTML = `
    <div class="people-gallery__panel">
      <button class="people-gallery__close" type="button" aria-label="Close gallery">×</button>
      <div class="people-gallery__project-head">
        <div class="people-gallery__project-copy">
          <p class="people-gallery__eyebrow">PROJECTS · PREVIEW GALLERY</p>
          <h2 class="people-gallery__title" id="people-gallery-title"></h2>
          <p class="people-gallery__note">A nine-image preview wall.</p>
        </div>
        <a class="people-gallery__github" href="#" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
      <div class="people-gallery__grid" aria-label="Eight image gallery"></div>
    </div>`;
  document.body.append(dialog);

  const title = dialog.querySelector('.people-gallery__title');
  const galleryEyebrow = dialog.querySelector('.people-gallery__eyebrow');
  const galleryGrid = dialog.querySelector('.people-gallery__grid');
  const galleryNote = dialog.querySelector('.people-gallery__note');
  const peopleScreens = cards.map(card => {
    const image = card.querySelector('.crew__photo img');
    return { src: image?.src || '', alt: image?.alt || 'Team portrait', label: card.querySelector('h3')?.textContent || 'Team portrait' };
  }).filter(item => item.src);
  let visibleItems = peopleScreens;
  function renderGallery() {
    galleryGrid.replaceChildren();
    visibleItems.forEach(item => {
      const figure = document.createElement('figure');
      figure.className = 'people-gallery__tile';
      if (item.ratio) figure.style.aspectRatio = item.ratio;
      const image = document.createElement('img');
      image.loading = 'lazy';
      image.decoding = 'async';
      image.src = item.preview || item.src;
      image.alt = item.alt;
      if (item.fit) image.classList.add('people-gallery__image--contain');
      if (item.preview) {
        image.dataset.full = item.src;
        figure.tabIndex = 0;
        figure.setAttribute('role', 'button');
        figure.setAttribute('aria-label', item.alt);
      }
      const caption = document.createElement('figcaption');
      caption.textContent = item.label;
      figure.append(image, caption);
      galleryGrid.append(figure);
    });
  }
  let viewer;
  function loadViewer() {
    if (viewer) return;
    viewer = document.createElement('script');
    viewer.src = 'screenshot-viewer.js';
    viewer.onerror = () => { viewer = null; };
    document.head.append(viewer);
  }
  function openScreenshot(event) {
    const tile = event.target.closest('[role="button"]');
    if (!tile || (event.type === 'keydown' && !['Enter', ' '].includes(event.key))) return;
    event.preventDefault();
    loadViewer();
    const open = () => { if (dialog.open && tile.isConnected) galleryGrid.openScreenshot(tile); };
    if (galleryGrid.openScreenshot) open();
    else viewer.addEventListener('load', open, { once: true });
  }
  galleryGrid.addEventListener('click', openScreenshot);
  galleryGrid.addEventListener('keydown', openScreenshot);
  let lockedScrollY = 0;
  function lockPage() {
    lockedScrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  }
  function unlockPage() {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    window.scrollTo({ top: lockedScrollY, behavior: 'instant' });
  }
  // Add projects here in display order, one per existing card slot.
  // Copy an entry, set accent to RGB, and list [filename, caption] pairs.
  // Optional: mark (dark-background icon), logoPadding (for padded artwork),
  // markWidth, markPosition and markSize (for cropping a combined logo).
  const projects = [
    {
      name: 'Assess', folder: 'assets/', logo: 'optimized/assess-logo-680.webp',
      accent: [237, 0, 37], mark: '/assets/assess-mark-dark.svg', markWidth: '1.4em', markHeight: '1em', markSize: 'contain',
      github: '',
      scrollStack: false,
      descriptor: 'AI-powered learning assessment platform',
      summary: 'Create, assign, and analyze quizzes and coding challenges in one learning workspace.',
      highlights: [
        'AI-generated quizzes and coding tasks.',
        'Question bank, quiz builder, and coding challenges.',
        'Role-based workspaces, team tracking, and assessment analytics.'
      ],
      stack: ['React · Vite · Tailwind', 'PHP · Symfony', 'MySQL', 'JWT', 'Gemini AI'],
      note: 'Product and admin experience',
      screens: [
        ['01-MHK-platform.png', 'Platform overview'], ['02-Sign-in.png', 'Sign-in'], ['03-Admin-analytics.png', 'Admin analytics'],
        ['05-Question-bank.png', 'Question bank'], ['07-Quiz-builder.png', 'Quiz builder'], ['09-AI-task-generation.png', 'AI task generation'],
        ['10-Challenge-builder.png', 'Challenge builder'], ['12-User-roles-and-access.png', 'User roles and access'], ['13-Assessment-history.png', 'Assessment history']
      ]
    },
    {
      name: 'Techalu+', folder: 'assets/techalu/', logo: '../optimized/logo-680.webp',
      accent: [240, 174, 20], mark: '/assets/marks/techalu-mark.png', markWidth: '1.4em', markHeight: '1em', markSize: 'contain',
      github: 'https://github.com/MHK21A5/platforme-de-recrutement-devops',
      descriptor: 'Technical recruitment platform',
      summary: 'Recruiters can post jobs, screen CVs and schedule interviews from each application.',
      highlights: [
        'ATS scores show how skills, experience and education match a role.',
        'Video interviews include chat, screen sharing and tab alerts.',
        'AI generates role-specific tips and timed quizzes with feedback.'
      ],
      stack: [
        'React · Vite', 'Node.js · Express', 'MongoDB', 'Socket.IO · WebRTC', 'Ollama · Qwen',
        'Azure · Caddy', 'Grafana', 'Prometheus', 'Loki · Promtail', 'Node Exporter · cAdvisor',
        'Git · Jenkins', 'Docker · Docker Compose', 'Ansible', 'Nginx'
      ],
      note: 'Jenkins deploys with Docker Compose to Azure. Ansible manages recovery. Prometheus, Grafana and Loki track metrics and logs.',
      screens: [
        ['sign-in.png', 'Sign in'],
        ['publish-a-job.png', 'Publish a job'],
        ['candidate-job-search.png', 'Candidate job search'],
        ['cv-matching-and-application-alerts.png', 'CV matching and application alerts'],
        ['interview-calendar.png', 'Interview calendar'],
        ['live-interview-chat.png', 'Live interview chat'],
        ['tab-switch-alert.png', 'Tab switch alert'],
        ['video-calls-and-screen-sharing.png', 'Video calls and screen sharing'],
        ['timed-technical-quiz.png', 'Timed technical quiz'],
        ['ai-preparation-and-quiz-feedback.png', 'AI preparation and quiz feedback'],
        ['devops-architecture.png', 'DevOps architecture'],
        ['jenkins-pipeline.png', 'Jenkins pipeline'],
        ['azure-deployment.png', 'Azure deployment'],
        ['prometheus-targets.png', 'Prometheus targets'],
        ['grafana-error-alerts.jpg', 'Grafana error alerts'],
        ['rollback-and-recovery.png', 'Rollback and recovery'],
        ['ansible-configuration-check.png', 'Ansible configuration check']
      ]
    },
    {
      name: 'GiveCircle', folder: 'assets/givecircle/', logo: '../optimized/givecircle-openstack-logo-680.webp', mark: '/assets/marks/givecircle-mark.png',
      accent: [21, 109, 88], markWidth: '1.15em', markHeight: '1.15em', markSize: 'contain',
      descriptor: 'Community donations and delivery platform',
      summary: 'A donation platform connecting communities, donors, associations and delivery teams, backed by an OpenStack and Kubernetes infrastructure.',
      highlights: [
        'Donation marketplace, causes, community posts and association requests.',
        'Admin workflows for users, donations, sponsorships, contracts and deliveries.',
        'OpenStack infrastructure, Kubernetes deployment and Prometheus/Grafana monitoring.'
      ],
      scrollStack: true,
      stack: ['OpenStack', 'KVM', 'Heat · IaC', 'Swift · Cinder', 'Ansible', 'SSH · Playbooks',
        'Docker', 'Kubernetes', 'Auto-scaling · Self-healing', 'Spring Boot', 'Angular 21', 'MySQL',
        'Tailwind CSS', 'JWT', 'Prometheus', 'Grafana', 'Jenkins · GitHub Actions', 'ngrok'],
      note: 'Full-stack donation platform and private-cloud infrastructure',
      screens: [
        ['stack-overview.svg', 'Technology stack overview'],
        ['01-login.webp', 'GiveCircle sign in'],
        ['02-signup.webp', 'Create an account'],
        ['03-infrastructure-dashboard.webp', 'Infrastructure dashboard'],
        ['04-donation-causes.webp', 'Donation causes'],
        ['05-donation-home.webp', 'Donation homepage'],
        ['06-community-feed.webp', 'Community feed'],
        ['07-social-feed.webp', 'Community and assistant'],
        ['08-donation-list.webp', 'Available donations'],
        ['09-active-causes.webp', 'Active donation causes'],
        ['10-admin-dashboard.webp', 'Admin dashboard'],
        ['11-user-management.webp', 'User management'],
        ['12-community-dashboard.webp', 'Community dashboard'],
        ['13-post-moderation.webp', 'Post moderation'],
        ['14-donation-management.webp', 'Donation management'],
        ['15-request-management.webp', 'Donation request management'],
        ['16-live-delivery-map.webp', 'Live delivery map'],
        ['17-sponsorship-requests.webp', 'Sponsorship requests'],
        ['18-contracts-and-notifications.webp', 'Contracts and notifications'],
        ['19-openstack-instances.jpg', 'OpenStack instances'],
        ['20-openstack-kubernetes-architecture.jpg', 'OpenStack and Kubernetes architecture'],
        ['21-openstack-network-topology.jpg', 'OpenStack network topology'],
        ['22-kubernetes-cluster-status.jpg', 'Kubernetes cluster status'],
        ['23-cicd-pipeline.jpg', 'CI/CD pipeline'],
        ['24-ngrok-and-service-requests.jpg', 'Tunnel and service requests'],
        ['25-openstack-network-topology-detail.jpg', 'OpenStack network topology detail'],
        ['26-openstack-overview.jpg', 'OpenStack overview'],
        ['27-docker-compose-services.jpg', 'Docker Compose services'],
        ['28-grafana-kubernetes-dashboard.jpg', 'Grafana Kubernetes dashboard'],
        ['29-kubernetes-monitoring.jpg', 'Kubernetes monitoring']
      ]
    },
    null,
    {
      name: 'AURUM', folder: 'assets/aurum/', logo: 'aurum-logo-black.svg',
      mark: '/assets/marks/aurum-mark.png', markWidth: '1.6em', markHeight: '1em',
      markPosition: 'center', markSize: 'contain', markVerticalAlign: '-.12em',
      accent: [255, 208, 86], logoAspect: '4.87 / 1',
      descriptor: 'Gold · Crypto · Machine learning',
      summary: 'Analyze gold and cryptocurrency markets, compare machine learning forecasts, and track portfolio performance in one intelligent financial platform.',
      highlights: [
        'Eight forecasting models and benchmarks with interactive performance comparisons.',
        'Market regime detection, historical backtesting, and cross-asset analytics.',
        'Personalized portfolios, automated market updates, and data exports.'
      ],
      scrollStack: true,
      stack: ['Python', 'PyTorch', 'ARIMA', 'LSTM', 'KNN', 'XGBoost', 'N-BEATS', 'Ridge',
        'Pandas · NumPy', 'SQLite', 'JavaScript'],
      note: 'Gold and crypto analysis, machine-learning forecasts and portfolio tracking',
      screens: [
        ['01-login.png', 'AURUM sign in'],
        ['02-portfolio.png', 'Portfolio performance'],
        ['03-compare.png', 'Compare markets'],
        ['04-predictions.png', 'Holdout predictions'],
        ['05-regimes.png', 'Market regimes'],
        ['06-data.png', 'Clean and export market data'],
        ['07-market-overview.png', 'Market overview'],
        ['08-gold-history-and-backtest.png', 'Gold history and backtest'],
        ['09-currency-and-trade-calculators.png', 'Currency and trade calculators'],
        ['10-btc-history-and-backtest.png', 'Bitcoin history and backtest'],
        ['11-eth-history-and-backtest.png', 'Ethereum history and backtest'],
        ['12-sol-history-and-backtest.png', 'Solana history and backtest'],
        ['13-gold-vs-bitcoin-90-days.png', 'Gold vs Bitcoin · 90 days'],
        ['14-ml-lab-full.png', 'Machine-learning model evaluation'],
        ['15-model-KNN.png', 'KNN forecast'],
        ['16-model-XGBoost.png', 'XGBoost forecast'],
        ['17-model-Historical-mean.png', 'Historical mean forecast'],
        ['18-model-ARIMA-1-1-0.png', 'ARIMA forecast'],
        ['19-model-LSTM.png', 'LSTM forecast'],
        ['20-model-Flat-baseline.png', 'Flat baseline forecast'],
        ['21-model-Ridge.png', 'Ridge forecast'],
        ['22-model-N-BEATS.png', 'N-BEATS forecast'],
        ['23-solana-regime-analysis.png', 'Solana regime analysis'],
        ['24-ethereum-json-export.png', 'Ethereum data export'],
        ['25-learning-library.png', 'Learning library'],
        ['26-guide-gold.png', 'Gold field guide'],
        ['27-guide-btc.png', 'Bitcoin field guide'],
        ['28-guide-eth.png', 'Ethereum field guide'],
        ['29-guide-sol.png', 'Solana field guide'],
        ['30-registration.png', 'Create an AURUM account'],
        ['31-portfolio-ines_trabelsi.png', 'Investor portfolio detail']
      ]
    },
    {
      name: 'CommonGround', folder: 'assets/commonground/', logo: '../optimized/commonground-logo-680.webp',
      mark: '/assets/marks/commonground-mark.png', markWidth: '1.15em', markHeight: '1em',
      markPosition: 'center', markSize: 'contain', markVerticalAlign: '-.13em',
      accent: [235, 24, 55], logoAspect: '1 / 1',
      descriptor: 'Stay. Share. Go.',
      summary: 'A community marketplace for stays, tools, local services, and shared rides.',
      highlights: [
        'Browse stays, rent tools, and book local services through a responsive marketplace.',
        'Search community rides; signed-in users can publish rides, reserve seats, and cancel reservations.',
        'Role-based admin screens cover users, rides, services, tools, bookings, reports, and analytics.'
      ],
      stack: ['PHP 8.2', 'Symfony 6.4', 'Twig', 'Doctrine ORM', 'SQL', 'Tailwind CSS', 'Stimulus · AssetMapper'],
      note: 'Smart rental marketplace for stays, tools, services and shared rides',
      screens: [
        ['home-stays.png', 'Stays marketplace'],
        ['login-redesign.png', 'Login redesign'],
        ['registration-redesign.png', 'Registration redesign'],
        ['rides-demo.png', 'Shared rides'],
        ['rides-paris-search.png', 'Search rides from Paris'],
        ['services-all.png', 'Local services'],
        ['services-cleaning-filter.png', 'Filter cleaning services'],
        ['tools-demo-full.png', 'Full tools marketplace'],
        ['tool-detail-demo.png', 'Tool detail and rental']
      ]
    },
    {
      name: 'AgentShield', folder: 'assets/agentshield/', logo: '../agentshield-card-logo.webp', mark: '/assets/marks/agentshield-shield.png', markWidth: '1.03em', markHeight: '1.2em', markSize: 'contain', logoAlt: 'AgentShield logo',
      accent: [0, 174, 239], logoAspect: '1 / 1',
      github: 'https://github.com/MHK21A5/aiagentstack-hakathon',
      descriptor: 'Human-in-the-loop AI agent security',
      summary: 'A Kubernetes execution-contract and policy-gating control plane for keeping operators in command of AI agents.',
      highlights: [
        'Scoped execution contracts define targets and permitted tools.',
        'Policy gates classify actions as ALLOW, REVIEW or BLOCK.',
        'Human approvals and an audit trail for sensitive operations.'
      ],
      stack: ['Python', 'FastAPI', 'React', 'Kubernetes', 'MCP'],
      note: 'Agent Stack 48 · AI agents · Kubernetes',
      screens: [
        ['01.png', 'AgentShield control center', '2 / 1'],
        ['02.png', 'Advisory council and pending approval', '2 / 1'],
        ['03.png', 'Cluster state and rollout progress', '2 / 1'],
        ['04.png', 'Cluster pods and RBAC isolation', '2 / 1'],
        ['05.png', 'Bounded pod logs', '2 / 1'],
        ['06.png', 'Alert manager overview', '2 / 1'],
        ['07.png', 'Active alerts and incident triage', '2 / 1'],
        ['08.png', 'Execution contract', '2 / 1'],
        ['09.png', 'Execution contract details', '2 / 1'],
        ['10.png', 'Pending approvals', '2 / 1'],
        ['11.png', 'Audit log', '2 / 1'],
        ['12.png', 'Audit event verification proof', '2 / 1'],
        ['13.png', 'MCP gateway policy', '2 / 1'],
        ['14.png', 'Typed MCP tool catalog', '2 / 1'],
        ['15.png', 'Explicit block rules', '2 / 1'],
        ['16.png', 'AgentShield operator sign-in', '2 / 1']
      ]
    },
    {
      name: 'TILI', folder: 'assets/', logo: 'tili-logo.webp', logoAlt: 'TILI by MARATECH logo', logoAspect: '2581 / 250', mark: '/assets/optimized/tili-logo-640.webp', markWidth: '2.5em', markHeight: '1em', markSize: 'contain',
      accent: [21, 175, 205], accentHover: [20, 155, 180], edgeLight: [56, 190, 215], buttonInk: '#1b2333',
      github: 'https://github.com/ntpersonal/hackathon2',
      descriptor: 'Internal management platform',
      summary: 'A collaboration platform for the Tunisia Inclusive Labor Institute, bringing teams, projects, tasks and documents together.',
      highlights: [
        'Role-based workspaces for administrators, project leads and members.',
        'Projects, teams, tasks, meetings and shared documents.',
        'Calendar, notifications and French/English interface.'
      ],
      stack: ['React · TypeScript', 'Material UI', 'Node.js · Express', 'MySQL', 'JWT'],
      note: 'Built during a 42-hour hackathon',
      screens: [
        ['12-sign-in.png', 'Sign in', '16 / 10'],
        ['11-member-dashboard.png', 'Member dashboard', '16 / 10'],
        ['02-projects.png', 'Projects list', '16 / 10'],
        ['03-project-tasks.png', 'Project tasks', '16 / 10'],
        ['04-scrum-board.png', 'Scrum board', '16 / 10'],
        ['05-team-management.png', 'Team management', '16 / 10'],
        ['06-documents.png', 'Documents', '16 / 10'],
        ['13-meeting-list.png', 'Meeting list', '16 / 10'],
        ['07-meetings.png', 'Meetings', '16 / 10'],
        ['14-video-meeting-room.png', 'Video meeting room', '16 / 10'],
        ['08-calendar.png', 'Calendar', '16 / 10'],
        ['09-events.png', 'Events', '16 / 10'],
        ['15-voice-control.png', 'Voice control', '16 / 10'],
        ['16-text-to-speech.png', 'Text to speech', '16 / 10'],
        ['10-profile.png', 'Profile', '16 / 10']
      ]
    },
    {
      name: 'IrisV2', folder: 'assets/irisv2/', logo: 'mains-attentives-logo.png', mark: '/assets/irisv2/mains-attentives-logo.png', markWidth: '1.45em', markHeight: '1em', markSize: 'contain',
      logoAlt: 'Mains Attentives logo', accent: [54, 87, 174], logoAspect: '250 / 108',
      github: 'https://github.com/MHK21A5/IrisV2-main',
      descriptor: 'Mains Attentives · Management platform',
      summary: 'A Qt desktop application for managing employees, restaurants, beneficiaries, donations, events and tools, alongside an Arduino parking-system prototype.',
      highlights: [
        'Dashboards and lists for employees, restaurants, beneficiaries, donations and events.',
        'Tools area with calculator and task-list workflows.',
        'Arduino-based parking-system prototype.'
      ],
      stack: ['C++', 'Qt Widgets', 'Qt SQL', 'Qt Charts', 'Arduino'],
      note: 'Mains Attentives · Desktop application and Arduino prototype',
      screens: [
        ['01-employee-dashboard.png', 'Employee dashboard', '16 / 9'],
        ['02-restaurants-list.png', 'Restaurants list', '16 / 9'],
        ['03-employees-list.png', 'Employees list', '16 / 9'],
        ['04-employee-dashboard.png', 'Employee dashboard actions', '16 / 9'],
        ['05-add-restaurant.png', 'Add restaurant', '16 / 9'],
        ['06-events-list.png', 'Events list', '16 / 9'],
        ['07-donations-list.png', 'Donations list', '16 / 9'],
        ['08-beneficiaries-list.png', 'Beneficiaries list', '16 / 9'],
        ['09-tools-dashboard.png', 'Tools dashboard', '16 / 9'],
        ['arduino-parking-system.jpg?v=2', 'Arduino parking-system prototype', '3 / 4']
      ]
    }
  ];
  // Align projects array with the 9 crew cards (all projects now)
  // The projects array has 9 entries with null at index 3; actual projects at indices 0,1,2,4,5,6,7,8
  // Sportify will be added at index 9
  const alignedProjects = [
    projects[0], // Assess
    projects[1], // Techalu+
    projects[2], // GiveCircle
    projects[4], // AURUM (index 4, skipping null at 3)
    projects[5], // CommonGround
    projects[6], // AgentShield
    projects[7], // TILI
    projects[8],  // IrisV2
    {  // Sportify (placeholder - to be filled in later)
      name: 'Sportify', folder: 'assets/', logo: 'sportify.png',
      accent: [0, 120, 215], logoAspect: '1 / 1',
      github: '',
      descriptor: 'Sports platform',
      summary: 'A platform for sports activities and community.',
      highlights: [
        'Feature 1',
        'Feature 2',
        'Feature 3'
      ],
      stack: ['TBD'],
      note: 'Sports platform - details to be added',
      screens: []
    }
  ];
  const marks = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    target.style.setProperty('--mark', target.dataset.mark);
    marks.unobserve(target);
  }), { rootMargin: '600px' });
  cards.forEach((card, index) => {
    const image = card.querySelector('.crew__photo img');
    const name = card.querySelector('h3')?.textContent || 'Team member';
    const role = card.querySelector('p')?.textContent || '';
    const project = alignedProjects[index];
    if (project?.name === 'Sportify') {
      card.hidden = true;
      card.setAttribute('aria-hidden', 'true');
      return;
    }
    const cardTitle = project?.name || name;
    const flip = document.createElement('div');
    flip.className = 'crew__flip';
    const front = document.createElement('div');
    front.className = 'crew__face crew__face--front';
    const back = document.createElement('div');
    back.className = 'crew__face crew__face--back';
    while (card.firstChild) front.append(card.firstChild);
    if (project) {
      front.replaceChildren();
      front.classList.add('crew__face--project');
      const logo = project.logoText ? document.createElement('div') : document.createElement('img');
      logo.className = project.logoText ? 'crew__project-logo crew__project-wordmark' : 'crew__project-logo';
      const logoStage = document.createElement('div');
      logoStage.className = 'crew__project-logo-stage';
      logoStage.append(logo);
      const rgb = project.accent;
      const linear = rgb.map(v => v <= 10 ? v / 3294.6 : ((v / 255 + .055) / 1.055) ** 2.4);
      const luminance = .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2];
      card.style.setProperty('--button-ink', project.buttonInk || (luminance > .179 ? '#000' : '#fff'));
      card.style.setProperty('--edge-base', rgb.join(' '));
      card.style.setProperty('--edge-light', rgb.map(v => Math.min(255, v + 28)).join(' '));
      if (project.edgeLight) card.style.setProperty('--edge-light', project.edgeLight.join(' '));
      if (project.accentHover) card.style.setProperty('--accent-hover', project.accentHover.join(' '));
      if (project.mark) {
        const markUrl = project.mark && project.mark.startsWith('/') ? project.mark : project.folder + project.mark;
        card.dataset.mark = `url("${markUrl}")`;
        marks.observe(card);
      }
      if (project.logoPadding) card.style.setProperty('--logo-padding', project.logoPadding);
      if (project.logoAspect) card.style.setProperty('--logo-aspect', project.logoAspect);
      if (project.markWidth) card.style.setProperty('--mark-width', project.markWidth);
      if (project.markHeight) card.style.setProperty('--mark-height', project.markHeight);
      if (project.markPosition) card.style.setProperty('--mark-position', project.markPosition);
      if (project.markSize) card.style.setProperty('--mark-size', project.markSize);
      if (project.markVerticalAlign) card.style.setProperty('--mark-align', project.markVerticalAlign);
      if (project.logoText) {
        logo.textContent = project.logoText;
        logo.setAttribute('aria-label', project.logoText + ' logo');
      } else {
        logo.loading = 'lazy';
        logo.decoding = 'async';
        logo.src = project.folder + project.logo;
        logo.alt = project.logoAlt || cardTitle + ' logo';
      }
      const descriptor = document.createElement('p');
      descriptor.className = 'crew__project-descriptor';
      descriptor.textContent = project.descriptor;
      front.append(logoStage, descriptor);
    }
    const backName = document.createElement('h3');
    backName.className = 'm-text-5';
    backName.textContent = cardTitle;
    const backRole = document.createElement('p');
    backRole.className = 'm-text-7';
    backRole.textContent = project?.summary || role;
    const flipToggle = document.createElement('button');
    flipToggle.className = 'crew__flip-toggle';
    flipToggle.type = 'button';
    flipToggle.textContent = 'Details +';
    flipToggle.setAttribute('aria-label', `Show details for ${cardTitle}`);
    flipToggle.addEventListener('click', () => card.classList.toggle('is-flipped'));
    flipToggle.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.classList.toggle('is-flipped');
      }
    });
    front.append(flipToggle);
    const note = document.createElement('p');
    note.className = 'crew__preview-note';
    note.textContent = project ? '' : 'This space is ready for project details and screenshots.';
    
    const open = document.createElement('button');
    open.className = 'crew__gallery-open';
    open.type = 'button';
    open.textContent = project ? 'See screenshots' : 'See photos';
    open.setAttribute('aria-label', `See ${project ? 'screenshots' : 'photos'} for ${cardTitle}`);
    open.addEventListener('click', () => {
      title.textContent = project ? `${cardTitle} · Product screenshots` : `${name} · Photo wall`;
      galleryEyebrow.textContent = project ? `PROJECT ${String(index + 1).padStart(2, '0')} · PRODUCT SHOWCASE` : 'PEOPLE · PORTRAIT GALLERY';
      dialog.classList.toggle('people-gallery--project', Boolean(project));
      dialog.classList.toggle('people-gallery--givecircle', project?.name === 'GiveCircle');
      dialog.classList.toggle('people-gallery--irisv2', project?.name === 'IrisV2');
      dialog.style.setProperty('--edge-base', project ? project.accent.join(' ') : '237 0 37');
      dialog.style.setProperty('--edge-light', project?.edgeLight ? project.edgeLight.join(' ') : '255 38 68');
      dialog.style.setProperty('--accent-hover', project?.accentHover ? project.accentHover.join(' ') : '');
      const githubLink = dialog.querySelector('.people-gallery__github');
      githubLink.href = project?.github || '#';
      githubLink.hidden = !project?.github;
      if (project) loadViewer();
      visibleItems = project ? project.screens.map(([file, label, ratio]) => ({
        src: project.folder + file, label, alt: `${cardTitle} — ${label}`,
        preview: file.endsWith('.svg') ? project.folder + file :
          project.folder.replace('assets/', 'assets/previews/') + file.replace(/\.[^.]+$/, '.webp'),
        fit: file.endsWith('.svg'), ratio
      })) : peopleScreens;
      galleryNote.textContent = project ? `${cardTitle} · ${project.note}` : 'Team portrait preview';
      galleryGrid.setAttribute('aria-label', project ? cardTitle + ' screenshots' : 'Six image gallery');
      renderGallery();
      lockPage();
      dialog.showModal();
      dialog.querySelector('.people-gallery__panel').scrollTop = 0;
    });
    const backToggle = document.createElement('button');
    backToggle.className = 'crew__flip-toggle crew__flip-toggle--back';
    backToggle.type = 'button';
    backToggle.textContent = 'Back';
    backToggle.addEventListener('click', () => card.classList.remove('is-flipped'));
    backToggle.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.classList.remove('is-flipped');
      }
    });
    if (project) {
      const highlightsTitle = document.createElement('h4');
      highlightsTitle.className = 'crew__project-label';
      highlightsTitle.textContent = 'HIGHLIGHTS';
      const highlights = document.createElement('ul');
      highlights.className = 'crew__project-highlights';
      project.highlights.forEach(text => { const item = document.createElement('li'); item.textContent = text; highlights.append(item); });
      const techTitle = document.createElement('h4');
      techTitle.className = 'crew__project-label';
      techTitle.textContent = 'CORE STACK';
      const tech = document.createElement('div');
      tech.className = 'crew__project-tech';
      if (project.scrollStack !== false) {
        tech.classList.add('crew__project-tech--scroll');
        tech.tabIndex = 0;
        tech.setAttribute('role', 'region');
        tech.setAttribute('aria-label', cardTitle + ' core stack, scroll horizontally');
        tech.addEventListener('wheel', event => {
          if (event.ctrlKey || event.shiftKey || event.deltaX || !event.deltaY) return;
          const start = tech.scrollLeft;
          const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? tech.clientWidth : 1;
          tech.scrollLeft += event.deltaY * unit;
          if (tech.scrollLeft !== start) event.preventDefault();
        }, { passive: false });
      }
      project.stack.forEach(label => {
        const tag = document.createElement('span');
        tag.textContent = label;
        tech.append(tag);
      });
      let stackRow = tech;
      if (project.scrollStack !== false) {
        stackRow = document.createElement('div');
        stackRow.className = 'crew__stack-row';
        const arrow = document.createElement('button');
        arrow.type = 'button';
        const updateArrow = () => {
          const end = tech.scrollLeft + tech.clientWidth >= tech.scrollWidth - 1;
          arrow.textContent = end ? '←' : '→';
          arrow.setAttribute('aria-label', end ? 'Return to first technology' : 'Show more technologies');
        };
        arrow.addEventListener('click', () => {
          tech.scrollTo({
            left: arrow.textContent === '←' ? 0 : tech.scrollLeft + tech.clientWidth * .8,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
          });
        });
        tech.addEventListener('scroll', updateArrow);
        stackRow.append(tech, arrow);
        new ResizeObserver(() => {
          arrow.hidden = tech.scrollWidth <= stackRow.clientWidth;
          stackRow.style.gridTemplateColumns = arrow.hidden ? 'minmax(0, 1fr)' : '';
          updateArrow();
        }).observe(tech);
      }
      back.append(backName, backRole, highlightsTitle, highlights, techTitle, stackRow, open, backToggle);
    } else back.append(backName, backRole, note, open, backToggle);
    flip.append(front, back);
    card.append(flip);
    card.classList.add('crew__card--flip');
    if (image) image.loading = 'lazy';
  });

  dialog.querySelector('.people-gallery__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => { if (event.key === 'Escape') dialog.close(); });
  dialog.addEventListener('close', unlockPage);
})();

// Project team popover renders the contributors assigned to the selected project.
(() => {
  const openButtons = [...document.querySelectorAll('#feature .feature__team-open')];
  const dialog = document.querySelector('.feature-team');
  const list = dialog?.querySelector('.feature-team__list');
  const closeButton = dialog?.querySelector('.feature-team__close');
  if (!openButtons.length || !dialog || !list || !closeButton) return;
  const teams = {
    agentshield: [
      { name: 'Baha Jbali', handle: 'Bahajbeli', href: 'https://github.com/Bahajbeli', avatar: 'assets/optimized/baha-jbali-112.webp' },
      { name: 'Yassine Ben Ammar', handle: 'ntpersonal', href: 'https://github.com/ntpersonal', avatar: 'assets/optimized/yassine-ben-ammar-112.webp' },
    ],
    tili: [
      { name: 'Yassine Ben Ammar', handle: 'ntpersonal', href: 'https://github.com/ntpersonal', avatar: 'assets/optimized/yassine-ben-ammar-112.webp' },
      { name: 'Mohamed Amine Jery', handle: 'Wiizin', href: 'https://github.com/Wiizin', avatar: 'https://avatars.githubusercontent.com/u/115193656?v=4' },
    ],
  };
  const renderMembers = teamName => {
    list.replaceChildren();
    (teams[teamName] || []).forEach(person => {
      const member = document.createElement('div');
      member.className = 'feature-team__member';
      const portrait = document.createElement('img');
      portrait.width = portrait.height = 46;
      portrait.decoding = 'async';
      portrait.loading = 'lazy';
      portrait.src = person.avatar;
      portrait.alt = `${person.name} avatar`;
      const profile = document.createElement('a');
      profile.href = person.href;
      profile.target = '_blank';
      profile.rel = 'noopener noreferrer';
      profile.className = 'feature-team__profile';
      const label = document.createElement('span');
      label.textContent = person.name;
      const handle = document.createElement('small');
      handle.textContent = person.handle;
      profile.append(label, handle);
      member.append(portrait, profile);
      list.append(member);
    });
  };
  const compact = matchMedia('(max-width: 1023.98px)');
  const showBeside = button => {
    renderMembers(button.dataset.team);
    if (compact.matches) {
      dialog.style.removeProperty('left');
      dialog.style.removeProperty('top');
      dialog.showModal();
      list.scrollTop = 0;
      return;
    }
    if (!dialog.open) dialog.show();
    const rect = button.getBoundingClientRect();
    const panelWidth = dialog.getBoundingClientRect().width;
    const gap = 12;
    let left = rect.right + gap;
    if (left + panelWidth > window.innerWidth - 16) left = rect.left - panelWidth - gap;
    left = Math.max(16, Math.min(left, window.innerWidth - panelWidth - 16));
    const panelHeight = dialog.getBoundingClientRect().height;
    const top = Math.max(16, Math.min(rect.top, window.innerHeight - panelHeight - 16));
    dialog.style.left = `${left}px`;
    dialog.style.top = `${top}px`;
  };
  const closeOnScroll = () => { if (dialog.open && !compact.matches) dialog.close(); };
  compact.addEventListener('change', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (!compact.matches || event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  openButtons.forEach(button => button.addEventListener('click', () => showBeside(button)));
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => { if (event.key === 'Escape') dialog.close(); });
  document.addEventListener('pointerdown', event => {
    if (dialog.open && !dialog.contains(event.target) && !openButtons.some(button => button.contains(event.target))) dialog.close();
  });
  window.addEventListener('scroll', closeOnScroll, true);
  window.addEventListener('resize', closeOnScroll);
})();

// Featured projects are changed only by the explicit arrow controls.
(() => {
  const carousel = document.querySelector('#feature .feature__stage');
  if (!carousel) return;
  const posters = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    target.poster = target.dataset.poster;
    posters.unobserve(target);
  }), { rootMargin: '600px' });
  carousel.querySelectorAll('video[data-poster]').forEach(video => posters.observe(video));
  const projects = [...carousel.querySelectorAll('.feature__project')];
  const count = carousel.querySelector('.feature__count');
  const previous = carousel.querySelector('.feature__previous');
  const next = carousel.querySelector('.feature__next');
  if (projects.length < 2 || !count || !previous || !next) return;
  let active = projects.findIndex(project => !project.hidden);
  if (active < 0) active = 0;
  const show = index => {
    projects[active].hidden = true;
    const oldVideo = projects[active].querySelector('video');
    if (oldVideo) oldVideo.pause();
    active = (index + projects.length) % projects.length;
    projects[active].hidden = false;
    count.textContent = `${String(active + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;
    projects.forEach((project, i) => project.setAttribute('aria-label', `Project ${i + 1} of ${projects.length}`));
  };
  previous.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  carousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(active - 1); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); show(active + 1); }
  });
})();
