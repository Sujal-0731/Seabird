/* CONTENT: all career text from the counselling PPT. Edit here.
   K(name, subtitle, tag, duration, [feeLabel, fee] or 0, "work1|work2", "challenge1|challenge2", imageKey, note) */
const DG="Academic degree";
const K=(name,sub,tag,dur,fee,work,chal,img,note)=>({name,sub,tag,dur,fee,work:work.split("|"),chal:chal?chal.split("|"):[],img,note});
const D={
bio:{t:"+2 Biology",c:"#A8E6CF",n:[
K("MBBS","Medicine & Surgery",DG,"8+ years incl. MD",["Private fees","NPR 41–46 Lakhs"],"Diagnosis: Identify illnesses and prescribe treatments.|Surgery: Perform life-saving hospital procedures.|Emergency Care: Manage critical trauma patients.","High Cost: NPR 41–46 Lakhs private fees.|Fierce Competition: Tough MEC entrance exam.|Long Timeline: 8+ years including MD specialization.|24-hour duty.",1),
K("BSc Nursing","Patient Care",DG,"4 years",0,"Bedside Care: Monitor vitals and administer medicine.|ICU & OT Support: Assist surgeons during operations.|Global Demand: High opportunities in Australia and UK.","Irregular Shifts: Demanding night and weekend duties.|Physical Strain: Long hours standing in wards.|Local Pay: Modest starting salary inside Nepal.",3),
K("BDS","Bachelor of Dental Surgery",DG,"5 years",["Tuition","Around NPR 21 Lakhs total"],"Oral Surgery: Treat teeth and jaw disorders.|Cosmetic Care: Braces, implants, and smile design.|Own Clinic: High independence as private practitioner.","Setup Capital: Dental equipment costs are high.|Urban Saturation: Tough competition in major cities.|Tuition Fees: Around NPR 21 Lakhs total.",4),
K("BPT","Physiotherapy & Rehab",DG,"4.5 years",0,"Mobility Recovery: Restore movement after severe injuries.|Sports Rehab: Treat athletes and chronic pain.|Drug-Free Healing: Use exercise and manual therapy.","Physical Effort: Hands-on therapy requires bodily stamina.|Slow Recovery: Requires patience with long-term patients.|Public Awareness: Growing but still emerging in Nepal.",5),
K("BMLT","Lab Technician · Allied Health",DG,"",0,"Analyze blood and tissue samples in pathology labs.","Comparatively Lower Salary|Limited Career Growth|Accuracy Pressure|Infection Exposure",7),
K("BSc MIT","Radiologist / Imaging · Allied Health",DG,"",0,"Operate X-ray, CT scan, and MRI diagnostic machines.","Radiation Exposure|Technical Complexity|Limited Job Opportunities"),
K("B.Pharm","Pharmacist · Allied Health",DG,"",0,"Dispense medicines, manage pharmacies, and research drugs.","Regulatory Responsibility|Market Competition|Continuous Learning"),
K("Perfusion Technology","Allied Health",DG,"",0,"Operates the heart-lung machine during cardiac surgery.","High Responsibility|Limited Job Market|Emergency Pressure"),
K("Optometry","Allied Health",DG,"",0,"Eye hospitals and eye-care centers, optical shops and vision centers.","Limited Awareness|Equipment Investment|Specialization Requirements"),
K("Speech Therapy","Allied Health",DG,"",0,"Hospitals and rehabilitation centres, speech and hearing clinics.","Slow Patient Recovery|Emotional Challenges|Limited Public Awareness")]},
phy:{t:"+2 Physical Science",c:"#2878FF",fn:"Flexible stream switch: science graduates can freely switch to Management after +2.",n:[
K("Civil Engineering","Roads, bridges & hydropower",DG,"4–5 years",0,"Build roads, bridges, and hydropower.","Remote Site Conditions|Project Deadline Pressure|Safety Responsibility"),
K("Architecture","B.Arch",DG,"5 years",0,"Design aesthetic buildings and urban spaces.","5-year course with intense studio deadlines."),
K("Mechanical Engineering","Mechanical & core tech",DG,"4–5 years",0,"Streams: Automobile, Aeronautical, Electrical, Electronics.","Limited heavy industry jobs inside Nepal."),
K("Computer Engineering","Software, AI & hardware",DG,"4–5 years",0,"Develop software, AI, and hardware systems.","Rapidly changing technology requires constant learning."),
K("Electrical Engineering","Power & wiring",DG,"4–5 years",0,"Works with power plants, transformers, motors and electrical wiring.","Risk of electric shock and workplace accidents."),
K("Aeronautical Engineering","Aircraft & engines",DG,"4–5 years",0,"Designs, develops and tests aircraft and aircraft engines.","Expensive research, testing and development."),
K("BSc CSIT & BIT","Science alternatives",DG,"4 years",0,"Software engineering, cybersecurity, and global remote IT careers.","Competitive Job Market|Continuous Learning|Practical Skill Requirements",8),
K("Pure Science","General BSc · Physics, Chem, Bio, Math",DG,"",0,"Ideal for scientific research, teaching, and foreign scholarships.","Limited Direct Employment|Research Funding Limitations|Further Study Requirements")]},
mgt:{t:"+2 Mngmnt",c:"#FF8A45",n:[
K("CA & CIMA","Chartered Accountancy","Professional certification","4.5 years minimum",0,"Statutory Auditing: Verify corporate financial accuracy.|Taxation & Law: Advise companies on tax compliance.|CFO Leadership: Lead corporate financial strategy.","Low Pass Rates: Requires extreme self-study discipline.|Parallel Degree: Must study BBS alongside for bachelor degree.|Articleship: 3 years of rigorous audit firm training.",0,"Important note: CA is a professional certification, not a university academic degree."),
K("BBA & BBS","Business & Entrepreneurship",DG,"4 years",0,"Corporate Management: Lead marketing, HR, and operations.|Entrepreneurship: Launch and scale your own startup.|BBA vs BBS: BBA is practical; BBS is affordable.","High Graduate Supply: Requires MBA to stand out.|Soft Skills Needed: Success depends on communication skills.",12),
K("Banking","Sector & executive earnings","Career sector","",["Top CEO potential","2 Crore+ annual executive income in Nepal’s commercial banking sector"],"Core Banking Work: Credit analysis, corporate loans, treasury, and digital banking.|Growth Ladder: Start as Trainee Assistant, rise to Branch Manager and CEO.","Strict deposit targets and tough NRB/Bank entrance exams."),
K("Hotel Management","BHM & Supervisor",DG,"4 years",0,"Luxury Operations: Manage 5-star resorts, cruise lines, and airlines.|Culinary & Events: Lead executive kitchens and hospitality teams.|Global Internships: Paid international placements in Dubai and Europe.","Holiday Shifts: Working during festivals and peak tourist seasons.|Entry-Level Grind: Starts with hands-on floor service roles.",13),
K("Tourism & Travel","TT & BTTM",DG,"4 years",0,"Tour Operations: Design Himalayan trekking and heritage packages.|Aviation & Ticketing: Manage airline operations and global GDS.|Eco-Tourism: Promote Nepal’s culture to international travelers.","Seasonal Income: High revenue only during peak tourist months.|External Risks: Sensitive to weather, economy, and global travel.|Language Fluency: Requires strong English and foreign languages."),
K("BIT & BCA","Business & banking tech",DG,"4 years",0,"Web & App Systems: Build e-commerce platforms and cloud business software.|FinTech & Banking IT: Manage core banking servers, payment gateways, and data.","Requires strong coding portfolio beyond university exams.",18),
K("Sports Management","BTS / BSM · Emerging business niche",DG,"",0,"League Operations: Organize national cricket and football tournaments.|Athlete Branding: Manage player contracts and sponsorships.|Club Administration: Run sports academies and fitness franchises.","Niche Market: Sports infrastructure in Nepal is still developing.|Networking Heavy: Requires strong industry connections for jobs.")]},
oth:{t:"Humanities, Social Sciences & Law",c:"#F5F3ED",n:(()=>{const c="Slow Early Income: Takes years to build reputation in law/media.|High Competition: Intense rivalry in Lok Sewa and top NGOs.";return[
K("Law","BALLB",DG,"",0,"Advocacy, corporate law, and judiciary service.","Long Qualification Path|Competitive Legal Practice|Professional Responsibility",21),
K("Journalism & BSW","Media, INGOs & social policy",DG,"",0,"Media reporting, INGOs, and social policy.","Job Instability|Deadline Pressure|Professional Risks",21),
K("BA & B.Ed","Civil service & teaching",DG,"",0,"Civil service (Lok Sewa) and academic teaching.","Limited Specialization|Competitive Recruitment|Further Education")]})()}};

