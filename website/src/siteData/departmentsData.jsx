import {
  joy1,
  padmavalli2,
  ammireddy3,
  ramesh4,
  joharkrishna5,
  satyanarayanaraju6,
  ravisankar7,
  rajendra8,
  uday9,
  raju,
  uma10,
  lingaReddy,
  // Economics
  lavanyakumari11,
  lakshminarayana12,
  anithakumari13,

  // English
  jyothirmai14,
  sreeramesh15,
  ashok16,
  sajanaraj17,
  raghavendra,
  // Political Science
  rajasekhar18,
  suraiah19,
  kambala_Yamini_Josna,

  // Social Work
  bhaskarrao20,
  kiranchandra21,
  venkateswarlu22,
  janakirao23,

  // Telugu
  lakshminarasamma24,
  prasad25,
  satyanarayana26,
  vasu27,
  descArtsANDScience,
  descEducation,
  descScienceANDtechnology,
  hodUdhay,
  ephraimbabu,
  kvsnraju,
  satyanarayana,
  venkataprasad,
  TPGCampus,
  sriramudu,
  nagababu,
  ramamohan,
  venkataramana,
  puthraiah,
  appaji,
  heerabattu,
  nithiyanandreddy,
  surendrababu,
  aruna,
  likhitha,
  // samanthulalikitha,
  pharmacc,
  lalitharani,
  pradeep,
  krishnamraju,
  babulu,
  mappaji,
  madanmohan,
  prasanthi,
  ajayrathan,
  apparrao,
  madhukumar,
  sridevi,
  manikanteswarareddy,
  sreeramaraju,
  manojdeva,
  anilambica,
  umarajitha,
  jyothikiran,
  nadeem,
  venkaiahppalaswamy,
  varaprasad,
  vijayasri,
  harikaa,
  srinivasarao,
  hemalatha,
  grm,
  prasanthisri,
  radhamadhavi,
  yesuratnam,
  pochayya,
  gopimadaboyina,
  steephenkommara,
  haribabu,
  satyanarayanas,
  nanibabu,
  udhay,
  sudhakar,
  jyothirmai,
  vijayanirmala40,
  venkateswaraRao,
  subbarao,
  mattareddy6,
  kalyani18,
  keziarani,
  persiss,
  jaganmohanreddy15,
  venkateswararao,
  uma,
  rajaendra,
  rameshP,
  prasnthinew,
  kvswamy,
  K_Ramaneswari,
  img_T_Hymavathi,
  vc,
  descPharmacy,
  // CMS PDFs
  mbaPdf,
  mbaThPdf,
  mcomPdf,
  // Department PDFs
  maEconomicsPdf,
  maEnglishPdf,
  maPoliticalSciencePdf,
  socialWorkPdf,
  maTeluguPdf,
  rajarajeswari,
} from "../assets";

const departments = [
  {
    title: " ARTS & COMMERCE",
    img: descArtsANDScience,
    programs: 6,
    link: "/CACdepartment",
  },
  {
    title: "SCIENCE & TECHNOLOGY",
    img: descScienceANDtechnology,
    programs: 12,
    link: "/STdepartment",
  },
  {
    title: "ENGINEERING",
    img: "https://as1.ftcdn.net/jpg/11/15/70/58/1000_F_1115705801_9x33ejbc8pI3krsWWjDynmLws1QsSUJF.jpg",
    programs: 6,
    link: "/Engdepartment",
  },
  {
    title: "EDUCATION",
    img: descEducation,
    programs: 1,
    link: "/Edudepartment",
  },
  {
    title: "PHARMACY",
    img: descPharmacy,
    programs: 1,
    link: "/EduPharmacy",
  },
];

// Successive Registrars data
const successiveRegistrars = [
  {
    srNo: 1,
    name: "Prof. A Nageswara Rao",
    from: "25-12-2006",
    to: "03-06-2008",
    image: "",
  },
  {
    srNo: 2,
    name: "Prof. N Bhargava Rama Mohan Rao",
    from: "04-06-2008",
    to: "04-07-2012",
    image: "",
  },
  {
    srNo: 3,
    name: "Prof. D S V V D Prasad",
    from: "05-07-2012",
    to: "04-07-2013",
    image: "",
  },
  {
    srNo: 4,
    name: "Prof. K Raghu Babu",
    from: "25-08-2013",
    to: "24-08-2014",
    image: "",
  },
  {
    srNo: 5,
    name: "Prof. E N Dhanamjaya Rao",
    from: "05-09-2014",
    to: "04-06-2016",
    image: "",
  },
  {
    srNo: 6,
    name: "Prof. K Sree Ramesh",
    from: "30-06-2016",
    to: "21-08-2016",
    image: "",
  },
  {
    srNo: 7,
    name: "Prof. A Narasimha Rao",
    from: "22-08-2016",
    to: "11-05-2017",
    image: "",
  },
  {
    srNo: 8,
    name: "Prof. T Ashok",
    from: "28-08-2017",
    to: "15-11-2018",
    image: "",
  },
  {
    srNo: 9,
    name: "Prof. S Teki",
    from: "16-11-2018",
    to: "24-01-2020",
    image: "",
  },
  {
    srNo: 10,
    name: "Prof. B Ganga Rao",
    from: "25-01-2020",
    to: "22-01-2021",
    image: "",
  },
  {
    srNo: 11,
    name: "Prof. T Ashok",
    from: "23-01-2021",
    to: "18-08-2023",
    image: "",
  },
  {
    srNo: 12,
    name: "Prof. G Sudhakar",
    from: "18-08-2023",
    to: "17-06-2025",
    image: "",
  },
];

