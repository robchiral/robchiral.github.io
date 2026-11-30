export type PublicationTopic = 'perioperative' | 'ml' | 'genomics' | 'genetics';
export type PublicationAuthorship = 'first' | 'co';

export interface Publication {
  id: string;
  year: number;
  title: string;
  url: string;
  authorsBefore: string;
  authorsAfter: string;
  journal: string;
  topic: PublicationTopic;
  authorship: PublicationAuthorship;
  featured?: boolean;
}

export interface Presentation {
  year: number;
  type: 'oral' | 'poster';
  title: string;
  url: string;
  authorsBefore: string;
  authorsAfter: string;
  venue: string;
  award?: string;
}

export const topicOrder: readonly PublicationTopic[] = [
  'perioperative',
  'ml',
  'genomics',
  'genetics',
];

export const publications: readonly Publication[] = [
  {
    id: 'accpm-2026',
    year: 2026,
    title: 'Comparative epidemiology of intraoperative hypotension and hypoxemia across three large retrospective cohorts.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/42772411/',
    authorsBefore: '',
    authorsAfter: ', A. Warburton, D. Katz, G. Burnett.',
    journal: 'Anaesthesia Critical Care & Pain Medicine',
    topic: 'perioperative',
    authorship: 'first',
  },
  {
    id: 'genome-med-2026',
    year: 2026,
    title: 'Genetically supported drug target prioritization for rare diseases.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/42277932/',
    authorsBefore: '',
    authorsAfter: ', Á. Duffy, (...), D. M. Jordan, R. Do.',
    journal: 'Genome Medicine',
    topic: 'genomics',
    authorship: 'first',
  },
  {
    id: 'aa-2026',
    year: 2026,
    title: 'Large-scale evaluation of five large language models in anesthesia decision-making for hip fracture surgery.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/42268736/',
    authorsBefore: '',
    authorsAfter: ', A. Warburton, R. Do, D. Chen, D. Katz, G. Burnett.',
    journal: 'Anesthesia & Analgesia',
    topic: 'perioperative',
    authorship: 'first',
  },
  {
    id: 'med-2026',
    year: 2026,
    title: 'Capturing multi-disease states on a spectrum with machine learning and routine clinical data.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/42208537/',
    authorsBefore: 'I. Forrest, B. O. Petrazzini, ',
    authorsAfter: ', (...), R. Do.',
    journal: 'Med',
    topic: 'ml',
    authorship: 'co',
  },
  {
    id: 'nrg-2026',
    year: 2026,
    title: 'Genomics of drug target prioritization for complex diseases.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41198831/',
    authorsBefore: '',
    authorsAfter: ', Á. Duffy, R. Do.',
    journal: 'Nature Reviews Genetics',
    topic: 'genomics',
    authorship: 'first',
  },
  {
    id: 'npj-dd-2025',
    year: 2025,
    title: 'Genetic evidence informs the direction of therapeutic modulation in drug development.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41050905/',
    authorsBefore: '',
    authorsAfter: ', Á. Duffy, (...), R. Do.',
    journal: 'npj Drug Discovery',
    topic: 'genomics',
    authorship: 'first',
  },
  {
    id: 'nat-comm-2025-se',
    year: 2025,
    title: 'Development of a genetic priority score to predict drug side effects using human genetic evidence.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41027901/',
    authorsBefore: 'Á. Duffy, ',
    authorsAfter: ', (...), R. Do.',
    journal: 'Nature Communications',
    topic: 'genomics',
    authorship: 'co',
  },
  {
    id: 'crm-2025',
    year: 2025,
    title: 'Genetic analyses of eight complex diseases using predicted continuous representations of disease.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40714005/',
    authorsBefore: '',
    authorsAfter: ', G. Rocheleau, (...), R. Do.',
    journal: 'Cell Reports Methods',
    topic: 'ml',
    authorship: 'first',
  },
  {
    id: 'jacc-2025',
    year: 2025,
    title: 'AHA PREVENT equations and cardiovascular disease risk in diverse healthcare populations.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40669956/',
    authorsBefore: '[S. M. Cho, M. Levin, ',
    authorsAfter: '][equal contribution], (...), R. Do, P. Natarajan.',
    journal: 'JACC',
    topic: 'ml',
    authorship: 'first',
  },
  {
    id: 'genome-biol-2025',
    year: 2025,
    title: 'Trans-ancestral rare variant association study with machine learning-based phenotyping for metabolic dysfunction-associated steatotic liver disease.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40065360/',
    authorsBefore: '',
    authorsAfter: ', B. O. Petrazzini, (...), R. Do.',
    journal: 'Genome Biology',
    topic: 'ml',
    authorship: 'first',
  },
  {
    id: 'genes-2025',
    year: 2025,
    title: '16q24.3 microdeletions disrupting upstream non-coding region of ANKRD11 cause KBG syndrome.',
    url: 'https://www.mdpi.com/2073-4425/16/2/136',
    authorsBefore: 'A. Iwata-Otsubo, A. L. Rippert, (...), ',
    authorsAfter: ', (...), K. Izumi.',
    journal: 'Genes',
    topic: 'genetics',
    authorship: 'co',
  },
  {
    id: 'nat-comm-2024',
    year: 2024,
    title: 'Expanding drug targets for 112 chronic diseases using a machine learning-assisted genetic priority score.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39406732/',
    authorsBefore: '',
    authorsAfter: ', Á. Duffy, (...), R. Do.',
    journal: 'Nature Communications',
    topic: 'genomics',
    authorship: 'first',
  },
  {
    id: 'hep-comm-2024',
    year: 2024,
    title: 'Comparison of blood-based liver fibrosis scores in the Mount Sinai Health System, MASLD Registry, and NHANES 2017-2020 study.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39185915/',
    authorsBefore: '',
    authorsAfter: ', B. O. Petrazzini, (...), M. Bansal, R. Do.',
    journal: 'Hepatology Communications',
    topic: 'ml',
    authorship: 'first',
  },
  {
    id: 'nat-genet-2024-cad',
    year: 2024,
    title: 'Exome sequence analysis identifies rare coding variants associated with a machine learning-based marker for coronary artery disease.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38862854/',
    authorsBefore: 'B. O. Petrazzini, I. S. Forrest, (...), ',
    authorsAfter: ', (...), R. Do.',
    journal: 'Nature Genetics',
    topic: 'ml',
    authorship: 'co',
  },
  {
    id: 'nat-genet-2024-gps',
    year: 2024,
    title: 'Development of a human genetics-guided priority score for 19,365 genes and 399 drug indications.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38172303/',
    authorsBefore: 'Á. Duffy, B. O. Petrazzini, (...), ',
    authorsAfter: ', (...), R. Do.',
    journal: 'Nature Genetics',
    topic: 'genomics',
    authorship: 'co',
  },
  {
    id: 'atvb-2024',
    year: 2024,
    title: 'Prediction of venous thromboembolism in diverse populations using machine learning and structured electronic health records.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38095106/',
    authorsBefore: '',
    authorsAfter: ', B. O. Petrazzini, W. Malick, R. Rosenson, R. Do.',
    journal: 'ATVB',
    topic: 'ml',
    authorship: 'first',
    featured: true,
  },
  {
    id: 'jpeds-2023',
    year: 2023,
    title: 'Comprehensive gene panel testing for hearing loss in children: understanding factors impacting diagnostic yield.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37473993/',
    authorsBefore: 'N. Yamamoto, J. Balciuniene, (...), ',
    authorsAfter: ', (...), M. Luo.',
    journal: 'Journal of Pediatrics',
    topic: 'genetics',
    authorship: 'co',
  },
  {
    id: 'hum-mutat-2022',
    year: 2022,
    title: 'Characterization of a possible founder synonymous variant in TECTA in multiple individuals with autosomal recessive hearing loss.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35870179/',
    authorsBefore: '',
    authorsAfter: ', M. A. Diaz-Miranda, (...), M. Luo.',
    journal: 'Human Mutation',
    topic: 'genetics',
    authorship: 'first',
  },
  {
    id: 'haemophilia-2022',
    year: 2022,
    title: 'Digital haemophilia: insights into the use of social media for haemophilia care, research, and advocacy.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35167716/',
    authorsBefore: '',
    authorsAfter: ', K. Muralidharan, B. Samelson-Jones.',
    journal: 'Haemophilia',
    topic: 'genetics',
    authorship: 'first',
  },
];