/* Confusion: three issues and the wrong question / right question slide. */
const CONFUSION = {
  issues: [
    "Too many options",
    "Too many opinions and ",
    "Fear of making the wrong choice"
  ],
  wrong:   { label: "The wrong question",
             q: "Which field should I jump into?",
             vehicles: ["Science", "Management", "Humanities"] },
  right:   { label: "The right question",
             q: "What profession do we want to choose?" },
  tagline: "Choose the destination, not the vehicle."
};

/* Chapter 4 reel: [title, kicker, imageKey, "work|work", "challenge|challenge", darkPanel(1), extraTip] */
const R=[["Professional football","Athletics",23,"Club & National Play: A-Division leagues, NSL, and national team.|Beyond Playing: AFC licensed coaching, refereeing, and academies.","Short Playing Span: Peak athletic career lasts 10–12 years.|Injury Risk: Physical injuries require backup academic degrees."],
["Cricket","Nepal’s rising sport",24,"Franchise Leagues: NPL, PM Cup, and international T20 leagues.|Support Roles: Video analysts, umpires, and academy coaches.|Brand Value: High sponsorship appeal in Nepal right now.","Narrow Squad Spots: Only 15–20 national contracts available.|Costly Gear: Quality bats, kits, and turf training are expensive."],
["Volleyball","National sport of Nepal",25,"Departmental Teams: Secure permanent jobs in Nepal Army, Police, and APF clubs.|Tournaments & Coaching: Compete in national leagues and become school sports coaches.","Limited indoor courts and high joint-injury risk."],
["Swimming & martial arts","Individual & precision sports",26,"National medals, lifeguard roles, and self-defense academies.","",0,"Smart tip: National medals unlock sports scholarships at top universities worldwide."],
["Chess & table tennis","Individual & precision sports",28,"FIDE ratings, international tournaments, and private coaching.","",0,"Smart tip: National medals unlock sports scholarships at top universities worldwide."],
["Field hockey","Individual & precision sports",27,"Regional tournaments, departmental clubs, and fitness training.","",0,"Smart tip: National medals unlock sports scholarships at top universities worldwide."],
["Acting","Theatre, film & digital media",42,"Stage & Cinema: Perform in theatre plays, films, and web series.|Commercials & Voice: Brand advertisements and dubbing roles.|Digital Creation: Build independent audiences on YouTube.","Irregular Projects: Freelance income fluctuates between shoots.|Audition Rejections: Requires emotional resilience and craft training."],
["Singing & dancing","Music & choreography",29,"Music & Playback: Live concerts, playback singing, and studio production.|Choreography & Studios: Direct film dance sequences and run training academies.","Intense social media competition and copyright hurdles."],
["Public speaking","Essential life skill: the voice of leadership",31,"Career Opportunities: Event hosting (MC), motivational speaking, corporate training, and podcasting.|Interview Advantage: Clear articulation helps you win scholarships and top job interviews.|Overcoming Stage Fear: Join school debate clubs and MUNs early to build confidence.","",1],
["Presentation skills","Vital for every career",43,"Pitch Your Ideas: Doctors, engineers, and CEOs all present proposals daily.|Visual Storytelling: Turn complex data into clear, persuasive decisions.|Fast Promotion: Great presenters get noticed and promoted faster.","",1,"Success is nothing without presentation."]];