const subDepartsWithFullData = [
  // ==================================================================================== Commerce & Management Studies
  {
    name: "Commerce & Management Studies",
    profile: {
      img: uma,
      name: "Prof. P Uma Maheswari Devi",
      designation: "Head of the Department",
      phone: "+91 7093008477",
      email: "uma.cms@aknu.edu.in",
      qualifications: "Ph.D., M.Phil., M.Com., M.Sc., M.B.A., B.Com.",
    },
    about: `The Department of Management Studies commenced the MBA Programme in the year 2006 since the inception of the University. With the growing demand and the emerging opportunities two more courses M.Com and MBA (Tourism&Hospitality) were introduced in the year 2015. Department of Management Studies was rechristened as the Department of Commerce and Management Studiesin the year 2018.DCMS strives towards excellence and perfection in inculcating conceptual and practical skills. DCMS is a destination forDiscovery, Creativity, Morality andInnovation with Social Responsibility. The department continues to strive for excellence in teaching, research, and community engagement. Through innovative pedagogical approaches, collaborative research initiatives, and strong industry partnerships, the department aims to produce well-rounded graduates who are equipped to meet the challenges of the modern world and contribute meaningfully to society.`,
    researchProjects: [
      {
        title:
          "Evaluation of service quality in Higher Education-A study of select Universities with reference to South India",
        investigator: "Dr. P. Uma Maheswari Devi",
        agency: "ICSSR",
        agencyLink: "https://icssr.org/",
        type: "Government",
        year: "2016-17",
        duration: "1 Year",
      },
      {
        title:
          "A Study on Socio-Economic Conditions of Conventional Occupation Communities Dhobi (Laundrymen)/Nabi (Barber)/Matswar (Fishermen) in Andhra Pradesh",
        investigator: "Prof. S Teki",
        agency: "ICSSR (Southern Region Centre, Hyderabad)",
        agencyLink: "https://icssr.org/",
        type: "Government",
        year: "2017-18",
        duration: "1 Year",
      },
      {
        title:
          "Economic Valuation of Ecological Services of Mangrove Ecosystems of EGRE Region",
        investigator: "Prof. S Teki",
        agency: "EGREE-UNDP-GEF",
        agencyLink: "https://www.in.undp.org/",
        type: "Non-Government",
        year: "2018-19",
        duration: "1 Month",
      },
      {
        title:
          "Identification of Eco-friendly practices in the Industries of EGREE Region",
        investigator: "Prof. S Teki",
        agency: "EGREE-UNDP-GEF",
        agencyLink: "https://www.in.undp.org/",
        type: "Non-Government",
        year: "2018-19",
        duration: "1 Month",
      },
      {
        title:
          "Conducting workshops for sector plans (Port & shipping, fertilizers and Salt pans) based on research findings",
        investigator: "Prof. S Teki",
        agency: "EGREE-UNDP-GEF",
        agencyLink: "https://www.in.undp.org/",
        type: "Non-Government",
        year: "2018-19",
        duration: "1 Year",
      },
      {
        title:
          "Evaluation of service quality in secondary education - A study of select schools with reference to South India",
        investigator: "Dr. N. Udaya Bhaskar",
        agency: "ICSSR",
        agencyLink: "https://icssr.org/",
        type: "Government",
        year: "2019-20",
        duration: "2 Years",
      },
    ],
    //     vision: `To be a leading center of excellence in commerce and management education, fostering innovation, creativity, and social responsibility.
    //     To nurture globally competent professionals through holistic development and transformative learning experiences.
    // To pioneer interdisciplinary research and industry engagement that contribute to sustainable development and ethical leadership.`,
    //     mission: [
    //       "To pioneer interdisciplinary research and industry engagement that contribute to sustainable development and ethical leadership.",
    //       "To promote discovery and innovation through a curriculum that encourages critical thinking and real-world problem solving.",
    //       "To instill values of morality, inclusivity, and social accountability in future business leaders and entrepreneurs.",
    //     ],
    programsOffered: [
      {
        sno: 1,
        name: "MBA",
        syllabus: mbaPdf,
        intake: 30,
      },
      {
        sno: 2,
        name: "MBA (Tourism & Hopatality)",
        syllabus: mbaThPdf,
        intake: 30,
      },
      {
        sno: 3,
        name: "M.Com",
        syllabus: mcomPdf,
        intake: 30,
      },
      {
        sno: 4,
        name: "Ph.D in Business Management",
        syllabus: "",
        intake: null,
      },
      { sno: 5, name: "Ph.d in Commerce", syllabus: "", intake: null },
    ],
    faculty: [
      // 1
      {
        name: "Prof. N. Udaya Bhaskar",
        designation: "Professor & Principal, University College of Arts and Commerce (UCAC)",
        email: "nub.cms@aknu.edu.in",
        phone: "+91 9391773029",
        img: hodUdhay,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "M.Phil.", value: "Qualified" },
          { label: "M.B.A.", value: "Qualified" },
          // { label: "B.B.A.", value: "Marketing Management" },
        ],
        experience: "3 years of Industrial and 23 years of Academic Experience",
        publications:
          "Journals: National-14, International-65, and conference National: 4, International: 10, Organized 10 & attended 12 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
        brief: [
          "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India. Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing. BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad. Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
        ],
      },
      // 2
      {
        name: "Prof. P Uma Maheswari Devi",
        designation: "Professor & Head of the Department",
        email: "uma.cms@aknu.edu.in",
        phone: "+91 7093008477",
        img: uma,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "M.Phil.", value: "Qualified" },
          { label: "M.Com.", value: "Qualified" },
          { label: "M.Sc.", value: "Qualified" },
          { label: "M.B.A.", value: "Qualified" },
          { label: "B.Com.", value: "Qualified" },
        ],
        experience:
          "Serving as Professor in the department of Commerce and Management studies with 18 years",
        publications:
          "Journals: National - 5, International - 40. Conferences: National - 25, International - 15. R&D Projects: 1. No. of PG Projects: ~50. Organized 6 events (Conferences/Seminars/Workshops). Workshops: Attended 10, Organized: 10, Refresher, 1 Orientation, 12 Conferences/Seminars/Workshops. Countries visited: USA, Singapore. Awards: 1. State Best teacher Award,2025,Andhra Pradesh State Council of Higher Education. 2. BEst Women Researcher Award,Elsevier SSRN Research Award,2022. 3.Andhra Pradesh Netherlands Biotechnology fellowship Programme, Institute of Public Enterprise, PhDs Guided (Awarded & Submitted): 5, Research/Consultancy Projects handled: 3, Research/Consultancy Projects on hand: 2, Refresher Courses: 2",
        brief: [
          "Serving as Professor in the department of Commerce and Management studies with 18 years of teaching experience, Administrative Experience-serving as Women cell coordinator, Director of Admissions, Serving as Academic council member, Board of studies member  and governing body member",
        ],
      },
      // 3
      {
        name: "Dr. G Rajendra Prasad",
        designation: "Assistant Professor (Ad-hoc)",
        email: "grp.cms@aknu.edu.in",
        phone: "+91 9440178077",
        img: rajaendra,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D", value: "Qualified" },
          { label: "M.Com", value: "Qualified" },
          { label: "MBA", value: "Qualified" },
          { label: "MTTM", value: "Qualified" },
          { label: "M.sc", value: "Qualified" },
        ],
        experience: "Professional/Teaching: 17 Years. Administrative: 9 Years.",
        publications:
          "Journals: National - 14, International - 18. Conferences: National - 33, International - 20. Research/Consultancy Projects: 2. Books Authored: 1. Memberships in Professional Bodies: 2. Workshops/Conferences/Seminars Organized: 4, Attended: 65. Invited Talks/Resource Person: 6.",
        brief: [
          "Served as an NSS Program officer UNIT- I, University College of Arts & Commerce during the period 2015-2019",

          "Date of Birth: 06-04-1978. Email: ramesh.cms@aknu.edu.in, dr.rameshmoturi@gmail.com. Phone: 9948200321, 9398223497.",
          "No. of PhDs Guided: Nil. No. of Patents: Nil. No. of Awards: Nil. Collaborations/Foreign Visits: Nil.",
          "Specializations: Commerce, Business Administration, Management.",
        ],
      },
      // 4
      // {
      //   name: "Dr. A S Padma Valli",
      //   designation: "Assistant Professor",
      //   email: "asp.cms@aknu.edu.in",
      //   phone: "---",
      //   img: padmavalli2,
      //   profileLink: "#",
      //   qualifications: [
      //     { label: "M.B.A.", value: "Business Administration" },
      //     { label: "M.Sc.", value: "Statistics" },
      //     { label: "Ph.D.", value: "Commerce/Management" },
      //     { label: "UGC-NET", value: "Qualified" },
      //     { label: "APSET", value: "Qualified" },
      //   ],
      //   experience:
      //     "Professional/Teaching: 12 years. Administrative: NSS Programme Officer (2019-2023), NAAC Accreditation Team Member (2020-2022), ISO Internal Auditor (2020–Present), Women's Cell Associate (2024–Present)",
      //   publications:
      //     "Journals: National - 4, International - 6. Conferences: National - 5, International - 3. Research/Consultancy Projects: 1. Books Authored: 1. Memberships in Professional Bodies: 2. Workshops/Conferences/Seminars Organized: 3, Attended: 10. Invited Talks/Resource Person: 2.",
      //   brief: [
      //     "Department: Commerce and Management Studies, College: Arts and Commerce.",
      //     "Date of Birth: 08-08-1988. Email: asp.cms@aknu.edu.in, sreepadmavalli.addala0@gmail.com. Phone: 9494009753.",
      //     "No. of PhDs Guided: 0. No. of Patents: 0. No. of Awards: 0. Collaborations/Foreign Visits: 0.",
      //     "Specializations: Business Administration, Statistics. NAAC, ISO, Women's Cell, NSS roles at Adikavi Nannaya University.",
      //   ],
      // },
      // 5
      {
        name: "Dr. G Alice Joy",
        designation: "Assistant Professor (Ad-hoc)",
        email: "alice.cms@aknu.edu.in",
        phone: "+91 9491020107",
        img: joy1,
        profileLink: "#",
        qualifications: [
          { label: "M.Com.", value: "Qualified" },
          { label: "PGDM", value: "Qualified" },
          // {
          //   label: "PGDCPA",
          //   value: "Qualified"
          // },
          { label: "Ph.D.", value: "Qualified" },
          // { label: "APSET", value: "Qualified (Commerce)" },
        ],
        experience:
          "Professional/Teaching: 20 years. Administrative: NSS Programme Officer (1 year)",
        publications:
          "Journals: National - 4, International - 7. Conferences: National - 8, International - 2. Awards: 3. Memberships in Professional Bodies: 1. Workshops/Conferences/Seminars Attended: 33. Invited Talks/Resource Person: 3.",
        brief: [
          "Department: Commerce and Management Studies, University College of Arts and Commerce.",
          "Date of Birth: 29-01-1978. Email: alice.cms@aknu.edu.in, alicejoyg@gmail.com. Phone: 9491020107.",
          "No. of PhDs Guided: 0. No. of Patents: 0. No. of Books: 0. Collaborations/Foreign Visits: 0.",
          "Specializations: Commerce, Management, Computer Applications.",
        ],
      },
      // 6
      {
        name: "Dr. M Ramesh",
        designation: "Assistant Professor (Ad-hoc)",
        email: "ramesh.cms@aknu.edu.in",
        phone: "+91 9948200321",
        img: ramesh4,
        profileLink: "#",
        qualifications: [
          { label: "M.Com", value: "Qualified" },
          { label: "MBA", value: "Qualified" },
          { label: "M.Phil", value: "Qualified" },
          { label: "Ph.D.", value: "Qualified" },
          // { label: "APSET", value: "Qualified (Commerce)" },
        ],
        experience: "Professional/Teaching: 20 Years. Administrative: 9 Years.",
        publications:
          "Journals: National - 14, International - 18. Conferences: National - 33, International - 20. Research/Consultancy Projects: 2. Books Authored: 1. Memberships in Professional Bodies: 2. Workshops/Conferences/Seminars Organized: 4, Attended: 65. Invited Talks/Resource Person: 6.",
        brief: [
          "Department: Commerce and Management Studies, University College of Arts and Commerce.",
          "Date of Birth: 06-04-1978. Email: ramesh.cms@aknu.edu.in, dr.rameshmoturi@gmail.com. Phone: 9948200321, 9398223497.",
          "No. of PhDs Guided: Nil. No. of Patents: Nil. No. of Awards: Nil. Collaborations/Foreign Visits: Nil.",
          "Specializations: Commerce, Business Administration, Management.",
        ],
      },
      // 7
      // {
      //   name: "Mr. J Ravi Sankar",
      //   designation: "Assistant Professor",
      //   email: "jrs.cms@aknu.edu.in",
      //   phone: "---",
      //   img: ravisankar7,
      //   profileLink: "#",
      //   qualifications: [
      //     { label: "MBA", value: "Business Administration" },
      //     { label: "M.Sc", value: "Statistics" },
      //     { label: "Ph.D.", value: "Commerce/Management" },
      //   ],
      //   experience:
      //     "Professional/Teaching: 17.9 Years. Administrative: Team Member in AQAR.",
      //   publications:
      //     "Journals: National - 3, International - 1. Conferences: National - 2. Books Authored: 1. Workshops/Conferences/Seminars Attended: 18. Invited Talks/Resource Person: 1.",
      //   brief: [
      //     "Department: Commerce & Management Studies, University College of Arts & Commerce.",
      //     "Date of Birth: 10-09-1982. Email: jrs.cms@aknu.edu.in. Phone: 7416151577.",
      //     "No. of PhDs Guided: Nil. No. of Patents: Nil. No. of Awards: Nil. Collaborations/Foreign Visits: Nil.",
      //     "Specializations: Business Administration, Statistics, Commerce.",
      //   ],
      // },
      // 8
      {
        name: "Dr. M Ammi Reddy",
        designation: "Assistant Professor (Ad-hoc)",
        email: "mar.cms@aknu.edu.in",
        phone: "+91 9966115444",
        img: ammireddy3,
        profileLink: "#",
        qualifications: [
          { label: "M.Com", value: "Qualified" },
          { label: "M.Ed", value: "Qualified" },
          { label: "MBA", value: "Qualified" },
          { label: "Ph.D.", value: "Qualified" },
          { label: "APSET", value: "Qualified" },
        ],
        experience:
          "Professional/Teaching: 20 Years. Administrative: Principal of unaided degree college (2005-2020).",
        publications:
          "Journals: International - 10. Conferences: National - 2, International - 2. Books Authored: 3. Patents: 2, Workshops/Conferences/Seminars Organized: 2, Attended: 12., Awards: 1, GURU BRAHMA ,2023",
        brief: [
          "Dr. Ammi Reddy Mallidi is an accomplished academician and administrator with over 17 years of teaching experience and 14 years of leadership in higher education.",
          "Currently serving as an Assistant Professor(Ad-hoc )in the Department of Commerce and Management Studies at Adikavi Nannaya University, Rajamahendravaram, he has significantly contributed to shaping undergraduate and postgraduate education.",
          "He holds Master’s Degrees in Commerce, M.Ed., and MBA, and earned a Doctorate in Commerce and Management Studies from Andhra University.",
          "With 8 years of active research experience, he has published numerous research papers and articles in reputed academic journals.Dr. Mallidi is also qualified in APSET (Commerce) .",
        ],
      },
      // 9
      {
        name: "Dr. I Satyanarayana Raju",
        designation: "Assistant Professor (Ad-hoc)",
        email: "isr.cms@aknu.edu.in",
        phone: "+91 9441393977",
        img: satyanarayanaraju6,
        profileLink: "#",
        qualifications: [
          {
            label: "Ph.D.",
            value: "Qualified",
          },
          {
            label: "MTM",
            value: "Qualified",
          },
          {
            label: "PGDTTM",
            value: "Qualified",
          },
          { label: "B.Sc.", value: "Qualified" },
          // {
          //   label: "Diploma",
          //   value: "Qualified",
          // },
        ],
        experience:
          "18 years teaching. Assistant Professor (Ad-hoc), Adikavi Nannaya University (2016–present). Academic Consultant, Vikrama Simhapuri University (2010–2016). Data Processing Officer, Dr. B.R. Ambedkar Open University (2008–2010). Faculty, Govt. Institute of Printing Technology (2002–2007).",
        publications:
          "1. A Study on Attractions of Beach destinations in Andhra Pradesh, ANVESAK (UGC Care Group-1). 2. An Empirical Analysis of Stakeholder's Perspectives on Coastal Tourism With reference to Select Beaches of Andhra Pradesh, International Journal of Management Technology and Engineering. 3. Eco Tourism Destinations in Andhra Pradesh, Earth-NITHM Journal of Tourism and Hospitality Management. 4. Marketing of Tourism Services in Andhra Pradesh-A Case Study of APTDC, Emerging Trends in Tourism and Hospitality Industry.",
        brief: [
          "Department: Commerce & Management Studies (Tourism & Hospitality), Adikavi Nannaya University.",
          "phone: 94413 93977. Rajahmahendravaram-533296, E.G. District, Andhra Pradesh.",
          "Email: isr.cms@aknu.edu.in, isnrajuanur@gmail.com.",
          "Panel Lesson Writer for MBA (Travel & Tourism Management), Acharya Nagarjuna University. Guest Lecturer at Acharya Nagarjuna University. Organized and served as Resource Person for Cab Drivers Orientation Programmes with AP Tourism Authority.",
          "Date of Birth: 01-09-1975. Languages: English, Telugu, Basic-French. Specialization: Tourism & Hospitality Management.",
        ],
      },
      {
        name: "Dr. P Lalitha Rani",
        designation: "Assistant Professor(Ad-hoc)",
        email: "plr.ms@aknu.edu.in",
        img: lalitharani,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "M.B.A.", value: "Qualified" },
          { label: "M.Com", value: "Qualified" },
        ],
        experience:
          "Assistant Professor (Ad-hoc), Department of Commerce and Management, University College of Arts & Commerce, with 7 years of teaching experience.",
        publications:
          "1 National Journal, 12 International Journals. Presented 1 paper at a National Conference. Authored 1 book. Organized 2 workshops/conferences/seminars. Attended 10 workshops/conferences/seminars.",
        brief: [
          "Department: Commerce and Management, University College of Arts & Commerce, AKNU.",
          "Designation: Assistant Professor (Ad-hoc).",
          "Phone: 9059933055.",
          "Email: padalalalitharani1990@gmail.com, plr.ms@aknu.edu.in.",
          "Specialization: Commerce and Management Studies.",
          "No. of Research/Consultancy Projects: None.",
          "No. of PhDs Guided: None.",
          "No. of Collaborations or Foreign Visits: None.",
          "No. of Patents: None.",
          "No. of Awards: None.",
          "No. of Memberships in Professional Bodies: None.",
          "Date of Birth: 09-06-1990.",
        ],
      },
      {
        name: "Dr. M Johar Krishna",
        designation: "Assistant Professor (Ad-hoc)",
        email: "--",
        phone: "---",
        img: joharkrishna5,
        profileLink: "#",
      },
    ],
  },
  // ==================================================================================== Economics
  {
    name: "Economics",
    profile: {
      img: lavanyakumari11,
      name: "Dr. A Lavanya Kumari",
      designation: "Course Co-ordinator",
      phone: "+91 9391773029",
      email: "economics.ucac@aknu.edu.in",
      qualifications: "M.A., Ph.D.SLET",
    },
    about: `The Department of Economics has been commenced initially as five years integrated MS Economics in 2010. Later in 2013 the MS Economics programme has been transformed into two year MA economics course. In the beginning department was headed (I/c) by Prof.S.Teki, Principal, College of Arts and Commerce and at present Dr. T. Anitha Kumari serving as course coordinator. Currently, the department has four faculty members; all are with UGC-NET, AP- SET, and Ph.D. degrees, with different specializations to cater the educational needs of the students. The faculty members are highly competent, experienced and are having specialization in the areas including Agricultural Economics and Industrial Economics. The Department has been toiling to equip the students with emerging economic wisdom, which in turn make the students to face real life and career challenges effectively and efficiently. The department motivates the students towards preparing for the national and the state level competitive examinations and enables them for further educational pursuits. Our students were qualified in UGC- NET, JRF, AP SET and secured different government jobs in public sector and private sector as well. So far, the department organized number of National Seminars and Workshops. Research is taken up in various aspects related to economics besides theoretical and Empirical.`,
    // vision: `The department is the desirable place for quality education in Economics; eventually emerge as centre of excellence with excellent faculty, facilities, qualitative research and to serve the community with competitive spirit.`,
    // mission: [
    //   "To provide with a set of quantitative skills and knowledge that will permit the students to succeed as economists",
    //   "Inculcate healthy competitive spirit towards the successful career in the field of economics to serve the nation.",
    //   "To improve the professional potentiality of students and staff through education programmes.",
    // ],
    programsOffered: [
      {
        sno: 1,
        name: "M.A Economics",
        syllabus: maEconomicsPdf,
        intake: 30,
      },
    ],
    faculty: [
      {
        name: "Dr. A Lavanya Kumari",
        designation: "Assistant Professor(Ad-hoc)",
        email: "alk.eco@aknu.edu.in",
        phone: "+91 9391773029",
        img: lavanyakumari11,
        profileLink: "#",
        qualifications: [
          {
            label: "M.A.",
            value: "Qualified",
          },
          {
            label: "Ph.D",
            value: "Qualified",
          },
        ],
        experience:
          "25 years of teaching. 4.5 years experience as Course Coordinator and 2 years as faculty associate",
        publications:
          "Journals published: National - 11, International - 4. Conferences presented: National - 15, International - 4, Books Authored: 6, Professional bodies membership: 2. workshops/Conferences/Seminars: Organized - 2, Attended - 4",
        brief: [
          "Department: Economics, Adikavi Nannaya University.",
          "phone: 9391773029. Andhra Pradesh.",
          "Email:  alk.eco@aknu.edu.in, economics.ucac@aknu.edu.in",
          "Date of Birth: 17-06-1973. Languages: English, Telugu.",
        ],
      },
      {
        name: "Dr. P Lakshmi Narayana",
        designation: "Assistant Professor(Ad-hoc)",
        email: "pln.eco@aknu.edu.in",
        phone: "+91 8125693907",
        img: lakshminarayana12,
        profileLink: "#",
        qualifications: [
          {
            label: "Ph.D",
            value: "Qualified",
          },
          {
            label: "M.A.",
            value: "Qualified",
          },
          {
            label: "B.A.",
            value: "Qualified",
          },
        ],
        experience:
          "15 years of teaching. 3.5 years experience as Course Coordinator, 4 years as NSS Program officer and 2 years as faculty associate.",
        publications:
          "Journals published: National -9, International - 4. Conferences presented: National - 4. Research / Consultancy Projects: 2, Research/Consultancy Projects handled: 1, Books Authored: 1, Awards: 1. Professional bodies membership: 1. workshops/Conferences/Seminars: Organized - As Convener - 2, As co convener -3, Attended - 20, Talks - 4.",
        brief: [
          "Dr. Perarapu Lakshmi Narayana is working as Assistant Professor on Ad-hoc basis in the Department of Economics, Adikavi Nannaya University, Rajamahendravaram. He did his Graduation, Masters and Doctorate from Andhra University. He obtained Gold Medal in B.A. He published research papers in National and International journals. ",
        ],
      },
      {
        name: "Dr. T Anitha Kumari",
        designation: "Assistant Professor(Ad-hoc)",
        email: "anitha.eco@aknu.edu.in",
        phone: "+91 8498834345",
        img: anithakumari13,
        profileLink: "#",
        qualifications: [
          {
            label: "M.A.",
            value: "Qualified",
          },
          {
            label: "M.Com",
            value: "Qualified",
          },
          {
            label: "B.A.",
            value: "Qualified",
          },
          {
            label: "Ph.D",
            value: "Qualified",
          },
          {
            label: "UGC-NET",
            value: "Qualified",
          },
          {
            label: "AP-SET",
            value: "Qualified",
          },
        ],
        experience:
          "15 years of teaching. Served as an NSS Program officer UNIT- II, University College of Arts & Commerce during the period 2019-2022. Served as an course coordinator in the department of economics during the period 2021-2024.",
        publications:
          "Journals published: National - 6, International - 13. Conferences presented: National - 10, International - 5, Research / Consultancy Projects: 1, PdDs Guided: NA. Books Authored: 2, Awards: 2. Professional bodies membership: 1. workshops/Conferences/Seminars: Organized - 4, Attended - 30, Talks - 12.",
        brief: [
          "Dr. T. Anitha Kumari working as an Assistant Professor in the Department of Economics, University of College of Arts & Commerce Adikavi Nannaya University, Rajamahendravaram.",
          "She has obtained her M. A in Economics from Andhra University, Visakhapatnam, PG Diploma in Yoga from Andhra University, Visakhapatnam, Ph.D. in Economics from Andhra University, Visakhapatnam and M. Com from IGNOU - Delhi.",
          "She was also qualified AP-SET and UGC-NET.",
          "For her credit she has 13 years overall teaching experience in post graduate level. She has several National and International publications and organized National Seminars.",
        ],
      },
    ],
  },
  // ==================================================================================== English
  {
    name: "English",
    profile: {
      img: sajanaraj17,
      name: "Dr. N Sajna Raj",
      designation: "Head of the Department",
      phone: "+91 8106141997",
      email: "head.english@aknu.edu.in",
      qualifications:
        "M.Phil- Department of English, B. A. English Language & Literature",
    },
    about: (
      <>
        The Department of English was established in the year 2006. It is the
        first department to start classes and academic work on the permanent
        Campus of the University. From the very inception, the Department’s MA
        English programme sprawls across broad areas of language and literature.
        The course introduces the student to the literatures produced in
        English, literatures in English translation, contemporary literary
        theory and English Language Teaching. It is one of the first departments
        in the state to offer Environmental Literature as one of the course
        papers in the master's programme. The department offers Ph. D programme
        in literatures from Africa, America, India, England and Latin America,
        covering diverse areas like feminism, womanism, postcolonialism,
        ecocriticism, trauma studies, disability studies, diaspora studies,
        psychoanalysis and so on. The department has been disseminating
        intellectual discourses to academia through international conferences,
        national seminars and symposiums since the past two decades. It has
        contributed to cultural studies, Indian knowledge systems, environmental
        studies and vernacular literature by organizing national seminars in
        collaboration with Central Institute of Indian Languages, Mysore, Centre
        for Andhra Pradesh Studies and Vidya Bharti Uchcha Shiksha Sansthan. The
        department offers a congenial atmosphere to students and scholars to
        pursue their academic interests, enabling them to achieve their career
        goals.
        <br />
        <br />
        <b>
          With great wishes. <br />
          Dr. N Sajna Raj, Head, Department of English
        </b>{" "}
        <br />
        <a
          className="text-teal-700 hover:underline"
          href="https://aknu.edu.in/UCAC/Profiles/English/Teaching&Learning%20Activities.pdf"
        >
          Teaching&Learning Activities
        </a>{" "}
        <br />
        <a
          className="text-teal-700 hover:underline"
          href="https://aknu.edu.in/UCAC/Profiles/English/PROFILE%20FINAL.pdf"
        >
          Department Profile
        </a>
      </>
    ),
    researchProjects: [
      {
        title: "Documentary film on Yerrakaluva river",
        investigator: "Prof. K Sree Ramesh",
        agency: "Meera Aziz Educational Society",
        agencyLink: "http://meeraazizsociety.org/",
        type: "Non-Government",
        year: "2018-19",
        duration: "2 Months",
      },
    ],
    // vision: `The Department of English envisions fostering a dynamic academic environment that promotes critical inquiry, cultural awareness, and linguistic excellence. It aims to nurture students into thoughtful readers, effective communicators, and socially responsible individuals with a deep appreciation for literature, language, and diverse worldviews.`,
    // mission: [
    //   "To provide a comprehensive curriculum that integrates global and Indian literary traditions, critical theories, and cultural studies.",
    //   "To develop students’ analytical, interpretive, and expressive skills through the study of literature and English language pedagogy.",
    //   "To promote research, creativity, and academic excellence through interdisciplinary engagement and professional development.",
    // ],
    programsOffered: [
      {
        sno: 1,
        name: "M.A English",
        syllabus: maEnglishPdf,
        intake: 30,
      },
      { sno: 2, name: "Ph.D in English", syllabus: "", intake: "--" },
    ],
    faculty: [
      {
        name: "Prof. K S Ramesh",
        designation: "Professor",
        email: "sreeramesh@aknu.edu.in",
        phone: "+91 9490338466",
        img: rameshP,
        profileLink: "#", // Replace with actual profile link if available
        qualifications: [
          {
            label: "B.A.",
            value: "Qualified",
          },
          {
            label: "M.A",
            value: "Qualified",
          },
          {
            label: "Ph.D",
            value: "Qualified",
          },
        ],
        experience:
          "My career started in 1994 as a lecturer in a remote mofussil town of West Godavari district.",
        publications:
          "Journals published: National - 4, International - 3. Conferences presented: National - 6, International - 6, Research / Consultancy Projects: 2, PhDs Guided: 4. Books Authored: 8, Awards: 2. Best Teacher Award, Govt. of Andhra Pradesh, 2015, First Prize, American Studies Research Centre, Hyderabad, 1999: 1. workshops/Conferences/Seminars: Organized - 10, Attended - 15",
        brief: [
          "My career started in 1994 as a lecturer in a remote mofussil town of West Godavari district.",
          "This fact didn’t deter me from aiming a Pre-doctoral Fulbright Scholarship to Harvard University, USA.",
          "Existing challenges and factors never prevented me to look beyond. Far sightedness and commitment has always been my forte.",
          "Also, uncompromising integrity and collegiality informed my career in the nascent AdikaviNannaya University, especially in establishing a vibrant department and leading numerous administrative divisions.",
        ],
      },
      // {
      //   name: "Prof. T Ashok",
      //   designation: "Professor",
      //   email: "ashok.eng@aknu.edu.in",
      //   phone: "---",
      //   img: ashok16,
      //   profileLink: "--",
      // },

      {
        name: "Prof. D Jyothirmai",
        designation: "Professor",
        email: "jyothirmai@aknu.edu.in",
        phone: "+91 9440787333",
        img: jyothirmai14, // Replace with actual img if available
        profileLink: "#", // Replace with actual profile link if available
        qualifications: [
          {
            label: "B.A.",
            value: "Qualified",
          },
          {
            label: "M.A",
            value: "Qualified",
          },
          {
            label: "M.A - P.G.D.L",
            value: "Qualified",
          },
          {
            label: "B.L.I.Sc",
            value: "Qualified",
          },
          {
            label: "Ph.D",
            value: "Qualified",
          },
        ],
        experience: "25 years of teaching experience at U.G and P.G levels.",
        publications:
          "Journals published: National - 3, International - 20. Conferences presented: National - 9, International - 10, Research / Consultancy Projects: 1, PhDs Guided: 1 submitted. Books Authored: 06- Book Chapters, 02- UG Textbooks, Awards: 3. 1. Duvvuri Subbamma Memorial Service Award, Duvvuri Subbamma Seva Samithi, Rjy, 2023 2. Gold Medal for M.A. English Language and Literature from Andhra University, 1994 3. Grandhalaya Pithamaha Padmasri Iyyanki Venkata Ramanayya Gold Medal, 1999 4. Yendluri Seshamma Gold Medal, 1999 1. workshops/Conferences/Seminars: Organized - 8, Attended - 21",
        brief: [
          "I have been a Member of Board of Studies for MA English programme and University Nominee for undergraduate programmes, member of Governing Bodies and academic councils for various colleges affiliated to Adikavi Nannaya University since 2016.",
        ],
      },
      {
        name: "N Surya Raghavendra",
        designation: "Assistant Professor",
        email: "",
        phone: "",
        img: raghavendra, // Replace with actual img if available
        profileLink: "#", // Replace with actual profile link if available
        qualifications: [
          {
            label: "M. Phil.",
            value: "Qualified",
          },
          {
            label: "M.A",
            value: "Qualified",
          },
          {
            label: "B.A",
            value: "Qualified",
          },
        ],
        experience: "19 years of teaching experience at U.G and P.G level",
        publications:
          "Journals published: National - 2, International - 2. Conferences presented: National - 3, International - 2, Research / Consultancy Projects: 0, Books Authored: 4, Chapter contributions-3 Awards: 0. Workshops/Conferences/Seminars: Organized - 3, Attended - 5",
        brief: [
          "I'm working as an Assistant Professor in English. I did my graduation from Andhra Loyala College, Vijayawada, Post graduation from Andhra University, Visakhapatnam followed by the research degree M.Phil. from Acharya Nagarjuna University, Guntur.",
          "I have been a Member of Board of Studies for MA English programme and University Nominee for undergraduate programmes in colleges affiliated to Adikavi Nannaya University.",
          "I have successfully completed various FDPs from HRDC, NPTEL Swayam online learning platform and other reputed institutions to update knowledge in new fields of English language studies, English Language Teaching ",

          "My areas of interest include English Language Studies, Linguistics, and English Language Teaching.",
        ],
      },
      {
        name: "Dr. N Sajna Raj",
        designation: "Associate Professor",
        email: "sajna.eng@aknu.edu.in",
        phone: "+91 8106141997",
        img: sajanaraj17,
        profileLink: "Profil", // Typo in source, can be updated
        qualifications: [
          {
            label: "Ph.D",
            value: "Qualified",
          },
          {
            label: "M.Phil",
            value: "Qualified",
          },
          {
            label: "M.A",
            value: "Qualified",
          },
          {
            label: "B.Ed.",
            value: "Qualified",
          },
          {
            label: "B.A.",
            value: "Qualified",
          },
        ],
        experience:
          "My career started in 2009 at the Department of English in Adikavi Nannaya University, Rajamahendravaram.",
        publications:
          "Journals published: National - 9, International - 1. Conferences presented: National - 3, International - 2, Research / Consultancy Projects: 1, PhDs Guided: submitted 1, Awards: 0. workshops/Conferences/Seminars: Organized - 3, Attended – 10",
        brief: [
          "I'm working as an Associate Professor and Head of the Department of English",
          " I did my graduation, postgraduation and B.Ed. at University of Calicut in Kerala, followed by the research degrees-- M.Phil. and Ph.D., at the departments of English in University of Hyderabad and Adikavi Nannaya University respectively. ",
          "I have qualified National Eligibility Test conducted by UGC with Junior Research Fellowship in 2008. I have been a Member of Board of Studies for MA English programme and University Nominee for undergraduate programmes in colleges affiliated to Adikavi Nannaya University since 2016. I'm a research supervisor guiding 6 Ph. D. scholars in the department.",
          "I'm also involved in the administrationof University as  Coordinator of Library, I/c Associate Director of Admissions and Chairperson of Women Empowerment, Redressal and Grievance Cell. ",
          "I have successfully completed various FDPs from HRDC, NPTEL Swayam online learning platform and other reputed institutions to update knowledge in new fields of literature and cultural theory. My areas of interest include Indian Writing in English, British Literature, Women’s Writing and Disability Literature. Furthermore, she is keen on exploring new areas of knowledge in literature, literary theory and cultural studies.",
        ],
      },
    ],
  },
  // ==================================================================================== Political Science
  {
    name: "Political Science",
    profile: {
      img: jyothirmai, // Replace with actual img if available
      name: "Prof D. Jyothirmai",
      designation: "Course Co-ordinator(I/C)",
      phone: "+91 9440787333",
      email: "jyothirmai@aknu.edu.in",
      qualifications: "M.A., M.Phil., Ph.D",
    },
    about: (
      <>
        The Dept of Political science started in 2015-16 with two faculty
        members and 15 students. The faculty has grown from 2 to 4, students
        from 15 to 30. All the faculty members are well qualified, committed and
        have good exposure in academic affairs.
        <br />
        <br />
        <h4 className="font-bold">Objectives of the department:</h4>
        <ul className="list-disc pl-5">
          <li>Marching towards academic excellence.</li>
          <li>To shape the students useful to the society and the nation.</li>
          <li>To impact value based education besides bookish knowledge.</li>
          <li>To prepare students to take various competitive examinations.</li>
          <li>To mould the students face the future challenges.</li>
          <li>
            To enable the students to analyise and evaluate various facets of
            current political issues.
          </li>
        </ul>
      </>
    ),
    // vision:
    //   "The Department of Political Science envisions becoming a center of academic excellence in the study of political thought, governance, and public affairs. It aims to cultivate informed, responsible, and socially conscious citizens by fostering critical thinking, democratic values, and a deep understanding of political systems at the local, national, and global levels.",
    // mission: [
    //   "Marching towards academic excellence.",
    //   "To shape the students useful to the society and the nation.",
    //   "To impact value based education besides bookish knowledge.",
    //   "To prepare students to take various competitive examinations.",
    //   "To mould the students face the future challenges.",
    //   "To enable the students to analyise and evaluate various facets of current political issues.",
    // ],
    programsOffered: [
      {
        sno: 1,
        name: "M.A Political Science",
        syllabus: maPoliticalSciencePdf,
        intake: 30,
      },
    ],
    faculty: [
      // {
      //   name: "Dr. N Raja Sekhar",
      //   designation: "Assistant Professor(Ad-hoc)",
      //   email: "nrs.ps@aknu.edu.in",
      //   phone: "---",
      //   img: rajasekhar18, // Replace with actual img if available
      //   profileLink: "#", // Replace with actual profile link if available
      //   qualifications: [],
      // },
      // {
      //   name: "Dr. K Yamini Josna",
      //   designation: "Assistant Professor(Ad-hoc)",
      //   email: "josna.ps@aknu.edu.in",
      //   phone: "+91 9063888108",
      //   img: kambala_Yamini_Josna, // Replace with actual img if available
      //   profileLink: "#", // Replace with actual profile link if available
      //   qualifications: [
      //     { label: "M.A.", value: "Qualified" },
      //     { label: "B.A.", value: "Qualified" },
      //     { label: "M.Phill.", value: "Qualified" },
      //     { label: "Ph.D.", value: "Qualified" },
      //   ],
      //   experience:
      //     "I have 15 years of experience in Teaching, and I have involved in 40 above Evaluation studies of DFID and world bank funded projects in India specifically across AP and Telangana during 2007-2010.",
      //   publications:
      //     "Journals published International - 23. Conferences presented: National: 20, Awards: I awarded with the Rajiv Gandhi National Fellowship (RGNF) for my M.Phil. during the academic year 2006–2007. Subsequently, I was again selected for the UGC Fellowship under the same scheme to pursue my Ph.D. for the period 2007–2012, International: 10, Research / Consultancy Projects: 1, Books Authored: 9,Research/Consultancy Projects handled: 1  Professional bodies membership: 2. Workshops/Conferences/Seminars: Organized - 1, Attended - 35+, Talks - 3.",
      //   brief: [
      //     "I am currently serving as Assistant Professor (Ad-hoc) in the Department of Political Science Adikavi Nannaya University (AKNU).",
      //     "I am working here since 03-09-2016. I pursued my M.Phil. (2007) and Ph.D. (2015) at Andhra University with the support of the prestigious Rajiv Gandhi National Fellowship awarded by the University Grants Commission.",
      //     "My research areas include Loacal Governments, Women Empowerment and Rural Developmental Programmes in India.",
      //     "I have published 23 research papers in reputed national and international journals, presented papers at conferences, and actively participated in academic and professional development programs.",
      //   ],
      // },
      // {
      //   name: "Mr. J Suraiah",
      //   designation: "Assistant Professor(Ad-hoc)",
      //   email: "js.ps@aknu.edu.in",
      //   phone: "---",
      //   img: suraiah19, // Replace with actual img if available
      //   profileLink: "#", // Replace with actual profile link if available
      //   qualifications: [],
      // },
    ],
  },
  // ==================================================================================== Social Work
  {
    name: "Social Work",
    profile: {
      img: bhaskarrao20, // Replace with actual img if available
      name: "Dr. M Bhaskar Rao",
      designation: "Course Co-ordinator",
      phone: "+91 9908073044",
      email: "mallibhaskar79@gmail.com",
      qualifications:
        "BA,VRS&YRN College. MA, Arts College. Phd, Department of Social Work, Andhra University",
    },
    about: `The Department of Social Work was established initially as 2 year Post Graduation program in the year 2009. Currently the department has four faculty members. They are well qualified with Ph. D degrees in different specializations to cater the educational needs of the students. All the faculty members of the department are competent, experienced who are having specialization in the fields of Youth Empowerment, Primitive Tribes, Development and Displacement, HIV/AIDS besides that theoretical and empirical research in these areas. The department has striving to conduct socio-economic surveys in and around the local area of East Godavari and West Godavari District. At the starting department is headed (I/C) by Prof. P. Suresh Varma, Principal, University College of Arts and Commerce and at present Dr. M Bhaskar Rao serving as Course Coordinator. The vision of the department of Social work is to become a major role as one of the leading Social Work education imparting institution in the State of Andhra Pradesh. The Department has been toiling to equip the students with emerging social wisdom, which in turn make the students to face real life and career challenges efficiently and effectively. The department motivates the students towards preparing for the national and state level competitive examinations and enables them for further educational pursuits. The mission of the department is imparting of quality education with high values and ethical standards. This department is committed to provide knowledge; various skills and value based education that enables to the students actively integrate these attributes into their professional careers. Our students were qualified in various examinations like UGC NET, JRF, AP SET and also secured jobs in various public sector as well as private sector.`,
    // vision: `The vision of Social Work department is to become a significant role in leading Social Work education in the State of Andhra Pradesh. Further, the department has been toiling to equip the students with emerging social wisdom, which in turn make the students to face real life and career challenges effectively and efficiently.`,
    // mission: [
    //   "The mission of the department is to impart quality education with high values and standards with human ethics.",
    //   "This department is committed to provide knowledge, skills and value based education that enables the students to actively integrate these attributes into their professional careers.",
    //   "Balanced mix of basic and applied research that would enrich the advancement of knowledge and provide creative solutions from problems that exist in society both government and private sectors.",
    // ],
    programsOffered: [
      {
        sno: 1,
        name: "M.A Social Work",
        syllabus: socialWorkPdf,
        intake: 30,
      },
    ],
    faculty: [
      {
        name: "Dr. M Bhaskar Rao",
        designation: "Assistant Professor(Ad-hoc)",
        email: "mallibhaskar79@gmail.com",
        phone: "+91 9908073044",
        img: bhaskarrao20, // Replace with actual img if available
        profileLink: "#", // Replace with actual profile link if available
        qualifications: [
          {
            label: "B.A.",
            value: "Qualified",
          },
          {
            label: "M.A",
            value: "Qualified",
          },
          {
            label: "Ph.D",
            value: "Qualified",
          },
        ],
        experience:
          "My career started in 1994 as a lecturer in a remote mofussil town of West Godavari district.",
        publications:
          "Journals published: National - 5, International - 5. Conferences presented: National - 2, International - 0, Books Authored: 4, Awards: 1. Best Teacher Award, Govt. of Andhra Pradesh, 2015, First Prize, American Studies Research Centre, Hyderabad, 1999: 1. workshops/Conferences/Seminars: Organized - 5",
        // brief: [

        // ],
      },
      {
        name: "Dr. P Venkateswarlu",
        designation: "Assistant Professor(Ad-hoc)",
        email: "pvr.sw@aknu.edu.in",
        phone: "+91 9441573641",
        img: venkateswarlu22, // Replace with actual img if available
        profileLink: "#", // Replace with actual profile link if available
        qualifications: [
          {
            label: "B.A.",
            value: "Qualified",
          },
          {
            label: "M.A",
            value: "Qualified",
          },
          {
            label: "Ph.D",
            value: "Qualified",
          },
        ],
        experience:
          "Currently working as an Assistant Professor, Department of Social Work, Adikavi Nannaya University Rajahmundry since 2012.Previously worked  as  Faculty member in the Department of Social Work Vikrama Simhapuri  University,Nellore, for a period of 4 years from 2008 to july 2012.",
        publications:
          "Journals published: National - 9, International - 4. Conferences presented: National - 37, International - 5, Research / Consultancy Projects: 1, Books Authored: Book:1, chapters:6, Awards: 2. 1.Swami Vivekananda Humanitarian of India-2017 Award received from Dept .of Social Work AKNU &Philanthropic society Rajahmundry. 2.Best Faculty Award   received   from VDGOOD Professional Academic Association, 2020.Chennai 1. workshops/Conferences/Seminars: Organized - 15",
        brief: [
          "This is Dr Venkateswarlu has completed  BA,(sw) MA,(sw)PhD in the  department of Social Work ,Andhra University and also cleared UGC- NET.",
          "Currently working as an Assistant Professor, Department of Social Work, Adikavi Nannaya University Rajahmundry since 2012.Previously worked  as  Faculty member in the Department of Social Work Vikrama Simhapuri  University,Nellore, for a period of 4 years from 2008 to july 2012.",
          "Served as National Service Volunteer in Nehru Yuva Kendra Sangathan Guntur for a period of one year. Worked as Lecturer in Father Higher Degree College, Phirangipuram for a period of  3 Years . Worked as Assistant Project Manager in APSWREI Society, Hydrabad for a period of one yeari.e from  1999 to 2000.",
          "I have received Two Awards  in the fields of Research and Teaching. My book was published in international standards in 196 countries  in various languages  and the Book topic entitled  Rural Youth Participation in Developmental Programs I had 13  research papers published in national and International journals.",
          "I have attended and presented 42 research papers in national and international seminar and conferences .",
          "I have organised one national (icssr)seminar 15 workshops and seminars at University level. I have attended as a  resource person and delivered  11 lectures on various societal issues at various institutions and NGO's . ",
        ],
      },
      {
        name: "Dr. N Kiran Chandra",
        designation: "Assistant Professor(Ad-hoc)",
        email: "nkc.sw@aknu.edu.in",
        phone: "+91 9440457241",
        img: kiranchandra21, // Replace with actual img if available
        profileLink: "#", // Replace with actual profile link if available
        qualifications: [
          {
            label: "B.A.",
            value: "Qualified",
          },
          {
            label: "M.A",
            value: "Qualified",
          },
          {
            label: "Ph.D",
            value: "Qualified",
          },
        ],
        experience: "30 years of teaching experience",
        publications:
          "Journals published: National - 26, International - 6. Conferences presented: National - 14, Research / Consultancy Projects: 02- Academic, PhDs Guided: 4. Books Authored: 5, Awards: 26. Received NSS Award from Honourable President of India his Excellency Rashtrapathi Sri. Ramnath Kovind.2017.As University level Best Programme Coordinator. Received Indira Gandhi National N.S.S Award -2012-13 from his Excellency Rashtrapathi Sri. Pranbh Mukharjee. Appreciated by Honourable President of India her Excellency Srimati Pratibha Patil, Vice-President of India His Excellency Sri Hameed Ansari, Prime Minister Sri Manmohan Singh, Ministry of Youth affairs and sports Sri Ajay Makhan, Respected Chief Minister of Andhra Pradesh, Sri N.Kiran Kumar Reddy and Governor of Andhra Pradesh, Sri VSL Narasimham on the eve of National Republic day as Contingent leader of United Andhra Pradesh, New Delhi,2012. Received State level Best Programme Coordinator  Award from Higher education,2016. Received Best Service Award on the accession of Godavari Maha Pushkaram-2015 from Hon'ble Chief Minister of A.P. Shri Nara Chandra Babu Naidu. A cash reward received from Sri Damodar Raja Narsimha the Deputy Chief Minister of A.P on account of leading the N.S.S volunteers in Republic Day Parade in New Delhi in the Year 2012 Received state level Best programme Officer Award 2010-11 from Higher Education Dept.. Govt. of Andhra Pradesh Certificate of appreciation from Andhra Pradesh state AIDS control Society Best Social Worker Award from West Godavari District Police, Eluru in the 1998. Certificate of Appreciation from Dist., Collector, West Godavari for N.S.5. Services Awarded on the eve of Republic Day 2002. Appreciation Certificate from Dist., Collector, West Godavari for N.S.S. Services, Awarded on the eve of Republic Day 2003. Prasamsa Patram from Dist., Collector of West Godavari for Best Services. Awarded on the eve of Republic Day 2005. Appreciation Certificate from Dist., Collector, W.G.Dist., for College Talk Aids Programme2006. Appreciation Certificate from Dist., Collector and Red Cross President Awarded for More Blood Donation Camps organized. Received Ugadi Puraskar Award from Vignana Vedika for Community Development Services Received Meritorious Services Certificate from Sub-Collector. Narsapur for Flood Relief Camp at Bhimavaram in September, 2000. Janmabhoomi Certificate Presented from District Collector West Godavari for Micro Plan Preparation undertaking during the 11th round of Janmabhoomi. Appreciation Certificate for Akshara Sankranti at Palakoderu Mandal Awarded on the eve of Republic Day, 2001. Certificate of Appreciation for eye camp at Dirusumarru by Lions Club. Appreciation Certificate from N.S.S. T.O.C. Co-ordinator. Meritorious Service Certificate from N.S.S. Co-ordinator, A.U. in 2000. Appreciation Certificate from I.T.D.A.. P.O. of West Godavari. First Place in N.S.S. Exhibition at University level N.S.S. Youth festival. Certificate of Appreciation from Citizens Forum for Best Services. Certificate of Appreciation from SHANU division of Rajiv Gandhi National Institute of Youth Development, Sri Perumbdur, Chennai. District best Programme officer Award.: Prizes: 3: 1.Brnze Medal received from Sree Ajay Maken, Central Minister Youth affairs and sports,2012.2.Bronze Award received from Minister Youth affairs and sports,2012. 3. Indian Silver Medal received from His Excellency Sree Pranab Mukharzee, President of India,2013. Workshops/Conferences/Seminars: Organized - 8, Attended - 18",
        brief: [
          "I'm a Assistant Professor in the Department of Social Work at Adikavi Nannaya University, Rajamahendravaram. I hold M. A (Social Work), Ph. D, M.Phil. degrees from Andhra University, Visakhapatnam. With over 30 years of teaching experience, I began my academic journey at Adikavi Nannaya University from 2012 onwards. I worked as a Asst.Professor in the department of Social Work, Dr.CSN Degree & PG College, Bhimavaram. I have received 3 National Awards,3 State Awrds,6 District Awards and 15 Other Awards.",
        ],
      },
      {
        name: "Dr. R Janaki Rao",
        designation: "Assistant Professor(Ad-hoc)",
        email: "rjr.sw@aknu.edu.in",
        phone: "+91 9059666319",
        img: janakirao23, // Replace with actual img if available
        profileLink: "#", // Replace with actual profile link if available
        qualifications: [
          {
            label: "B.A.",
            value: "Qualified",
          },
          {
            label: "M.A",
            value: "Qualified",
          },
          {
            label: "Ph.D",
            value: "Qualified",
          },
        ],
        experience: "13 years of teaching experience",
        publications:
          "Journals published: National - 15, International - 9. Conferences presented: National - 21, International - 10, Books Authored: 6, Awards: 2. 1.Best Programme Officer Award, Adikavi Nannaya University,2018. 2.State Level Best Programme Officer Award, Department of Higher Education, Andhra Pradesh,2019: Workshops/Conferences/Seminars: Organized - 4, Attended - 15",
        brief: [
          "Assistant Professor in the Department of Social Work at Adikavi Nannaya University, Rajamahendravaram. I hold M.A (Social Work), MA (Sociology), MA ( Public Administration) and Ph.D. degrees from Andhra University, Visakhapatnam and MHRM from Acharya Nagarjuna University.",
          "With over 13 years of teaching experience, I began his academic journey at Adikavi Nannaya University from 2012 onwards. I worked as a Counselor, Coordinator and Interpersonal Communicator from various NGOs located at Visakhapatnam District from 2001 to 2006. I have actively participated in 19 national and international seminars and conferences, contributing to academic discourse and professional development in my field.",
        ],
      },
    ],
  },
  // ==================================================================================== Telugu
  {
    name: "Telugu",
    profile: {
      img: vasu27, // Replace with actual img if available
      name: "Dr. T Vasu",
      designation: "Course Co-ordinator",
      phone: "+91 9949294254",
      email: "vasu.tel@aknu.edu.in",
      qualifications:
        "BA, MVN,JS&RVR College, MA, Andhra University, Ph.D. Andhra University",
    },
    about: `తెలుగులో ఆదికవి అయిన నన్నయభట్టారకుని పేరు మీదుగా2006 ఏర్పడిన గోదావరి జిల్లాల విశ్వవిద్యాలయంలో 2011లో తెలుగు విభాగాన్ని ప్రారంభించారు.
MA తెలుగు మొదటి సంవత్సరం 30 సీట్లు, రెండవ సంవత్సరం 30 సీట్లు. జె.ఆర్.ఎఫ్ స్కాలర్స్ పరిశోధనలు చేస్తున్నారు.

తెలుగు విభాగానికి విశేషమైన గ్రంథాలయం ఉంది. డిగ్రీ ఇంటర్ పాఠశాల ఉపాధ్యాయులుగా ఎక్కువ మంది విద్యార్థులు ఎంపికయ్యారు. నెట్ సెట్ అర్హత పరీక్షల్లో ఉత్తీర్ణత సాధించిన విద్యార్థులు కూడా ఉన్నారు.

తెలుగుశాఖ ప్రారంభించిన దగ్గర నుంచి జాతీయ,అంతర్జాతీయ సదస్సులు, కవి సమ్మేళనాలు, అవధానాలు, జానపద ఉత్సవాలు, తెలుగు భాషా దినోత్సవాలు విశేషంగా జరుగుతున్నాయి.ఆయా సదస్సులలో తెలుగులో లబ్ద ప్రతిష్టులైన ప్రముఖులు ఎంతోమంది అతిథులుగా, ఉపన్యాసకులుగా విశ్వవిద్యాలయానికి విచ్చేశారు. నిరంతర భాషా సాహిత్య సేవలో తెలుగుశాఖ విశేష కృషి చేస్తుంది. తెలుగు సాహిత్యాన్ని, భాషను, సంస్కృతిని ప్రోత్సహించడంలో ఈ శాఖ విశేష పాత్ర పోషిస్తుంది. విద్యార్థులు మంచి పరిశోధనలు చేసి, విశ్వవిద్యాలయం మరియు సమాజానికి సేవలందిస్తున్నారు.`,
    // vision: "",
    // mission: [],
    programsOffered: [
      {
        sno: 1,
        name: "M.A Telugu",
        syllabus: maTeluguPdf,
        intake: 30,
      },
      { sno: 2, name: "Ph.D in Telugu", syllabus: "", intake: "" },
    ],
    faculty: [
      {
        name: "Dr. T Vasu",
        designation: "Assistant Professor(Ad-hoc)",
        email: "vasu.tel@aknu.edu.in",
        phone: "+91 9949294254",
        img: vasu27, // Replace with actual img if available
        profileLink: "#", // Replace with actual profile link if available
        qualifications: [
          { label: "Ph.D", value: "Qualified" },
          { label: "M.A.", value: "Qualified" },
          { label: "T.P.T", value: "Qualified" },
        ],
        experience:
          "25 years of UG & PG teaching experience. Editor –Nannaya Vani, University In-house Journal, Co-Ordinator, Nannaya Bharathi, Donated Book Wing. Examination Works (Coding) 10 years",
        publications:
          "Journals published: National - 22. Conferences presented: National - 72, International - 8, Ph.Ds Guided: 1. Books Authored - 10, Awards - 2,  Professional bodies membership: 1. Workshops/Conferences/Seminars: Organized - 5, Attended - 72, Talks - 62.",
        brief: [
          "Department: Telugu, Adikavi Nannaya University.",
          "phone: 9949294254. Andhra Pradesh.",
          "Email: vasutalari@gmail.com,",
          "Date of Birth: 09-01-1973.",
        ],
      },
      {
        name: "Dr. KVNDV Prasad",
        designation: "Assistant Professor(Ad-hoc)",
        email: "prasad.tel@aknu.edu.in",
        phone: "+91 9490921345",
        img: prasad25, // Replace with actual img if available
        profileLink: "#", // Replace with actual profile link if available
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "M.Phill.", value: "Qualified" },
          { label: "M.C.J", value: "Qualified" },
          { label: "M.A.", value: "Qualified" },
          { label: "M. A", value: "Qualified" },
          // { label: "UGC NET", value: "Qualified" },
          // { label: "APSET", value: "Qualified" },
        ],
        experience:
          "12 years and 8 months of teaching. Administrative Experience:  1. Worked as a Course Co-ordinator, Dept .of Telugu (NOV2021- JAN2025) 2. University P.R.O (First PRO of Adikavi NAnnaya University) 3. Contact Person Nannaya Millennium festival (Organized2 day National Seminar in Collaboration with Central Sahitya Akademi)",
        publications:
          "Journals published, National - 65,  International - 15. Conferences presented: National - 60,  International - 22, Books Authored:  04 & 21 as a Editor, Awards - 04 (2 State Level & 2 Local Literary Organizations),  Professional bodies membership: 2. Workshops/Conferences/Seminars: Organized - 17+, Attended - 80+, Invited Talks as Resource person - 20+.",
        // Ph.Ds Guided: Ph.D Awarded 1person (as a Co-Guide) & 4 are pursuing Ph.D’s in my co-guidance,
        brief: [
          "Dr.KVND VaraPrasad is a well known Telugu Faculty  for Telugu Literary fraternity as a good Critic & Faculty. He organized No.of Seminars & Webinars in and around the university as a Convenor.",
          "In Covid -19 he Organized a great successful Faculty Development Programme (FDP) for 2 weeks with eminent Professors as a Resource Persons around the Country, in this FDP total 320+ Telugu  faculty from Universities & Degree Colleges were Participated. ",
          "For His services for Telugu Language and Literature he honoured twice with State Government awards. ",
          "Among them one he took “Telugu Bhasha Puraskaram” by the Hon’ble Chief Minister Of Andhra Pradesh Sri Nara Chandrababu Naidu & Hon’ble Deputy Chief Minister Sri Konidela Pawan Kalyan garu .",
        ],
      },
      // {
      //   name: "Dr. T Satyanarayana",
      //   designation: "Assistant Professor(Ad-hoc)",
      //   email: "tsn.tel@aknu.edu.in",
      //   phone: "9290630752",
      //   img: satyanarayana26, // Replace with actual img if available
      //   profileLink: "#", // Replace with actual profile link if available
      //   qualifications: [
      //     { label: "M.A.", value: "Telugu" },
      //     { label: "M.A.", value: "Education" },
      //     { label: "M.Phill.", value: "" },
      //     { label: "Ph.D", value: "" },
      //     { label: "UGC NET", value: "" },
      //     { label: "JRF & SRF", value: "(PGDT TRANSLATION)" },
      //   ],
      //   experience:
      //     "13 years of teaching and professional experience. 13 Years of Administrative experience",
      //   publications:
      //     "Journals published: National - 5, International - 16. Conferences presented: National - 100, International - 30, Research / Consultancy Projects: 2 UGC MAJOR PROJECTS ASSISTANT COINVRSTIGOTOR, Ph.Ds Guided: 7 Ph.Ds and 5 M.Phill. Collaborations National / International - 3, Books Authored - 20, Awards - 20,  Professional bodies membership: 6. Workshops/Conferences/Seminars: Organized - 30, Attended - 130, Talks - 25.",
      //   brief: [
      //     "Department: Telugu, Adikavi Nannaya University.",
      //     "phone: 9290630752. Andhra Pradesh.",
      //     "Email: tsn.tel@aknu.edu.in",
      //     "Date of Birth: 15-02-1965. Languages: English, Telugu.",
      //   ],
      // },
      // {
      //   name: "Dr. D Lakshmi Narasamma",
      //   designation: "Assistant Professor(Ad-hoc)",
      //   email: "dln.tel@aknu.edu.in",
      //   phone: "9493570591",
      //   img: lakshminarasamma24, // Replace with actual img if available
      //   profileLink: "#", // Replace with actual profile link if available
      //   qualifications: [
      //     { label: "M.A.", value: "Qualified" },
      //     { label: "M.Phill.", value: "Qualified" },
      //     { label: "Ph.D.", value: "Telugu Pandit training" },
      //     { label: "M.A.", value: "Jothisyam" },
      //   ],
      //   experience:
      //     "22 years of teaching (UG-18 Years & PG - 4Years) and 24 years of R&D. 3 Years of Administrative experience",
      //   publications:
      //     "Journals published: National - 2, International - 1. Conferences presented: National - 5, International - 2, Books Authored: 1, ",
      //   brief: [
      //     "Department: Telugu, Adikavi Nannaya University.",
      //     "Email: dln.tel@aknu.edu.in",
      //     "Phone Number:  9493570591, 9493570591",
      //     "Date of Birth: 15-07-1963.",
      //   ],
      // },
    ],
  },

  {
    name: "Diploma in Kuchipudi",
    profile: {
      img: rajarajeswari, // Replace with actual image import
      name: "Smt. Kadali Sri Raja Rajeswari Devi",
      designation: "Course Coordinator",
      phone: "", // Add if available
      email: "", // Add if available
      qualifications:
        "Pursuing Ph.D in Dance from SPMVV, Tirupati, M.A (Kuchipudi) from University of Hyderabad, Certificate in Kuchipudi from Potti Sriramulu Telugu University, Qualified UGC NET in Performing Arts (2023), B.Sc., B.Ed., Andhra University",
    },

    about: `Launched in 2023, the One-Year Part-Time Diploma in Kuchipudi is a flagship cultural initiative of Adikavi Nannaya University. Designed for passionate women students and aspiring women artists across the East Godavari and West Godavari districts, the program aims to preserve, nurture, and propagate the rich heritage of classical Kuchipudi dance.

The curriculum seamlessly blends intensive practical training with in-depth theoretical study, transforming aspiring dancers into accomplished performers. Students in this program form the cultural heartbeat of the campus, actively participating and performing in all major university events, festivals, and official celebrations.

The program has witnessed rapid growth and strong community demand since its inception.

First Batch: Successfully completed with an intake of 20 + 2 students.

Second Batch: Successfully completed with an intake of 20 + 2 students.

Third Batch (Current): Capacity expanded to 40 + 4 students, with 37 seats filled by talented upcoming artistes.

To accommodate regular academics and working individuals, the course is structured as an accessible evening program.

Course Mode: Evening Part-Time Course

Class Timings: 4:30 PM to 7:30 PM

Frequency: Thrice a week – 3 days per week.

The course focuses on mastering classical Kuchipudi adavus, mudras, abhinaya, and traditional repertoire items. Students also receive vibrant opportunities to showcase their talent on official university platforms and regional cultural stages.

The practical and professional structure of the course has yielded excellent career outcomes for graduates. Alumni from the first and second batches have successfully established independent dance academies and cultural institutions. Graduates have also secured prestigious positions as dance educators and cultural instructors in renowned international schools, paving the way for sustainable careers in performing arts.`,

    programsOffered: [
      {
        sno: 1,
        name: "One Year Diploma in Kuchipudi",
        syllabus: "",
        intake: "40 + 4",
      },
    ],

    faculty: [
      {
        name: "Smt. Kadali Sri Raja Rajeswari Devi",
        designation: "Course Coordinator",
        email: "",
        phone: "",
        img: rajarajeswari, // Replace with actual image import
        profileLink: "#",

        qualifications: [
          { label: "Ph.D", value: "Pursuing in Dance from SPMVV, Tirupati" },
          { label: "M.A", value: "Kuchipudi - University of Hyderabad" },
          {
            label: "Certificate",
            value: "Kuchipudi - Potti Sriramulu Telugu University",
          },
          {
            label: "UGC NET",
            value: "Qualified in Performing Arts (2023)",
          },
          { label: "B.Sc., B.Ed.", value: "Andhra University" },
        ],

        experience:
          "Serving as Course Coordinator for One Year Diploma in Kuchipudi at Adikavi Nannaya University. Active participant in cultural education, dance performances, workshops, seminars, and women empowerment activities.",

        publications:
          "Published Research Papers in various International Journals - 7. National level Seminars and Workshops attended - 40. Participated in International Kuchipudi Dance Conventions in 2010, 2012, 2014, and 2016.",

        brief: [
          "Course Coordinator, One Year Diploma in Kuchipudi, University College of Arts and Commerce, AKNU.",
          "Life Member in Andhra Shakti Unit (Part of Vignan Bharati).",
          "Assistant Secretary in Sri Gowtami Godavari Cultural Trust, Rajamahendravaram.",
          "Member of Women Empowerment, Development and Grievance Cell Committee of AKNU.",
        ],

        awards: [
          "B Grade Artist from Prasarabharathi, Doordarshan Kendra, Hyderabad.",
          "Received 'SATYABHAMA' Award from Eenadu EFM on International Women’s Day 2026.",
          "Conferred with 'GURU SRESHTA' title by Nrutyanjali Academy of Fine Arts during Sri Narmadeswara Nrutyotsav 2024.",
          "Received 'NATAYA BHUSHAN' title during Bharatha Muni Aradhanotsavamulu-2023.",
          "Received 'KALABRAHMA' title during Bharateeya Nartanotsavam-2017.",
          "Received 'SRI KALASARADHI' title during Annamayya Keerthanala Pada Nrutya Yagnam-2017.",
          "Received 'KRISHNA PUSHKARA PURASKARAM' during Krishna Pushkaralu-2016.",
        ],
      },
    ],
  },
];

