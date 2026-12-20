import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const ROOT = 'C:\\Users\\user\\Documents\\ChatGPT\\personnal-website';

// Projects and their screenshots as defined in portfolio.js
const PROJECTS = [
  { project: 'Assess', folder: 'assets/', screens: [
    ['01-MHK-platform.png', 'Platform overview'],
    ['02-Sign-in.png', 'Sign-in'],
    ['03-Admin-analytics.png', 'Admin analytics'],
    ['05-Question-bank.png', 'Question bank'],
    ['07-Quiz-builder.png', 'Quiz builder'],
    ['09-AI-task-generation.png', 'AI task generation'],
    ['10-Challenge-builder.png', 'Challenge builder'],
    ['12-User-roles-and-access.png', 'User roles and access'],
    ['13-Assessment-history.png', 'Assessment history'],
  ]},
  { project: 'Techalu+', folder: 'assets/techalu/', screens: [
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
    ['rollback-and-recovery.png', 'Rollback and recovery'],
    ['ansible-configuration-check.png', 'Ansible configuration check'],
  ]},
  { project: 'GiveCircle', folder: 'assets/givecircle/', screens: [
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
  ]},
  { project: 'AURUM', folder: 'assets/aurum/', screens: [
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
    ['31-portfolio-ines_trabelsi.png', 'Investor portfolio detail'],
  ]},
  { project: 'CommonGround', folder: 'assets/commonground/', screens: [
    ['home-stays.png', 'Stays marketplace'],
    ['login-redesign.png', 'Login redesign'],
    ['registration-redesign.png', 'Registration redesign'],
    ['rides-demo.png', 'Shared rides'],
    ['rides-paris-search.png', 'Search rides from Paris'],
    ['services-all.png', 'Local services'],
    ['services-cleaning-filter.png', 'Filter cleaning services'],
    ['tools-demo-full.png', 'Full tools marketplace'],
    ['tool-detail-demo.png', 'Tool detail and rental'],
  ]},
  { project: 'AgentShield', folder: 'assets/', screens: [
    ['agentshield-demo-poster.jpg', 'AgentShield demo preview'],
  ]},
  { project: 'TILI', folder: 'assets/', screens: [
    ['02-projects.png', 'Projects list', '16 / 9'],
    ['03-project-tasks.png', 'Project tasks', '16 / 9'],
    ['04-scrum-board.png', 'Scrum board', '16 / 9'],
    ['05-team-management.png', 'Team management', '16 / 9'],
    ['06-documents.png', 'Documents', '16 / 9'],
    ['07-meetings.png', 'Meetings', '16 / 9'],
    ['08-calendar.png', 'Calendar', '16 / 9'],
    ['09-events.png', 'Events', '16 / 9'],
    ['10-profile.png', 'Profile', '16 / 9'],
    ['11-member-dashboard.png', 'Member dashboard', '16 / 9'],
    ['12-sign-in.png', 'Sign in', '16 / 9'],
    ['13-meeting-list.png', 'Meeting list', '16 / 9'],
    ['14-video-meeting-room.png', 'Video meeting room', '16 / 9'],
    ['15-voice-control.png', 'Voice control', '16 / 9'],
    ['16-text-to-speech.png', 'Text to speech', '16 / 9'],
  ]},
  { project: 'IrisV2', folder: 'assets/irisv2/', screens: [
    ['01-employee-dashboard.png', 'Employee dashboard', '16 / 9'],
    ['02-restaurants-list.png', 'Restaurants list', '16 / 9'],
    ['03-employees-list.png', 'Employees list', '16 / 9'],
    ['04-employee-dashboard.png', 'Employee dashboard actions', '16 / 9'],
    ['05-add-restaurant.png', 'Add restaurant', '16 / 9'],
    ['06-events-list.png', 'Events list', '16 / 9'],
    ['07-donations-list.png', 'Donations list', '16 / 9'],
    ['08-beneficiaries-list.png', 'Beneficiaries list', '16 / 9'],
    ['09-tools-dashboard.png', 'Tools dashboard', '16 / 9'],
  ]},
];

const BLACK_THRESHOLD = 40;
const EDGE_FRACTION = 0.85;
const MIN_BAR_WIDTH = 1;
const AMBIGUITY_VARIANCE = 0.20;

function sourcePath(folder, file) {
  return path.join(ROOT, folder, file);
}

async function scanEdgeColumns(src, side) {
  const image = sharp(src);
  const { width, height } = await image.metadata();
  if (!width || !height) throw new Error(`Invalid dimensions: ${width}x${height}`);

  const left = side === 'left' ? 0 : width - 1;
  if (left < 0 || left >= width) throw new Error(`Invalid left: ${left}`);

  const strip = await image
    .extract({ left, top: 0, width: 1, height })
    .raw()
    .toBuffer();

  let blackCount = 0;
  let total = 0;
  const darknessValues = [];
  for (let y = 0; y < height; y++) {
    const idx = y * 3;
    const r = strip[idx];
    const g = strip[idx + 1];
    const b = strip[idx + 2];
    const avg = (r + g + b) / 3;
    darknessValues.push(avg / 255);
    total++;
    if (avg < BLACK_THRESHOLD) blackCount++;
  }

  const blackFraction = blackCount / total;
  const mean = darknessValues.reduce((a, b) => a + b, 0) / darknessValues.length;
  const variance = darknessValues.reduce((a, v) => a + (v - mean) ** 2, 0) / darknessValues.length;

  return { blackFraction, variance, mean, width, height };
}