/* Chapter 5 gallery: [name, group, imageKey, aspect, gridColumnSpan] */
const G=[["Volleyball","Sports",35,"3/4",5],["Futsal","Sports",34,"4/3",4],["Basketball","Sports",36,"4/3",3],["Pickleball","Sports",33,"3/4",4],["Robotics","Creative & tech",38,"4/3",4],["Photography","Creative & tech",37,"3/4",3],["Accounting","Practical skills",39,"4/3",5],["Dance","By Actual Choreographer",41,"3/4",4]];

/* Grade XII results: [year B.S., Management %, Science %, Law %] */
const T=[["2078",95,96,100],["2079",98,100,100],["2080",98,99,100],["2081",96,97,100],["2082",96,98,100],["2083",96,98,100]];
const RESULT_COL = { bio: 1, phy: 1, mgt: 0, oth: 2 };   // index into the T percentage columns
const RESULT_LABEL = { bio: "Science", phy: "Science", mgt: "Management", oth: "Law" };

/* Seabird photos gallery (Career Explorer pop-up).
   Add photos to assets/seabird-image/<stream>/ and one entry per photo here.
   Streams: bio = +2 Biology, phy = +2 Physical Science, mgt = +2 Management, oth = Humanities, Social Sciences & Law.
   Example:
     bio: [
       { file: "assets/seabird-image/biology/lab-1.jpg",
         title: "Biology lab",
         desc: "Short one or two sentence description." }
     ],
   Leave an array empty to show the "No photos added yet" state. */
const GALLERY = {
  bio: [{ file: "assets/seabird-image/biology/disection.jpg",
         title: "Biology lab",
         desc: "Students learning disection on mice" },
         { file: "assets/seabird-image/biology/plantation.jpg",
         title: "Botany Practicals",
         desc: "Plantation along with vermicomposting" },
        ],
  phy: [{ file: "assets/seabird-image/physical-science/physics-lab.jpg",
         title: "Physics lab",
         desc: "Students learning actual electrical components" },
        { file: "assets/seabird-image/physical-science/wireless-charger.jpg",
         title: "Physics lab",
         desc: "Building wireless chargers" },
        ],
  mgt: [{ file: "assets/seabird-image/management/excel.jpg",
         title: "Excel Training",
         desc: "Students learning Excel for base skill" }],
  oth: []
};