const executiveCoucil = [
  {
    srNo: 1,
    name: "Vice-Chancellor",
    address: "Vice-Chancellor\nAdikavi Nannaya University,\nRajamahendravaram.",
    designation: "Chairman",
  },
  {
    srNo: 2,
    name: "Principal Secretary",
    address:
      "Principal Secretary\nHigher Education\nGovernment of Andhra Pradesh.",
    designation: "Member",
  },
  {
    srNo: 3,
    name: "Chairman, APSCHE",
    address: "Chairman, APSCHE\nGovernment of Andhra Pradesh.",
    designation: "Member",
  },
  {
    srNo: 4,
    name: "Commissioner",
    address: "Collegiate Education,\nGovernment of Andhra Pradesh.",
    designation: "Member",
  },
  {
    srNo: 5,
    name: "Secretary",
    address: "Finance Department\nGovernment of Andhra Pradesh.",
    designation: "Member",
  },
  {
    srNo: 6,
    name: "Prof. P Suresh Varma",
    address:
      "Dept. of Computer Science,\nUniversity College of Engineering\nAdikavi Nannaya University\nRajamahendravaram.",
    designation: "Member",
  },
  {
    srNo: 7,
    name: "Dr. P. Vijaya Nirmala",
    address:
      "Principal,\nUniversity College of Science and Technology\nAdikavi Nannaya University\nRajamahendravaram.",
    designation: "Member",
  },
  {
    srNo: 8,
    name: "Dr. K Nooka Ratnam",
    address:
      "Dept. of Geology\nCollege of Science and Technology\nAdikavi Nannaya University\nRajamahendravaram.",
    designation: "Member",
  },
  {
    srNo: 9,
    name: "Dr. K. Jyothi",
    address: "Principal,\nGovt. Degree (VRK) College\nNidadavole.",
    designation: "Member",
  },
  {
    srNo: 10,
    name: "Smt. Vasantha Lakshmi",
    address: "Lecturer\nASD Women’s College\nKakinada.",
    designation: "Member",
  },
  {
    srNo: 11,
    name: "Dr. Shaik Suleman",
    address: "General Manager\nEDCIL.",
    designation: "Member",
  },
  {
    srNo: 12,
    name: "Sri Gandham Narayana Rao",
    address:
      "President & Correspondent\nLittle Rose Degree College\nDhraksharamam.",
    designation: "Member",
  },
  {
    srNo: 13,
    name: "Sri Raj Kumar",
    address: "General Manager\nDevi Aqua Feeds",
    designation: "Member",
  },
  {
    srNo: 14,
    name: "Sri Y. Sathya Narayana",
    address: "Former Deputy Commissioner\nCommercial Taxes",
    designation: "Member",
  },
  {
    srNo: 15,
    name: "Prof. K.V. Swamy",
    address: "Registrar\nAdikavi Nannaya University\nRajamahendravaram.",
    designation: "Secretary",
  },
];

