export type ExecutiveGroup = 'leadership' | 'executive' | 'member';

export interface Executive {
  slug: string;
  name: string;
  /** Post-nominal qualifications, e.g. "BSc MBChB MSc" */
  credentials?: string;
  /** Role within GDDA-UK */
  role: string;
  /** Clinical field / speciality shown as a tag */
  specialty: string;
  group: ExecutiveGroup;
  image: string;
  imageAlt: string;
  /** One-line summary used on the listing cards */
  summary: string;
  /** Full biography split into paragraphs */
  bio: string[];
}

export const executives: readonly Executive[] = [
  {
    slug: 'theophilus-anyomih',
    name: 'Dr. Theophilus Anyomih',
    credentials: 'BSc MBChB MSc ChM MRCS',
    role: 'Treasurer',
    specialty: 'General Surgery',
    group: 'leadership',
    image: '/assets/images/team/anyomih.jpg',
    imageAlt: 'Portrait of Dr. Theophilus Anyomih in graduation regalia',
    summary:
      'General Surgery registrar and Clinical Research Fellow leading the world\u2019s largest prospective study of acute appendicitis.',
    bio: [
      'Theophilus Teddy K Anyomih is a General Surgery registrar and Clinical Research Fellow at the NIHR Global Health Research Unit on Global Surgery, University of Birmingham. He is an RCS England Research Fellow and Cutler Surgical Fellow (2026).',
      'His research focuses on surgical outcomes, equity, and global surgery systems across high- and low-income settings. He serves as Principal Investigator of AlliGatOr \u2014 the world\u2019s largest prospective study of acute appendicitis, spanning over 110 countries and 1,300 hospitals \u2014 and has contributed to landmark international collaborations including GlobalSurg and Global PaedSurg. Recent outputs include a multi-country study of pre-hospital time and perforation risk in acute appendicitis, currently under review at The Lancet Global Health, and a systematic review of Lancet Commission on Global Surgery indicators (British Journal of Surgery).',
      'Alongside his research, Teddy co-founded acethemrcs.com and has taught on the Cambridge Anastomosis Course across the UK, Malawi, and Ghana. He founded InciSioN-Ghana, building a mentorship pipeline for surgical research across sub-Saharan Africa, and is an executive of the Ghana Doctors & Dentists Association UK.',
      'He speaks from direct experience of navigating a research pathway as a surgical trainee.',
    ],
  },
  {
    slug: 'joseph-puplampu-dove',
    name: 'Dr. Joseph Puplampu-Dove',
    role: 'Membership Chair',
    specialty: 'Internal Medicine',
    group: 'leadership',
    image: '/assets/images/team/dove.jpg',
    imageAlt: 'Portrait of Dr. Joseph Patrick Akitoye Puplampu-Dove',
    summary:
      'Internal Medicine trainee passionate about mentorship, diaspora engagement, and quality improvement.',
    bio: [
      'Dr. Joseph Patrick Akitoye Puplampu-Dove is a UK-based doctor who recently secured a place in Internal Medicine Training (IMT). He has interests in internal medicine, medical education, and healthcare improvement.',
      'He currently serves within GDDA-UK leadership and is passionate about mentorship, diaspora engagement, quality improvement, and fostering collaboration among Ghanaian healthcare professionals across the United Kingdom.',
    ],
  },
  {
    slug: 'kofi-mensah',
    name: 'Dr. Kofi Mensah',
    role: 'Secretary',
    specialty: 'Anaesthetics & Pain Medicine',
    group: 'leadership',
    image: '/assets/images/team/mensah.jpg',
    imageAlt: 'Portrait of Dr. Kofi Mensah',
    summary:
      'Anaesthetist and Ghana\u2019s first Regional and Interventional Pain Specialist, serving as GDDA-UK Secretary.',
    bio: [
      'Dr. Kofi Mensah is the current Secretary of the Ghanaian Doctors and Dentists Association-UK (GDDA). He works as an Anaesthetist at Milton Keynes University Hospital.',
      'He is a Fellow of the Ghana College of Physicians and Surgeons as well as a Fellow of the Royal College of Anaesthetists (UK). Dr. Mensah holds the distinction of being the first Regional and Interventional Pain Specialist trained by the Ghana College of Physicians and Surgeons.',
      'He is deeply passionate about teaching, training, and mentoring the next generation of healthcare professionals.',
      'Dr. Mensah is married to Dr. Marie-Stella Essilfie, a General Practitioner, and they are proud parents of three children.',
    ],
  },
  {
    slug: 'mark-kusah-nyanzu',
    name: 'Dr. Mark Kusah Nyanzu',
    role: 'Education Committee Lead',
    specialty: 'Neurosurgery',
    group: 'leadership',
    image: '/assets/images/team/nyanzu.jpg',
    imageAlt: 'Portrait of Dr. Mark Kusah Nyanzu beside the GDDA-UK banner',
    summary:
      'Neuro-oncology fellow and neuroscience researcher with neurosurgical experience across the UK and China.',
    bio: [
      'Dr Mark Kusah Nyanzu is a neuro-oncology fellow and neuroscience researcher with professional experience in neurosurgery in the United Kingdom and China. He has contributed to clinical research, conference presentations, and academic publications focused on neurosurgical disorders and treatment approaches.',
      'Dr Nyanzu has been affiliated with institutions including St George\u2019s University Hospital and Barking, Havering and Redbridge University Hospitals NHS Trust, the Walton Centre, and Hull Royal Infirmary, where he worked within neurosurgery departments.',
      'His published academic work includes co-authoring the review article \u201CSpasticity: A general outlook of pathogenesis and current management\u201D in the International Journal of Science and Research Archive in 2024. The paper examined the causes, mechanisms, and treatment strategies for spasticity in neurological disorders.',
      'In 2025, he co-authored a neurosurgical case report titled \u201CSubarachnoid hemorrhage after STA-MCA bypass for the treatment of an M2 dissecting aneurysm\u201D, published in the same journal. The report discussed complications and surgical management relating to cerebral aneurysm bypass procedures.',
      'Dr Nyanzu has also participated in international neurosurgical conferences. At the 2022 European Association of Neurosurgical Societies Congress, he presented research on the management of spinal multiple myeloma. He studied at Zhejiang University and Wenzhou Medical University for his MBBS and neurosurgery training between 2007 and 2020.',
    ],
  },
  {
    slug: 'hannah-brew',
    name: 'Dr. Hannah Brew',
    credentials: 'MBChB MRCGP MPH DRCOG DOccMed',
    role: 'Executive',
    specialty: 'Occupational Health',
    group: 'executive',
    image: '/assets/images/team/brew.jpg',
    imageAlt: 'Portrait of Dr. Hannah Brew',
    summary:
      'Occupational Health Physician and CEO of Kairox Health & Wellness Group, championing workplace wellbeing and health equity.',
    bio: [
      'Dr Hannah Brew is an Occupational Health Physician with a background in General Practice and Public Health. She has specialist interests in women\u2019s health and brings a systems-level lens to workplace wellbeing and health equity.',
      'Her clinical and leadership experience spans prison healthcare, substance misuse management, and policy-focused work addressing health inequalities. She is passionate about creating safer, healthier, and more inclusive workplaces for diverse populations.',
      'A proud alumna of Wesley Girls\u2019 High School and one of the pioneering cohorts of the University of Cape Coast School of Medical Sciences, Hannah\u2019s journey reflects resilience, purpose, and service from her earliest years.',
      'She is the CEO of Kairox Health & Wellness Group, a UK-based private General Practice and Occupational Health service committed to accessible, person-centred care.',
      'Hannah is deeply committed to medical mentorship, championing the next generation through the MaverickMed podcast, where seasoned health professionals share their stories to inspire younger clinicians. She is happily married and a mother to Haven and Kairos.',
    ],
  },
  {
    slug: 'nora-mistersky',
    name: 'Dr. Nora Mistersky',
    role: 'Executive',
    specialty: 'Dentistry',
    group: 'executive',
    image: '/assets/images/team/nora.jpg',
    imageAlt: 'Portrait of Dr. Nora Mistersky',
    summary:
      'Leeds-trained dentist with a passion for nervous patients, paediatric care, and clear aligner treatment.',
    bio: [
      'I qualified from the University of Leeds in 2020 with an integrated Master\u2019s degree with distinction. Prior to undertaking my dental studies, I also gained a BSc (Hons) degree in Biomedical Sciences from King\u2019s College London and worked in clinical research for five years.',
      'I started my professional dental career at Alton Dental where I completed my foundation training. During this period I was awarded the Wessex VT Shield from the Wessex Deanery to recognise my dental accolades and accomplishments.',
      'I particularly enjoy working with nervous patients as well as children, and plan to undertake further training to better cater to this unique patient group in the near future. I am really excited to share that I now also offer clear aligner treatment, which allows me to plan and treat cases with the support of a specialist orthodontist. As I am passionate about helping my patients to achieve good oral health and a confident smile, I regularly attend advanced training courses to enhance my skills and knowledge.',
      'Outside of dentistry, I enjoy reading books, going for long walks, volunteering and spending quality time with friends and family. I also spend a lot of time carrying out activities within my local church, and have been a Sunday school teacher and a member of the choir for many years.',
    ],
  },
  {
    slug: 'catherine-mbema',
    name: 'Dr. Catherine Mbema',
    role: 'Executive',
    specialty: 'Public Health',
    group: 'executive',
    image: '/assets/images/team/mbema.jpg',
    imageAlt: 'Portrait of Dr. Catherine Mbema',
    summary:
      'Director of Public Health for the London Borough of Lewisham, dedicated to reducing health inequalities.',
    bio: [
      'Dr Catherine Mbema is a senior public health professional who has worked as the Director of Public Health in the London Borough of Lewisham since 2020. She was born in London to parents of Ghanaian heritage and studied medicine at Imperial College London. She subsequently trained in public health across a number of local authorities in South-East London (including Bromley, Lambeth, Southwark and Lewisham) and Public Health England.',
      'She is passionate about improving public health and reducing health inequalities for the communities that she works on behalf of. This includes those in London where she was born and still lives, and going forward, those much further afield as part of her current secondment with the UKHSA UK Overseas Territories (UKOT) team.',
      'She has previously held several public health leadership roles, including FPH Local Board Member for London and Association of Directors of Public Health London (ADPHL) vice-chair. She now co-leads the Public Health Tackling Racism and Inequality programme on behalf of ADPHL alongside Dr Sandra Husbands, Director of Public Health for City and Hackney.',
    ],
  },
  {
    slug: 'josephine-quaynor',
    name: 'Dr. Josephine Quaynor',
    role: 'Executive',
    specialty: 'Paediatric Emergency Medicine',
    group: 'executive',
    image: '/assets/images/team/quaynor.jpg',
    imageAlt: 'Portrait of Dr. Josephine Quaynor',
    summary:
      'Paediatric Emergency Medicine doctor and founder of Clinical Pearls, championing representation and psychological safety.',
    bio: [
      'Dr. Josephine Quaynor is a Paediatric Emergency Medicine doctor trained across the UK, Ghana and Russia, currently on the PEM GRID programme at University Hospitals of Leicester. Over a decade in paediatric medicine has taught her one thing clearly: clinical skill alone doesn\u2019t build great healthcare. Representation, psychological safety, and intentional leadership do.',
      'As a Ghanaian diaspora doctor and International Medical Graduate, she\u2019s lived between two worlds \u2014 navigating a UK medical system while staying rooted in a deep commitment to the communities she comes from. She founded Clinical Pearls with other IMGs \u2014 a community helping doctors pass the MRCPCH clinical exam, rebuilding confidence, and finding belonging in a system that often makes them feel like outsiders. Because when doctors feel supported, patients get better care.',
      'She also leads healthcare projects with DoctorsAct Ghana, working on non-communicable disease outcomes in rural communities \u2014 because her definition of healthcare equity doesn\u2019t stop at the NHS door.',
    ],
  },
  {
    slug: 'ivy-fortune-glavee',
    name: 'Dr. Ivy Fortune Glavee',
    role: 'Executive',
    specialty: 'Dental Surgery',
    group: 'executive',
    image: '/assets/images/team/glavee.jpg',
    imageAlt: 'Portrait of Dr. Ivy Fortune Glavee',
    summary:
      'Award-winning Dental Surgeon, TEDx speaker, author and mentor with over 28 years of experience.',
    bio: [
      'Dr. I. Fortune Glavee is an award-winning, innovative Dental Surgeon with over 28 years of experience. She is a TEDx speaker, mentor, poet, author and content creator.',
      'She is passionate about the principle that prevention is better than cure, and champions the use of Artificial Intelligence in dentistry.',
    ],
  },
  {
    slug: 'joseph-kwaku-appiah',
    name: 'Dr. Joseph Kwaku Appiah',
    role: 'Member',
    specialty: 'Interventional Cardiology',
    group: 'member',
    image: '/assets/images/team/appiah.jpg',
    imageAlt: 'Portrait of Dr. Joseph Kwaku Appiah',
    summary:
      'UK-trained Interventional Cardiologist committed to improving cardiovascular health in Black and Ghanaian communities.',
    bio: [
      'Dr Joseph Kwaku Appiah is a UK-trained Interventional Cardiologist and General Physician with a passion for improving cardiovascular health in Black and Ghanaian communities.',
      'He has a special interest in complex coronary intervention, medical education, and preventive cardiology, and is committed to advancing cardiac care, mentorship, and healthcare development in Ghana and the UK.',
    ],
  },
];

export function findExecutive(slug: string): Executive | undefined {
  return executives.find((exec) => exec.slug === slug);
}
