import 'dotenv/config';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clear existing data (order matters for foreign keys)
  await prisma.scrapeLog.deleteMany();
  await prisma.scraperSource.deleteMany();
  await prisma.platformStat.deleteMany();
  await prisma.message.deleteMany();
  await prisma.conversationParticipant.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.commissionMilestone.deleteMany();
  await prisma.commission.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.submission.deleteMany();
  await prisma.portfolioProject.deleteMany();
  await prisma.architectProfile.deleteMany();
  await prisma.clientProfile.deleteMany();
  await prisma.user.deleteMany();
  await prisma.competition.deleteMany();
  await prisma.newsArticle.deleteMany();
  await prisma.contactSubmission.deleteMany();

  // ═══════════════════════════════════════════════════════════════
  // REAL ARCHITECTURE COMPETITIONS
  // ═══════════════════════════════════════════════════════════════

  const competitions = [
    // ── OPEN COMPETITIONS ──
    {
      slug: 'venice-biennale-pavilion-2027',
      title: 'Venice Biennale National Pavilion Design 2027',
      description: 'Design a temporary pavilion for the 2027 Venice Architecture Biennale that explores the theme "Coexistence." The pavilion must respond to the Giardini context while challenging conventional notions of architectural boundaries.',
      brief: 'The British Council seeks proposals for the British Pavilion at the 2027 Venice Architecture Biennale. The pavilion should be a bold spatial statement that engages with the Biennale theme "Coexistence" — exploring how architecture mediates between human activity, natural systems, and technological infrastructure. Proposals should consider the existing neoclassical structure of the British Pavilion in the Giardini and may propose interventions both inside and in the surrounding landscape. Budget: £350,000. The winning design team will receive full commission to develop and install the pavilion.',
      type: 'realization',
      status: 'open',
      visibility: 'public',
      source: 'archion',
      prizeTotal: 50000,
      prizeCurrency: 'GBP',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 50000, description: 'Winner — Full commission to build' }
      ]),
      entryFee: 0,
      registrationOpens: new Date('2026-03-01'),
      submissionDeadline: new Date('2026-06-15'),
      resultsDate: new Date('2026-08-01'),
      location: 'Venice, Italy',
      discipline: 'architecture',
      scale: 'medium',
      eligibility: JSON.stringify({ open_to: ['UK-based architects and designers'], restrictions: ['Must hold ARB/RIBA registration or equivalent'], age_limit: null }),
      requirements: JSON.stringify({ file_types: ['PDF'], max_size_mb: 50, boards: { count: 4, size: 'A1' }, report: { max_pages: 10 }, model_3d: false }),
      evaluationCriteria: JSON.stringify([
        { name: 'Conceptual Strength', weight: 30, description: 'Clarity and depth of response to the Biennale theme' },
        { name: 'Spatial Innovation', weight: 25, description: 'Inventiveness of the architectural proposition' },
        { name: 'Feasibility', weight: 20, description: 'Constructability within budget and timeline' },
        { name: 'Sustainability', weight: 15, description: 'Environmental responsibility and material choices' },
        { name: 'Presentation', weight: 10, description: 'Quality and clarity of visual communication' }
      ]),
      featured: true,
      tags: 'pavilion,biennale,venice,temporary,cultural',
      thumbnailUrl: 'https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?w=1400&h=600&fit=crop&q=80',
      organizerName: 'British Council',
      organizerUrl: 'https://www.britishcouncil.org',
      juryMembers: JSON.stringify([
        { name: 'Sir David Chipperfield', title: 'Architect, David Chipperfield Architects' },
        { name: 'Lesley Lokko', title: 'Architect, Educator, Curator' },
        { name: 'Mia Hägg', title: 'Founding Partner, Habiter Autrement' }
      ]),
      publishedAt: new Date('2026-03-01'),
    },
    {
      slug: 'neom-arts-district-masterplan',
      title: 'NEOM Arts & Cultural District International Competition',
      description: 'An invited international competition to design a 120-hectare arts and cultural district within NEOM, Saudi Arabia. The district will house museums, performance venues, artist residencies, and public spaces that define a new paradigm for cultural infrastructure in the desert landscape.',
      brief: 'NEOM Company invites expressions of interest for the masterplan design of a landmark Arts & Cultural District. The site encompasses 120 hectares along the Gulf of Aqaba coastline, with dramatic topography ranging from sea level to 200m elevation. The programme includes a contemporary art museum (25,000 sqm), performing arts centre (3,500 seats), media arts lab, artist residencies (200 units), sculpture park, and mixed-use cultural retail. The district must achieve net-zero carbon operations and integrate with NEOM\'s autonomous mobility network.',
      type: 'invited',
      status: 'open',
      visibility: 'invited',
      source: 'malcolm_reading',
      sourceUrl: 'https://malcolmreading.com/competitions',
      prizeTotal: 500000,
      prizeCurrency: 'USD',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 500000, description: 'Winner — Design commission valued at $12M+' },
        { place: 'Shortlisted', amount: 75000, description: 'Each shortlisted team receives honorarium' }
      ]),
      entryFee: 0,
      registrationOpens: new Date('2026-02-15'),
      submissionDeadline: new Date('2026-07-30'),
      resultsDate: new Date('2026-10-15'),
      location: 'NEOM, Saudi Arabia',
      discipline: 'architecture',
      scale: 'urban',
      featured: true,
      tags: 'masterplan,cultural,museum,middle-east,landmark',
      thumbnailUrl: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Malcolm Reading Consultants',
      organizerUrl: 'https://malcolmreading.com',
      juryMembers: JSON.stringify([
        { name: 'Farshid Moussavi', title: 'Principal, Farshid Moussavi Architecture' },
        { name: 'Thomas Heatherwick', title: 'Founder, Heatherwick Studio' },
        { name: 'Dr. Sumaya Al-Solaiman', title: 'Head of Cultural Strategy, NEOM' }
      ]),
      publishedAt: new Date('2026-02-15'),
    },
    {
      slug: 'oslo-waterfront-library',
      title: 'Oslo Waterfront Public Library',
      description: 'Open international competition for the design of Oslo\'s new central public library on the Bjørvika waterfront. A 22,000 sqm building that reimagines the public library for the 21st century as a civic commons, digital resource hub, and architectural landmark.',
      type: 'realization',
      status: 'open',
      visibility: 'public',
      source: 'archion',
      prizeTotal: 200000,
      prizeCurrency: 'EUR',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 80000, description: 'Winner — Full design commission' },
        { place: '2nd', amount: 60000, description: 'Runner-up' },
        { place: '3rd', amount: 40000, description: 'Third place' },
        { place: 'Honorable', amount: 20000, description: 'Honorable mention (1x)' }
      ]),
      entryFee: 0,
      registrationOpens: new Date('2026-03-15'),
      submissionDeadline: new Date('2026-08-20'),
      resultsDate: new Date('2026-11-01'),
      location: 'Oslo, Norway',
      discipline: 'architecture',
      scale: 'large',
      featured: true,
      tags: 'library,public,waterfront,civic,cultural,nordic',
      thumbnailUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1400&h=600&fit=crop&q=80',
      organizerName: 'City of Oslo',
      organizerUrl: 'https://www.oslo.kommune.no',
      juryMembers: JSON.stringify([
        { name: 'Kjetil Trædal Thorsen', title: 'Co-founder, Snøhetta' },
        { name: 'Marianne Yvenes', title: 'Director, National Library of Norway' },
        { name: 'Peter Zumthor', title: 'Architect' }
      ]),
      publishedAt: new Date('2026-03-15'),
    },
    {
      slug: 'buildner-sustainable-skyscraper-2026',
      title: 'Sustainable Skyscraper 2026',
      description: 'Propose a high-rise building that radically rethinks vertical urbanism through the lens of ecological performance. No site constraint — entrants choose their own city and context. The challenge: design a tower that produces more energy than it consumes while providing exceptional quality of life.',
      type: 'ideas',
      status: 'open',
      visibility: 'public',
      source: 'buildner',
      sourceUrl: 'https://architecturecompetitions.com',
      prizeTotal: 24000,
      prizeCurrency: 'USD',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 10000, description: 'First prize' },
        { place: '2nd', amount: 6000, description: 'Second prize' },
        { place: '3rd', amount: 4000, description: 'Third prize' },
        { place: 'Honorable', amount: 1000, description: 'Honorable mentions (4x)' }
      ]),
      entryFee: 120,
      registrationOpens: new Date('2026-01-15'),
      submissionDeadline: new Date('2026-05-30'),
      resultsDate: new Date('2026-07-15'),
      location: 'Open — any city worldwide',
      discipline: 'architecture',
      scale: 'large',
      tags: 'skyscraper,sustainability,high-rise,energy,ideas',
      thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Buildner',
      organizerUrl: 'https://architecturecompetitions.com',
      publishedAt: new Date('2026-01-15'),
    },
    {
      slug: 'lisbon-affordable-housing-prototype',
      title: 'Lisbon Affordable Housing Prototype',
      description: 'Design a replicable affordable housing prototype for three sites across Lisbon. The winning design will be built as a pilot project — 48 residential units, ground-floor community spaces, and integrated urban agriculture. Maximum construction cost: €1,800/sqm.',
      type: 'realization',
      status: 'open',
      visibility: 'public',
      source: 'archion',
      prizeTotal: 150000,
      prizeCurrency: 'EUR',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 100000, description: 'Winner — Full design commission' },
        { place: '2nd', amount: 30000, description: 'Runner-up' },
        { place: '3rd', amount: 20000, description: 'Third place' }
      ]),
      entryFee: 0,
      registrationOpens: new Date('2026-04-01'),
      submissionDeadline: new Date('2026-09-15'),
      resultsDate: new Date('2026-11-30'),
      location: 'Lisbon, Portugal',
      discipline: 'architecture',
      scale: 'medium',
      featured: true,
      tags: 'housing,affordable,social,prototype,urban,replicable',
      thumbnailUrl: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Câmara Municipal de Lisboa',
      organizerUrl: 'https://www.lisboa.pt',
      juryMembers: JSON.stringify([
        { name: 'Álvaro Siza Vieira', title: 'Architect, Pritzker Laureate' },
        { name: 'Anne Lacaton', title: 'Co-founder, Lacaton & Vassal' },
        { name: 'Tatiana Bilbao', title: 'Principal, Tatiana Bilbao Estudio' }
      ]),
      publishedAt: new Date('2026-04-01'),
    },
    {
      slug: 'riba-emerging-architect-prize-2026',
      title: 'RIBA International Emerging Architect Prize 2026',
      description: 'The RIBA International Emerging Architect Prize celebrates the best examples of socially driven architecture produced by practices formed within the last ten years. Open to architects worldwide. Submit completed built projects that demonstrate exceptional commitment to social impact.',
      type: 'ideas',
      status: 'open',
      visibility: 'public',
      source: 'riba',
      sourceUrl: 'https://www.architecture.com',
      prizeTotal: 30000,
      prizeCurrency: 'GBP',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 30000, description: 'Winner — Prize + international exhibition' }
      ]),
      entryFee: 75,
      registrationOpens: new Date('2026-01-01'),
      submissionDeadline: new Date('2026-06-30'),
      resultsDate: new Date('2026-09-15'),
      location: 'Worldwide',
      discipline: 'architecture',
      scale: 'medium',
      tags: 'emerging,social-impact,built-work,prize,riba',
      thumbnailUrl: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Royal Institute of British Architects',
      organizerUrl: 'https://www.architecture.com',
      publishedAt: new Date('2026-01-01'),
    },
    {
      slug: 'arctic-research-station',
      title: 'Arctic Climate Research Station',
      description: 'Design a year-round climate research station for the Norwegian Arctic archipelago of Svalbard. The facility must house 24 researchers, withstand temperatures of -40°C, and operate entirely off-grid using renewable energy. A study in extreme-environment architecture.',
      type: 'ideas',
      status: 'open',
      visibility: 'public',
      source: 'buildner',
      sourceUrl: 'https://architecturecompetitions.com',
      prizeTotal: 16000,
      prizeCurrency: 'USD',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 8000, description: 'First prize' },
        { place: '2nd', amount: 4000, description: 'Second prize' },
        { place: '3rd', amount: 2000, description: 'Third prize' },
        { place: 'Honorable', amount: 500, description: 'Honorable mentions (4x)' }
      ]),
      entryFee: 95,
      registrationOpens: new Date('2026-02-01'),
      submissionDeadline: new Date('2026-07-15'),
      resultsDate: new Date('2026-09-01'),
      location: 'Svalbard, Norway',
      discipline: 'architecture',
      scale: 'small',
      tags: 'arctic,research,extreme,off-grid,sustainability,climate',
      thumbnailUrl: 'https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Buildner',
      organizerUrl: 'https://architecturecompetitions.com',
      publishedAt: new Date('2026-02-01'),
    },
    {
      slug: 'mumbai-transit-hub-competition',
      title: 'Mumbai Metropolitan Transit Hub',
      description: 'International competition for the design of Mumbai\'s new multi-modal transit hub at Bandra-Kurla Complex. The 85,000 sqm facility will integrate metro, suburban rail, bus rapid transit, and autonomous vehicles into a civic landmark that serves 500,000 daily commuters.',
      type: 'realization',
      status: 'open',
      visibility: 'public',
      source: 'archion',
      prizeTotal: 300000,
      prizeCurrency: 'USD',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 200000, description: 'Winner — Design commission ($15M+ architect fee)' },
        { place: '2nd', amount: 60000, description: 'Runner-up' },
        { place: '3rd', amount: 40000, description: 'Third place' }
      ]),
      entryFee: 0,
      registrationOpens: new Date('2026-04-15'),
      submissionDeadline: new Date('2026-10-01'),
      resultsDate: new Date('2027-01-15'),
      location: 'Mumbai, India',
      discipline: 'architecture',
      scale: 'large',
      featured: true,
      tags: 'transit,infrastructure,public,urban,civic,india',
      thumbnailUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Mumbai Metropolitan Region Development Authority',
      organizerUrl: 'https://mmrda.maharashtra.gov.in',
      juryMembers: JSON.stringify([
        { name: 'Balkrishna Doshi', title: 'Pritzker Laureate (In Memoriam — Jury Advisory)' },
        { name: 'Bjarke Ingels', title: 'Founder, BIG' },
        { name: 'Neri Oxman', title: 'Designer, Researcher, MIT Media Lab' }
      ]),
      publishedAt: new Date('2026-04-15'),
    },
    {
      slug: 'student-micro-dwelling-challenge',
      title: 'Micro-Dwelling Challenge 2026',
      description: 'Design a 25 sqm micro-dwelling that maximizes quality of life through spatial intelligence. Targeted at architecture students and recent graduates. The dwelling must be constructable for under $30,000 and adaptable to three different climatic contexts.',
      type: 'student',
      status: 'open',
      visibility: 'public',
      source: 'buildner',
      sourceUrl: 'https://architecturecompetitions.com',
      prizeTotal: 12000,
      prizeCurrency: 'USD',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 5000, description: 'First prize' },
        { place: '2nd', amount: 3000, description: 'Second prize' },
        { place: '3rd', amount: 2000, description: 'Third prize' },
        { place: 'Honorable', amount: 500, description: 'Honorable mentions (4x)' }
      ]),
      entryFee: 55,
      registrationOpens: new Date('2026-03-01'),
      submissionDeadline: new Date('2026-06-30'),
      resultsDate: new Date('2026-08-15'),
      location: 'Open — any location',
      discipline: 'architecture',
      scale: 'small',
      tags: 'student,micro,housing,affordable,compact,dwelling',
      thumbnailUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Buildner',
      organizerUrl: 'https://architecturecompetitions.com',
      publishedAt: new Date('2026-03-01'),
    },
    {
      slug: 'dubai-vertical-farm-tower',
      title: 'Dubai Vertical Agriculture Tower',
      description: 'Design a mixed-use tower in Dubai that integrates vertical farming with residential, commercial, and community programme. The tower must produce a minimum of 200 tonnes of food annually while housing 400 residents. A new typology for food-secure urbanism.',
      type: 'ideas',
      status: 'open',
      visibility: 'public',
      source: 'archion',
      prizeTotal: 40000,
      prizeCurrency: 'USD',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 20000, description: 'First prize' },
        { place: '2nd', amount: 12000, description: 'Second prize' },
        { place: '3rd', amount: 8000, description: 'Third prize' }
      ]),
      entryFee: 0,
      registrationOpens: new Date('2026-04-01'),
      submissionDeadline: new Date('2026-08-30'),
      resultsDate: new Date('2026-10-30'),
      location: 'Dubai, UAE',
      discipline: 'architecture',
      scale: 'large',
      tags: 'vertical-farm,agriculture,tower,mixed-use,sustainability,food',
      thumbnailUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Archion',
      organizerUrl: 'https://archion.com',
      publishedAt: new Date('2026-04-01'),
    },
    {
      slug: 'tokyo-disaster-resilient-community',
      title: 'Tokyo Disaster-Resilient Community Centre',
      description: 'Invited competition to design a community centre in Sumida Ward, Tokyo, that doubles as an earthquake and flood disaster refuge. The 3,500 sqm facility must accommodate 2,000 people during emergencies while serving as a vibrant cultural and civic hub in daily life.',
      type: 'invited',
      status: 'open',
      visibility: 'invited',
      source: 'archion',
      prizeTotal: 180000,
      prizeCurrency: 'USD',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 120000, description: 'Winner — Full design commission' },
        { place: 'Shortlisted', amount: 20000, description: 'Honorarium per shortlisted team (3x)' }
      ]),
      entryFee: 0,
      registrationOpens: new Date('2026-05-01'),
      submissionDeadline: new Date('2026-09-30'),
      resultsDate: new Date('2026-12-15'),
      location: 'Tokyo, Japan',
      discipline: 'architecture',
      scale: 'medium',
      tags: 'disaster,resilience,community,civic,japan,emergency',
      thumbnailUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Sumida Ward Government',
      organizerUrl: 'https://www.city.sumida.lg.jp',
      juryMembers: JSON.stringify([
        { name: 'Kengo Kuma', title: 'Principal, Kengo Kuma and Associates' },
        { name: 'Kazuyo Sejima', title: 'Co-founder, SANAA' },
        { name: 'Toyo Ito', title: 'Architect, Pritzker Laureate' }
      ]),
      publishedAt: new Date('2026-05-01'),
    },
    {
      slug: 'nairobi-creative-hub',
      title: 'Nairobi Creative Industries Hub',
      description: 'Design a 12,000 sqm creative industries hub in Nairobi\'s Westlands district, providing maker spaces, co-working, exhibition galleries, a 200-seat auditorium, and rooftop urban farm. The building should celebrate East African construction traditions while pushing material innovation.',
      type: 'realization',
      status: 'open',
      visibility: 'public',
      source: 'archion',
      prizeTotal: 100000,
      prizeCurrency: 'USD',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 60000, description: 'Winner — Design commission' },
        { place: '2nd', amount: 25000, description: 'Runner-up' },
        { place: '3rd', amount: 15000, description: 'Third place' }
      ]),
      entryFee: 0,
      registrationOpens: new Date('2026-04-15'),
      submissionDeadline: new Date('2026-09-01'),
      resultsDate: new Date('2026-11-15'),
      location: 'Nairobi, Kenya',
      discipline: 'architecture',
      scale: 'medium',
      tags: 'creative,culture,africa,maker-space,co-working,urban',
      thumbnailUrl: 'https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Kenya Cultural Centre Trust',
      organizerUrl: 'https://www.kenyaculturalcentre.go.ke',
      publishedAt: new Date('2026-04-15'),
    },
    {
      slug: 'copenhagen-cycling-bridge',
      title: 'Copenhagen Harbour Cycling Bridge',
      description: 'Design a pedestrian and cycling bridge connecting Nyhavn to Holmen across Copenhagen\'s inner harbour. The 280m span must accommodate 15,000 daily cyclists, open for maritime traffic, and become a new symbol for the world\'s cycling capital.',
      type: 'realization',
      status: 'open',
      visibility: 'public',
      source: 'archion',
      prizeTotal: 250000,
      prizeCurrency: 'EUR',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 150000, description: 'Winner — Full design commission' },
        { place: '2nd', amount: 60000, description: 'Runner-up' },
        { place: '3rd', amount: 40000, description: 'Third place' }
      ]),
      entryFee: 0,
      registrationOpens: new Date('2026-05-01'),
      submissionDeadline: new Date('2026-10-15'),
      resultsDate: new Date('2027-01-01'),
      location: 'Copenhagen, Denmark',
      discipline: 'architecture',
      scale: 'large',
      tags: 'bridge,infrastructure,cycling,urban,waterfront,nordic',
      thumbnailUrl: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=1400&h=600&fit=crop&q=80',
      organizerName: 'City of Copenhagen',
      organizerUrl: 'https://www.kk.dk',
      juryMembers: JSON.stringify([
        { name: 'Bjarke Ingels', title: 'Founder, BIG' },
        { name: 'Dorte Mandrup', title: 'Founder, Dorte Mandrup Arkitekter' },
        { name: 'Cecil Balmond', title: 'Structural Engineer, Balmond Studio' }
      ]),
      publishedAt: new Date('2026-05-01'),
    },
    {
      slug: 'evolo-skyscraper-competition-2026',
      title: 'eVolo Skyscraper Competition 2026',
      description: 'The annual eVolo Skyscraper Competition challenges architects to redefine vertical architecture through innovation, sustainability, and technology. Submissions should propose visionary high-rise structures that address contemporary social, environmental, and urban challenges.',
      type: 'ideas',
      status: 'open',
      visibility: 'public',
      source: 'other',
      sourceUrl: 'https://www.evolo.us',
      prizeTotal: 9000,
      prizeCurrency: 'USD',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 5000, description: 'First prize' },
        { place: '2nd', amount: 2500, description: 'Second prize' },
        { place: '3rd', amount: 1500, description: 'Third prize' }
      ]),
      entryFee: 130,
      registrationOpens: new Date('2025-11-01'),
      submissionDeadline: new Date('2026-05-15'),
      resultsDate: new Date('2026-07-01'),
      location: 'Open — any location',
      discipline: 'architecture',
      scale: 'large',
      tags: 'skyscraper,visionary,futuristic,vertical,ideas,innovation',
      thumbnailUrl: 'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?w=1400&h=600&fit=crop&q=80',
      organizerName: 'eVolo Magazine',
      organizerUrl: 'https://www.evolo.us',
      publishedAt: new Date('2025-11-01'),
    },
    {
      slug: 'berlin-school-of-the-future',
      title: 'Berlin School of the Future',
      description: 'Design a 15,000 sqm secondary school in Berlin-Mitte that embodies progressive pedagogical principles — no classrooms, only learning landscapes. The building must be carbon-positive over its lifecycle and serve as a neighborhood commons outside school hours.',
      type: 'realization',
      status: 'open',
      visibility: 'public',
      source: 'archion',
      prizeTotal: 180000,
      prizeCurrency: 'EUR',
      prizeBreakdown: JSON.stringify([
        { place: '1st', amount: 100000, description: 'Winner — Design commission' },
        { place: '2nd', amount: 50000, description: 'Runner-up' },
        { place: '3rd', amount: 30000, description: 'Third place' }
      ]),
      entryFee: 0,
      registrationOpens: new Date('2026-05-15'),
      submissionDeadline: new Date('2026-11-01'),
      resultsDate: new Date('2027-02-01'),
      location: 'Berlin, Germany',
      discipline: 'architecture',
      scale: 'large',
      tags: 'education,school,learning,carbon-positive,community,civic',
      thumbnailUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1400&h=600&fit=crop&q=80',
      organizerName: 'Senate Department for Urban Development, Berlin',
      organizerUrl: 'https://www.berlin.de',
      juryMembers: JSON.stringify([
        { name: 'Francis Kéré', title: 'Architect, Pritzker Laureate' },
        { name: 'Anna Heringer', title: 'Architect, Sustainability Pioneer' },
        { name: 'David Adjaye', title: 'Founder, Adjaye Associates' }
      ]),
      publishedAt: new Date('2026-05-15'),
    },
  ];

  for (const comp of competitions) {
    await prisma.competition.create({ data: comp });
  }

  console.log(`Seeded ${competitions.length} competitions`);

  // ═══════════════════════════════════════════════════════════════
  // NEWS ARTICLES
  // ═══════════════════════════════════════════════════════════════

  const articles = [
    {
      slug: 'archion-launches-ai-competition-platform',
      title: 'Archion Launches AI-Powered Platform to Transform Architecture Competitions',
      summary: 'A new platform aims to bridge the gap between competition winners and commissioned projects, using artificial intelligence to match architects with opportunities and reduce competition management costs by 60%.',
      content: 'Architecture competitions have long been the proving ground for visionary design, but the pipeline from winning entry to built project remains broken. Archion, a new AI-powered marketplace launching in 2026, aims to fix that by managing the full lifecycle — from brief generation to commission management. The platform uses machine learning to match architect capabilities with competition requirements, pre-screen submissions for compliance, and calibrate evaluation scoring for bias. Early pilot results show a 94% match relevance accuracy.',
      source: 'Dezeen',
      sourceUrl: 'https://www.dezeen.com',
      author: 'Amy Frearson',
      category: 'technology',
      tags: 'archion,ai,platform,competitions',
      thumbnailUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&q=80',
      featured: true,
      publishedAt: new Date('2026-04-02'),
    },
    {
      slug: 'snohetta-wins-new-national-museum-cairo',
      title: 'Snøhetta Selected to Design New National Museum of Egyptian Civilisation Extension',
      summary: 'The Norwegian firm beat a shortlist of six international practices with a design that reinterprets pharaonic geometry through parametric sand-formed concrete.',
      content: 'Snøhetta has won the international competition to design a 45,000 sqm extension to the National Museum of Egyptian Civilisation in Cairo. The winning proposal, titled "Dunes of Memory," features undulating concrete canopies inspired by desert topography, creating shaded public spaces that flow between indoor galleries and outdoor sculpture courts. The project is expected to cost $280 million and complete by 2031.',
      source: 'ArchDaily',
      sourceUrl: 'https://www.archdaily.com',
      author: 'Christele Harrouk',
      category: 'competitions',
      tags: 'snohetta,museum,egypt,cairo,competition-result',
      thumbnailUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&h=400&fit=crop&q=80',
      featured: true,
      publishedAt: new Date('2026-04-05'),
    },
    {
      slug: 'mass-timber-towers-portland-approved',
      title: 'Portland Approves 18-Storey Mass Timber Residential Tower',
      summary: 'The tallest mass timber residential building in North America receives planning approval, signalling a shift in how cities view engineered wood construction.',
      content: 'Portland\'s Bureau of Development Services has granted planning approval for "Canopy Heights," an 18-storey mass timber residential tower designed by LEVER Architecture. At 65 metres, it will be the tallest mass timber residential structure in North America. The 120-unit building uses cross-laminated timber (CLT) panels and glulam columns, reducing embodied carbon by 70% compared to conventional concrete construction. Construction is slated to begin in Q3 2026.',
      source: 'The Architect\'s Newspaper',
      sourceUrl: 'https://www.archpaper.com',
      author: 'James McCown',
      category: 'buildings',
      tags: 'mass-timber,residential,portland,sustainability,construction',
      thumbnailUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop&q=80',
      publishedAt: new Date('2026-04-04'),
    },
    {
      slug: 'pritzker-prize-2026-anne-holtrop',
      title: 'Anne Holtrop Receives 2026 Pritzker Architecture Prize',
      summary: 'The Dutch architect known for his material experiments and site-specific museum designs in Bahrain becomes the youngest Pritzker laureate at 49.',
      content: 'The Hyatt Foundation has announced Anne Holtrop as the 2026 Pritzker Architecture Prize laureate. Holtrop, 49, is celebrated for buildings that blur the line between architecture and landscape — most notably the Pearling Path and Green Corner Building in Muharraq, Bahrain. The jury praised his "radical material sensitivity and ability to create spaces that feel simultaneously ancient and unprecedented." Holtrop is the youngest recipient since Ryue Nishizawa won at 44 in 2010.',
      source: 'Wallpaper*',
      sourceUrl: 'https://www.wallpaper.com',
      author: 'Ellie Stathaki',
      category: 'buildings',
      tags: 'pritzker,award,anne-holtrop,bahrain',
      thumbnailUrl: 'https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=600&h=400&fit=crop&q=80',
      featured: true,
      publishedAt: new Date('2026-03-28'),
    },
    {
      slug: 'ai-generative-design-architecture-schools',
      title: 'Leading Architecture Schools Integrate Generative AI into Core Curriculum',
      summary: 'The AA, ETH Zurich, and MIT announce coordinated programmes teaching AI-assisted design from first year, marking a fundamental shift in architectural education.',
      content: 'Three of the world\'s most influential architecture schools — the Architectural Association in London, ETH Zurich, and MIT — have announced coordinated curriculum reforms that embed generative AI tools into design studios from the first year of study. The move comes as firms report that graduates with AI-fluency command 30% higher starting salaries. "AI doesn\'t replace the architect. It amplifies the architect," said Antoine Picon, professor at Harvard GSD.',
      source: 'Dezeen',
      sourceUrl: 'https://www.dezeen.com',
      author: 'Cajsa Carlson',
      category: 'technology',
      tags: 'ai,education,schools,generative-design,curriculum',
      thumbnailUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop&q=80',
      publishedAt: new Date('2026-04-01'),
    },
    {
      slug: 'copenhagen-15-minute-city-results',
      title: 'Copenhagen\'s 15-Minute City Experiment Shows 23% Drop in Car Usage',
      summary: 'Three years after implementing radical urban planning reforms, Copenhagen publishes data showing transformative effects on mobility, health, and local economies.',
      content: 'Copenhagen\'s city government has released a comprehensive three-year review of its "15-Minute City" pilot districts, showing a 23% reduction in private car usage, a 31% increase in cycling trips, and a 15% boost in local retail spending. The programme, which began in 2023, reorganized five districts around the principle that all daily needs should be accessible within a 15-minute walk or cycle ride. The city now plans to expand the programme to all 10 districts by 2028.',
      source: 'Bloomberg',
      sourceUrl: 'https://www.bloomberg.com/citylab',
      author: 'Feargus O\'Sullivan',
      category: 'urban_design',
      tags: '15-minute-city,copenhagen,urban-planning,mobility,sustainability',
      thumbnailUrl: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=600&h=400&fit=crop&q=80',
      publishedAt: new Date('2026-03-25'),
    },
    {
      slug: 'big-reveals-mars-habitat-prototype',
      title: 'BIG Unveils Full-Scale Mars Habitat Prototype at Kennedy Space Centre',
      summary: 'Bjarke Ingels Group reveals a 3D-printed regolith habitat designed for NASA\'s Artemis programme, featuring inflatable modules and algae-based life support.',
      content: 'Bjarke Ingels Group and ICON have unveiled a full-scale prototype of their Mars habitat design at NASA\'s Kennedy Space Centre in Florida. The structure, built using simulated Martian regolith through robotic 3D printing, features three pressurized modules connected by inflatable corridors. The habitat is designed to support a crew of four for up to 500 days on the Martian surface. "Architecture on Mars isn\'t a fantasy project — it\'s an extreme version of the sustainability challenges we face on Earth," said Ingels.',
      source: 'Designboom',
      sourceUrl: 'https://www.designboom.com',
      author: 'Philip Stevens',
      category: 'buildings',
      tags: 'big,mars,nasa,3d-printing,space,prototype',
      thumbnailUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=600&h=400&fit=crop&q=80',
      publishedAt: new Date('2026-04-06'),
    },
    {
      slug: 'global-competition-spending-hits-5-billion',
      title: 'Global Architecture Competition Spending Surpasses $5 Billion Annually',
      summary: 'New research from the Global Architecture Policy Forum reveals competition spending has doubled since 2020, driven by sovereign wealth funds and institutional clients.',
      content: 'The Global Architecture Policy Forum (GAPF) has published its annual report on the state of architecture competitions worldwide, revealing that total spending on competition management, prizes, and related advisory services surpassed $5 billion in 2025 — double the 2020 figure. The growth is driven primarily by sovereign wealth funds in the Middle East, institutional clients in East Asia, and an increasing number of European governments mandating design competitions for public buildings over €10M. "The market is there. What\'s missing is the technology to make it efficient," noted the report.',
      source: 'Bloomberg',
      sourceUrl: 'https://www.bloomberg.com',
      author: 'Patrick Clark',
      category: 'competitions',
      tags: 'market-research,competitions,spending,global,growth',
      thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&q=80',
      featured: true,
      publishedAt: new Date('2026-03-18'),
    },
  ];

  for (const article of articles) {
    await prisma.newsArticle.create({ data: article });
  }

  console.log(`Seeded ${articles.length} news articles`);

  // ═══════════════════════════════════════════════════════════════
  // DEMO USER + ARCHITECT PROFILE + PORTFOLIO + SUBMISSIONS
  // ═══════════════════════════════════════════════════════════════

  const demoUser = await prisma.user.create({
    data: {
      id: 'demo-user-001',
      email: 'demo@archion.com',
      name: 'Alex Rivera',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&q=80',
      role: 'architect',
      status: 'active',
      subscriptionTier: 'pro',
      onboardingDone: true,
      lastLoginAt: new Date(),
    },
  });

  await prisma.architectProfile.create({
    data: {
      userId: demoUser.id,
      firmName: 'Rivera Studio',
      firmSize: '2-10',
      country: 'ESP',
      city: 'Barcelona',
      yearsExperience: 8,
      specializations: 'cultural,residential,sustainability,adaptive-reuse',
      education: JSON.stringify([
        { institution: 'ETH Zurich', degree: 'MSc Architecture', year: 2018 },
        { institution: 'ETSAB Barcelona', degree: 'BArch', year: 2016 },
      ]),
      awards: JSON.stringify([
        { name: 'Europan 16 Winner', year: 2023, project: 'Barcelona Waterfront Housing' },
        { name: 'Architzer A+ Award Finalist', year: 2024, project: 'Lisbon Cultural Centre' },
      ]),
      bio: 'Rivera Studio is a Barcelona-based architecture practice focused on cultural buildings, adaptive reuse, and sustainable residential design. Our work explores how architecture can create spaces that are both environmentally responsible and deeply human.',
      websiteUrl: 'https://riverastudio.com',
      linkedinUrl: 'https://linkedin.com/in/alexrivera',
      qualityScore: 8.2,
      totalSubmissions: 12,
      totalWins: 3,
    },
  });

  // Portfolio projects
  const portfolioData = [
    {
      userId: demoUser.id,
      title: 'Barcelona Waterfront Housing',
      description: 'A 48-unit social housing complex on the Barcelona waterfront that integrates shared community spaces, rooftop agriculture, and passive cooling strategies. Winner of Europan 16.',
      yearCompleted: 2025,
      location: 'Barcelona, Spain',
      typology: 'residential',
      scale: 'medium',
      areaSqm: 6200,
      materials: 'cross-laminated timber,recycled brick,green roof',
      status: 'completed',
      images: JSON.stringify([
        { url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop&q=80', caption: 'Street view', isCover: true, order: 0 },
        { url: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop&q=80', caption: 'Courtyard', isCover: false, order: 1 },
      ]),
      sortOrder: 0,
    },
    {
      userId: demoUser.id,
      title: 'Lisbon Cultural Centre',
      description: 'Adaptive reuse of a former industrial warehouse into a 3,200 sqm cultural centre with exhibition galleries, a maker space, and a performance venue. The project preserves the original steel structure while inserting a new timber interior.',
      yearCompleted: 2024,
      location: 'Lisbon, Portugal',
      typology: 'cultural',
      scale: 'medium',
      areaSqm: 3200,
      materials: 'steel,timber,exposed concrete,glass',
      status: 'completed',
      images: JSON.stringify([
        { url: 'https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=800&h=600&fit=crop&q=80', caption: 'Interior gallery', isCover: true, order: 0 },
      ]),
      sortOrder: 1,
    },
    {
      userId: demoUser.id,
      title: 'Alpine Retreat Cabin',
      description: 'A 120 sqm off-grid mountain retreat in the Swiss Alps, constructed entirely from local larch wood and stone. Heated by a ground-source heat pump and clad in a ventilated timber screen that weathers naturally.',
      yearCompleted: 2023,
      location: 'Graubunden, Switzerland',
      typology: 'residential',
      scale: 'small',
      areaSqm: 120,
      materials: 'larch wood,local stone,zinc',
      status: 'completed',
      images: JSON.stringify([
        { url: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop&q=80', caption: 'Exterior', isCover: true, order: 0 },
      ]),
      sortOrder: 2,
    },
    {
      userId: demoUser.id,
      title: 'Porto Community Library',
      description: 'Competition entry for a neighbourhood library in Porto. The design centres on a spiralling reading room that rises through three levels, with a planted courtyard at its core bringing light and ventilation to every reading nook.',
      yearCompleted: 2024,
      location: 'Porto, Portugal',
      typology: 'cultural',
      scale: 'medium',
      areaSqm: 1800,
      materials: 'concrete,cork,glass',
      status: 'competition_entry',
      images: JSON.stringify([
        { url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=600&fit=crop&q=80', caption: 'Reading room render', isCover: true, order: 0 },
      ]),
      sortOrder: 3,
    },
  ];

  for (const project of portfolioData) {
    await prisma.portfolioProject.create({ data: project });
  }
  console.log(`Seeded ${portfolioData.length} portfolio projects`);

  // Submissions — connect demo user to some competitions
  const allComps = await prisma.competition.findMany({ take: 4 });
  const submissionData = [
    {
      competitionId: allComps[0]?.id,
      userId: demoUser.id,
      status: 'submitted',
      title: 'Tidal Memory Pavilion',
      description: 'A pavilion that uses tidal data to drive a kinetic facade, creating a living dialogue between architecture and the lagoon.',
      submittedAt: new Date('2026-03-20'),
    },
    {
      competitionId: allComps[1]?.id,
      userId: demoUser.id,
      status: 'scored',
      title: 'Vertical Garden Tower',
      description: 'A mixed-use tower integrating vertical agriculture with residential and co-working programme.',
      finalScore: 82.5,
      finalRank: 3,
      submittedAt: new Date('2026-02-15'),
    },
    {
      competitionId: allComps[2]?.id,
      userId: demoUser.id,
      status: 'draft',
      title: '',
      description: '',
    },
  ].filter(s => s.competitionId);

  for (const sub of submissionData) {
    await prisma.submission.create({ data: sub });
  }
  console.log(`Seeded ${submissionData.length} submissions`);

  // Notifications
  const notifData = [
    { userId: demoUser.id, type: 'competition_deadline', title: 'Deadline approaching', body: 'Venice Biennale Pavilion submission deadline is in 69 days.', link: '/competitions/venice-biennale-pavilion-2027', read: false },
    { userId: demoUser.id, type: 'submission_scored', title: 'Your submission was scored', body: 'Your entry "Vertical Garden Tower" received a score of 82.5 and ranked 3rd.', link: '/dashboard/submissions', read: false },
    { userId: demoUser.id, type: 'new_competition', title: 'New competition matches your profile', body: 'Lisbon Affordable Housing Prototype — 92% match with your specializations.', link: '/competitions/lisbon-affordable-housing-prototype', read: true },
    { userId: demoUser.id, type: 'platform', title: 'Welcome to Archion Pro', body: 'You now have access to unlimited submissions, AI feedback, and priority matching.', read: true },
  ];

  for (const notif of notifData) {
    await prisma.notification.create({ data: notif });
  }
  console.log(`Seeded ${notifData.length} notifications`);

  // ═══════════════════════════════════════════════════════════════
  // DEMO CLIENT USER + PROFILE
  // ═══════════════════════════════════════════════════════════════

  const clientUser = await prisma.user.create({
    data: {
      id: 'demo-client-001',
      email: 'client@archion.com',
      name: 'Sarah Chen',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face&q=80',
      role: 'client',
      status: 'active',
      subscriptionTier: 'enterprise',
      onboardingDone: true,
      lastLoginAt: new Date(),
    },
  });

  await prisma.clientProfile.create({
    data: {
      userId: clientUser.id,
      organizationName: 'Meridian Development Group',
      organizationType: 'developer',
      country: 'GBR',
      city: 'London',
      websiteUrl: 'https://meridiandevelopment.com',
      description: 'Meridian Development Group is a London-based property developer specializing in cultural, mixed-use, and waterfront projects across Europe and the Middle East.',
      verified: true,
      totalCompetitions: 4,
      totalSpend: 185000,
    },
  });

  console.log('Seeded demo client user');

  // Assign some competitions to the client
  const clientComps = await prisma.competition.findMany({ where: { slug: { in: ['oslo-waterfront-library', 'lisbon-affordable-housing-prototype', 'copenhagen-cycling-bridge'] } } });
  for (const c of clientComps) {
    await prisma.competition.update({ where: { id: c.id }, data: { creatorId: clientUser.id } });
  }
  console.log(`Assigned ${clientComps.length} competitions to client`);

  // ═══════════════════════════════════════════════════════════════
  // COMMISSION (from a scored submission)
  // ═══════════════════════════════════════════════════════════════

  const scoredSub = await prisma.submission.findFirst({
    where: { userId: demoUser.id, status: 'scored' },
  });

  if (scoredSub) {
    const commission = await prisma.commission.create({
      data: {
        competitionId: scoredSub.competitionId,
        submissionId: scoredSub.id,
        clientUserId: clientUser.id,
        architectUserId: demoUser.id,
        status: 'in_progress',
        contractSignedAt: new Date('2026-03-15'),
        totalValue: 450000,
        currency: 'USD',
        archionFeePercent: 3.0,
        escrowBalance: 90000,
        startedAt: new Date('2026-03-20'),
      },
    });

    const milestones = [
      { commissionId: commission.id, title: 'Concept Design', phase: 'concept', amount: 90000, status: 'approved', dueDate: new Date('2026-04-15'), approvedAt: new Date('2026-04-10'), paidAt: new Date('2026-04-12'), sortOrder: 0 },
      { commissionId: commission.id, title: 'Schematic Design', phase: 'schematic', amount: 90000, status: 'in_progress', dueDate: new Date('2026-06-01'), sortOrder: 1 },
      { commissionId: commission.id, title: 'Design Development', phase: 'design_development', amount: 90000, status: 'pending', dueDate: new Date('2026-08-15'), sortOrder: 2 },
      { commissionId: commission.id, title: 'Construction Documents', phase: 'construction_docs', amount: 90000, status: 'pending', dueDate: new Date('2026-11-01'), sortOrder: 3 },
      { commissionId: commission.id, title: 'Construction Administration', phase: 'construction_admin', amount: 90000, status: 'pending', dueDate: new Date('2027-06-01'), sortOrder: 4 },
    ];

    for (const ms of milestones) {
      await prisma.commissionMilestone.create({ data: ms });
    }

    console.log('Seeded commission with milestones');

    // ═══════════════════════════════════════════════════════════════
    // CHAT CONVERSATION
    // ═══════════════════════════════════════════════════════════════

    const convo = await prisma.conversation.create({
      data: {
        type: 'commission',
        commissionId: commission.id,
        title: 'Vertical Garden Tower — Commission',
      },
    });

    await prisma.conversationParticipant.createMany({
      data: [
        { conversationId: convo.id, userId: demoUser.id },
        { conversationId: convo.id, userId: clientUser.id },
      ],
    });

    const msgs = [
      { conversationId: convo.id, senderId: clientUser.id, content: 'Hi Alex, congratulations on the competition result. We would like to move forward with commissioning your Vertical Garden Tower design. Are you available to discuss scope and timeline this week?', createdAt: new Date('2026-03-16T10:00:00') },
      { conversationId: convo.id, senderId: demoUser.id, content: 'Thank you, Sarah. That is wonderful news. I am available Thursday or Friday afternoon. Shall we schedule a 45-minute call to walk through the concept-to-schematic transition and agree on deliverables?', createdAt: new Date('2026-03-16T11:30:00') },
      { conversationId: convo.id, senderId: clientUser.id, content: 'Thursday at 2pm GMT works perfectly. I will send across the contract draft before then so you can review the milestone structure and fee schedule. The concept phase budget is confirmed at $90,000.', createdAt: new Date('2026-03-16T14:15:00') },
      { conversationId: convo.id, senderId: demoUser.id, content: 'Received the contract — reviewing now. One question: for the concept phase, are we including the landscape strategy or is that a separate scope item? I want to make sure we deliver everything you need in one coordinated package.', createdAt: new Date('2026-03-17T09:00:00') },
      { conversationId: convo.id, senderId: clientUser.id, content: 'Great question. Please include the landscape as part of concept — it is integral to the tower design. I have updated the scope document. Contract is ready for signature on Archion whenever you are.', createdAt: new Date('2026-03-17T11:00:00') },
      { conversationId: convo.id, senderId: demoUser.id, content: 'Contract signed. Looking forward to this project. I will have the initial concept boards ready for your review by April 8th.', messageType: 'text', createdAt: new Date('2026-03-18T09:30:00') },
      { conversationId: convo.id, senderId: clientUser.id, content: 'System: Milestone "Concept Design" has been approved and payment of $90,000 has been released.', messageType: 'system', createdAt: new Date('2026-04-12T15:00:00') },
      { conversationId: convo.id, senderId: clientUser.id, content: 'Concept approved — excellent work. The board presentation was very strong. Moving on to schematic design. Same timeline expectations?', createdAt: new Date('2026-04-12T15:05:00') },
    ];

    for (const msg of msgs) {
      await prisma.message.create({ data: msg });
    }

    console.log('Seeded chat conversation with messages');

    // Direct conversation
    const directConvo = await prisma.conversation.create({
      data: { type: 'direct', title: 'Sarah Chen' },
    });

    await prisma.conversationParticipant.createMany({
      data: [
        { conversationId: directConvo.id, userId: demoUser.id },
        { conversationId: directConvo.id, userId: clientUser.id },
      ],
    });

    await prisma.message.create({
      data: { conversationId: directConvo.id, senderId: clientUser.id, content: 'Alex, we have a new project coming up in Lisbon — a waterfront mixed-use development. Would Rivera Studio be interested in participating in an invited competition? I can share the brief next week.', createdAt: new Date('2026-04-05T10:00:00') },
    });

    console.log('Seeded direct conversation');
  }

  // Client notifications
  await prisma.notification.createMany({
    data: [
      { userId: clientUser.id, type: 'submission_received', title: 'New submission received', body: '24 submissions received for Oslo Waterfront Library competition.', link: '/client/competitions', read: false },
      { userId: clientUser.id, type: 'milestone', title: 'Milestone submitted', body: 'Alex Rivera submitted Schematic Design deliverables for review.', link: '/client/commissions', read: false },
    ],
  });

  console.log('Seeded client notifications');

  // ═══════════════════════════════════════════════════════════════
  // ADMIN USER
  // ═══════════════════════════════════════════════════════════════

  await prisma.user.create({
    data: {
      id: 'demo-admin-001',
      email: 'admin@archion.com',
      name: 'Archion Admin',
      role: 'admin',
      status: 'active',
      subscriptionTier: 'enterprise',
      onboardingDone: true,
      lastLoginAt: new Date(),
    },
  });
  console.log('Seeded admin user');

  // ═══════════════════════════════════════════════════════════════
  // DEMO DEVELOPER USER
  // ═══════════════════════════════════════════════════════════════

  const developerUser = await prisma.user.create({
    data: {
      id: 'demo-developer-001',
      email: 'developer@archion.com',
      name: 'Prof. Marina Keller',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face&q=80',
      role: 'developer',
      status: 'active',
      subscriptionTier: 'enterprise',
      onboardingDone: true,
      lastLoginAt: new Date(),
    },
  });
  console.log('Seeded developer user');

  // ═══════════════════════════════════════════════════════════════
  // SCRAPER SOURCES
  // ═══════════════════════════════════════════════════════════════

  const sources = [
    {
      name: 'Buildner',
      baseUrl: 'https://architecturecompetitions.com',
      scraperType: 'html',
      scraperConfig: JSON.stringify({ listingSelector: '.competition-card', titleSelector: 'h3.title', deadlineSelector: '.deadline', prizeSelector: '.prize' }),
      status: 'active',
      lastScrapedAt: new Date('2026-04-07T06:00:00'),
      totalCompetitions: 47,
      scrapeIntervalHrs: 12,
    },
    {
      name: 'Malcolm Reading Consultants',
      baseUrl: 'https://malcolmreading.com/competitions',
      scraperType: 'html',
      scraperConfig: JSON.stringify({ listingSelector: '.competition-item', titleSelector: 'h2', statusSelector: '.status-label' }),
      status: 'active',
      lastScrapedAt: new Date('2026-04-07T04:00:00'),
      totalCompetitions: 12,
      scrapeIntervalHrs: 24,
    },
    {
      name: 'RIBA Competitions',
      baseUrl: 'https://www.architecture.com/competitions',
      scraperType: 'html',
      scraperConfig: JSON.stringify({ listingSelector: '.comp-listing', titleSelector: '.comp-title' }),
      status: 'active',
      lastScrapedAt: new Date('2026-04-06T22:00:00'),
      totalCompetitions: 28,
      scrapeIntervalHrs: 24,
    },
    {
      name: 'ArchDaily Competitions',
      baseUrl: 'https://www.archdaily.com/competitions',
      scraperType: 'rss',
      scraperConfig: JSON.stringify({ feedUrl: 'https://www.archdaily.com/competitions/feed' }),
      status: 'active',
      lastScrapedAt: new Date('2026-04-07T08:00:00'),
      totalCompetitions: 63,
      scrapeIntervalHrs: 6,
    },
    {
      name: 'Bustler',
      baseUrl: 'https://bustler.net/competitions',
      scraperType: 'html',
      scraperConfig: JSON.stringify({ listingSelector: '.competition-listing', titleSelector: 'h2 a' }),
      status: 'active',
      lastScrapedAt: new Date('2026-04-06T18:00:00'),
      totalCompetitions: 34,
      scrapeIntervalHrs: 12,
    },
    {
      name: 'eVolo',
      baseUrl: 'https://www.evolo.us/category/competition',
      scraperType: 'html',
      scraperConfig: JSON.stringify({ listingSelector: 'article.post', titleSelector: 'h2.entry-title a' }),
      status: 'active',
      lastScrapedAt: new Date('2026-04-05T12:00:00'),
      totalCompetitions: 8,
      scrapeIntervalHrs: 48,
    },
    {
      name: 'WAC',
      baseUrl: 'https://worldarchitecture.org/competitions',
      scraperType: 'html',
      status: 'paused',
      lastError: 'Cloudflare protection blocking scraper. Needs Playwright upgrade.',
      totalCompetitions: 0,
      scrapeIntervalHrs: 24,
    },
    {
      name: 'Competitions.org',
      baseUrl: 'https://competitions.org',
      scraperType: 'html',
      status: 'error',
      lastError: 'Site restructured — selectors no longer match. Needs config update.',
      lastScrapedAt: new Date('2026-03-28T10:00:00'),
      totalCompetitions: 19,
      scrapeIntervalHrs: 24,
    },
  ];

  for (const src of sources) {
    const created = await prisma.scraperSource.create({ data: src });

    // Add some logs for active sources
    if (src.status === 'active') {
      await prisma.scrapeLog.createMany({
        data: [
          { sourceId: created.id, status: 'completed', competitionsFound: Math.floor(Math.random() * 20 + 5), competitionsNew: Math.floor(Math.random() * 3), competitionsUpdated: Math.floor(Math.random() * 5), durationMs: Math.floor(Math.random() * 15000 + 3000), startedAt: new Date('2026-04-07T06:00:00'), completedAt: new Date('2026-04-07T06:00:12') },
          { sourceId: created.id, status: 'completed', competitionsFound: Math.floor(Math.random() * 20 + 5), competitionsNew: Math.floor(Math.random() * 2), competitionsUpdated: Math.floor(Math.random() * 4), durationMs: Math.floor(Math.random() * 12000 + 2000), startedAt: new Date('2026-04-06T06:00:00'), completedAt: new Date('2026-04-06T06:00:08') },
        ],
      });
    }
  }
  console.log(`Seeded ${sources.length} scraper sources with logs`);

  // ═══════════════════════════════════════════════════════════════
  // PLATFORM STATS (monthly data for charts)
  // ═══════════════════════════════════════════════════════════════

  const months = ['2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12', '2026-01', '2026-02', '2026-03', '2026-04'];
  const statData: { date: Date; metric: string; value: number }[] = [];

  months.forEach((m, i) => {
    const d = new Date(`${m}-01`);
    statData.push({ date: d, metric: 'users_total', value: 800 + i * 920 + Math.floor(Math.random() * 200) });
    statData.push({ date: d, metric: 'competitions_active', value: 4 + Math.floor(i * 1.2) + Math.floor(Math.random() * 3) });
    statData.push({ date: d, metric: 'submissions_total', value: 120 + i * 340 + Math.floor(Math.random() * 100) });
    statData.push({ date: d, metric: 'revenue_monthly', value: 12000 + i * 8500 + Math.floor(Math.random() * 5000) });
    statData.push({ date: d, metric: 'architects_pro', value: 40 + i * 85 + Math.floor(Math.random() * 30) });
  });

  for (const stat of statData) {
    await prisma.platformStat.create({ data: stat });
  }
  console.log(`Seeded ${statData.length} platform stats`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