const allVCData = [
  {
    srNo: 1,
    name: "Prof. S.Prasanna Sree",
    from: "18-02-2025",
    to: "Present",
  },
  {
    srNo: 2,
    name: "Prof. K Padma Raju",
    from: "10-05-2023",
    to: "17-07-2024",
  },
  {
    srNo: 3,
    name: "Prof.G.V.R Prasada Raju(FAC)",
    from: "08-01-2023",
    to: "10-05-2023",
  },
  {
    srNo: 4,
    name: "Prof. M Jagannadha Rao",
    from: "09-01-2020",
    to: "07-01-2023",
  },
  {
    srNo: 5,
    name: "Prof. P Suresh Varma(FAC)",
    from: "30-07-2019",
    to: "08-01-2020",
  },
  {
    srNo: 6,
    name: "Prof. M Mutyalu Naidu",
    from: "04-12-2015",
    to: "01-12-2018",
  },
  {
    srNo: 7,
    name: "Prof. P George Victor",
    from: "20-04-2012",
    to: "18-04-2015",
  },
  {
    srNo: 8,
    name: "Prof.K Nirupa Rani",
    from: "09-11-2006",
    to: "03-11-2009",
  },
];

const adminitrativeRoles = [
  {
    name: "Prof. S.Prasanna Sree",
    designation: "Vice-Chancellor",
    officePhone: "0883-2566002\n Fax: 0883-2484135",
    phone: "0883-2484135",
    email: "vc@aknu.edu.in",
    profileLink: "#",
    img: vc,
    // qualifications: [
    //   { label: "Ph.D.", value: "Retail Service Quality" },
    //   { label: "M.Phil.", value: "Marketing Management" },
    //   { label: "M.B.A.", value: "Marketing Management" },
    // ],
    // experience: "3 years of Industrial and 23 years of Academic Experience",
    // publications:
    //   "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
    // brief: [
    //   "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
    //   "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
    //   "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
    //   "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
    // ],
  },

  {
    name: "Prof. K. V. Swamy",
    designation: "Registrar, University Engineer(I/C), Finance Officer",
    officePhone: "0883-2566003, 2566004\nFax: 0883-2484134",
    phone: "9581145333",
    email: "registrar@aknu.edu.in",
    profileLink: "#",
    img: kvswamy,
    // qualifications: [
    //   { label: "Ph.D.", value: "Retail Service Quality" },
    //   { label: "M.Phil.", value: "Marketing Management" },
    //   { label: "M.B.A.", value: "Marketing Management" },
    // ],
    // experience: "3 years of Industrial and 23 years of Academic Experience",
    // publications:
    //   "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
    // brief: [
    //   "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
    //   "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
    //   "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
    //   "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
    // ],
  },
  {
    name: "Prof. N. Udaya Bhaskar",
    designation: "Principal, University College of Arts and Commerce (UCAC)",
    officePhone: "0883-2566017",
    phone: "7093008471",
    email: "principal.ucac@aknu.edu.in",
    profileLink: "#",
    img: uday9,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "M.Phil.", value: "Qualified" },
      { label: "M.B.A.", value: "Qualified" },
    ],
    experience: "26 years of experience including 3 years of industrial experience",
    publications:
      "Completed 3 ICSSR Research Projects and published 65 research articles.",
    brief: [
      "Prof. N. Udaya Bhaskar is a Professor of Commerce and Management Studies at Adikavi Nannaya University, Rajamahendravaram, Andhra Pradesh. He is an experienced academician and academic administrator with a strong commitment to excellence in higher education, research, institutional development and student welfare.",
      "He has been actively involved in teaching, research, curriculum development and academic administration. His academic contributions include participation in university-level academic governance, curriculum design, quality enhancement initiatives and promotion of research-oriented learning. He has also served as Head of the Department for the Department of Commerce and Management Studies, Chief Warden at Adikavi Nannaya University, and currently serves as the Dean of Student Affairs and Chairman, BoS for DCMS.",
      "He has 26 years of experience including 3 years of industrial experience. He is a British Council certified Master Trainer in Communication Skills. He completed 3 ICSSR Research Projects and published 65 research articles. He advocates the integration of industry-oriented knowledge, professional skills and emerging technologies into university education.",
    ],
  },
  {
    name: "Prof. D Kalyani",
    designation: "Principal, College of Science & Technology",
    officePhone: "0883-2566019",
    phone: "7093008472",
    email: "principal.ucst@aknu.edu.in",
    profileLink: "#",
    img: kalyani18,
    // qualifications: [
    //   { label: "Ph.D.", value: "Retail Service Quality" },
    //   { label: "M.Phil.", value: "Marketing Management" },
    //   { label: "M.B.A.", value: "Marketing Management" },
    // ],
    // experience: "3 years of Industrial and 23 years of Academic Experience",
    // publications:
    //   "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
    // brief: [
    //   "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
    //   "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
    //   "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
    //   "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
    // ],
  },
  {
    name: "Dr. B Kezia Rani",
    designation: "Principal, College of Engineering",
    officePhone: "0883-2566023",
    phone: "7093008482",
    email: "principal.ucoe@aknu.edu.in",
    profileLink: "#",
    img: keziarani,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "MCA.", value: "Qualified" },
      { label: "B.Tech.", value: "Qualified" },
    ],
    experience: "Extensive academic, research, and administrative experience in Computer Science and Engineering",
    publications:
      "Journals published: National: 5, International - 31. Conferences presented: National - 3, International: 12, PhDs Guided: Awarded 1, Submitted 1, Guided 4 under process, Books Authored: 2, Awards: 3: Mother Teresa Award, Bharat Nari Award, Best Faculty Award. Foreign Visits for Academic/Research purpose: 1, Workshops/Conferences/Seminars: 10, Attended - 10",
    brief: [
      "Dr. B. Kezia Rani is currently serving as the Principal of University College of Engineering and Associate Professor in the Department of Computer Science and Engineering at Adikavi Nannaya University, Rajamahendravaram.",
      "She holds a Ph.D., MCA, and B.Tech. in Computer Science and Engineering, bringing rich academic, research, and administrative leadership to the institution.",
      "She has published more than 35 research papers in reputed national and international journals and presented over 15 papers in various conferences.",
      "She has guided multiple doctoral scholars, authored two textbooks/reference books, and actively organized numerous seminars, faculty development programs, and technical workshops.",
      "She is the recipient of prestigious honors including the Mother Teresa Award, Bharat Nari Award, and Best Faculty Award for excellence in teaching and research.",
    ],
  },
  {
    name: "Prof. K.Subba Rao",
    designation: "Principal, College of Education",
    officePhone: "0883-2566021",
    phone: "7093008473",
    email: "principal.uced@aknu.edu.in",
    profileLink: "#",
    img: subbarao,
    // qualifications: [
    //   { label: "Ph.D.", value: "Retail Service Quality" },
    //   { label: "M.Phil.", value: "Marketing Management" },
    //   { label: "M.B.A.", value: "Marketing Management" },
    // ],
    // experience: "3 years of Industrial and 23 years of Academic Experience",
    // publications:
    //   "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
    // brief: [
    //   "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
    //   "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
    //   "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
    //   "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
    // ],
  },
  {
    name: "Prof. S Prasanthi Sri",
    designation: "Principal, AKNU MSN Campus - Kakinada",
    officePhone: "0884-2306316, 2306406",
    phone: "9121002926",
    email: "principal.kkd@aknu.edu.in",
    profileLink: "#",
    img: prasanthisri,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "M.A.", value: "Qualified" },
      { label: "B.A.", value: "Qualified" },
    ],
    experience: "3 years of Industrial and 23 years of Academic Experience",
    publications:
      "Journals National: 1, Internation: 1.  Organized 5 National Workshops: WORKSHOPS  20/SEMINARS/CONFERENCES 24/ WEBINARS  26. Awards: 4. National Excellent Teacher Award 5th Sepetmber-2020, Excellent Teacher Award, Iron Man Sardar Vallabh Patel Memorial Award for Renowned Services in 2023, Best Teacher Award by Manikireddy Health Care Foundation in 2020, Excellent Teacher Award (CAPE Forum-You Trust, Tamil Nadu, National Teacher Day)",
    brief: [
      "AUG 2017 - PRESENT: PROFESSOR, ADIKAVI NANNAYA UNIVERSITY, MSN PG CAMPUS, KAKINADA (7.5 YEARS).",
      "15-04-2014 - 20-08-2017: ASSOCIATE PROFESSOR IN ENGLISH, ANDHRA UNIVERSITY PG CAMPUS, KAKINADA (3 YEARS).",
      "17-04-2000 - 20-04-2014: ASSISTANT PROFESSOR IN ENGLISH, ANDHRA UNIVERSITY PG CAMPUS, KAKINADA (14 YEARS).",
      "1997 - 2000: LECTURER IN ENGLISH, MAHARAJA GOVT DEGREE COLLEGE (A), VIZIANAGARAM (3 YEARS).",
    ],
  },
  {
    name: "Prof. T Ashok",
    designation: "Principal, AKNU Campus - Tadepalligudem",
    officePhone: "",
    phone: "--",
    email: "principal.tpg@aknu.edu.in",
    profileLink: "#",
    img: ashok16,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "M.Tech.", value: "Qualified" },
      { label: "B.Tech.", value: "Qualified" },
    ],
    experience:
      "Dr.T.Ashok,Assistant Professor,Dept.of.CSE,Teaching Experience is 15 years",
    publications:
      "Journals published: International - 8. Conferences presented: International: 2, Patents (Awarded/Published): 1. Workshops/Conferences/Seminars: 1, Attended - 1",
    brief: [
      // "Dr.T.Ashok,Assistant Professor,Dept.of.CSE,Teaching Experience is 15 years",
    ],
  },
  {
    name: "Dr. A Matta Reddy",
    designation: "Dean, CDC",
    officePhone: "0883-2484135, 2566009",
    phone: "9492510010",
    email: "cdc_dean@aknu.edu.in",
    profileLink: "#",
    img: mattareddy6,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "M.Sc.", value: "Qualified" },
      { label: "B.Sc.", value: "Qualified" },
    ],
    // experience: "3 years of Industrial and 23 years of Academic Experience",
    publications:
      "Journals published: National - 10, International - 22. Conferences presented: National - 20, International - 25, Research/Consultancy Projects handled - 1 Research/Consultancy Projects on hand - 1PhDs Guided: 5, Books Authored: 4, Awards: 1. PDF in Korea and USA, Excellent presentation award in Korea. Workshops/Conferences/Seminars: Organized - 1, Attended -45",
    brief: ["Working in AKNU Since Nov 2008"],
  },
  {
    name: "Prof. B. Jagan Mohan Reddy",
    designation: "Dean of Academic Affairs",
    officePhone: "",
    phone: "",
    email: "dean.aa@aknu.edu.in",
    profileLink: "#",
    img: jaganmohanreddy15,
    brief: [
      "Professor & Head, Department of Chemistry, UCST, and Dean of Academic Affairs, Adikavi Nannaya University.",
    ],
  },
  {
    name: "Prof. D Kalyani",
    designation: "Dean Examinations",
    officePhone: "0883-2566015",
    phone: "9849419160",
    email: "dean.examination@aknu.edu.in",
    profileLink: "#",
    img: kalyani18,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "M.Sc.", value: "Qualified" },
      { label: "B.Sc.", value: "Qualified" },
    ],
    experience:
      "Teaching Eperience: 18+ years.Taught about 12 papers. Taught both PG and 5yr Integrated courses. Research Experience: 14+ years.",
    publications:
      "Journals published: National - 2, International - 14. Conferences presented: National - 4, International - 6, Research / Consultancy Projects: 1, PhDs Guided: 2. Books Authored: 1, Awards: 1. Professional bodies membership: 1. workshops/Conferences/Seminars: Organized - 3, Attended - 8",
    brief: [
      "Teaching Eperience: 18+ years.Taught about 12 papers. Taught both PG and 5yr Integrated courses. Research Experience: 14+ years.",
      "Research areas: Neurophysiology, Developmental Biology, Molecular Cell biology & Biomaterials. Guiding research scholars for their doctoral degree.",
      "Mentor of M.Sc. students in their project work. Published papers in both national and international journals.",
      "Organized & attended several conferences, seminars, training programs and workshops. Delivered invited talks and guest lectures.",
    ],
  },
  {
    name: "Sri. S Linga Reddy",
    designation: "Controller of Examinations",
    officePhone: "",
    phone: "7093008479",
    email: "ce@aknu.edu.in",
    profileLink: "#",
    img: lingaReddy,
    // qualifications: [
    //   { label: "Ph.D.", value: "Retail Service Quality" },
    //   { label: "M.Phil.", value: "Marketing Management" },
    //   { label: "M.B.A.", value: "Marketing Management" },
    // ],
    // experience: "3 years of Industrial and 23 years of Academic Experience",
    // publications:
    //   "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
    // brief: [
    //   "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
    //   "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
    //   "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
    //   "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
    // ],
  },
  // {
  //   name: "Dr. P Vijaya Nirmala",
  //   designation: "R & D Cell Dean",
  //   officePhone: "--",
  //   phone: "7093008471",
  //   email: "nub.cms@aknu.edu.in",
  //   profileLink: "#",
  //   img: vijayanirmala40,
  //   qualifications: [
  //     { label: "Ph.D.", value: "Retail Service Quality" },
  //     { label: "M.Phil.", value: "Marketing Management" },
  //     { label: "M.B.A.", value: "Marketing Management" },
  //   ],
  //   experience: "3 years of Industrial and 23 years of Academic Experience",
  //   publications:
  //     "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
  //   brief: [
  //     "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
  //     "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
  //     "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
  //     "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
  //   ],
  // },
  {
    name: "Prof. N Udaya Bhaskar",
    designation: "Dean, Student Affairs",
    officePhone: "0883-2566016",
    phone: "7093008476",
    email: "deanstudentaffairs@aknu.edu.in",
    profileLink: "#",
    img: uday9,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "M.Phil.", value: "Qualified" },
      { label: "M.B.A.", value: "Qualified" },
      { label: "B.B.A.", value: "Qualified" },
    ],
    experience: "3 years of Industrial and 23 years of Academic Experience",
    publications:
      "Journals: National-14, International-65, and conference National: 4, International: 10, Organized 10 & attended 12 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
    brief: [
      "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India. Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing. BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad. Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
    ],
  },
  {
    name: "Prof. P Uma Maheswari Devi",
    designation: "Director, Directorate of Admissions",
    officePhone: "--",
    phone: "7093008477",
    email: "director.doa@aknu.edu.in",
    profileLink: "#",
    img: uma10,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "M.Phil.", value: "Qualified" },
      { label: "M.Com.", value: "Qualified" },
      { label: "M.Sc.", value: "Qualified" },
      { label: "M.B.A.", value: "Qualified" },
      { label: "B.Com.", value: "Qualified" },
    ],
    experience:
      "Serving as Professor in the department of Commerce and Management studies with 18 years",
    publications:
      "Journals: National - 5, International - 40. Conferences: National - 25, International - 15. R&D Projects: 1. No. of PG Projects: ~50. Organized 6 events (Conferences/Seminars/Workshops). Workshops: Attended 10, Organized: 10, Refresher, 1 Orientation, 12 Conferences/Seminars/Workshops. Countries visited: USA, Singapore. Awards: 1. State Best teacher Award,2025,Andhra Pradesh State Council of Higher Education. 2. BEst Women Researcher Award,Elsevier SSRN Research Award,2022. 3.Andhra Pradesh Netherlands Biotechnology fellowship Programme, Institute of Public Enterprise, PhDs Guided (Awarded & Submitted): 5, Research/Consultancy Projects handled: 3, Research/Consultancy Projects on hand: 2",
    brief: [
      "Serving as Professor in the department of Commerce and Management studies with 18 years of teaching experience, Administrative Experience-serving as Women cell coordinator, Director of Admissions, Serving as Academic council member, Board of studies member  and governing body member",
    ],
  },
  {
    name: "Dr. V. Persis",
    designation: 'Director, IQAC & Nodal Officer – "One IIT – One University – One Technology"',
    officePhone: "",
    phone: "9866492711",
    email: "directoriqac@aknu.edu.in",
    profileLink: "#",
    img: persiss,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "M.C.A.", value: "Qualified" },
      { label: "B.Sc.", value: "Qualified" },
    ],
    experience:
      'She has over two decades of teaching experience, served as Principal of University College of Engineering and is currently holding the position of Director, IQAC and Nodal Officer for the "One IIT – One University – One Technology" linkages framework',
    publications:
      "Journals published: National: 3, International - 13. Conferences presented: National - 3, International: 7, PhdsGuided: 1, Books Authored: 1, Awards: 2: 1. Associate Fellow, AP Akademi of Sciences, 2016 2. Best Faculty in the category of Contemporary Subjects, CSI Mumbai, 2019, Collaborations with National/International Institutions: 2, Patents (Awarded/Published): 7, Workshops/Conferences/Seminars: Organized: 10, Attended: 25",
    brief: [
      "Dr. V. Persis is an Associate Professor in the Department of Computer Science and Engineering at the University College of Engineering, Adikavi Nannaya University, Andhra Pradesh With a PhD in Computer Science and Engineering from Acharya Nagarjuna University and an MTech in Data Science from BITS Pilani (Work Integrated Learning Programme).",
      "Her research interests include Requirements Engineering, Data Science and Quantum Technology.",
      "She has over two decades of teaching experience, served as Principal of University College of Engineering and is currently holding the position of Director, IQAC. Her research publication can be found indexed in dblp, scopus, research gate and six research scholars are currently working under her guidamce.",
      'She also serves as Nodal Officer for the "One IIT – One University – One Technology" linkages framework, coordinating data validation, consultations, linkage finalization and implementation.',
      "Dr. Persis has organized numerous workshops, seminars and also delivers technical talks in the events. Dr. V Persis has contributed extensively to teaching, research, administration, and technical education development.",
    ],
  },
  {
    name: "Prof. K Sree Ramesh",
    designation: "Chief Warden, University Men's Hostel",
    officePhone: "",
    phone: "9347153270",
    email: "menshostel@aknu.edu.in",
    profileLink: "#",
    img: sreeramesh15,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "M.Phil.", value: "Qualified" },
      { label: "M.B.A.", value: "Qualified" },
    ],
    experience: "3 years of Industrial and 23 years of Academic Experience",
    publications:
      "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
    brief: [
      "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
      "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
      "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
      "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
    ],
  },
  {
    name: "Dr. B. Kezia Rani",
    designation: "Chief Warden, Women's Hostel",
    officePhone: "",
    phone: "7093008481",
    email: "hrw@aknu.edu.in",
    profileLink: "#",
    img: keziarani,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "MCA.", value: "Qualified" },
      { label: "B.Tech.", value: "Qualified" },
    ],
    experience:
      "Extensive academic, research, and administrative experience in Computer Science and Engineering",
    publications:
      "Journals published: National: 5, International - 31. Conferences presented: National - 3, International: 12, PhDs Guided: Awarded 1, Submitted 1, Guided 4 under process, Books Authored: 2, Awards: 3: Mother Teresa Award, Bharat Nari Award, Best Faculty Award.",
    brief: [
      "Dr. B. Kezia Rani, Department of Computer Science & Engineering, University College of Engineering, serves as Chief Warden, Women's Hostel, Adikavi Nannaya University.",
    ],
  },
  {
    name: "Dr. T. Hymavathi",
    designation: "Coordinator, PM-USHA",
    officePhone: "",
    phone: "",
    email: "drhymavathi.math@aknu.edu.in",
    profileLink: "#",
    img: img_T_Hymavathi,
    qualifications: [
      { label: "Ph.D.", value: "Qualified" },
      { label: "M.Sc.", value: "Qualified" },
      { label: "B.Sc.", value: "Qualified" },
    ],
    experience: "27 years of teaching experience in Mathematics.",
    publications:
      "67 national and international publications, 01 patent, 02 authored books, and 02 book chapters.",
    brief: [
      "Dr. T. Hymavathi, Department of Mathematics, University College of Science & Technology, serves as Coordinator, PM-USHA, Adikavi Nannaya University.",
    ],
  },
  {
    name: "Prof. B Jagan Mohan Reddy",
    designation: "Placement Officer",
    officePhone: "",
    phone: "--",
    email: "placementoffice@aknu.edu.in",
    profileLink: "#",
    img: jaganmohanreddy15,
    // qualifications: [
    //   { label: "Ph.D.", value: "Retail Service Quality" },
    //   { label: "M.Phil.", value: "Marketing Management" },
    //   { label: "M.B.A.", value: "Marketing Management" },
    // ],
    // experience: "3 years of Industrial and 23 years of Academic Experience",
    // publications:
    //   "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
    // brief: [
    //   "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
    //   "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
    //   "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
    //   "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
    // ],
  },
  {
    name: "Mrs. V A M Jyothi",
    designation: "System Manager cum Programmer",
    officePhone: "0883-2566014",
    phone: "0883-2566014",
    email: "sm@aknu.edu.in",
    profileLink: "#",
    img: "",
    // qualifications: [
    //   { label: "Ph.D.", value: "Retail Service Quality" },
    //   { label: "M.Phil.", value: "Marketing Management" },
    //   { label: "M.B.A.", value: "Marketing Management" },
    // ],
    // experience: "3 years of Industrial and 23 years of Academic Experience",
    // publications:
    //   "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
    // brief: [
    //   "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
    //   "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
    //   "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
    //   "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
    // ],
  },
  // {
  //   name: "Dr. P Venkateswara Rao",
  //   designation: "NSS Co-Ordinator",
  //   officePhone: "0883-2566023",
  //   phone: "7396544059",
  //   email: "nub.cms@aknu.edu.in",
  //   profileLink: "#",
  //   img: venkateswararao,
  //   qualifications: [
  //     { label: "Ph.D.", value: "Retail Service Quality" },
  //     { label: "M.Phil.", value: "Marketing Management" },
  //     { label: "M.B.A.", value: "Marketing Management" },
  //   ],
  //   experience: "3 years of Industrial and 23 years of Academic Experience",
  //   publications:
  //     "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
  //   brief: [
  //     "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
  //     "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
  //     "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
  //     "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
  //   ],
  // },
  {
    name: "Mr. M Srinivasa Rao",
    designation: "Web Master & DB Manager",
    officePhone: "0883-2566016",
    phone: "9490446699",
    email: "nub.cms@aknu.edu.in",
    profileLink: "#",
    img: srinivasarao,
    // qualifications: [
    //   { label: "Ph.D.", value: "Retail Service Quality" },
    //   { label: "M.Phil.", value: "Marketing Management" },
    //   { label: "M.B.A.", value: "Marketing Management" },
    // ],
    // experience: "3 years of Industrial and 23 years of Academic Experience",
    // publications:
    //   "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
    // brief: [
    //   "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
    //   "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
    //   "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
    //   "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
    // ],
  },
];