export const presentations: readonly Presentation[] = [
  {
    year: 2026,
    type: 'oral',
    title: 'Large-scale evaluation of five large language models in anesthesia decision-making for hip fracture surgery.',
    url: 'https://events.rdmobile.com/Lists/Details/3283124',
    authorsBefore: '',
    authorsAfter: ', A. Warburton, R. Do, D. Chen, D. Katz, G. Burnett.',
    venue: 'IARS, Montréal, CA',
  },
  {
    year: 2024,
    type: 'poster',
    title: 'Expanding the landscape of drug targets for 112 chronic diseases using a machine learning-assisted genetic priority score.',
    url: 'https://www.ashg.org/wp-content/uploads/2024/10/ASHG2024-PosterAbstracts.pdf',
    authorsBefore: '',
    authorsAfter: ', Á. Duffy, (...), R. Do.',
    venue: 'ASHG, Denver, USA',
  },
  {
    year: 2023,
    type: 'oral',
    title: 'Prediction of venous thromboembolism in diverse populations using machine learning and structured electronic health records.',
    url: 'https://isth2023.eventscribe.net/fsPopup.asp?efp=VVhMVFVTWlIxNjMzNQ&PresentationID=1256274&rnd=0.8178702&mode=presInfo',
    authorsBefore: '',
    authorsAfter: ', B. O. Petrazzini, R. Do.',
    venue: 'ISTH, Montréal, CA',
  },
  {
    year: 2022,
    type: 'poster',
    title: 'Ontogeny of the alloimmune anti-canine factor VIII inhibitor response in severe hemophilia A dogs.',
    url: 'https://www.sciencedirect.com/science/article/pii/S0006497121051065',
    authorsBefore: '',
    authorsAfter: ', B. Doshi, (...), V. Bhoj, D. Siegel.',
    venue: 'ASH, Atlanta, USA',
    award: 'ASH Abstract Achievement Award',
  },
  {
    year: 2021,
    type: 'oral',
    title: 'Purifying the needle in the haystack: a novel immunoproteomic pipeline for the characterization of anti-FVIII antibodies in hemophilia A inhibitor patients.',
    url: 'https://abstracts.isth.org/abstract/purifying-the-needle-in-the-haystack-a-novel-immunoproteomic-pipeline-for-the-characterization-anti-fviii-antibodies-in-hemophilia-a-inhibitor-patients/',
    authorsBefore: '',
    authorsAfter: ', B. Doshi, (...), V. Bhoj, B. Samelson-Jones.',
    venue: 'ISTH, Philadelphia, USA',
    award: 'ISTH Travel Award',
  },
];