async function findBarWidth(src, side, maxProbe) {
  const image = sharp(src);
  const { width, height } = await image.metadata();
  if (!width || !height || height <= 0) return 0;
  const probe = Math.min(maxProbe, Math.floor(width * 0.3), width - 1);
  if (probe <= 0) return 0;
  let barWidth = 0;

  for (let x = 0; x < probe; x++) {
    const left = side === 'left' ? x : width - 1 - x;
    if (left < 0 || left >= width) break;
    try {
      const strip = await image
        .extract({ left, top: 0, width: 1, height })
        .raw()
        .toBuffer();

      let blackCount = 0;
      for (let y = 0; y < height; y++) {
        const idx = y * 3;
        const avg = (strip[idx] + strip[idx + 1] + strip[idx + 2]) / 3;
        if (avg < BLACK_THRESHOLD) blackCount++;
      }

      if (blackCount / height >= EDGE_FRACTION) {
        barWidth = x + 1;
      } else {
        break;
      }
    } catch {
      break;
    }
  }

  return barWidth;
}

async function main() {
  const results = [];

  for (const proj of PROJECTS) {
    for (const [file, label] of proj.screens) {
      if (!file.toLowerCase().endsWith('.png')) continue;

      const src = sourcePath(proj.folder, file);
      if (!fs.existsSync(src)) {
        results.push({
          project: proj.project,
          file,
          size: 'missing',
          left: '-',
          right: '-',
          status: 'missing source',
        });
        continue;
      }

      let metadata;
      try {
        metadata = await sharp(src).metadata();
      } catch {
        results.push({
          project: proj.project,
          file,
          size: 'invalid',
          left: '-',
          right: '-',
          status: 'invalid image',
        });
        continue;
      }

      const size = `${metadata.width}×${metadata.height}`;

      let leftEdge, rightEdge;
      try {
        leftEdge = await scanEdgeColumns(src, 'left');
        rightEdge = await scanEdgeColumns(src, 'right');
      } catch {
        results.push({
          project: proj.project,
          file,
          size,
          left: '-',
          right: '-',
          status: 'scan error',
        });
        continue;
      }

      const leftAmbiguous = leftEdge.variance > AMBIGUITY_VARIANCE && leftEdge.blackFraction > 0.3 && leftEdge.blackFraction < 0.95;
      const rightAmbiguous = rightEdge.variance > AMBIGUITY_VARIANCE && rightEdge.blackFraction > 0.3 && rightEdge.blackFraction < 0.95;

      let leftCrop = 0;
      let rightCrop = 0;
      let status = 'no bars';

      if (leftEdge.blackFraction >= EDGE_FRACTION && !leftAmbiguous) {
        leftCrop = await findBarWidth(src, 'left', 200);
        if (leftCrop >= MIN_BAR_WIDTH) status = 'crop';
      } else if (leftAmbiguous) {
        status = 'ambiguous';
      }

      if (rightEdge.blackFraction >= EDGE_FRACTION && !rightAmbiguous) {
        rightCrop = await findBarWidth(src, 'right', 200);
        if (rightCrop >= MIN_BAR_WIDTH) status = status === 'crop' ? 'crop' : 'crop';
      } else if (rightAmbiguous) {
        status = status === 'crop' ? 'crop (right ambiguous)' : 'ambiguous';
      }

      if (leftAmbiguous && rightAmbiguous) status = 'ambiguous';

      results.push({
        project: proj.project,
        file,
        size,
        left: leftCrop > 0 ? leftCrop : '-',
        right: rightCrop > 0 ? rightCrop : '-',
        status,
      });
    }
  }

  const colWidths = {
    project: Math.max(...results.map(r => r.project.length), 'project'.length),
    file: Math.max(...results.map(r => r.file.length), 'file'.length),
    size: Math.max(...results.map(r => r.size.length), 'size'.length),
    status: Math.max(...results.map(r => r.status.length), 'status'.length),
  };

  const header = [
    'project'.padEnd(colWidths.project),
    'file'.padEnd(colWidths.file),
    'size'.padEnd(colWidths.size),
    'left'.padStart(6),
    'right'.padStart(7),
    'status'.padEnd(colWidths.status),
  ].join(' | ');

  const sep = [
    '-'.repeat(colWidths.project),
    '-'.repeat(colWidths.file),
    '-'.repeat(colWidths.size),
    '-'.repeat(6),
    '-'.repeat(7),
    '-'.repeat(colWidths.status),
  ].join('-|-');

  console.log('\nDRY RUN — Bezel detection (no files changed)\n');
  console.log(header);
  console.log(sep);

  for (const r of results) {
    console.log([
      r.project.padEnd(colWidths.project),
      r.file.padEnd(colWidths.file),
      r.size.padEnd(colWidths.size),
      String(r.left).padStart(6),
      String(r.right).padStart(7),
      r.status.padEnd(colWidths.status),
    ].join(' | '));
  }

  const crops = results.filter(r => r.status.startsWith('crop'));
  const ambiguous = results.filter(r => r.status === 'ambiguous');
  const noBars = results.filter(r => r.status === 'no bars');
  const missing = results.filter(r => r.status === 'missing source');

  console.log(`\nSummary: ${crops.length} to crop, ${ambiguous.length} ambiguous, ${noBars.length} no bars, ${missing.length} missing\n`);

  if (ambiguous.length > 0) {
    console.log('AMBIGUOUS (will be skipped):');
    for (const r of ambiguous) {
      console.log(`  ${r.project} / ${r.file}`);
    }
    console.log('');
  }

  fs.writeFileSync(
    path.join(ROOT, 'scripts', 'crop-results.json'),
    JSON.stringify(results, null, 2)
  );
}

main().catch(err => { console.error(err); process.exit(1); });