const tadigadapaCompusDepartments = [
  {
    name: "Commerce and Management",
    profile: {
      img: appaji,
      name: "Dr.M.N.N. Appaji",
      designation: "Course Co-ordinator",
      phone: "9494287889",
      email: "mna.ms@aknu.edu.in",
      qualifications:
        "UG B.Sc. (MPCs) ,PG M.Sc. (IT) ,PG M.B.A.,PG M.A. (Economics),UGC NET ",
    },
    about:
      "The MBA department was established in 2004 to cater to the students' educational needs in the West Godavari district jurisdictional area under Andhra University. In 2017, the campus merged into Adikavi Nannaya University. The MBA department is the first department in AKNU Tadepalligudem. The department is actively engaged in research, and several articles were published by the faculty. The department is one of the active departments in the campus with an intake of 44 students through ICET counseling. It is a two-year program with a specialization in Financial Management, Marketing Management, and Human Resource Management. The students were successfully placed in several public & private sectors every year. Students were selected in campus interviews conducted at university and are placed in MNC’s. Every year, the department organizes industrial visits to get practical exposure, and many guest lectures were organized in the department with industry experts and eminent professors.",
    // vision:
    //   "☛ To create socially responsible leaders, managers, and entrepreneurs for shaping the better future with commitment towards innovation and excellence.",
    // mission: [
    //   "Our mission is to become a Centre of Excellence for nurturing creativity, encouraging entrepreneurship and enhancing employability, holistic development of students, teaching and quality research.",
    // ],
    programsOffered: [
      {
        sno: 1,
        name: "MBA",
        syllabus: "https://www.aknu.edu.in/UCAC/Syllabus/MBA.pdf",
        intake: 44,
      },
    ],
    faculty: [
      // {
      //   name: "Mr. J Krishnam Raju",
      //   designation: "Assistant Professor(Ad-hoc)",
      //   email: "jkr.ms@aknu.edu.in",
      //   img: krishnamraju,
      //   profileLink: "#",
      //   qualifications: [
      //     {
      //       label: "Ph.D. (Pursuing)",
      //       value: "Business Management, DR BRAOU, Hyderabad",
      //     },
      //     { label: "M.B.A", value: "Finance & Marketing, Andhra University" },
      //     {
      //       label: "B.Tech",
      //       value: "Electronics & Control Engineering, JNTU Hyderabad",
      //     },
      //     {
      //       label: "AP-SET",
      //       value:
      //         "Management, Osmania University, Govt. of Andhra Pradesh (2012)",
      //     },
      //     { label: "UGC-NET", value: "Management, UGC – DELHI (2013)" },
      //     {
      //       label: "Certificate",
      //       value:
      //         "Equity & Derivatives, National Institute of Securities Market",
      //     },
      //     {
      //       label: "Certificate",
      //       value:
      //         "Securities Market Foundation Examination, National Institute of Securities Market",
      //     },
      //   ],
      //   experience:
      //     "Assistant Professor & Course Coordinator (MBA – 2019 onwards), Adikavi Nannaya University (August 2017 – Present). Associate Professor, Aditya Global Business School (December 2014 – June 2017). Assistant Professor, SVD & SGL College of Management & Technology (June 2009 – November 2014). Lecturer, BEST Institute of Professional Studies (August 2008 – May 2009).",
      //   publications:
      //     "6 International Journals, 0 National Journals, 0 International Conferences, 2 National Conferences.",

      //   brief: [
      //     "Department: Commerce and Business Management.",
      //     "Specialization: Business Management, Finance, Marketing, Electronics & Control Engineering, Stock Market Finance.",
      //     "Certified in Equity & Derivatives and Securities Market Foundation by National Institute of Securities Market.",
      //   ],
      // },
      {
        name: "Mr. M N N Appaji",
        designation: "Assistant Professor(Ad-hoc)",
        email: "mna.ms@aknu.edu.in",
        img: appaji,
        profileLink: "#",
        qualifications: [
          { label: "M.A. (Economics)", value: "Qualified" },
          { label: "M.B.A.", value: "Qualified" },
          { label: "M.Sc. (IT)", value: "Qualified" },
          { label: "B.Sc. (MPCs)", value: "Qualified" },
        ],
        experience:
          "Assistant Professor (Ad-hoc), Adikavi Nannaya University, Tadepalligudem Campus (July 2018 – Present). Assistant Professor, K.G.R.L. P.G. College (January 2013 – July 2018). Head of Department, Annapurna Degree College (April 2011 – March 2014). Head of Department, V S K Degree College (June 2009 – March 2011). Assistant Professor, V S K College: P.G. Courses (June 2009 – March 2011).",
        publications:
          "1 National Journal (Published), 1 National Journal (Accepted). 0 International Journals. Conferences: 5 National. Seminars: 9 National. Workshops: 6 National.",
        brief: [
          "Department: Commerce & Management Studies.",
          "Specialization: Management, Information Technology, Economics.",
          "Computer Proficiency: Microsoft Certified Professional, Microsoft Certified Technology Specialist, Microsoft Certified Professional Developer, DOEACC ‘O’ Level, Certificate in PC Hardware & Maintenance, Certificate in ASP.NET using C# from JNTU.",
          "Life Member of: All India Management Association, Indian Commerce Association, Indian Society for Technical Education, Indian Science Congress Association, Youth Hostels Association of India, SANDEE, Strategic Management Association.",
          "NSS Certificate holder.",
        ],
      },
      {
        name: "Mr. K. Babulu",
        designation: "Assistant Professor(Ad-hoc)",
        email: "babulu.ms@aknu.edu.in",
        img: babulu,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Pursuing" },
          { label: "AP & TS-SET", value: "Qualified" },
          { label: "M.B.A.", value: "Qualified" },
          { label: "M.Com", value: "Qualified" },
        ],
        experience:
          "Assistant Professor, Department of Management Studies, AKNU Tadepalligudem Campus, with 20 years of teaching experience.",
        publications:
          "6 National Journals, 4 International Journals. Presented 2 papers at National Conferences and 4 papers at International Conferences. 1 Patent. Attended 5 workshops/conferences/seminars. Delivered 3 invited talks or served as resource person.",
        brief: [
          "Department: Management Studies, AKNU Tadepalligudem Campus.",
          "Designation: Assistant Professor.",
          "Phone: 9290043934.",
          "Email: babulu.ms@aknu.edu.in.",
          "Specialization: Management Studies.",
          "No. of Research/Consultancy Projects: None.",
          "No. of PhDs Guided: None.",
          "No. of Collaborations or Foreign Visits: None.",
          "No. of Books Authored: None.",
          "No. of Awards: None.",
          "No. of Memberships in Professional Bodies: None.",
          "No. of Workshops/Conferences/Seminars Organized: None.",
          "Date of Birth: 05/03/1976.",
        ],
      },

      {
        name: "Dr. J. Madan Mohan",
        designation: "Assistant Professor(Ad-hoc)",
        email: "jmm.ms@aknu.edu.in",
        img: madanmohan,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "AP-SET", value: "Qualified" },
          { label: "M.B.A.", value: "Qualified" },
          { label: "M.Com", value: "Qualified" },
        ],
        experience:
          "Assistant Professor (Ad-hoc), MBA Department, AKNU Campus, Tadepalligudem, with 18 years of teaching experience.",
        publications:
          "14 National Journals, 12 International Journals. Presented 5 papers at National Conferences and 5 papers at International Conferences. Authored 6 books. Received 1 award. Member of 3 professional bodies. Attended 30 workshops/conferences/seminars.",
        brief: [
          "Department: MBA, AKNU Campus, Tadepalligudem.",
          "Designation: Assistant Professor (Ad-hoc).",
          "Phone: 9948366226.",
          "Email: jmm.ms@aknu.edu.in.",
          "Specialization: Management Studies.",
          "No. of Research/Consultancy Projects: None.",
          "No. of PhDs Guided: None.",
          "No. of Collaborations or Foreign Visits: None.",
          "No. of Patents: None.",
          "No. of Workshops/Conferences/Seminars Organized: None.",
          "No. of Invited Talks/As Resource Person: None.",
          "Date of Birth: 10/06/1985.",
        ],
      },
      {
        name: "Mr. G Suresh Pradeep",
        designation: "Assistant Professor(Ad-hoc)",
        email: "gsp.ms@aknu.edu.in",
        img: pradeep,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Pursuing" },
          { label: "AP-SET", value: "Qualified" },
          { label: "M.B.A.", value: "Qualified" },
          { label: "B.Tech", value: "Qualified" },
        ],
        experience:
          "Assistant Professor (Ad-hoc), Department of Management Studies, AKNU Tadepalligudem Campus, with 10 years of teaching experience and 4 years of industrial experience.",
        publications:
          "6 National Journals, 4 International Journals. Presented 5 papers at National Conferences and 4 papers at International Conferences. Authored 1 book and contributed 2 book chapters. Attended 9 workshops/conferences/seminars (5 International, 4 National).",
        brief: [
          "Department: Management Studies, AKNU Tadepalligudem Campus.",
          "Designation: Assistant Professor (Ad-hoc).",
          "Phone: 9701938989.",
          "Email: gsp.ms@aknu.edu.in.",
          "Specialization: Management Studies.",
          "No. of Research/Consultancy Projects: None.",
          "No. of PhDs Guided: None.",
          "No. of Collaborations or Foreign Visits: None.",
          "No. of Patents: None.",
          "No. of Awards: None.",
          "No. of Memberships in Professional Bodies: None.",
          "No. of Workshops/Conferences/Seminars Organized: None.",
          "No. of Invited Talks/As Resource Person: None.",
          "Date of Birth: 01-07-1988.",
        ],
      },
      // {
      //   name: "Dr. P Lalitha Rani",
      //   designation: "Assistant Professor(Ad-hoc)",
      //   email: "plr.ms@aknu.edu.in",
      //   img: lalitharani,
      //   profileLink: "#",
      //   qualifications: [
      //     { label: "Ph.D.", value: "Completed" },
      //     { label: "M.B.A.", value: "Completed" },
      //     { label: "M.Com", value: "Completed" },
      //   ],
      //   experience:
      //     "Assistant Professor (Ad-hoc), Department of Commerce and Management, University College of Arts & Commerce, with 7 years of teaching experience.",
      //   publications:
      //     "1 National Journal, 12 International Journals. Presented 1 paper at a National Conference. Authored 1 book. Organized 2 workshops/conferences/seminars. Attended 10 workshops/conferences/seminars. Delivered 3 invited talks or served as resource person.",
      //   brief: [
      //     "Department: Commerce and Management, University College of Arts & Commerce, AKNU.",
      //     "Designation: Assistant Professor (Ad-hoc).",
      //     "Phone: 9059933055.",
      //     "Email: padalalalitharani1990@gmail.com, plr.ms@aknu.edu.in.",
      //     "Specialization: Commerce and Management Studies.",
      //     "No. of Research/Consultancy Projects: None.",
      //     "No. of PhDs Guided: None.",
      //     "No. of Collaborations or Foreign Visits: None.",
      //     "No. of Patents: None.",
      //     "No. of Awards: None.",
      //     "No. of Memberships in Professional Bodies: None.",
      //     "Date of Birth: 09-06-1990.",
      //   ],
      // },
    ],
    highlights: [
      "☛ The department has well qualified faculty of which three members are doctorate holders, four faculty members were UGC NET and AP SET qualified.",
      "☛ Four faculty members are pursuing PhD in other Universities.",
      "☛ The faculty is more engaged in research by publishing around 50 papers in National Seminars and 25 papers in International Conferences.",
      "☛ The faculty members actively participated in more than 100 Webinars, 40 FDP’s and several online courses.",
      "☛ The department is continuously organizing guest lectures by eminent personalities to enrich the knowledge of the student community.",
      "☛ Special focus on students for improving soft skills by conducting class room seminars regularly.",
    ],
    programs_offered: [
      {
        "S.No": "1",
        "Name of Program": "MBA",
        Syllabus: "",
        Intake: "44",
      },
    ],
  },
  {
    name: "Chemistry",
    profile: {
      img: puthraiah,
      name: "Mr. S Puthraiah",
      designation: "Course Co-ordinator",
      phone: " 9849869169",
      email: "puthraiah.chem@aknu.edu.in",
      qualifications: " M.Sc, APSET, (Ph.D)",
    },
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Analytical Chemistry",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/M.Sc.%20Analytical%20Chemistry.pdf",
        intake: 33,
      },
      {
        sno: 2,
        name: "M.Sc Organic Chemistry",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/M.%20Sc.%20Organic%20Chemistry.pdf",
        intake: 33,
      },
    ],
    about: `The Department of Chemistry has been commenced initially as five years integrated Chemistry in 2010. Later in 2013 the MS Chemistry programme has been transformed into two year MA Chemistry course. In the beginning department was headed (I/c) by Prof.S.Teki, Principal, College of Arts and Commerce and at present Dr. T. Anitha Kumari serving as course coordinator. Currently, the department has four faculty members; all are with UGC-NET, AP- SET, and Ph.D. degrees, with different specializations to cater the educational needs of the students. The faculty members are highly competent, experienced and are having specialization in the areas including Agricultural Chemistry and Industrial Chemistry. The Department has been toiling to equip the students with emerging economic wisdom, which in turn make the students to face real life and career challenges effectively and efficiently. The department motivates the students towards preparing for the national and the state level competitive examinations and enables them for further educational pursuits. Our students were qualified in UGC- NET, JRF, AP SET and secured different government jobs in public sector and private sector as well. So far, the department organized number of National Seminars and Workshops. Research is taken up in various aspects related to Chemistry besides theoretical and Empirical.`,
    // vision: `The department is the desirable place for quality education in Chemistry; eventually emerge as centre of excellence with excellent faculty, facilities, qualitative research and to serve the community with competitive spirit.`,
    // mission: [
    //   "☛ To provide with a set of quantitative skills and knowledge that will permit the students to succeed as economists",
    //   "☛ Inculcate healthy competitive spirit towards the successful career in the field of Chemistry to serve the nation.",
    //   "☛ To improve the professional potentiality of students and staff through education programmes.",
    // ],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Organic Chemistry",
        syllabus: "",
        intake: 30,
      },
      {
        sno: 2,
        name: "M.Sc Analytical Chemistry",
        syllabus: "",
        intake: 30,
      },
    ],
    faculty: [
      {
        name: "Mr. B L Venkata Ramana",
        designation: "Assistant Professor(Ad-hoc)",
        email: "ramana.chem@aknu.edu.in",
        img: venkataramana,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Pursuing" },
          { label: "CSIR-UGC NET", value: "Qualified" },
          { label: "M.Sc.", value: "Qualified" },
        ],
        experience:
          "Assistant Professor, Department of Chemistry, Adikavi Nannaya University Campus (TPG), with 20 years of teaching experience in PG Chemistry.",
        publications:
          "3 International Journals. Presented 1 paper at a National Conference. 1 Patent. Authored no books. Received 1 award. Member of 1 professional body. Organized 2 workshops/conferences/seminars. Attended 100+ workshops/conferences/seminars.",
        brief: [
          "Department: Chemistry, Adikavi Nannaya University Campus (TPG).",
          "Designation: Assistant Professor.",
          "Phone: 8466972498.",
          "Email: ramana.chem@aknu.edu.in.",
          "Specialization: Chemistry.",
          "Administrative Roles: Course Coordinator, Chief Superintendent (I/C), Campus Canteen In-charge, Squad/Observer/Examiner in University Examinations.",
          "No. of Research/Consultancy Projects: None.",
          "No. of PhDs Guided: None.",
          "No. of Collaborations or Foreign Visits: None.",
          "No. of Books Authored: None.",
          "Date of Birth: 18-06-1982.",
        ],
      },
      {
        name: "Mr. S Puthraiah",
        designation: "Assistant Professor(Ad-hoc)",
        email: "puthraiah.chem@aknu.edu.in",
        img: puthraiah,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Pursuing" },
          { label: "AP-SET", value: "Qualified" },
          { label: "M.Sc.", value: "Qualified" },
        ],
        experience:
          "Assistant Professor (Ad-hoc), Department of Chemistry, AKNU Campus, TPG, with 15 years of teaching experience and 5 years of administrative experience.",
        publications:
          "No National or International Journal publications. No papers presented at National or International Conferences. Authored 2 books. 1 Patent. Member of 1 professional body. Organized 2 workshops/conferences/seminars. Attended 22 workshops/conferences/seminars. Delivered 2 invited talks or served as a resource person.",
        brief: [
          "Department: Chemistry, AKNU Campus, TPG.",
          "Designation: Assistant Professor (Ad-hoc).",
          "Phone: 98498 69169.",
          "Email: puthriah.chem@aknu.edu.in.",
          "Specialization: Chemistry.",
          "No. of Research/Consultancy Projects: Not Applicable.",
          "No. of PhDs Guided: Not Applicable.",
          "No. of Collaborations or Foreign Visits: Not Applicable.",
          "No. of Awards: None.",
          "Date of Birth: 02-09-1982.",
        ],
      },
      {
        name: "Dr. T V Rama Mohan",
        designation: "Assistant Professor(Ad-hoc)",
        email: "tvrm.chem@aknu.edu.in",
        img: ramamohan,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Physical Chemistry, IIT Madras" },
          {
            label: "PGDCAQM",
            value:
              "Post Graduate Diploma in Chemical Analysis & Quality Management",
          },
          { label: "M.Sc.", value: "Physical Chemistry" },
        ],
        experience:
          "Assistant Professor (Ad-hoc), Department of Chemistry, AKNU-TPG Campus. Pre-PhD: 2 years PG teaching. During PhD: 5 years as Teaching Assistant for B.Tech. and M.Sc. programs. Post-PhD: 3 years PG teaching.",
        publications:
          "Published 10 International Journal papers. Presented 8 papers at National Conferences and 5 at International Conferences. Authored 2 book chapters. Holds 4 patents. Received CSIR (JRF & SRF) Award. Member of CSI and ESSI. Attended 3 workshops/conferences/seminars. No workshops organized.",
        brief: [
          "Department: Chemistry, AKNU-TPG Campus.",
          "Designation: Assistant Professor (Ad-hoc).",
          "Phone: 9444978042.",
          "Email: tvrm.chem@aknu.edu.in, tvenkataramamohan@gmail.com.",
          "Specialization: Physical Chemistry.",
          "Administrative Roles: Nodal Officer for Microsoft Upskilling Program (MUP) by APSCHE (AY 2022-2023), Faculty In-charge for Online Downloading of Question Papers for PG and UG Exams in Tadepalligudem Campus.",
          "No. of Research/Consultancy Projects: None.",
          "No. of PhDs Guided: None.",
          "No. of Collaborations or Foreign Visits: None.",
          "No. of Workshops/Conferences/Seminars Organized: None.",
          "Date of Birth: 09-04-1985.",
        ],
      },
      {
        name: "Dr. S Prasanthi",
        designation: "Assistant Professor(Ad-hoc)",
        email: "prasanthi.chem@aknu.edu.in",
        img: prasnthinew,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Chemistry" },
          { label: "M.Sc.", value: "Chemistry" },
          { label: "APSET", value: "Qualified" },
        ],
        experience:
          "Assistant Professor, Department of Chemistry, AKNU Tadepalligudem Campus. Total: 10 years 3 months teaching experience (3 years 3 months in AKNU, 7 years outside AKNU).",
        publications:
          "Published 11 International Journal papers. Presented 0 papers at National and International Conferences. Authored 3 books. Holds 2 patents. Received 2 awards. Google Scholar: H-Index: 6, Citations: 155, i10 index: 5. Member of 1 professional body. Attended 30 workshops/conferences/seminars. Delivered 2 invited talks as a resource person.",
        brief: [
          "Department: Chemistry, AKNU Tadepalligudem Campus.",
          "Designation: Assistant Professor.",
          "Phone: 9989343423.",
          "Email: prasanthi.chem@aknu.edu.in.",
          "Specialization: Chemistry.",
          "Administrative Roles: Hostel Warden (1 year, ongoing), NSS Programme Officer (1 year 6 months, ongoing), Chief Superintendent for PG & UG Exams (1 year), Observer Duty (27/12/2024 to 10/01/2025), Women Cell Co-ordinator (2 years, unofficial).",
          "No. of Research/Consultancy Projects: None.",
          "No. of PhDs Guided: None.",
          "No. of Collaborations or Foreign Visits: None.",
          "No. of Workshops/Conferences/Seminars Organized: None.",
          "Date of Birth: 09-11-1986.",
        ],
      },
      // {
      //   name: "Dr. Ch. Naga Babu",
      //   designation: "Assistant Professor(Ad-hoc)",
      //   email: "cnb.chem@aknu.edu.in",
      //   img: nagababu,
      //   profileLink: "#",
      //   qualifications: [
      //     {
      //       label: "Ph.D.",
      //       value: "Chemistry, IIT Hyderabad (2016), CGPA 9.40",
      //     },
      //     { label: "M.Sc.", value: "Chemistry, Andhra University, CGPA 8.76" },
      //     { label: "B.Sc.", value: "Chemistry, Andhra University" },
      //     { label: "APSET", value: "Qualified in 2021" },
      //   ],
      //   experience:
      //     "Post-doctoral fellow at Ruhr Universität Bochum, Germany (2 years, 2016-2018). Post-doctoral researcher at IIT Hyderabad, India (1 year, 2018-2019). Assistant Professor (Guest Faculty) at Adikavi Nannaya University, Rajahmundry (from March 2021). Assistant Professor at LAMP Degree & PG College, Mummidivaram (1.5 years, 2019-2021). Faculty at LAMP Degree College, Mummidivaram (2.6 years, 2009-2011). Total teaching/research experience: 7 years (excluding Ph.D. duration).",
      //   publications:
      //     "Published 18 international research papers in reputed journals including Dalton Transactions and RSC Advances. Received multiple awards including Excellence in Research from IIT Hyderabad (2016, 2017) and Best Poster Awards at CRSI conferences. Attended international collaboration through DST-DAAD Indo-German exchange program (2016).",
      //   brief: [
      //     "Department: Chemistry.",
      //     "Designation: Assistant Professor (Guest Faculty).",
      //     "Phone: 6305298321,",
      //     "Email: nagababu.chatla@gmail.com",
      //     "Specialization: Coordination Chemistry, Catalysis, Metal Complexes.",
      //     "Postdoctoral experience at Ruhr Universität Bochum, Germany, and IIT Hyderabad.",
      //     "Significant administrative and teaching contributions at LAMP Degree College and AKNU.",
      //     "Awards: Best Poster Award (CRSI, 2015 & 2016), Excellence in Research Award (IIT Hyderabad, 2016 & 2017), DST-DAAD Indo-German Fellowship (2016).",
      //     "Books: [Not specified, assumed none].",
      //     "Patents: [Not specified, assumed none].",
      //     "No. of PhDs Guided: None.",
      //     "No. of Research/Consultancy Projects: None.",
      //     "No. of Collaborations with National/International Institutions: DST-DAAD Indo-German Exchange (2016).",
      //     "No. of Workshops/Conferences/Seminars Organized: 16.",
      //     "No. of Workshops/Conferences/Seminars Attended: 16",
      //     "Date of Birth: 25.05.1987",
      //   ],
      // },
      {
        name: "Dr. B. Sri Ramudu",
        designation: "Assistant Professor(Ad-hoc)",
        email: "bsr.chem@aknu.edu.in",
        img: sriramudu,
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "M.Sc.", value: "Qualified" },
          {
            label: "PGDCA",
            value: "Qualified",
          },
          { label: "CSIR", value: "Qualified" },
          { label: "GATE", value: "Qualified" },
        ],
        experience:
          "6 years and 8 months of industrial experience, followed by 4 years and 2 months of teaching experience. Served as in-charge for online downloading of question papers (ODEP) for both PG and UG university exams at Tadepalligudem campus. Actively contributed as Chief Superintendent and Observer for UG & PG exams. Participated in NAAC, ISO, and NSS activities. Currently serving as course coordinator.",
        publications:
          "Published 12 international research papers. Presented 10 papers at national conferences and 4 at international conferences. Authored 1 book. Holds 2 patents. Recipient of 3 awards. Participated in 26 workshops, conferences, and seminars. Collaborated with 2 national/international institutions.",
        brief: [
          "Department: Chemistry.",
          "Designation: Assistant Professor.",
          "Phone: 9491126997.",
          "Email: bsr.chem@aknu.edu.in, sreeram.elm.chem@gmail.com.",
          "Specialization: Organic Chemistry with a strong background in industrial research.",
          "Significant experience in administrative roles including exam coordination and NAAC, ISO, NSS activities.",
          "Books: 1 authored.",
          "Patents: 2 granted.",
          "Awards: 3 received.",
          "Memberships: Member of 2 professional bodies.",
          "Workshops/Conferences Attended: 26.",
          "Date of Birth: 15/07/1984.",
        ],
      },
    ],
  },
  {
    name: "Physics",
    profile: {
      img: ephraimbabu,
      name: "Dr. K. EPHRAIM BABU",
      designation: "Head of the Department",
      phone: "98496 19867",
      email: "babu.phy@aknu.edu.in",
      qualifications: " M.Sc, M. Tech, M. Phil, Ph.D.",
    },
    about: `Adikavi Nannaya University has established Department of Physics in the year 2019 at Adikavi Nannaya University Campus, Tadepalligudem. The Department has rich teaching and research traditions. At beginning, University has sanctioned 33 seats (including EWS Quota) for Department of Physics. Physics department is running with good academic lab. The laboratory sessions are intended to give the students a hands-on experience of the experiments that enable the verification of the knowledge gained in the theory classes. One academic batch (2019-2021) has relieved with good aggregate and everyone got good jobs in reputed educational institutions. Currently, second academic batch (2020-2022) is teaching by three Assistant Professors( Ad-hoc). Faculty members are also collaborating with the scientists working at TIFR Mumbai, BARC Mumbai, UGC-DAE-CSR Indore, JNU New Delhi, IIT-Madras, University of Hyderabad, Andhra University etc. Research in the Department is being pursued in many of the major contemporary areas of experimental and theoretical physics, viz, High Energy Physics, Condensed Matter Physics, Liquid Crystals, Nano Science and Nanotechnology, Photonics and Non Linear Dynamics. Department of Physics always aims to encourage and provoke the students towards research and sculpt them with research skills.`,
    // vision:
    //   "To become a dynamic and an inclusive Centre of excellence in teaching, learning and research in Physical Sciences.",
    // mission: [
    //   "☛ To help the students to develop critical and creative thinking and problem solving skills.",
    //   "☛ To impart high scientific temperament, academic excellence and contemporary research exposure in Physics.",
    //   "☛ To build an academically vibrant environment for learning and exchange of ideas and knowledge.",
    //   "☛ To produce high quality physicists who can contribute to the development of science and technology and meet the present challenges and demands of the society.",
    //   "☛ To impart in-depth knowledge to the students to help them achieve academic excellence and overall developments to meet the global standards.",
    // ],
    programsOffered: [
      { sno: 1, name: "M.Sc Physics", syllabus: "", intake: 30 },
      // { sno: 2, name: "Ph.D in English", syllabus: "", intake: "--" },
    ],
    faculty: [
      {
        name: "Dr. K. EPHRAIM BABU",
        designation: "Assistant Professor(Ad-hoc)",
        email: "babu.phy@aknu.edu.in",
        img: ephraimbabu,
        profileLink: null,
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "M.Phil.", value: "Qualified" },
          { label: "M.Tech.", value: "Qualified" },
          { label: "M.Sc.", value: "Qualified" },
        ],
        experience:
          "20 years of professional and teaching experience. Served 3 years in administrative roles, including key responsibilities in academic coordination and university activities.",
        publications:
          "Published 2 national and 23 international research papers. Presented 5 papers at national conferences and 15 at international conferences. Authored 3 books and holds 3 patents. Delivered 10 invited talks or served as a resource person. Participated in 70 workshops, conferences, and seminars. Organized 5 workshops/conferences/seminars. Member of 1 professional body.",
        brief: [
          "Department: Physics.",
          "Designation: Assistant Professor (Adhoc).",
          "Phone: 9849619867.",
          "Email: babu.phy@aknu.edu.in.",
          "Specialization: Physics with extensive research and teaching background.",
          "Books: 3 authored.",
          "Patents: 3 granted.",
          "Invited Talks: 10 delivered.",
          "Workshops/Conferences Organized: 5.",
          "Workshops/Conferences Attended: 70.",
          "Memberships: Member of 1 professional body.",
          "Date of Birth: 29-08-1976.",
        ],
      },
      {
        name: "Dr. KVSN Raju",
        designation: "Assistant Professor(Ad-hoc)",
        email: "raju.phy@aknu.edu.in",
        img: kvsnraju,
        profileLink: null,
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "PDF", value: "Qualified" },
          { label: "M.Sc.", value: "Qualified" },
          { label: "M.Sc.", value: "Qualified" },
          { label: "M.Sc.", value: "Qualified" },
          { label: "M.L.I.Sc.", value: "Qualified" },
          { label: "M.Ed.", value: "Qualified" },
          { label: "AP-SET", value: "Qualified" },
          { label: "AP-SET", value: "Qualified" },
        ],
        experience:
          "Over 15 years of professional and teaching experience. More than 10 years of administrative experience, actively involved as Programme Officer, NSS UNIT-I.",
        publications:
          "Published 5 national and 15 international research papers, primarily in the fields of Liquid Crystals and Nanomaterials. Presented 2 papers at national and 5 at international conferences. Authored 1 book and holds 5 patents. Delivered 2 invited talks/resource person sessions. Participated in 95 workshops, conferences, and seminars. Organized 5 workshops/conferences/seminars. Received 2 awards.",
        brief: [
          "Department: Physics.",
          "Designation: Assistant Professor (Ad-hoc), Programme Officer NSS UNIT-I.",
          "Phone: 9912522333, 9393511234.",
          "Email: raju.phy@aknu.edu.in, raju.kvsnr@gmail.com.",
          "Specialization: Liquid Crystals, Nano Materials.",
          "Books: 1 authored.",
          "Patents: 5 granted.",
          "Invited Talks: 2 delivered.",
          "Workshops/Conferences Organized: 5.",
          "Workshops/Conferences Attended: 95.",
          "Awards: 2 received.",
          "Date of Birth: 13-06-1983.",
        ],
      },
      {
        name: "G.Satyanarayana",
        designation: "Assistant Professor(Ad-hoc)",
        email: "gsn.phy@aknu.edu.in",
        img: satyanarayana,
        profileLink: null,
        qualifications: [
          { label: "M.Sc.", value: "Qualified" },
          { label: "APSET", value: "Qualified" },
          { label: "APRCET", value: "Qualified" },
        ],
        experience: "8 years of professional and teaching experience.",
        publications:
          "Published 2 international research papers. Holds 1 patent. Participated in 15 workshops, conferences, and seminars.",
        brief: [
          "Department: Physics.",
          "Designation: Assistant Professor (Ad-hoc).",
          "Phone: 9603962601.",
          "Email: gsn.phy@aknu.edu.in.",
          "Books: None authored.",
          "Patents: 1 granted.",
          "Invited Talks: None delivered.",
          "Workshops/Conferences Organized: None.",
          "Workshops/Conferences Attended: 15.",
          "Awards: None received.",
          "Date of Birth: 15-06-1992.",
        ],
      },
      {
        name: "Dr.Venkata Prasad Pattisam",
        designation: "Assistant Professor(Ad-hoc)",
        email: "pvp.phy@aknu.edu.in",
        img: venkataprasad,
        profileLink: null,
        qualifications: [
          { label: "M.Sc.", value: "Physics" },
          { label: "M.A.", value: "Rural Development" },
          { label: "Ph.D.", value: "Physics" },
        ],
        experience: "10 years of professional and teaching experience.",
        publications:
          "Published 10 national and 10 international research papers. Presented 10 papers at national and 3 at international conferences. Authored 1 book and holds 7 patents. Participated in 10 workshops, conferences, and seminars.",
        brief: [
          "Department: Physics.",
          "Designation: Assistant Professor.",
          "Phone: 9290427564.",
          "Email: nenu0908@gmail.com.",
          "Administrative Experience: Served as NSS Coordinator and Director at KITS-RCPM.",
          "Books: 1 authored.",
          "Patents: 7 granted.",
          "Awards: 2 received.",
          "Workshops/Conferences Organized: 2.",
          "Workshops/Conferences Attended: 10.",
          "Invited Talks: 2 delivered.",
          "Date of Birth: August 09, 1980.",
        ],
      },
    ],
  },
//   {
//     name: "Pharmaceutical Sciences",
//     profile: {
//       img: likhitha, // Replace with actual img if available
//       name: "Mrs. SAMANTHULA LIKHITHA",
//       designation: "Course Co-ordinator",
//       phone: "95057 00254",
//       email: "pharmacy.tpg@aknu.edu.in",
//       qualifications: " M. Pharmacy,(PhD)",
//     },
//     programsOffered: [
//       {
//         sno: 1,
//         name: "B.Pharmacy",
//         syllabus: "https://aknu.edu.in/TPGCAMPUS/Syllabus/PHARMACY.pdf",
//         intake: 60,
//       },
//     ],
//     about: `The AKNU College of Pharmaceutical Sciences was established in 2019 recognized by the Govt. of Andhra Pradesh, which is the Govt Pharmacy University located in the area of Tadepalligudem, West Godavari Dist. which helps better to serve the needs of students, located in and around Coastal region especially for students living in rural areas.

// Profession of Pharmaceutical Sciences has been one of the most dynamic/interesting field in the healthcare system that has undergone many developments for the welfare of people. Pharmacy profession is responsible for the appropriate use of medications and services in order to achieve optimal therapeutic outcomes.

// As a Pharmacist there are professional opportunities in public and private sectors within Hospitals, Pharmaceutical industry, Community centres, Central and State government research centres. The department continues to strive for excellence in teaching, research, and community engagement. Through innovative pedagogical approaches, collaborative research initiatives, and strong industry partnerships, the department aims to produce well-rounded graduates who are equipped to meet the challenges of the modern pharmaceutical world and contribute meaningfully to healthcare and society.`,
//     // vision:
//     //   "To be recognized as a top-tier pharmacy institute for excellence in providing an effective educational experience, research activities, continuous professional development for pharmacists, and providing incredible patient care with new drug development technologies.",
//     // mission: [
//     //   "☛ To implement innovative teaching methodologies and provide enormous support to students for their best performance",
//     //   "☛ To promote pharmaceutical research programs through the use of state-of-the-art scientific and computing equipment and research facilities.",
//     //   "☛ To educate patients and healthcare professionals on the safe use of medications.",
//     //   "☛ To create an environment eco-friendly campus and to promote the health and well-being of the public locally and globally.",
//     // ],
//     programsOffered: [{ sno: 1, name: "	B.Pharmacy", syllabus: "", intake: 60 }],
//     faculty: [
//       {
//         name: "Dr. Heera Battu",
//         designation: "Assistant Professor(Ad-hoc)",
//         email: "heera.pharmacy@aknu.edu.in",
//         img: heerabattu,
//         profileLink: null,
//         qualifications: [
//           { label: "M. Pharmacy", value: "Qualified" },
//           { label: "Ph.D.", value: "Qualified" },
//         ],
//         experience: "12 years of professional and teaching experience.",
//         publications:
//           "Published 2 national and 25 international research papers. Presented 9 national and 9 international conference papers. Holds 4 patents and has participated in 35 workshops, conferences, and seminars.",
//         brief: [
//           "Department: Pharmaceutical Sciences.",
//           "Designation: Assistant Professor (Adhoc).",
//           "Phone: 9885022911.",
//           "Email: heera.pharmacy@aknu.edu.in.",
//           "Administrative Experience: 3.4 years.",
//           "Patents: 4 granted.",
//           "Awards: 4 received.",
//           "Memberships: 3 professional bodies.",
//           "Workshops/Conferences Organized: 2.",
//           "Workshops/Conferences Attended: 35.",
//           "Invited Talks: 2 delivered.",
//           "Date of Birth: 25-08-1988.",
//         ],
//       },
//       // {
//       //   name: "Dr. Lagu Surendra Babu",
//       //   designation: "Assistant Professor(Ad-hoc)",
//       //   email: "lsb.pharmacy@aknu.edu.in",
//       //   img: surendrababu,
//       //   profileLink: null,
//       //   qualifications: [
//       //     { label: "M. Pharmacy", value: "Pharmaceutical Chemistry" },
//       //     { label: "Ph.D.", value: "Pharmaceutical Sciences" },
//       //   ],
//       //   experience:
//       //     "9.7 years of professional and teaching experience, including service at CDSCO.",
//       //   publications:
//       //     "Published 30 national and 5 international research papers. Presented 25 national and 2 international conference papers. Holds 7 patents and has participated in 15 workshops, 40 conferences, and 20 seminars.",
//       //   brief: [
//       //     "Department: Pharmaceutical Sciences.",
//       //     "Designation: Assistant Professor (Ad Hoc).",
//       //     "Phone: 8341405043.",
//       //     "Email: lsbabu033@gmail.com.",
//       //     "Administrative Experience: Worked with PCI, NAAC, and NABI committees.",
//       //     "Patents: 7 granted.",
//       //     "Books Authored: 5.",
//       //     "Awards: 3 received.",
//       //     "Memberships: 3 professional bodies.",
//       //     "Workshops/Conferences Organized: 3 workshops and 2 conferences.",
//       //     "Workshops/Conferences/Seminars Attended: 15 workshops, 40 conferences, 20 seminars.",
//       //     "Invited Talks: 2 sessions, 1 as resource person.",
//       //     "Date of Birth: 20-12-1993.",
//       //   ],
//       // },
//       // {
//       //   name: "Dr. K. Nithiyananthan",
//       //   designation: "Assistant Professor(Ad-hoc) & Placement Officer",
//       //   email: "knr.pharmacy@aknu.edu.in",
//       //   img: nithiyanandreddy,
//       //   profileLink: null,
//       //   qualifications: [
//       //     { label: "M. Pharmacy", value: "Pharmaceutical Sciences" },
//       //     { label: "Ph.D.", value: "Pharmaceutical Sciences" },
//       //   ],
//       //   experience:
//       //     "25 years of professional and teaching experience in the field of Pharmaceutical Sciences.",
//       //   publications:
//       //     "Published 10 international research papers. Presented 4 national and 4 international conference papers. Holds 1 patent and has attended 10 workshops, conferences, and seminars.",
//       //   brief: [
//       //     "Department: Pharmaceutical Sciences.",
//       //     "Designation: Assistant Professor (Ad Hoc).",
//       //     "Phone: 9440368039.",
//       //     "Email: knr.pharmacy@aknu.edu.in.",
//       //     "Administrative Experience: 12 years of service in various academic and administrative roles.",
//       //     "Books Authored: 2.",
//       //     "Patent: 1 granted.",
//       //     "Memberships: 1 professional body.",
//       //     "Workshops/Conferences/Seminars Organized: 2.",
//       //     "Workshops/Conferences/Seminars Attended: 10.",
//       //     "Invited Talks: 13 sessions.",
//       //     "Date of Birth: 15-05-1973.",
//       //   ],
//       // },
//       {
//         name: "Mrs. S. Likhitha",
//         designation: "Assistant Professor(Ad-hoc) & Course Coordinator",
//         email: "likhitha.pharmacy@aknu.edu.in",
//         img: likhitha,
//         profileLink: null,
//         qualifications: [
//           { label: "Ph.D.", value: "Pursuing" },
//           { label: "M. Pharmacy", value: "Qualified" },
//         ],
//         experience:
//           "5 years and 5 months of professional and teaching experience in the field of Pharmaceutical Sciences.",
//         publications:
//           "Published 6 research papers (1 national, 5 international). Presented 6 conference papers (4 national, 2 international). Holds 1 patent and has attended 25 workshops, conferences, and seminars.",
//         brief: [
//           "Department: Pharmacy.",
//           "Designation: Assistant Professor (Ad Hoc).",
//           "Phone: 9505700254.",
//           "Email: likhitha.pharmacy@aknu.edu.in.",
//           "Administrative Experience: 4 years in academic responsibilities.",
//           "Books Authored: 1.",
//           "Patent: 1 granted.",
//           "Awards: 2 recognitions.",
//           "Memberships: Member of 2 professional bodies.",
//           "Workshops/Conferences/Seminars Organized: 2.",
//           "Workshops/Conferences/Seminars Attended: 25.",
//           "Invited Talks: 2 sessions.",
//           "Date of Birth: 01-08-1995.",
//         ],
//       },
//       {
//         name: "Mrs. P. Aruna",
//         designation: "Assistant Professor(Ad-hoc)",
//         email: "aruna.pharmacy@aknu.edu.in",
//         img: aruna,
//         profileLink: null,
//         qualifications: [
//           { label: "M. Pharmacy", value: "Pharmaceutical Sciences" },
//           { label: "Ph.D.", value: "Pursuing" },
//         ],
//         experience:
//           "7 years of professional and teaching experience in Pharmaceutical Sciences.",
//         publications:
//           "Published 1 international research paper and presented 1 national conference paper. Attended 2 workshops, conferences, and seminars.",
//         brief: [
//           "Department: Pharmaceutical Sciences.",
//           "Designation: Assistant Professor (Ad Hoc).",
//           "Phone: 99496 62064.",
//           "Email: aruna.pharmacy@aknu.edu.in.",
//           "Administrative Experience: 8 months in academic responsibilities.",
//           "Workshops/Conferences/Seminars Organized: 1.",
//           "Workshops/Conferences/Seminars Attended: 2.",
//           "Date of Birth: 05-09-1992.",
//         ],
//       },
//     ],
//   },
];

const kakinadaCompusDepartments = [
  {
    name: "English",
    profile: {
      img: pochayya,
      name: "Sri. M Pochayya",
      designation: " Head of the Department",
      phone: "94917 15065",
      email: "english.kkd@aknu.edu.in",
      qualifications: "M.A.ENG, B.ED, APSET, UGC NET",
    },
    programsOffered: [
      {
        sno: 1,
        name: "M.A English",
        syllabus: "https://www.aknu.edu.in/UCAC/Syllabus/M.A.%20English.pdf",
        intake: 33,
      },
      {
        sno: 2,
        name: "Ph.D in English",
        syllabus: "",
        intake: "",
      },
    ],
    about: `This department of English was established with the establishment of the Campus in the year 1977and named Andhra University MSN Campus Kakinada. Prof. N. Krishna Raowas the founder Professor and Special Officer of the campus. The pioneering professors of the department are Prof. D. LakshmanaRao, Prof. T.R. Dutta,Prof. D.J.P.N Reddy, and Prof. T. ViswanadhaRao.As the campus was merged in AdikaviNannaya University, consequently it became AdikaviNannaya University MSN campus Kakinada.

    Apart from being the Post-Graduate Centre, the Campus is also Research Centre with active research activities. The research output of the department is that there were 9 PhD degrees, 12 M.Phil. Degrees were awarded. 2Seminars were organized in the department. The department continues to strive for excellence in teaching, research, and community engagement. Through innovative pedagogical approaches, collaborative research initiatives, and strong industry partnerships, the department aims to produce well-rounded graduates who are equipped to meet the challenges of the modern world and contribute meaningfully to society.`,
    // vision: `Thrust areas of research in the department arelanguage and linguistics, communication skills, English Language Teaching, Literary Criticism, Black LiteraturePost-Colonial theory, Dalit Studies, American Literatureand Indian English Literature.`,
    // mission: [
    //   "Mission point 1 for Commerce & Management Studies...",
    //   "Mission point 2...",
    //   "Mission point 3...",
    // ],
    faculty: [
      {
        name: "Prof. S Prasanthi Sri",
        designation: "Professor",
        email: "sps.eng@aknu.edu.in",
        img: prasanthisri,
        profile: "Profile",
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "M.A.", value: "Qualified" },
        ],

        experience:
          "Prof. S. Prasanthi Sri possesses 27.5 years of professional and teaching experience in the field of English Studies, along with 16 years of administrative experience in higher education.",

        publications:
          "Published 1 national and 9 international research papers. Presented papers at 3 national and 4 international conferences. Participated in 26 workshops, conferences, and seminars.",

        brief: [
          "Prof. S. Prasanthi Sri has played a significant role in academic administration and institutional development through various leadership responsibilities.",
          "Successfully guided 7 Ph.D. scholars and established 2 collaborations with national and international institutions.",
          "Organized 20 workshops, 24 conferences, and 26 seminars, contributing substantially to academic enrichment and research culture.",
          "Delivered 25 invited talks as a resource person in recognition of her expertise and academic service.",
          "Associated with 2 professional bodies, reflecting active involvement in academic and professional networks.",
        ],
      },
      {
        name: "Sri. M Pochayya",
        designation: "Assistant Professor & HOD",
        email: "pochayya.eng@aknu.edu.in",
        img: pochayya,
        profile: "Profile",
        qualifications: [
          { label: "Ph.D.", value: "Pursuing" },
          { label: "M.A.", value: "Qualified" },
          { label: "B.Ed.", value: "Qualified" },
        ],
        experience:
          "I have 12 years and 5 months of professional and teaching experience in English. I have also served in administrative roles as Chief Warden and Head of the Department of English.",
        publications:
          "I have published 2 national and 4 international research papers, and presented 6 papers at national conferences and 4 papers at international conferences. I have attended 34 faculty development and training programmes conducted by HRDC/MMTTC, along with 12 workshops, conferences, and seminars.",
        brief: [
          "I am serving as an Assistant Professor in the Department of English at Adikavi Nannaya University.",
          "My administrative responsibilities include serving as Chief Warden and Head of the Department of English.",
          "I have organized 1 webinar, delivered 4 invited talks, and hold memberships in 3 professional bodies.",
        ],
      },
      // {
      //   name: "Dr. P Hemalatha",
      //   designation: "Assistant Professor (Ad-hoc)",
      //   email: "latha.eng@aknu.edu.in",
      //   img: hemalatha,
      //   profile: "Profile",
      //   qualifications: [
      //     { label: "Ph.D.", value: "English Literature" },
      //     { label: "M.Phil.", value: "English Literature" },
      //     { label: "M.A.", value: "English Literature" },
      //     { label: "B.A.", value: "English Literature" },
      //   ],
      //   experience:
      //     "4 years as Assistant Professor (Ad-Hoc) at Adikavi Nannaya University, MSN Campus, Kakinada and 1 year at Aditya Engineering College as Assistant Professor of English.",
      //   publications:
      //     "Published 4 international journal papers. Presented 4 international conference papers.",
      //   brief: [
      //     "Department: English.",
      //     "Designation: Assistant Professor (Ad-Hoc).",
      //     "Phone: 9989874611.",
      //     "Email: latha.eng@aknu.edu.in.",
      //     "Technical Qualification: Type Lower (30 w.p.m) with MS-Office.",
      //     "International Paper Presentations: 4.",
      //     "International Journal Publications: 4.",
      //     "Address: Gottipadu Post, Prathipadu Mandal, Guntur Dist., Pin: 522019.",
      //     "Date of PhD Award: June 2017.",
      //   ],
      // },
      // {
      //   name: "Sri Y Yesu Ratnam",
      //   designation: "Assistant Professor (Ad-hoc)",
      //   email: "yesuratnam.eng@aknu.edu.in",
      //   img: yesuratnam,
      //   profile: "Profile",
      //   qualifications: [
      //     { label: "M.A.", value: "Qualified" },
      //     { label: "UGC-NET", value: "Qualified" },
      //   ],
      //   experience:
      //     "27 years at UG level as Degree Lecturer at G.B.R. Degree College, Anaparthi (1991-2017) and 5 years at PG level as Assistant Professor at AKNU MSN Campus, Kakinada (June 2018 to present).",
      //   publications: "No specific publications provided.",
      //   brief: [
      //     "Department: English.",
      //     "Designation: Assistant Professor.",
      //     "Phone: Not Provided.",
      //     "Email: yesuratnam.eng@aknu.edu.in.",
      //     "Fields of Research: American Literature, Indian Writing in English.",
      //     "Nationality: Indian.",
      //     "Residential Address: Mummidivaram, Opp: Electricity Office, East Godavari District.",
      //     "Office Address: AKNU MSN Campus, Kakinada, East Godavari District.",
      //     "Subjects Taught: British Poetry, Indian Writing in English, 20th Century British Literature, Indian Literature in English, Translations.",
      //   ],
      // },
      {
        name: "G. Radha Madhavi",
        designation: "Assistant Professor (Ad-hoc)",
        email: "radhamadhavi296@gmail.com",
        img: radhamadhavi,
        profile: "Profile",
        qualifications: [
          { label: "Ph.D.", value: "Pursuing" },
          { label: "M.A.", value: "Qualified" },
          { label: "B.Ed.", value: "Qualified" },
        ],
        experience:
          "I have 8 years of teaching experience as an Assistant Professor (Ad-hoc) in the Department of English, AKNU MSN Campus, Kakinada, along with 1 year of experience as a Teaching Assistant in the Department of English, Andhra University MSN PG Centre, Kakinada.",
        publications:
          "I have published research papers in international journals and presented papers at various national seminars and international conferences. I have also successfully completed 8 MOOCs conducted by NPTEL and received the prestigious NPTEL 'Discipline Star' Award.",
        brief: [
          "I am serving as an Assistant Professor (Ad-hoc) in the Department of English at Adikavi Nannaya University.",
          "I am also working as the Coordinator of the Women’s Welfare Cell and Grievance Cell at AKNU MSN Campus, Kakinada.",
          "My core areas of teaching include British Literature, Indian Writing in English, American Literature, Women’s Writing, and Translational Literature.",
        ],
      },
    ],
  },

  {
    name: "Political Science & Public Administration",
    profile: {
      img: haribabu,
      name: "Dr. K Haribabu",
      designation: "Course Co-ordinator",
      phone: "7013696907",
      email: "khb.pspa@aknu.edu.in",
      qualifications: "M.A., M.Phil., Ph.D.",
    },
    about: `The Department of Political Science and Public Administration was established in November, 1977. It was started as an integrated Course of M.A. Political Science and Public Administration with Dr T.Appa Rao, the renowned scholar of Public Administration as the founder Head of the Department. From the inception of the Department, both the faculty and the students of the Department are hardworking and committed to academic works. Since then the Department has been steadily progressing in teaching and research. At present it has been recognised by the public and private agencies for its disciplined faculty providing quality education and research incorporating new techniques and methods in Political Theory and Public Administration.`,
    // vision: `The department thrust areas of research is Political studies, Election studies, Policy studies, Women studies, Local Government, Rural development, Dalit studies and Welfare Administration. The department is very active in conducting research. So for it has produced 21 Ph.Ds and 13 M.Phils. Student counselling and monitoring guiding and motivating for competitive examinations, encouraging group discussions, organising weekly seminars are best practises of the department.`,
    // mission: [
    //   "To provide with a set of quantitative skills and knowledge that will permit the students to succeed as economists",
    //   "Inculcate healthy competitive spirit towards the successful career in the field of Political Science and Public Administration to serve the nation.",
    //   "To improve the professional potentiality of students and staff through education programmes.",
    // ],
    programsOffered: [
      {
        sno: 1,
        name: "M.A. Polotical Science",
        syllabus:
          "https://www.aknu.edu.in/UCAC/Syllabus/M.%20A.%20Political%20Science.pdf",
        intake: 33,
      },
      {
        sno: 2,
        name: "M.A. Public Administration",
        syllabus:
          "https://www.aknu.edu.in/UCAC/Syllabus/M.%20A.%20Public%20Administration.pdf",
        intake: 33,
      },
    ],
    faculty: [
      // {
      //   name: "Dr. M Satyanarayana",
      //   designation: "Assistant Professor (Contract)",
      //   email: "msn.pspa@aknu.edu.in",
      //   img: satyanarayanas,
      //   profile: "Profile",
      //   qualifications: [
      //     { label: "M.A.", value: "Public Administration" },
      //     { label: "Ph.D", value: "Public Administration" },
      //   ],
      //   experience:
      //     "15 years of teaching experience. Served as Warden for 3 years, HOD, NSS Programme Officer, and Chief Invigilator.",
      //   publications: "Published 7 papers in International Journals.",
      //   brief: [
      //     "Department: Political Science & Public Administration.",
      //     "Designation: Assistant Professor (Contract).",
      //     "Phone: 9441820929.",
      //     "Email: satyampublicad@gmail.com.",
      //     "No. of Papers Presented in Conferences: 3 National.",
      //     "No. of Research/Consultancy Projects: Nil.",
      //     "No. of PhDs Guided: Nil.",
      //     "No. of Collaborations: Nil.",
      //     "No. of Books Authored: 1.",
      //     "No. of Patents: Nil.",
      //     "No. of Awards: Not mentioned.",
      //     "No. of Memberships in Professional Bodies: 1 (Indian Political Science Association).",
      //     "No. of Workshops/Conferences/Seminars Organized: Not mentioned.",
      //     "No. of Workshops/Conferences/Seminars Attended: At least 7 as per provided data.",
      //     "No. of Invited Talks/As Resource Person: 1 (Guest lecture on 'Career Development of Youth').",
      //   ],
      // },
      // {
      //   name: "Dr. M Nani Babu",
      //   designation: "Assistant Professor (Ad-hoc) & Course Co-ordinator",
      //   email: "mnb.pspa@aknu.edu.in",
      //   img: nanibabu,
      //   profile: "Profile",
      //   qualifications: [
      //     {
      //       label: "M.A.",
      //       value: "Political Science and Public Administration",
      //     },
      //     {
      //       label: "Ph.D",
      //       value: "Political Science and Public Administration",
      //     },
      //   ],
      //   experience:
      //     "23 years of teaching experience. Administrative experience: 5 years as Course Coordinator (3 years), NSS Programme Officer (1 year), and Nodal Officer (1 year).",
      //   publications: "Published 6 papers in International Journals.",
      //   brief: [
      //     "Department: Political Science and Public Administration.",
      //     "Designation: Assistant Professor (Adhoc).",
      //     "Phone: 9948344675.",
      //     "Email: mnb.pspa@aknu.edu.in.",
      //     "No. of Papers Presented in Conferences: 6 National.",
      //     "No. of Research/Consultancy Projects: Nil.",
      //     "No. of PhDs Guided: Nil.",
      //     "No. of Collaborations: Nil.",
      //     "No. of Books Authored: 1.",
      //     "No. of Patents: Nil.",
      //     "No. of Awards: Nil.",
      //     "No. of Memberships in Professional Bodies: Nil.",
      //     "No. of Workshops/Conferences/Seminars Organized: 5.",
      //     "No. of Workshops/Conferences/Seminars Attended: 26.",
      //     "No. of Invited Talks/As Resource Person: 8.",
      //   ],
      // },
      {
        name: "Dr. M Nani Babu",
        designation: "Assistant Professor (Ad-hoc)",
        email: "mnb.pspa@aknu.edu.in",
        img: nanibabu,
        profile: "Profile",
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "M.A.", value: "Qualified" },
          { label: "B.A.", value: "Qualified" },
        ],
        experience:
          "I have 25 years of teaching experience along with 5 years of administrative experience. I have also served as Course Coordinator for 3 years, NSS Programme Officer for 1 year, and Nodal Officer for the Anti-Ragging Committee for 1 year.",
        publications:
          "I have published 12 research papers in international journals, authored 1 book, contributed 9 book chapters, and presented 12 papers at national conferences. I have also guided 36 student projects.",
        brief: [
          "I am serving as an Assistant Professor (Ad-hoc) in the Department of Political Science and Public Administration at Adikavi Nannaya University.",
          "My academic and professional contributions include organizing 5 workshops/conferences/seminars and 1 webinar, attending 26 academic events, and delivering 10 invited talks/resource person sessions.",
        ],
      },
      {
        name: "Dr. J Steephen Kommara",
        designation: "Assistant Professor (Ad-hoc)",
        email: "jsk.pspa@aknu.edu.in",
        img: steephenkommara,
        profile: "Profile",
        qualifications: [
          {
            label: "Ph.D.",
            value: "Qualified",
          },
          { label: "M.A.", value: "Qualified" },
          { label: "M.A.", value: "Qualified" },
          { label: "B.Ed.", value: "Qualified" },
          // {
          //   label: "PGDCJ",
          //   value: "Qualified",
          // },
          // { label: "PGDT", value: "Qualified" },
          // { label: "APSET", value: "Qualified" },
          // { label: "APSET", value: "Qualified in Public Administration" },
        ],
        experience:
          "Working as Course Co-ordinator from 06-01-2023 to present.",
        publications:
          "Published 14 papers in National Journals and 10 papers in International Journals.",
        brief: [
          "Department: Political Science and Public Administration.",
          "Designation: Assistant Professor (Adhoc).",
          "Phone: 8179250971.",
          "Email: jsk.pspa@aknu.edu.in, josephkommara@gmail.com.",
          "No. of Papers Presented in Conferences: 4 National, 2 International.",
          "No. of Research/Consultancy Projects: 24.",
          "No. of PhDs Guided: Nil.",
          "No. of Collaborations: Nil.",
          "No. of Books Authored/Edited Book Chapters: 6.",
          "No. of Patents: Nil.",
          "No. of Awards: Nil.",
          "No. of Memberships in Professional Bodies: Nil.",
          "No. of Workshops/Conferences/Seminars Organized: 1.",
          "No. of Workshops/Conferences/Seminars Attended: 23.",
          "No. of Invited Talks/As Resource Person: 4.",
        ],
      },
      {
        name: "Dr. K Haribabu",
        designation: "Assistant Professor (Ad-hoc) & Course Co-ordinator",
        email: "khb.pspa@aknu.edu.in",
        img: haribabu,
        profile: "Profile",
        qualifications: [
          { label: "M.A.", value: "Qualified" },
          { label: "M.Phil.", value: "Qualified" },
          { label: "Ph.D.", value: "Qualified" },
          // { label: "APSET", value: "Qualified in Political Science" },
          // { label: "UGC NET", value: "Qualified in Political Science" },
        ],
        experience:
          "Working as NSS Programme Officer from 21-11-2023 to present.",
        publications:
          "Published 11 papers in National Journals and 3 papers in International Journals.",
        brief: [
          "Department: Political Science and Public Administration.",
          "Designation: Assistant Professor (Adhoc).",
          "Phone: 7013696907.",
          "Email: khb.pspa@aknu.edu.in, haribabuk28@gmail.com.",
          "No. of Papers Presented in Conferences: 8 National, 45 International.",
          "No. of Research/Consultancy Projects: 24.",
          "No. of PhDs Guided: Nil.",
          "No. of Collaborations: Nil.",
          "No. of Books Authored/Edited Book Chapters: 1 Book / 14 Chapters.",
          "No. of Patents: Nil.",
          "No. of Awards: Nil.",
          "No. of Memberships in Professional Bodies: 1.",
          "No. of Workshops/Conferences/Seminars Organized: 1.",
          "No. of Workshops/Conferences/Seminars Attended: 5.",
          "No. of Invited Talks/As Resource Person: 1.",
        ],
      },
      {
        name: "Dr. Gopi Madaboyina",
        designation: "Assistant Professor (Ad-hoc)",
        email: "gopi.pspa@aknu.edu.in",
        img: gopimadaboyina,
        profile: "Profile",
        qualifications: [
          {
            label: "Ph.D.",
            value: "Qualified",
          },
          { label: "M.Phil.", value: "Qualified" },
          { label: "M.A.", value: "Qualified" },
          { label: "M.A.", value: "Qualified" },
          // { label: "APSET", value: "Qualified in Political Science" },
          // { label: "UGC NET", value: "Qualified in Political Science" },
          // { label: "PDF", value: "Post Doctoral Fellowship" },
        ],
        experience:
          "Working as Assistant Professor (Ad-hoc) at AKNU MSN Campus in the Department of Political Science and Public Adminstration. An active participant in the Adminstrative duties, I also served as Asst. Warden for the Men's Hostel of the Kakinada Campus",
        publications:
          "Published 15 papers in National Journals and 3 papers in International Journals.",
        brief: [
          "Department: Political Science and Public Administration.",
          "Designation: Assistant Professor (Adhoc).",
          "No. of Papers Presented in Conferences: 18 National, 3 International.",
          "No. of Books Authored/Edited Book Chapters: 4 Books.",
          "No. of Memberships in Professional Bodies: 1.",
          "No. of Workshops/Conferences/Seminars Organized: 4.",
          "No. of Workshops/Conferences/Seminars Attended: 11.",
          "No. of Invited Talks/As Resource Person: 1.",
        ],
      },

    ],
  },
  {
    name: "Commerce & Management Studies",
    profile: {
      img: madhukumar,
      name: "Dr. L Madhu Kumar",
      designation: "Course Coordinator",
      phone: "9502228676",
      email: "head.english@aknu.edu.in",
      qualifications: "MBA, LLB, Ph.D",
    },
    about: `MBA Department in AKNU MSN Campus, Kakinada is one of the active departments in the Campus with intake of 60 students through ICET counselling. It is a two year course with specialization of Finance, Marketing and Human Resource

Department students were successfully placed in several public & private sectors every year. Students were selected in campus interviews conducted at University and are placed in MNC’s.

Every year we will take the student to industrial visits to get practical exposure and many guest lectures were organised in the department with industry experts and eminent professors.`,
    // vision: "",
    // mission: [],
    programsOffered: [
      {
        sno: 1,
        name: "M.Com	",
        syllabus: "https://www.aknu.edu.in/UCAC/Syllabus/MCom.pdf",
        intake: 33,
      },
      {
        sno: 2,
        name: "MBA",
        syllabus: "https://www.aknu.edu.in/UCAC/Syllabus/MBA.pdf",
        intake: 66,
      },
    ],
    faculty: [
      // {
      //   name: "Dr. M Sreerama Raju",
      //   designation: "Assistant Professor (Ad-hoc)",
      //   email: "msr.cms@aknu.edu.in",
      //   img: sreeramaraju,
      //   profile: "Profile",
      //   qualifications: [
      //     { label: "Ph.D.", value: "Pursuing" },
      //     { label: "M.B.A.", value: "Qualified" },
      //     { label: "B.Tech", value: "Qualified" },
      //     { label: "Intermediate", value: "Qualified" },
      //     { label: "SSC", value: "Qualified" },
      //     { label: "UGC NET", value: "Qualified" },
      //     {
      //       label: "PGDHRM",
      //       value: "Qualified",
      //     },
      //   ],
      //   experience:
      //     "Working as Assistant Professor at Adikavi Nannaya University, Rajahmundry from 1st August 2017 to present. Previously worked as Assistant Professor at Kakinada Institute of Technological Sciences from October 2011 to August 2014.",
      //   publications:
      //     "Ph.D. research on 'Assessment of Service Quality in Higher Education – A Study of Select Universities in Andhra Pradesh'. Worked as Research Associate for the Competitiveness Opinion Survey for Andhra Pradesh in collaboration with CII and WEF in 2016 and 2017.",
      //   brief: [
      //     "Department: Management Studies.",
      //     "Designation: Assistant Professor (Adhoc).",
      //     "Phone: +91-9908795983.",
      //     "Email: msreeramaraju@gmail.com.",
      //     "No. of Papers Presented in Conferences: Data not available.",
      //     "No. of Research/Consultancy Projects: Involved in Andhra Pradesh Competitiveness Opinion Survey with CII and WEF.",
      //     "No. of PhDs Guided: Nil.",
      //     "No. of Collaborations: Nil.",
      //     "No. of Books Authored/Edited Book Chapters: Nil.",
      //     "No. of Patents: Nil.",
      //     "No. of Awards: Nil.",
      //     "No. of Memberships in Professional Bodies: Nil.",
      //     "No. of Workshops/Conferences/Seminars Organized: Data not available.",
      //     "No. of Workshops/Conferences/Seminars Attended: Data not available.",
      //     "No. of Invited Talks/As Resource Person: Data not available.",
      //   ],
      // },
      // {
      //   name: "Ms. K Anilambica",
      //   designation: "Assistant Professor (Ad-hoc)",
      //   email: "ambika.cms@aknu.edu.in",
      //   img: anilambica,
      //   profile: "Profile",
      //   name: "Ms. K Anilambica",
      //   qualifications: [
      //     {
      //       label: "Ph.D.",
      //       value: "Enrolled in 2016 at ANU, pursuing in Ergonomics",
      //     },
      //     {
      //       label: "M.Com",
      //       value:
      //         "GITAM Institute of Technology and Management (2014) - 6.83 CGPA (B+)",
      //     },
      //     { label: "M.A. (English)", value: "ANU, Guntur (2013-2015) - 67%" },
      //     {
      //       label: "M.B.A.",
      //       value: "St. Pious College, OU, Hyderabad (2010-2012) - 67%",
      //     },
      //     {
      //       label: "B.Tech (ECE)",
      //       value:
      //         "Shri Vishnu College Of Engineering For Women, Bhimavaram (2003-2007) - 55%",
      //     },
      //     { label: "UGC NET", value: "Qualified - June 2012" },
      //   ],
      //   experience:
      //     "Working as Assistant Professor at Adikavi Nannaya University, MSN Campus, Kakinada since 1st August 2017. Previously worked as Assistant Professor at Kakaraparti Bhavanarayana College (Autonomous), Vijayawada from 27th July 2013 to 30th July 2017.",
      //   publications:
      //     "Published 7 papers in National and International Journals/Conferences with ISBN/ISSN numbers. Paper presentations include 6 National Seminars and 5 International Conferences.",
      //   brief: [
      //     "Department: Management Studies.",
      //     "Designation: Assistant Professor (Adhoc).",
      //     "Phone: 9177886834.",
      //     "Email: hranilambica@gmail.com.",
      //     "No. of Papers Published: 07.",
      //     "No. of Papers Presented: 11 (6 National, 5 International).",
      //     "No. of Research/Consultancy Projects: Principal Investigator for Minor Research Project (MRP).",
      //     "No. of PhDs Guided: Nil.",
      //     "No. of Collaborations: Nil.",
      //     "No. of Books Authored/Edited: Nil.",
      //     "No. of Patents: Nil.",
      //     "No. of Awards: 3",
      //     "No. of Memberships in Professional Bodies: Nil.",
      //     "No. of Workshops/Conferences/Seminars Organized: Data not provided.",
      //     "No. of Workshops/Conferences/Seminars Attended: 2 FDPs, 2 Workshops, 2 Conferences.",
      //     "No. of Invited Talks/As Resource Person: 4 Resource Person Talks, 1 Interview Panel, 1 Guest Invitee.",
      //   ],
      // },
      {
        name: "Dr. D Ajay Rathan",
        designation: "Assistant Professor (Ad-hoc)",
        email: "dar.cms@aknu.edu.in",
        img: ajayrathan,
        profile: "Profile",
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "MBA", value: "Qualified" },
          { label: "LLB", value: "Qualified" },
        ],

        experience:
          "Assistant Professor in the Department of Commerce and Management Studies at AKNU MSN Campus, Kakinada with 14 years of teaching experience, 6 years of R&D experience, and 7 years of industrial experience, totaling 27 years. Held multiple administrative roles including MBA Course Coordinator (2017-2019), Training and Placement Cell Coordinator (2020-2022), and DCMS Course Coordinator (Feb 2022 - April 2025).",

        publications:
          "Published 3 national and 2 international journal papers. Presented 7 papers at national and 6 at international conferences. Authored 1 book. Participated in 16 workshops, conferences, and seminars. Organized 7 workshops, conferences, or seminars. Delivered 1 invited talk as a resource person.",

        brief: [
          "Assistant Professor in the Department of Commerce and Management Studies at AKNU MSN Campus, Kakinada.",
          "27 years of combined teaching, research, and industrial experience.",
          "Academic credentials include MBA, LLB, and Ph.D.",
          "Published 5 research papers and presented at 13 conferences. Authored 1 book and delivered 1 invited talk.",
          "Served in key administrative roles including MBA Course Coordinator, Training and Placement Cell Coordinator, and DCMS Course Coordinator.",
        ],
      },
      {
        name: "Dr. L Madhu Kumar",
        designation: "Assistant Professor (Ad-hoc)",
        email: "lmk.cms@aknu.edu.in",
        img: madhukumar,
        profile: "Profile",
        qualifications: [
          {
            label: "Ph.D.",
            value: "Qualified",
          },
          {
            label: "M.B.A.",
            value: "Qualified",
          },
          {
            label: "M.Com",
            value: "Qualified",
          },
          {
            label: "B.Com",
            value: "Qualified",
          },
        ],

        experience:
          "Working as Assistant Professor in the Department of Management Studies at Adikavi Nannaya University, MSN Campus, Kakinada since 2017. Has one year of teaching experience at the PG level (2017-2018), handling MBA courses like Management Accounting, Marketing, Consumer Behavior, and Customer Relationship Management.",

        publications:
          "Published several papers in National and International Journals/Conferences. Presented in 6 National Seminars and 8 International Conferences. Contributed to 3 books/book chapters. Active participation in workshops, seminars, and research training programs.",

        brief: [
          "Dr. Lankela Madhu Kumar is an Assistant Professor in the Department of Management Studies at Adikavi Nannaya University, MSN Campus, Kakinada.",
          "He specializes in Accounting, Finance, and Marketing, with a keen interest in Management Accounting and Consumer Behavior.",
          "Dr. Madhu Kumar has published multiple research papers and presented his work at both national and international conferences.",
          "He has also contributed to books and actively participates in workshops and seminars related to research methodology and social sciences.",
          "He is a life member of the Indian Commerce Association and has qualified for UGC NET in June 2012.",
        ],
      },
      {
        name: "Mr. K Manikanteswara Reddy",
        designation: "Assistant Professor (Ad-hoc)",
        email: "kmr.cms@aknu.edu.in",
        img: manikanteswarareddy,
        profile: "Profile",
        qualifications: [
          { label: "Ph.D.", value: "Pursuing" },
          { label: "MPA", value: "Qualified" },
          { label: "M.Com", value: "Qualified" },
          // {
          //   label: "PGDIBO",
          //   value: "Post Graduate Diploma in International Business Operations",
          // },
          { label: "MBA", value: "Qualified" },
          { label: "B.Tech", value: "Qualified" },
        ],

        experience:
          "Assistant Professor (Adhoc) in the Department of Commerce and Management at AKNU MSN Campus, Kakinada with 8 years of teaching experience. Served as AISHE Nodal Officer since January 2022 and TPO Coordinator since March 2025.",

        publications:
          "Published 6 international journal papers and presented 15 papers in conferences (10 national and 5 international). Attended 35 workshops, conferences, and seminars. Holds 1 patent and has delivered 1 invited talk.",

        brief: [
          "Assistant Professor (Adhoc) in the Department of Commerce and Management at AKNU MSN Campus, Kakinada.",
          "8 years of teaching experience and currently pursuing a Ph.D.",
          "Academic portfolio includes multiple postgraduate degrees, including MBA, M.Com, and MPA, along with UGC-NET and AP-SET qualifications.",
          "Published 6 international research papers and actively participated in 35 academic workshops and conferences.",
          "Holder of a patent and contributor of invited lectures in the field. Also serves as the AISHE Nodal Officer and TPO Coordinator for the campus.",
        ],
      },
      {
        name: "Mr. Y Manoj Deva",
        designation: "Assistant Professor (Ad-hoc)",
        email: "ymd.cms@aknu.edu.in",
        img: manojdeva,
        profile: "Profile",
        qualifications: [
          { label: "PhD", value: "Pursuing" },
          { label: "MBA", value: "Master of Business Administration" },
          // { label: "APSET", value: "Qualified" },
        ],

        experience:
          "Assistant Professor (Ad-hoc) in the Department of Commerce and Management Studies (DCMS) at AKNU MSN Campus, Kakinada with 10 years of teaching experience and 5 years of administrative experience.",

        publications:
          "Published 5 national and 3 international journal papers. Presented 2 papers at national and 1 at international conferences. Completed 1 research/consultancy project. Holds 2 patents and has 1 recently applied patent. Participated in 13 workshops, conferences, and seminars. Organized 6 workshops, conferences, or seminars. Delivered 2 invited talks as a resource person.",

        brief: [
          "Assistant Professor (Ad-hoc) in the Department of Commerce and Management Studies (DCMS) at AKNU MSN Campus, Kakinada.",
          "10 years of teaching experience and 5 years of administrative service.",
          "Academic credentials include MBA, APSET qualification, and pursuing Ph.D.",
          "Published 8 research papers and presented at 3 conferences. Holds 2 patents and has recently applied for 1 more.",
          "Organized 6 academic events and delivered 2 invited talks.",
        ],
      },
      {
        name: "Dr. E Apparao",
        designation: "Assistant Professor (Ad-hoc)",
        email: "apparao.cms@aknu.edu.in",
        img: apparrao,
        profile: "Profile",
        qualifications: [
          { label: "PhD", value: "Qualified" },
          { label: "M.Com", value: "Qualified" },
          { label: "MBA", value: "Qualified" },
          // {
          //   label: "PGDCA",
          //   value: "Post Graduate Diploma in Computer Applications",
          // },
          // { label: "UGC-NET", value: "Qualified" },
        ],

        experience:
          "Assistant Professor (Ad-hoc) in the Department of Commerce and Management Studies at AKNU MSN Campus, Kakinada with 21 years of teaching experience and 15 years of administrative experience.",

        publications:
          "Published 7 national and 9 international journal papers. Presented 24 papers at national and 5 at international conferences. Participated in 25 workshops, conferences, and seminars. Organized 15 workshops, conferences, or seminars. Delivered 10 invited talks as a resource person.",

        brief: [
          "Assistant Professor (Ad-hoc) in the Department of Commerce and Management Studies at AKNU MSN Campus, Kakinada.",
          "21 years of teaching experience and 15 years of administrative service.",
          "Academic credentials include M.Com, MBA, PGDCA, UGC-NET qualification, and Ph.D.",
          "Published 16 research papers and presented at 29 conferences.",
          "Organized 15 academic events and delivered 10 invited talks.",
          "Worked in Republic of Maldives as part of international collaboration.",
        ],
      },
      {
        name: "Dr. M Sridevi",
        designation: "Assistant Professor (Ad-hoc)",
        email: "sridevi.cms@aknu.edu.in",
        img: sridevi,
        profile: "Profile",
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "MBA", value: "Qualified" },
          { label: "M.Com", value: "Qualified" },
          // { label: "UGC NET", value: "Qualified" },
          // { label: "APSET", value: "Qualified" },
        ],

        experience:
          "Assistant Professor (Adhoc) in the Department of Commerce and Management Studies at AKNU MSN Campus, Kakinada with 14 years of teaching experience. Served as NSS Program Officer for 2 years.",

        publications:
          "Published 16 national and 6 international journal papers. Presented 10 papers at national and 5 at international conferences. Authored 7 textbooks, edited 4 books, and contributed 5 book chapters. Holds 1 patent and received 5 awards. Participated in 13 workshops, 5 conferences, and 5 seminars. Delivered 16 invited talks and served as a resource person in various programs. Organized 2 workshops and 5 seminars.",

        brief: [
          "Assistant Professor (Adhoc) in the Department of Commerce and Management Studies at AKNU MSN Campus, Kakinada.",
          "14 years of teaching experience and extensive involvement in academic and research activities.",
          "Qualified UGC NET and APSET in Management, with academic credentials including MBA, M.Com, and a Ph.D.",
          "Published 22 research papers, authored 7 textbooks, and holds 1 patent. Delivered 16 invited talks and actively participated in national and international conferences.",
          "Former NSS Program Officer with 2 years of administrative experience and organizer of academic seminars and workshops.",
        ],
      },



      {
        name: "Dr. P. Uma Rajitha",
        designation: "Assistant Professor (Ad-hoc)",
        email: "umarajitha@gmail.com",
        img: umarajitha,
        profile: "Profile",
        qualifications: [
          { label: "PhD", value: "Qualified" },
          { label: "MBA", value: "Qualified" },
          { label: "M.Com", value: "Qualified" },
          // { label: "AP-SET", value: "Qualified" },
        ],

        experience:
          "Assistant Professor (Ad-hoc) in the Department of Commerce and Management Studies at AKNU MSN PG Campus, Kakinada with 13 years of teaching experience outside and 3 years 4 months within AKNU.",

        publications:
          "Published 6 national and 9 international journal papers. Presented 4 papers at national and 15 at international conferences. Participated in 8 workshops, conferences, and seminars.",

        brief: [
          "Assistant Professor (Ad-hoc) in the Department of Commerce and Management Studies at AKNU MSN PG Campus, Kakinada.",
          "Over 16 years of total teaching experience, including 13 years outside and 3 years 4 months at AKNU.",
          "Academic credentials include MBA, M.Com, AP-SET qualification, and Ph.D.",
          "Published 15 research papers and presented at 19 conferences.",
          "Participated in 8 academic events.",
        ],
      },
    ],
  },
  {
    name: "Computer Science",
    profile: {
      img: nadeem, // Replace with actual img if available
      name: "Mr. MD. Rafiuddin Nadeem",
      designation: "Course Co-ordinator",
      phone: "",
      email: "rafiuddin.cs@aknu.edu.in",
      qualifications: "MCA, MBA",
    },
    about: `As you are aware of the various changes that have taken place in the Computer Science, the computer has become a basic need in all the fields. It has emphasized the need for a Masters Degree in Computer Applications for young graduates. To cope with the changing needs in education, Adikavi Nannaya University, Rajamahendravaram developed a curriculum that enables the students to have a practical exposure.`,
    // vision:
    //   "Since 2005, MCA course has produced many talented students who appeared in on-campus and off-campus recruitments and are placed in various MNC’S like Wipro, Capegemini, TCS, CTS etc.",
    // mission: [
    //   "Marching towards academic excellence.",
    //   "To shape the students useful to the society and the nation.",
    //   "To impact value based education besides bookish knowledge.",
    //   "To prepare students to take various competitive examinations.",
    //   "To mould the students face the future challenges.",
    //   "To enable the students to analyise and evaluate various facets of current political issues.",
    // ],
    programsOffered: [
      {
        sno: 1,
        name: "MCA",
        syllabus: "https://www.aknu.edu.in/UCE/Syllabus/MCA.pdf",
        intake: 66,
      },
      {
        sno: 2,
        name: "Ph.D in Computer Science and Engineering",
        syllabus: "--",
        intake: "--",
      },
    ],
    faculty: [
      {
        name: "MD. Rafiuddin Nadeem",
        designation: "Assistant Professor (Contract)",
        email: "rafiuddin.cs@aknu.edu.in",
        img: nadeem, // Replace with actual image if available
        profileLink: "Profile",
        qualifications: [
          { label: "MCA", value: "Qualified" },
          { label: "MBA", value: "Qualified" },
          // {
          //   label: "APSET",
          //   value: "Qualified in Computer Science & Applications",
          // },
        ],

        experience:
          "Assistant Professor (Ad-hoc) in the Department of Computer Science at AKNU MSN Campus, Kakinada with 19 years and 6 months of teaching experience and 5 years of administrative experience.",

        publications:
          "Published 1 national and 2 international journal papers. Presented 0 papers at national and international conferences. Participated in 6 workshops, 0 conferences, and 10 seminars.",

        brief: [
          "Assistant Professor (Ad-hoc) in the Department of Computer Science at AKNU MSN Campus, Kakinada.",
          "19 years and 6 months of teaching experience and 5 years of administrative service.",
          "Academic credentials include MCA, MBA, and APSET qualification in Computer Science & Applications.",
          "Published 3 research papers. Participated in 16 academic events including workshops and seminars.",
        ],
      },
      // {
      //   name: "Mr. B Venkaiahppalaswamy",
      //   designation: "Assistant Professor (Ad-hoc) & Course Coordinator",
      //   email: "bvs.cs@aknu.edu.in",
      //   img: venkaiahppalaswamy, // Replace with actual image if available
      //   profileLink: "Profile",
      //   qualifications: [
      //     {
      //       label: "M.Tech (CSE)",
      //       value: "Master of Technology in Computer Science and Engineering",
      //     },
      //     { label: "MCA", value: "Master of Computer Applications" },
      //     {
      //       label: "M.Sc (Mathematics)",
      //       value: "Master of Science in Mathematics",
      //     },
      //     {
      //       label: "M.Sc (Psychology)",
      //       value: "Master of Science in Psychology",
      //     },
      //     {
      //       label: "PhD (Pursuing)",
      //       value:
      //         "Doctor of Philosophy in Computer Science and Systems Engineering (Part-Time) from Andhra University since 2015",
      //     },
      //   ],

      //   experience:
      //     "Assistant Professor in the Department of Computer Science at Adikavi Nannaya University MSN Campus, Kakinada with approximately 11 years of teaching experience (UG: 4 years, PG: 1 year, plus experience from 2013 to 2025) and around 8 years of administrative experience.",

      //   publications: "Not specified.",

      //   brief: [
      //     "Assistant Professor in the Department of Computer Science at Adikavi Nannaya University MSN Campus, Kakinada since August 2017.",
      //     "Approximately 11 years of total teaching experience and about 8 years of administrative service as Placement Convener.",
      //     "Academic credentials include M.Tech (CSE), MCA, M.Sc in Mathematics, M.Sc in Psychology, and pursuing PhD in Computer Science.",
      //     "Guided 16 UG and 3 PG students. Participated in administrative committees like the Beautification Committee and exam coordination roles.",
      //     "Worked as an Assistant Professor at Avanthi Institute of Engineering & Technology and Avanti St. Theresa Institute of Engineering & Technology before joining AKNU.",
      //   ],
      //   // Replace with actual profile link if available
      // },
      // {
      //   name: "Mr. KNSS Vara Prasad",
      //   designation: "Assistant Professor (Ad-hoc)",
      //   email: "prasad.cs@aknu.edu.in",
      //   img: varaprasad, // Replace with actual image if available
      //   profileLink: "Profile",
      //   qualifications: [
      //     {
      //       label: "B.Tech",
      //       value: "Bachelor of Technology in Computer Science & Engineering",
      //     },
      //     {
      //       label: "M.Tech",
      //       value: "Master of Technology in Computer Science & Engineering",
      //     },
      //     {
      //       label: "PhD (Pursuing)",
      //       value:
      //         "Doctor of Philosophy (PhD) in Computer Science & Engineering",
      //     },
      //     {
      //       label: "UGC NET (CS)",
      //       value: "Qualified in UGC NET for Computer Science",
      //     },
      //     {
      //       label: "APSET (CS)",
      //       value: "Qualified in APSET for Computer Science",
      //     },
      //   ],

      //   experience:
      //     "Assistant Professor in the Department of Computer Science & Engineering at AKNU MSN Campus, Kakinada with 7 years and 8 months of teaching experience and over 1 year of administrative experience as Course Coordinator since January 2023.",

      //   publications:
      //     "Published 8 international journal papers and 1 international conference paper. Participated in 14 workshops/conferences/seminars and organized 1 academic event. Authored 1 book.",

      //   brief: [
      //     "Assistant Professor in the Department of Computer Science & Engineering at AKNU MSN Campus, Kakinada.",
      //     "7 years and 8 months of teaching experience and over 1 year of administrative experience as Course Coordinator.",
      //     "Qualified in UGC NET and APSET for Computer Science. Pursuing PhD in Computer Science & Engineering.",
      //     "Published 9 research papers (8 international journals, 1 international conference).",
      //     "Authored 1 book and actively participated in 14 academic events including workshops, conferences, and seminars.",
      //   ],
      //   // Replace with actual profile link if available
      // },
      // {
      //   name: "T. TRITVA JYOTHI KIRAN",
      //   designation: "Assistant Professor (Ad-hoc)",
      //   email: "tritvajkiran@gmail.com",
      //   img: jyothikiran, // Replace with actual image if available
      //   profileLink: "#",
      //   qualifications: [
      //     {
      //       label: "B.Tech",
      //       value: "Bachelor of Technology in Computer Science",
      //     },
      //     {
      //       label: "M.Tech",
      //       value: "Master of Technology in Computer Science",
      //     },
      //     { label: "PhD", value: "Doctor of Philosophy in Computer Science" },
      //   ],

      //   experience:
      //     "Assistant Professor (Ad-hoc) in the Department of Computer Science at MSN PG Center, Kakinada with 12 years of teaching experience and 2 years of administrative experience.",

      //   publications:
      //     "Published 16 international journal papers and presented 5 papers at international conferences. Completed 21 research/consultancy projects. Authored 2 books. Participated in 22 workshops, conferences, or seminars and organized 4 academic events. Delivered 3 invited talks. Received 4 awards and holds 8 memberships in professional bodies.",

      //   brief: [
      //     "Assistant Professor (Ad-hoc) in the Department of Computer Science at MSN PG Center, Kakinada.",
      //     "12 years of teaching experience and 2 years of administrative service.",
      //     "Academic credentials include B.Tech, M.Tech, and PhD in Computer Science.",
      //     "Published 16 international journal papers, presented 5 papers at international conferences, and completed 21 research/consultancy projects.",
      //     "Authored 2 books, participated in 22 academic events, organized 4 workshops/conferences/seminars, delivered 3 invited talks, and holds 8 professional memberships.",
      //     "Received 4 awards for contributions to academics and research.",
      //   ],
      //   // Replace with actual profile link if available
      // },
    ],
  },
  {
    name: "Economics",
    profile: {
      img: vijayasri,
      name: "Dr. G V Vijayasri",
      designation: "Course Co-ordinator",
      phone: "8500369221",
      email: "gvs.eco@aknu.edu.in",
      qualifications: "Ph.D., MBA, M.A.",
    },
    about: `The Department of Economics, established in the academic year 2005–2006, has emerged as a centre of academic excellence with qualified and dedicated faculty specializing in areas such as International Economics, Econometrics, Public Economics, Labour Economics, Environmental Economics, and Poverty Studies. The Department admits 33 students and is equipped with classrooms, staff rooms, and digital teaching facilities that enrich the learning experience.

Seventeen batches of students have successfully completed the programme, with several students receiving University Gold Medals for academic merit. The Department encourages students to prepare for national and state-level competitive examinations and pursue higher education and research. Many alumni have secured positions in government and private sectors. The Department also regularly organizes National Seminars and Workshops and promotes research in both theoretical and empirical aspects of Economics.`,
    // vision: "",
    // mission: [
    //   "Marching towards academic excellence.",
    //   "To shape the students useful to the society and the nation.",
    //   "To impact value based education besides bookish knowledge.",
    //   "To prepare students to take various competitive examinations.",
    //   "To mould the students face the future challenges.",
    //   "To enable the students to analyise and evaluate various facets of current political issues.",
    // ],
    programsOffered: [
      {
        sno: 1,
        name: "M.A Economics",
        syllabus: "https://www.aknu.edu.in/UCAC/Syllabus/M.A.%20Economics.pdf",
        intake: 33,
      },
    ],
    faculty: [
      {
        name: "Dr. G V Vijayasri",
        designation: "Assistant Professor(Ad-hoc) & Course Co-ordinator",
        email: "gvs.eco@aknu.edu.in",
        img: vijayasri, // Replace with actual image import or path
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Qualified" },
          { label: "MBA", value: "Qualified" },
          { label: "M.A.", value: "Qualified" },
          // { label: "A.P.SET", value: "Qualified" },
        ],

        experience:
          "Serving as Assistant Professor (Ad-hoc) in the Department of Economics at Adikavi Nannaya University, M.S.N. Campus, Kakinada since June 2018, after working as Guest Faculty from 2016 to 2018. Has administrative experience as Women’s Hostel Warden and Course Coordinator. Teaching and research expertise includes Quantitative Methods, International Trade, International Finance, Micro Economics, and Macro Economics.",

        brief: [
          "Dr. G. V. Vijayasri is an accomplished academic and researcher in Economics with significant contributions in Information Technology, International Trade, Electronics Industry, and Economic Development studies.",
          "Received the Sir R. Venkata Ratnam Research Medal for the best Ph.D. thesis in Economics.",
          "Authored numerous international and national research publications, books, seminar papers, and workshop presentations.",
          "Actively engaged in academic training programmes, SWAYAM certification courses, research methodology, and student project guidance.",
        ],
        // Replace with actual profile link if available
      },
      {
        name: "Dr. K Harika",
        designation: "Assistant Professor(Ad-hoc)",
        email: "harika.eco@aknu.edu.in",
        img: harikaa, // Replace with actual image import or path
        profileLink: "#",
        qualifications: [
          // { label: "PDF", value: "Qualified" },
          { label: "Ph.D.", value: "Qualified" },
          { label: "M.A.", value: "Qualified" },
        ],

        experience:
          "Assistant Professor (Ad-hoc) in the Department of Economics at AKNU MSN Campus, Kakinada with 7 years and 10 months of teaching experience. Administrative experience includes 4 years and 11 months as Warden of the Women’s Hostel and currently serving as Course Coordinator since January 2023.",

        publications:
          "Published 20 research papers (12 International Journals and 7 National Journals). Presented 10 papers at national conferences. Authored 4 books and 7 Editorial books. Participated in 24 workshops, conferences, and seminars.",

        brief: [
          "Assistant Professor (Ad-hoc) in the Department of Economics at AKNU MSN Campus, Kakinada.",
          "Possesses 7 years and 10 months of teaching experience.",
          "Academic credentials include M.A., Ph.D., and Post-Doctoral Fellowship (ICSSR) in Economics.",
          "Published 20 research papers and presented 10 conference papers.",
          "Authored 4 books and 7 Editorial books and participated in 24 workshops, conferences, and seminars.",
          "Served as Warden of the Women’s Hostel for 4 years and 11 months and currently working as Course Coordinator since January 2023.",
        ],
        // Replace with actual profile link if available
      },
      {
        name: "Mr. V Srinivasa Rao",
        designation: "Assistant Professor(Ad-hoc)",
        email: "vsr.eco@aknu.edu.in",
        img: srinivasarao, // Replace with actual image import or path
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Pursuing" },
          { label: "M.Phil.", value: "Pursuing" },
          { label: "M.A.", value: "Qualified" },
          { label: "B.Ed.", value: "Qualified" },
          // { label: "A.P.SET", value: "Qualified" },
        ],

        experience:
          "Possesses 15 years of teaching experience and 3 years of research and development experience. Serving as Assistant Professor (Ad-hoc) in the Department of Economics at Adikavi Nannaya University MSN Campus, Kakinada since 26 July 2018.",

        brief: [
          "Mr. V. Srinivasa Rao is an academic in Economics with teaching expertise in Micro Economics, Macro Economics, Industrial Economics, Economics of Growth and Development, Indian Economy, and A.P. Economy.",
          "Guided 25 PG projects and contributed to academic research through 5 national journal publications and 2 book chapters.",
        ],
        // Replace with actual profile link if available
      },
    ],
  },
  {
    name: "Mathematics",
    profile: {
      img: prasanthisri,
      name: "Prof. S Prasanthi Sri",
      designation: "Principal & Course Coordinator",
      phone: "",
      email: "sps.eng@aknu.edu.in",
      qualifications: "M.A English",
    },

    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Mathematics",
        syllabus: "",
        intake: "-",
      },
    ],

    about: `Adikavi Nannaya University introduced the M.Sc. Mathematics course at the MSN Campus, Kakinada, during the academic year 2019–2020. The programme was established to promote higher education and advanced research opportunities in Mathematics for students in the region.

  The sanctioned intake for the programme is 33 seats, including 30 Regular seats and 03 EWS seats. The course provides strong theoretical and applied mathematical knowledge, preparing students for careers in teaching, research, competitive examinations, and industry-oriented fields.`,

    // vision: `The vision of the M.Sc. Mathematics programme is to impart advanced mathematical knowledge and analytical skills to students, enabling them to excel in teaching, research, and industry. The course aims to develop logical thinking, problem-solving abilities, and scientific temper while encouraging innovation and research in pure and applied mathematics.`,

    // mission: [
    //   "To provide quality education in pure and applied mathematics through a comprehensive curriculum.",
    //   "To develop analytical, logical, and computational skills among students.",
    //   "To promote research aptitude, innovation, and scientific inquiry in mathematics.",
    //   "To prepare students for teaching, research, industry, and competitive examinations.",
    //   "To encourage ethical values, lifelong learning, and social responsibility.",
    //   "To create an academic environment that fosters critical thinking and interdisciplinary learning.",
    // ],

    // faculty: [
    //   {
    //     name: "Prof. S Prasanthi Sri",
    //     designation: "Professor",
    //     email: "sps.eng@aknu.edu.in",
    //     img: prasanthisri,
    //     profile: "Profile",

    //     qualifications: [
    //       { label: "M.A.", value: "English" },
    //     ],

    //     experience:
    //       "Serving as Principal and Course Coordinator of the M.Sc. Mathematics programme at Adikavi Nannaya University, MSN Campus, Kakinada, from 01-03-2025.",

    //     publications:
    //       "Responsible for academic administration, curriculum coordination, and overall development of the M.Sc. Mathematics programme.",

    //     brief: [
    //       "Department: Mathematics.",
    //       "Designation: Principal & Course Coordinator.",
    //       "Email: sps.eng@aknu.edu.in.",
    //       "Appointed as Course Coordinator from 01-03-2025.",
    //       "Responsible for academic planning and curriculum coordination.",
    //       "Ensures quality education and effective administration of the programme.",
    //     ],
    //   },
    // ],
  },
];
export {
  departments,
  subDepartsWithFullData,
  tadigadapaCompusDepartments,
  kakinadaCompusDepartments,
  adminitrativeRoles,
  executiveCoucil,
  allVCData,
  successiveRegistrars,
};
