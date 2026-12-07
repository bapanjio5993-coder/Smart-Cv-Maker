import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, Download, Eye, Edit3, Trash2, Plus, RefreshCw, 
  CheckCircle2, User, GraduationCap, Briefcase, Award, Languages, 
  Sparkles, Camera, PenTool, Check, ArrowRight, ArrowLeft, 
  HelpCircle, ShieldCheck, Printer, Globe, AlertCircle, Phone, 
  Mail, MapPin, Calendar, Heart, ZoomIn, ZoomOut
} from 'lucide-react';

// --- TRANSLATIONS (English & Bengali) ---
const TRANSLATIONS = {
  en: {
    brandSubtitle: "Create Your Professional CV in 5 Minutes",
    poweredBy: "Powered by Bapan Online Center",
    designerCredit: "Designed & Powered by Bapan Online Center",
    tagline: "Govt & Private Job Ready • Instant High-Quality PDF • 100% Free & Private",
    step1: "Personal Info",
    step2: "Photo & Sign",
    step3: "Education",
    step4: "Skills & Languages",
    step5: "Experience",
    step6: "Objective & Declaration",
    previewTab: "Live CV Preview",
    editTab: "Fill Details",
    completion: "Completion Progress",
    downloadBtn: "DOWNLOAD MY CV – PDF",
    generatingPdf: "Generating High Quality PDF...",
    clearDraft: "Clear Form",
    clearDraftConfirm: "Are you sure you want to clear all entered details? This cannot be undone.",
    draftSaved: "Draft saved locally!",
    selectTemplate: "Select CV Template",
    template1: "Classic Professional",
    template2: "Modern Minimalist",
    template3: "Student / Fresher CV",
    
    // Personal Details
    fullName: "Full Name",
    fullNamePlaceholder: "e.g. Rahul Sharma",
    fatherName: "Father's Name",
    fatherNamePlaceholder: "e.g. Alok Sharma",
    motherName: "Mother's Name (Optional)",
    motherNamePlaceholder: "e.g. Gita Sharma",
    dob: "Date of Birth",
    gender: "Gender",
    male: "Male",
    female: "Female",
    other: "Other",
    nationality: "Nationality",
    religion: "Religion (Optional)",
    maritalStatus: "Marital Status",
    unmarried: "Unmarried / Single",
    married: "Married",
    phone: "Mobile Number",
    phonePlaceholder: "e.g. 9876543210",
    email: "Email Address (Optional)",
    emailPlaceholder: "e.g. rahul.sharma@gmail.com",
    address: "Permanent / Full Address",
    addressPlaceholder: "Village/Street, Post Office, Police Station, District, State, PIN Code",
    
    // Photo & Signature
    photoTitle: "Passport Size Photograph",
    photoDesc: "Upload clean passport style photo (JPG, PNG). You can zoom & adjust.",
    uploadPhotoBtn: "Choose Photo",
    zoomIn: "Zoom In",
    zoomOut: "Zoom Out",
    signatureTitle: "Signature",
    signatureDesc: "Upload signature image or draw directly on the signature pad.",
    uploadSignBtn: "Upload Signature Image",
    drawSignBtn: "Draw on Screen",
    clearSign: "Clear Signature",
    saveDrawnSign: "Save Drawn Signature",
    
    // Education
    educationTitle: "Educational Qualifications",
    educationSubtitle: "Add qualifications starting from 10th standard onwards.",
    addEducation: "+ Add Another Qualification",
    degreeName: "Exam / Degree Name",
    boardUniv: "Board / Council / University",
    schoolCollege: "School / College / Institute",
    passingYear: "Year of Passing",
    totalMarks: "Total Marks",
    obtainedMarks: "Marks Obtained",
    percentage: "Percentage (%)",
    division: "Division / Grade (Optional)",
    autoCalculated: "Auto-calculated",
    
    // Skills
    skillsTitle: "Computer Knowledge & Skills",
    computerPresets: "Common Computer Skills (Click to select/unselect):",
    typingSpeed: "Typing Speed (e.g. 35 WPM English, Bengali Typing)",
    typingPlaceholder: "e.g. 40 WPM in English & Bengali Typing",
    otherSkills: "Other Skills / Technical Knowledge",
    otherSkillsPlaceholder: "e.g. Tally Prime, GST, Photoshop, Hardware Networking, Electrical (Separate with comma)",
    languagesTitle: "Languages Known",
    languagePlaceholder: "e.g. Bengali (Native), English (Fluent), Hindi (Conversational)",
    
    // Experience
    experienceTitle: "Work Experience",
    experienceQuestion: "Do you have any work experience?",
    fresherOption: "No / I am a Fresher",
    experiencedOption: "Yes / I have Work Experience",
    fresherBadge: "Fresher – Ready for Immediate Joining",
    companyName: "Company / Shop / Organization Name",
    designation: "Designation / Role",
    duration: "Working Period / Duration",
    durationPlaceholder: "e.g. Jan 2022 - Mar 2024 (2 Years)",
    responsibilities: "Key Responsibilities / Work Description",
    responsibilitiesPlaceholder: "e.g. Handled customer billing, managed MS Excel records, customer assistance...",
    addExperience: "+ Add More Experience",
    
    // Objective & Declaration
    objectiveTitle: "Career Objective",
    objectivePreset1: "To secure a responsible career opportunity to fully utilize my training and skills, while making a significant contribution to the success of the company.",
    objectivePreset2: "Seeking an entry-level position where I can apply my academic knowledge and computer proficiencies for the growth of the organization.",
    objectivePreset3: "Experienced professional seeking a challenging role to contribute towards organizational goals with hard work and dedication.",
    selectPreset: "Select Pre-written Objective:",
    strengthsTitle: "Key Strengths",
    strengthsPlaceholder: "e.g. Hardworking, Punctual, Quick learner, Good communication skills",
    hobbiesTitle: "Hobbies & Interests",
    hobbiesPlaceholder: "e.g. Reading books, Cricket, Internet research, Listening to music",
    declarationTitle: "Declaration",
    declarationDefault: "I hereby declare that all the information provided above is true, complete and correct to the best of my knowledge and belief.",
    place: "Place",
    placePlaceholder: "e.g. Kolkata",
    date: "Date"
  },
  bn: {
    brandSubtitle: "৫ মিনিটে তৈরি করুন আপনার প্রফেশনাল বায়োডাটা / সিভি",
    poweredBy: "Powered by Bapan Online Center",
    designerCredit: "Designed & Powered by Bapan Online Center",
    tagline: "সরকারি ও বেসরকারি চাকরির উপযোগী • সরাসরি হাই-কোয়ালিটি PDF • সম্পূর্ণ নিরাপদ",
    step1: "ব্যক্তিগত তথ্য",
    step2: "ছবি ও স্বাক্ষর",
    step3: "শিক্ষাগত যোগ্যতা",
    step4: "কম্পিউটার ও দক্ষতা",
    step5: "কাজের অভিজ্ঞতা",
    step6: "উদ্দেশ্য ও ঘোষণা",
    previewTab: "সিভি প্রিভিউ দেখুন",
    editTab: "ফর্ম পূরণ করুন",
    completion: "সম্পূর্ণ হয়েছে",
    downloadBtn: "আমার সিভি ডাউনলোড করুন (PDF)",
    generatingPdf: "পিডিএফ তৈরি হচ্ছে...",
    clearDraft: "ফর্ম রিসেট",
    clearDraftConfirm: "আপনি কি ফর্মটি খালি করতে চান? পূর্ববর্তী সকল তথ্য মুছে যাবে।",
    draftSaved: "তথ্য সেভ হয়েছে!",
    selectTemplate: "সিভি ফরম্যাট পছন্দ করুন",
    template1: "ক্লাসিক প্রফেশনাল",
    template2: "মডার্ন মিনিমাল",
    template3: "ছাত্র / ফ্রেশার সিভি",
    
    // Personal Details
    fullName: "সম্পূর্ণ নাম (Full Name)",
    fullNamePlaceholder: "যেমন: রাহুল শর্মা",
    fatherName: "পিতার নাম (Father's Name)",
    fatherNamePlaceholder: "যেমন: অলোক শর্মা",
    motherName: "মাতার নাম (Mother's Name - ঐচ্ছিক)",
    motherNamePlaceholder: "যেমন: গীতা শর্মা",
    dob: "জন্ম তারিখ (Date of Birth)",
    gender: "লিঙ্গ (Gender)",
    male: "পুরুষ (Male)",
    female: "মহিলা (Female)",
    other: "অন্যান্য (Other)",
    nationality: "জাতীয়তা (Nationality)",
    religion: "ধর্ম (Religion - ঐচ্ছিক)",
    maritalStatus: "বৈবাহিক অবস্থা (Marital Status)",
    unmarried: "অবিবাহিত (Unmarried)",
    married: "বিবাহিত (Married)",
    phone: "মোবাইল নম্বর (Phone)",
    phonePlaceholder: "যেমন: 9876543210",
    email: "ইমেল আইডি (Email - ঐচ্ছিক)",
    emailPlaceholder: "যেমন: rahul@gmail.com",
    address: "স্থায়ী ঠিকানা (Full Address)",
    addressPlaceholder: "গ্রাম/রাস্তা, পোস্ট অফিস, থানা, জেলা, পিন কোড",
    
    // Photo & Signature
    photoTitle: "পাসপোর্ট সাইজ ছবি",
    photoDesc: "পরিষ্কার পাসপোর্ট ছবি আপলোড করুন। জুম এবং অ্যাডজাস্ট করতে পারেন।",
    uploadPhotoBtn: "ছবি নির্বাচন করুন",
    zoomIn: "জুম ইন",
    zoomOut: "Zoom Out",
    signatureTitle: "স্বাক্ষর (Signature)",
    signatureDesc: "স্বাক্ষরের ছবি আপলোড করুন অথবা স্ক্রিনে হাত দিয়ে সই করুন।",
    uploadSignBtn: "স্বাক্ষর আপলোড করুন",
    drawSignBtn: "স্ক্রিনে সই করুন",
    clearSign: "স্বাক্ষর মুছুন",
    saveDrawnSign: "সই সেভ করুন",
    
    // Education
    educationTitle: "শিক্ষাগত যোগ্যতা (Educational Qualifications)",
    educationSubtitle: "মাধ্যমিক থেকে শুরু করে আপনার শিক্ষাগত যোগ্যতার বিবরণ দিন।",
    addEducation: "+ আরও শিক্ষাগত যোগ্যতা যোগ করুন",
    degreeName: "পরীক্ষা / ডিগ্রির নাম",
    boardUniv: "বোর্ড / কাউন্সিল / বিশ্ববিদ্যালয়",
    schoolCollege: "বিদ্যালয় / মহাবিদ্যালয়ের নাম",
    passingYear: "পাসের বছর",
    totalMarks: "মোট নম্বর (Total Marks)",
    obtainedMarks: "প্রাপ্ত নম্বর (Marks Obtained)",
    percentage: "শতাংশ / Percentage (%)",
    division: "বিভাগ / গ্রেড (ঐচ্ছিক)",
    autoCalculated: "স্বয়ংক্রিয় হিসাব",
    
    // Skills
    skillsTitle: "কম্পিউটার জ্ঞান ও দক্ষতা",
    computerPresets: "কম্পিউটার জানা বিষয়সমূহ (ক্লিক করে নির্বাচন করুন):",
    typingSpeed: "টাইপিং স্পিড (যদি জানা থাকে)",
    typingPlaceholder: "যেমন: ৩৫ শব্দ প্রতি মিনিট (English & Bengali)",
    otherSkills: "অন্যান্য কারিগরি জ্ঞান / দক্ষতা",
    otherSkillsPlaceholder: "যেমন: ট্যালি (Tally Prime), জিএসটি, ফটোশপ, ডেটা এন্ট্রি ইত্যাদি (কমা দিয়ে লিখুন)",
    languagesTitle: "জানা ভাষা (Languages Known)",
    languagePlaceholder: "যেমন: বাংলা, ইংরেজি, হিন্দি",
    
    // Experience
    experienceTitle: "কাজের অভিজ্ঞতা (Work Experience)",
    experienceQuestion: "আপনার কি কোনো কাজের পূর্ব অভিজ্ঞতা আছে?",
    fresherOption: "না / আমি ফ্রেশার (Fresher)",
    experiencedOption: "হ্যাঁ / কাজের অভিজ্ঞতা আছে",
    fresherBadge: "ফ্রেশার – যেকোনো কাজে যোগদানে আগ্রহী",
    companyName: "কোম্পানি / দোকানের নাম",
    designation: "পদবী / কাজের ধরন",
    duration: "কাজের সময়সীমা",
    durationPlaceholder: "যেমন: জানুয়ারি ২০২২ - মার্চ ২০২৪ (২ বছর)",
    responsibilities: "দায়িত্ব / কাজের বিবরণ",
    responsibilitiesPlaceholder: "যেমন: বিলিং, কাস্টমার সার্ভিস, ডেটা এন্ট্রি ও স্টক মেইনটেইন...",
    addExperience: "+ আরও অভিজ্ঞতা যোগ করুন",
    
    // Objective & Declaration
    objectiveTitle: "ক্যারিয়ার অবজেক্টিভ (Career Objective)",
    objectivePreset1: "নিজের মেধা, পরিশ্রম ও দক্ষতাকে সর্বোচ্চভাবে কাজে লাগিয়ে প্রতিষ্ঠানের উন্নতি সাধনে আন্তরিকভাবে কাজ করতে আগ্রহী।",
    objectivePreset2: "একটি উপযুক্ত প্রতিষ্ঠানে শিক্ষানবিস বা ফ্রেশার হিসেবে কাজ শুরু করে প্রতিষ্ঠানের লক্ষ্য অর্জনে অবদান রাখতে চাই।",
    objectivePreset3: "পূর্ববর্তী বাস্তব অভিজ্ঞতাকে কাজে লাগিয়ে দায়িত্বশীল ভূমিকায় কাজ করে নিজেকে ও প্রতিষ্ঠানকে এগিয়ে নিয়ে যেতে চাই।",
    selectPreset: "তৈরি করা অবজেক্টিভ পছন্দ করুন:",
    strengthsTitle: "ব্যক্তিগত গুণাবলী / শক্তি (Key Strengths)",
    strengthsPlaceholder: "যেমন: পরিশ্রমী, সময়নিষ্ঠ, দ্রুত শেখার ক্ষমতা, সততা",
    hobbiesTitle: "শখ / আগ্রহ (Hobbies)",
    hobbiesPlaceholder: "যেমন: বই পড়া, গান শোনা, ভ্রমণ, ক্রিকেট",
    declarationTitle: "স্বঘোষণা (Declaration)",
    declarationDefault: "আমি সজ্ঞানে ঘোষণা করছি যে, উপরে প্রদত্ত সমস্ত তথ্য আমার জ্ঞান ও বিশ্বাস মতে সম্পূর্ণ সত্য ও নির্ভুল।",
    place: "স্থান (Place)",
    placePlaceholder: "যেমন: কলকাতা / মেদিনীপুর",
    date: "তারিখ (Date)"
  }
};

const INITIAL_STATE = {
  // Personal
  fullName: "RAHUL SHARMA",
  fatherName: "Alok Sharma",
  motherName: "Gita Sharma",
  dob: "1999-05-15",
  gender: "Male",
  nationality: "Indian",
  religion: "Hinduism",
  maritalStatus: "Unmarried",
  phone: "9876543210",
  email: "rahul.sharma@email.com",
  address: "Vill+P.O - Kolaghat, P.S - Kolaghat, Dist - Purba Medinipur, West Bengal, PIN - 721134",
  
  // Media
  photoUrl: "",
  photoZoom: 1,
  signatureUrl: "",
  
  // Education
  educations: [
    {
      id: "edu_1",
      name: "Graduation (B.A / B.Sc / B.Com)",
      board: "Vidyasagar University",
      school: "Tamluk College",
      year: "2020",
      totalMarks: "1000",
      obtainedMarks: "680",
      percentage: "68.0",
      division: "1st Class"
    },
    {
      id: "edu_2",
      name: "Higher Secondary (10+2)",
      board: "WBCHSE",
      school: "Kolaghat High School",
      year: "2017",
      totalMarks: "500",
      obtainedMarks: "385",
      percentage: "77.0",
      division: "A Grade"
    },
    {
      id: "edu_3",
      name: "Madhyamik / 10th",
      board: "WBBSE",
      school: "Kolaghat High School",
      year: "2015",
      totalMarks: "700",
      obtainedMarks: "525",
      percentage: "75.0",
      division: "1st Div"
    }
  ],
  
  // Skills
  computerSkills: [
    "MS Word",
    "MS Excel",
    "PowerPoint",
    "Internet Browsing",
    "Data Entry"
  ],
  typingSkill: "35 WPM English & Bengali Typing",
  otherSkills: "Basic Hardware troubleshooting, Tally Prime, Online Form Fillup & Documentation",
  languages: "Bengali (Native / Mother Tongue), English (Working), Hindi (Spoken)",
  
  // Experience
  isExperienced: false,
  experiences: [
    {
      id: "exp_1",
      company: "Modern Retail Store",
      designation: "Computer Operator & Cashier",
      duration: "1 Year (2021 - 2022)",
      responsibilities: "Billing, managing customer records in MS Excel, daily stock reporting."
    }
  ],
  
  // Additional
  objective: "To secure a responsible career opportunity to fully utilize my training and skills, while making a significant contribution to the success of the organization.",
  strengths: "Hardworking, Punctual, Quick Learner, Honest & Dedicated",
  hobbies: "Reading Newspaper, Cricket, Internet Research",
  declaration: "I hereby declare that all the information provided above is true, complete and correct to the best of my knowledge and belief.",
  place: "Kolaghat",
  date: new Date().toISOString().split('T')[0],
  
  // Settings
  selectedTemplate: "classic"
};

const COMMON_SKILLS_LIST = [
  "MS Word",
  "MS Excel",
  "PowerPoint",
  "Internet Browsing",
  "Data Entry",
  "Email Management",
  "Tally ERP 9 / Prime",
  "Photoshop (Basic)",
  "Online Portal Services"
];

export default function SmartCVMaker() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];
  
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem('bapan_smart_cv_draft_v2');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn("Could not load draft:", e);
    }
    return INITIAL_STATE;
  });

  const [activeTab, setActiveTab] = useState('edit');
  const [currentStep, setCurrentStep] = useState(1);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isDrawing, setIsDrawing] = useState(false);
  const [showSignatureModal, setShowSignatureModal] = useState(false);

  const canvasRef = useRef(null);
  const cvPrintRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('bapan_smart_cv_draft_v2', JSON.stringify(data));
    } catch (err) {
      console.error("Local storage error:", err);
    }
  }, [data]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const calculateProgress = () => {
    let score = 0;
    if (data.fullName.trim()) score += 15;
    if (data.phone.trim()) score += 10;
    if (data.address.trim()) score += 15;
    if (data.photoUrl) score += 10;
    if (data.signatureUrl) score += 10;
    if (data.educations.length > 0 && data.educations[0].name) score += 20;
    if (data.computerSkills.length > 0 || data.otherSkills) score += 10;
    if (data.declaration) score += 10;
    return Math.min(score, 100);
  };

  const progress = calculateProgress();

  const handleFieldChange = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast("Image size must be less than 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setData(prev => ({
          ...prev,
          photoUrl: event.target.result,
          photoZoom: 1
        }));
        showToast("Photo uploaded successfully!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignatureUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setData(prev => ({
          ...prev,
          signatureUrl: event.target.result
        }));
        showToast("Signature uploaded successfully!");
      };
      reader.readAsDataURL(file);
    }
  };

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
    const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
    const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;

    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0f2b5c';
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const saveDrawnSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const signatureDataUrl = canvas.toDataURL('image/png');
      setData(prev => ({ ...prev, signatureUrl: signatureDataUrl }));
      setShowSignatureModal(false);
      showToast("Signature saved!");
    }
  };

  const handleEducationChange = (index, field, value) => {
    const updated = [...data.educations];
    updated[index][field] = value;

    if (field === 'totalMarks' || field === 'obtainedMarks') {
      const total = parseFloat(field === 'totalMarks' ? value : updated[index].totalMarks);
      const obtained = parseFloat(field === 'obtainedMarks' ? value : updated[index].obtainedMarks);

      if (!isNaN(total) && !isNaN(obtained) && total > 0) {
        const pct = ((obtained / total) * 100).toFixed(1);
        updated[index].percentage = pct;
      }
    }

    setData(prev => ({ ...prev, educations: updated }));
  };

  const addEducationRow = () => {
    const newRow = {
      id: "edu_" + Date.now(),
      name: "Other Qualification",
      board: "",
      school: "",
      year: "",
      totalMarks: "",
      obtainedMarks: "",
      percentage: "",
      division: ""
    };
    setData(prev => ({ ...prev, educations: [...prev.educations, newRow] }));
  };

  const removeEducationRow = (index) => {
    if (data.educations.length <= 1) {
      showToast("Keep at least one educational qualification");
      return;
    }
    const updated = data.educations.filter((_, i) => i !== index);
    setData(prev => ({ ...prev, educations: updated }));
  };

  const toggleSkill = (skill) => {
    setData(prev => {
      const exists = prev.computerSkills.includes(skill);
      return {
        ...prev,
        computerSkills: exists 
          ? prev.computerSkills.filter(s => s !== skill)
          : [...prev.computerSkills, skill]
      };
    });
  };

  const handleExperienceChange = (index, field, value) => {
    const updated = [...data.experiences];
    updated[index][field] = value;
    setData(prev => ({ ...prev, experiences: updated }));
  };

  const addExperienceRow = () => {
    const newRow = {
      id: "exp_" + Date.now(),
      company: "",
      designation: "",
      duration: "",
      responsibilities: ""
    };
    setData(prev => ({ ...prev, experiences: [...prev.experiences, newRow] }));
  };

  const removeExperienceRow = (index) => {
    const updated = data.experiences.filter((_, i) => i !== index);
    setData(prev => ({ ...prev, experiences: updated }));
  };

  const handleResetForm = () => {
    if (window.confirm(t.clearDraftConfirm)) {
      localStorage.removeItem('bapan_smart_cv_draft_v2');
      setData({
        ...INITIAL_STATE,
        fullName: "",
        fatherName: "",
        motherName: "",
        phone: "",
        email: "",
        address: "",
        photoUrl: "",
        signatureUrl: "",
        educations: [
          {
            id: "edu_1",
            name: "Madhyamik / 10th",
            board: "",
            school: "",
            year: "",
            totalMarks: "",
            obtainedMarks: "",
            percentage: "",
            division: ""
          }
        ],
        experiences: []
      });
      showToast("Form cleared successfully.");
    }
  };

  const loadHtml2Pdf = () => {
    return new Promise((resolve, reject) => {
      if (window.html2pdf) {
        resolve(window.html2pdf);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
      script.async = true;
      script.onload = () => resolve(window.html2pdf);
      script.onerror = () => reject(new Error("Failed to load PDF library"));
      document.body.appendChild(script);
    });
  };

  const handleDownloadPDF = async () => {
    if (!data.fullName.trim()) {
      showToast("Please enter your Full Name before downloading");
      setActiveTab('edit');
      setCurrentStep(1);
      return;
    }

    setIsGeneratingPdf(true);
    try {
      const html2pdf = await loadHtml2Pdf();
      const element = document.getElementById('printable-cv-area');

      if (!element) {
        showToast("CV preview element not found. Please switch to preview tab.");
        setIsGeneratingPdf(false);
        return;
      }

      const formattedName = data.fullName.trim().replace(/[^a-zA-Z0-9]/g, '_') || 'My_CV';
      const fileName = `${formattedName}_CV.pdf`;

      const opt = {
        margin: [5, 5, 5, 5],
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2, 
          useCORS: true, 
          logging: false,
          scrollY: 0,
          windowWidth: 800
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      };

      await html2pdf().set(opt).from(element).save();
      showToast("CV Downloaded Successfully!");
    } catch (err) {
      console.error("PDF generation failed:", err);
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-amber-200">
      
      {/* --- TOP BRANDING HEADER --- */}
      <header className="bg-[#0f2b5c] text-white shadow-lg sticky top-0 z-40 border-b-2 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 py-2.5 sm:py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-amber-500 text-[#0f2b5c] flex items-center justify-center font-black text-xl shadow-md border-2 border-amber-300">
              B
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-400 text-slate-900 uppercase tracking-wider">
                  Official
                </span>
                <span className="text-xs text-amber-200 hidden sm:inline">
                  {t.poweredBy}
                </span>
              </div>
              <h1 className="text-lg sm:text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
                SMART CV MAKER
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex bg-slate-900/60 p-0.5 rounded-lg border border-slate-700">
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-bold rounded-md transition ${
                  lang === 'en' 
                    ? 'bg-amber-500 text-slate-950 shadow-sm' 
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('bn')}
                className={`px-2.5 py-1 text-xs font-bold rounded-md transition ${
                  lang === 'bn' 
                    ? 'bg-amber-500 text-slate-950 shadow-sm' 
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>

            <button
              onClick={handleDownloadPDF}
              disabled={isGeneratingPdf}
              className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold px-4 py-1.5 rounded-lg text-sm shadow-md transition transform active:scale-95 disabled:opacity-50"
            >
              {isGeneratingPdf ? (
                <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
              ) : (
                <Download className="w-4 h-4 text-slate-950" />
              )}
              <span>{isGeneratingPdf ? t.generatingPdf : t.downloadBtn}</span>
            </button>
          </div>
        </div>

        <div className="bg-[#0b1f42] px-4 py-2 border-t border-slate-800">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs gap-2">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="text-amber-400 font-semibold">{t.tagline}</span>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span className="text-slate-300 font-medium whitespace-nowrap">
                {t.completion}: <b className="text-amber-400">{progress}%</b>
              </span>
              <div className="w-full sm:w-44 bg-slate-700 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-amber-400 to-amber-500 h-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- MOBILE TAB SWITCHER --- */}
      <div className="lg:hidden bg-white border-b border-slate-200 sticky top-[72px] z-30 shadow-sm">
        <div className="grid grid-cols-2 divide-x divide-slate-200 text-center font-bold text-sm">
          <button
            onClick={() => setActiveTab('edit')}
            className={`py-3 flex items-center justify-center gap-2 transition ${
              activeTab === 'edit'
                ? 'text-[#0f2b5c] border-b-2 border-[#0f2b5c] bg-blue-50/50'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Edit3 className="w-4 h-4 text-blue-700" />
            <span>{t.editTab}</span>
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`py-3 flex items-center justify-center gap-2 transition ${
              activeTab === 'preview'
                ? 'text-[#0f2b5c] border-b-2 border-amber-500 bg-amber-50/50'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Eye className="w-4 h-4 text-amber-600" />
            <span>{t.previewTab}</span>
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          </button>
        </div>
      </div>

      {/* --- MAIN WORKSPACE --- */}
      <main className="max-w-7xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* ================= LEFT COLUMN: FORM EDITING WIZARD ================= */}
          <div className={`lg:col-span-6 space-y-4 ${activeTab === 'preview' ? 'hidden lg:block' : 'block'}`}>
            
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-2 sm:p-3 overflow-x-auto no-scrollbar">
              <div className="flex items-center justify-between min-w-[500px] sm:min-w-0">
                {[
                  { step: 1, label: t.step1, icon: User },
                  { step: 2, label: t.step2, icon: Camera },
                  { step: 3, label: t.step3, icon: GraduationCap },
                  { step: 4, label: t.step4, icon: Award },
                  { step: 5, label: t.step5, icon: Briefcase },
                  { step: 6, label: t.step6, icon: CheckCircle2 }
                ].map((s) => {
                  const Icon = s.icon;
                  const isActive = currentStep === s.step;
                  const isPast = currentStep > s.step;
                  return (
                    <button
                      key={s.step}
                      onClick={() => setCurrentStep(s.step)}
                      className={`flex flex-col items-center flex-1 py-1 px-1 rounded-lg text-xs font-semibold transition ${
                        isActive
                          ? 'bg-[#0f2b5c] text-white shadow-sm'
                          : isPast
                          ? 'text-emerald-700 hover:bg-slate-100'
                          : 'text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      <div className="relative">
                        <Icon className="w-4 h-4 mb-1" />
                        {isPast && (
                          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white" />
                        )}
                      </div>
                      <span className="truncate max-w-[70px] text-[11px] leading-tight text-center">
                        {s.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 transition-all">
              
              {/* STEP 1: PERSONAL INFORMATION */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#0f2b5c] flex items-center gap-2">
                        <User className="w-5 h-5 text-amber-500" />
                        {t.step1}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Enter accurate biodata for job application
                      </p>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                      Step 1/6
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs">
                    <div className="sm:col-span-2">
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.fullName} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={data.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder={t.fullNamePlaceholder}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:border-[#0f2b5c] focus:ring-1 focus:ring-[#0f2b5c] outline-none font-semibold uppercase tracking-wider text-sm"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.fatherName} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={data.fatherName}
                        onChange={(e) => handleFieldChange('fatherName', e.target.value)}
                        placeholder={t.fatherNamePlaceholder}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] focus:ring-1 focus:ring-[#0f2b5c] outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block font-medium text-slate-700 mb-1">
                        {t.motherName}
                      </label>
                      <input
                        type="text"
                        value={data.motherName}
                        onChange={(e) => handleFieldChange('motherName', e.target.value)}
                        placeholder={t.motherNamePlaceholder}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.dob} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        value={data.dob}
                        onChange={(e) => handleFieldChange('dob', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.gender}
                      </label>
                      <select
                        value={data.gender}
                        onChange={(e) => handleFieldChange('gender', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none bg-white text-sm"
                      >
                        <option value="Male">{t.male}</option>
                        <option value="Female">{t.female}</option>
                        <option value="Other">{t.other}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.nationality}
                      </label>
                      <input
                        type="text"
                        value={data.nationality}
                        onChange={(e) => handleFieldChange('nationality', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block font-medium text-slate-700 mb-1">
                        {t.religion}
                      </label>
                      <input
                        type="text"
                        value={data.religion}
                        onChange={(e) => handleFieldChange('religion', e.target.value)}
                        placeholder="e.g. Hinduism / Islam / Christianity"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.maritalStatus}
                      </label>
                      <select
                        value={data.maritalStatus}
                        onChange={(e) => handleFieldChange('maritalStatus', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none bg-white text-sm"
                      >
                        <option value="Unmarried">{t.unmarried}</option>
                        <option value="Married">{t.married}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.phone} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={data.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-sm font-semibold"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-medium text-slate-700 mb-1">
                        {t.email}
                      </label>
                      <input
                        type="email"
                        value={data.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.address} <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        rows={3}
                        value={data.address}
                        onChange={(e) => handleFieldChange('address', e.target.value)}
                        placeholder={t.addressPlaceholder}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-sm leading-relaxed"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: PHOTO & SIGNATURE */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#0f2b5c] flex items-center gap-2">
                        <Camera className="w-5 h-5 text-amber-500" />
                        {t.step2}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Official passport size photo and applicant signature
                      </p>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                      Step 2/6
                    </span>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <h3 className="text-sm font-bold text-slate-800 mb-1 flex items-center gap-2">
                      <Camera className="w-4 h-4 text-[#0f2b5c]" />
                      {t.photoTitle}
                    </h3>
                    <p className="text-xs text-slate-500 mb-3">{t.photoDesc}</p>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="w-28 h-36 border-2 border-dashed border-[#0f2b5c] bg-white rounded-lg overflow-hidden flex items-center justify-center relative shadow-inner">
                        {data.photoUrl ? (
                          <img
                            src={data.photoUrl}
                            alt="Passport Preview"
                            style={{ transform: `scale(${data.photoZoom})` }}
                            className="w-full h-full object-cover transition-transform duration-150"
                          />
                        ) : (
                          <div className="text-center p-2 text-slate-400">
                            <User className="w-10 h-10 mx-auto mb-1 opacity-40" />
                            <span className="text-[10px] block font-semibold leading-tight">
                              Passport Photo
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 text-center sm:text-left">
                        <label className="cursor-pointer inline-flex items-center gap-2 bg-[#0f2b5c] text-white hover:bg-blue-900 px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition">
                          <Camera className="w-4 h-4" />
                          <span>{t.uploadPhotoBtn}</span>
                          <input
                            type="file"
                            accept="image/png, image/jpeg, image/jpg"
                            onChange={handlePhotoUpload}
                            className="hidden"
                          />
                        </label>

                        {data.photoUrl && (
                          <div className="flex items-center gap-2 justify-center sm:justify-start pt-1">
                            <button
                              type="button"
                              onClick={() => setData(p => ({ ...p, photoZoom: Math.max(0.6, p.photoZoom - 0.1) }))}
                              className="px-2 py-1 bg-white border border-slate-300 rounded text-xs flex items-center gap-1 font-semibold hover:bg-slate-100"
                            >
                              <ZoomOut className="w-3 h-3" /> {t.zoomOut}
                            </button>
                            <button
                              type="button"
                              onClick={() => setData(p => ({ ...p, photoZoom: Math.min(2.0, p.photoZoom + 0.1) }))}
                              className="px-2 py-1 bg-white border border-slate-300 rounded text-xs flex items-center gap-1 font-semibold hover:bg-slate-100"
                            >
                              <ZoomIn className="w-3 h-3" /> {t.zoomIn}
                            </button>
                            <button
                              type="button"
                              onClick={() => setData(p => ({ ...p, photoUrl: "", photoZoom: 1 }))}
                              className="text-red-500 hover:text-red-700 text-xs font-bold px-2 py-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <h3 className="text-sm font-bold text-slate-800 mb-1 flex items-center gap-2">
                      <PenTool className="w-4 h-4 text-[#0f2b5c]" />
                      {t.signatureTitle}
                    </h3>
                    <p className="text-xs text-slate-500 mb-3">{t.signatureDesc}</p>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="w-44 h-16 border-2 border-dashed border-[#0f2b5c] bg-white rounded-lg flex items-center justify-center p-1 shadow-inner relative">
                        {data.signatureUrl ? (
                          <img
                            src={data.signatureUrl}
                            alt="Signature Preview"
                            className="max-h-full max-w-full object-contain"
                          />
                        ) : (
                          <span className="text-[11px] text-slate-400 font-medium">
                            Signature Box
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 items-center justify-center sm:justify-start">
                        <label className="cursor-pointer inline-flex items-center gap-2 bg-slate-800 text-white hover:bg-slate-900 px-3 py-2 rounded-lg text-xs font-bold shadow-sm transition">
                          <Download className="w-3.5 h-3.5 rotate-180" />
                          <span>{t.uploadSignBtn}</span>
                          <input
                            type="file"
                            accept="image/png, image/jpeg, image/jpg"
                            onChange={handleSignatureUpload}
                            className="hidden"
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() => setShowSignatureModal(true)}
                          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 px-3 py-2 rounded-lg text-xs font-bold shadow-sm transition"
                        >
                          <PenTool className="w-3.5 h-3.5" />
                          <span>{t.drawSignBtn}</span>
                        </button>

                        {data.signatureUrl && (
                          <button
                            type="button"
                            onClick={() => setData(p => ({ ...p, signatureUrl: "" }))}
                            className="text-red-500 hover:text-red-700 text-xs font-bold px-2 py-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: EDUCATIONAL QUALIFICATIONS */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#0f2b5c] flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-amber-500" />
                        {t.educationTitle}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {t.educationSubtitle}
                      </p>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                      Step 3/6
                    </span>
                  </div>

                  <div className="space-y-3">
                    {data.educations.map((edu, idx) => (
                      <div
                        key={edu.id || idx}
                        className="border border-slate-200 bg-slate-50/70 p-3 sm:p-4 rounded-xl relative space-y-3 shadow-xs"
                      >
                        <div className="flex items-center justify-between pb-1 border-b border-slate-200">
                          <span className="text-xs font-black text-[#0f2b5c] uppercase">
                            #{idx + 1} Qualification
                          </span>
                          <button
                            type="button"
                            onClick={() => removeEducationRow(idx)}
                            className="text-red-500 hover:text-red-700 p-1 rounded"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                          <div className="sm:col-span-1">
                            <label className="block font-bold text-slate-700 mb-1">
                              {t.degreeName}
                            </label>
                            <input
                              type="text"
                              value={edu.name}
                              onChange={(e) => handleEducationChange(idx, 'name', e.target.value)}
                              placeholder="e.g. 10th / 12th / B.A / B.Tech"
                              className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white font-semibold"
                            />
                          </div>

                          <div className="sm:col-span-1">
                            <label className="block font-medium text-slate-700 mb-1">
                              {t.boardUniv}
                            </label>
                            <input
                              type="text"
                              value={edu.board}
                              onChange={(e) => handleEducationChange(idx, 'board', e.target.value)}
                              placeholder="e.g. WBBSE, WBCHSE, CBSE"
                              className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white"
                            />
                          </div>

                          <div className="sm:col-span-1">
                            <label className="block font-medium text-slate-700 mb-1">
                              {t.schoolCollege}
                            </label>
                            <input
                              type="text"
                              value={edu.school}
                              onChange={(e) => handleEducationChange(idx, 'school', e.target.value)}
                              placeholder="School / College Name"
                              className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white"
                            />
                          </div>

                          <div>
                            <label className="block font-medium text-slate-700 mb-1">
                              {t.passingYear}
                            </label>
                            <input
                              type="number"
                              value={edu.year}
                              onChange={(e) => handleEducationChange(idx, 'year', e.target.value)}
                              placeholder="e.g. 2020"
                              className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white"
                            />
                          </div>

                          <div>
                            <label className="block font-medium text-slate-700 mb-1">
                              {t.totalMarks}
                            </label>
                            <input
                              type="number"
                              value={edu.totalMarks}
                              onChange={(e) => handleEducationChange(idx, 'totalMarks', e.target.value)}
                              placeholder="e.g. 800"
                              className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white"
                            />
                          </div>

                          <div>
                            <label className="block font-medium text-slate-700 mb-1">
                              {t.obtainedMarks}
                            </label>
                            <input
                              type="number"
                              value={edu.obtainedMarks}
                              onChange={(e) => handleEducationChange(idx, 'obtainedMarks', e.target.value)}
                              placeholder="e.g. 612"
                              className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-emerald-800 mb-1">
                              {t.percentage} ({t.autoCalculated})
                            </label>
                            <input
                              type="text"
                              value={edu.percentage}
                              onChange={(e) => handleEducationChange(idx, 'percentage', e.target.value)}
                              placeholder="e.g. 76.5%"
                              className="w-full px-2.5 py-1.5 rounded-md border border-emerald-400 bg-emerald-50 focus:border-emerald-600 outline-none text-xs font-bold text-emerald-900"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block font-medium text-slate-700 mb-1">
                              {t.division}
                            </label>
                            <input
                              type="text"
                              value={edu.division}
                              onChange={(e) => handleEducationChange(idx, 'division', e.target.value)}
                              placeholder="e.g. 1st Div / Grade A / Distinction"
                              className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white"
                            />
                          </div>
                        </div>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={addEducationRow}
                      className="w-full py-2.5 border-2 border-dashed border-[#0f2b5c]/40 text-[#0f2b5c] hover:bg-blue-50/50 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.addEducation}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: SKILLS & LANGUAGES */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#0f2b5c] flex items-center gap-2">
                        <Award className="w-5 h-5 text-amber-500" />
                        {t.skillsTitle}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Highlight your software, typing, and language competencies
                      </p>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                      Step 4/6
                    </span>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700">
                      {t.computerPresets}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {COMMON_SKILLS_LIST.map((sk) => {
                        const isSelected = data.computerSkills.includes(sk);
                        return (
                          <button
                            key={sk}
                            type="button"
                            onClick={() => toggleSkill(sk)}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition ${
                              isSelected
                                ? 'bg-[#0f2b5c] text-white shadow-xs'
                                : 'bg-slate-100 text-slate-700 border border-slate-300 hover:bg-slate-200'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 text-amber-400" />}
                            <span>{sk}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="text-xs space-y-3 pt-2">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.typingSpeed}
                      </label>
                      <input
                        type="text"
                        value={data.typingSkill}
                        onChange={(e) => handleFieldChange('typingSkill', e.target.value)}
                        placeholder={t.typingPlaceholder}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.otherSkills}
                      </label>
                      <textarea
                        rows={2}
                        value={data.otherSkills}
                        onChange={(e) => handleFieldChange('otherSkills', e.target.value)}
                        placeholder={t.otherSkillsPlaceholder}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {t.languagesTitle} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={data.languages}
                        onChange={(e) => handleFieldChange('languages', e.target.value)}
                        placeholder={t.languagePlaceholder}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 5: WORK EXPERIENCE */}
              {currentStep === 5 && (
                <div className="space-y-4">
                  <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#0f2b5c] flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-amber-500" />
                        {t.experienceTitle}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Select Fresher or add prior employment history
                      </p>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                      Step 5/6
                    </span>
                  </div>

                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                    <label className="block text-xs font-bold text-slate-800">
                      {t.experienceQuestion}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleFieldChange('isExperienced', false)}
                        className={`p-3 rounded-xl border text-xs font-bold text-center transition ${
                          !data.isExperienced
                            ? 'bg-[#0f2b5c] text-white border-[#0f2b5c] shadow-sm'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {t.fresherOption}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleFieldChange('isExperienced', true)}
                        className={`p-3 rounded-xl border text-xs font-bold text-center transition ${
                          data.isExperienced
                            ? 'bg-[#0f2b5c] text-white border-[#0f2b5c] shadow-sm'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {t.experiencedOption}
                      </button>
                    </div>
                  </div>

                  {!data.isExperienced ? (
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                      <h4 className="text-xs font-bold text-emerald-900">
                        {t.fresherBadge}
                      </h4>
                      <p className="text-[11px] text-emerald-700 mt-1">
                        Your CV will prominently display "FRESHER" with your strong education and computer proficiencies.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {data.experiences.map((exp, idx) => (
                        <div
                          key={exp.id || idx}
                          className="border border-slate-200 bg-slate-50/70 p-3 sm:p-4 rounded-xl space-y-2.5"
                        >
                          <div className="flex items-center justify-between pb-1 border-b border-slate-200">
                            <span className="text-xs font-black text-[#0f2b5c] uppercase">
                              #{idx + 1} Company / Job
                            </span>
                            <button
                              type="button"
                              onClick={() => removeExperienceRow(idx)}
                              className="text-red-500 hover:text-red-700 p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            <div>
                              <label className="block font-bold text-slate-700 mb-1">
                                {t.companyName}
                              </label>
                              <input
                                type="text"
                                value={exp.company}
                                onChange={(e) => handleExperienceChange(idx, 'company', e.target.value)}
                                placeholder="Company Name"
                                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white font-semibold"
                              />
                            </div>

                            <div>
                              <label className="block font-bold text-slate-700 mb-1">
                                {t.designation}
                              </label>
                              <input
                                type="text"
                                value={exp.designation}
                                onChange={(e) => handleExperienceChange(idx, 'designation', e.target.value)}
                                placeholder="e.g. Sales Executive, Operator"
                                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white"
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block font-medium text-slate-700 mb-1">
                                {t.duration}
                              </label>
                              <input
                                type="text"
                                value={exp.duration}
                                onChange={(e) => handleExperienceChange(idx, 'duration', e.target.value)}
                                placeholder={t.durationPlaceholder}
                                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white"
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block font-medium text-slate-700 mb-1">
                                {t.responsibilities}
                              </label>
                              <textarea
                                rows={2}
                                value={exp.responsibilities}
                                onChange={(e) => handleExperienceChange(idx, 'responsibilities', e.target.value)}
                                placeholder={t.responsibilitiesPlaceholder}
                                className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs bg-white"
                              />
                            </div>
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={addExperienceRow}
                        className="w-full py-2.5 border-2 border-dashed border-[#0f2b5c]/40 text-[#0f2b5c] hover:bg-blue-50/50 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition"
                      >
                        <Plus className="w-4 h-4" />
                        <span>{t.addExperience}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 6: OBJECTIVE, STRENGTHS & DECLARATION */}
              {currentStep === 6 && (
                <div className="space-y-4">
                  <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#0f2b5c] flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-amber-500" />
                        {t.step6}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Final bio details and formal legal declaration
                      </p>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                      Step 6/6
                    </span>
                  </div>

                  <div className="text-xs space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-bold text-slate-700">
                          {t.objectiveTitle}
                        </label>
                        <span className="text-[11px] text-slate-500">{t.selectPreset}</span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 mb-2">
                        {[t.objectivePreset1, t.objectivePreset2, t.objectivePreset3].map((pre, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleFieldChange('objective', pre)}
                            className="text-left p-1.5 rounded border border-slate-200 bg-slate-50 hover:bg-amber-50/60 text-[11px] text-slate-700 leading-tight transition"
                          >
                            • {pre}
                          </button>
                        ))}
                      </div>
                      <textarea
                        rows={3}
                        value={data.objective}
                        onChange={(e) => handleFieldChange('objective', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          {t.strengthsTitle}
                        </label>
                        <input
                          type="text"
                          value={data.strengths}
                          onChange={(e) => handleFieldChange('strengths', e.target.value)}
                          placeholder={t.strengthsPlaceholder}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          {t.hobbiesTitle}
                        </label>
                        <input
                          type="text"
                          value={data.hobbies}
                          onChange={(e) => handleFieldChange('hobbies', e.target.value)}
                          placeholder={t.hobbiesPlaceholder}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs"
                        />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200">
                      <label className="block font-bold text-slate-800 mb-1">
                        {t.declarationTitle}
                      </label>
                      <textarea
                        rows={2}
                        value={data.declaration}
                        onChange={(e) => handleFieldChange('declaration', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs italic"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          {t.place}
                        </label>
                        <input
                          type="text"
                          value={data.place}
                          onChange={(e) => handleFieldChange('place', e.target.value)}
                          placeholder={t.placePlaceholder}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          {t.date}
                        </label>
                        <input
                          type="date"
                          value={data.date}
                          onChange={(e) => handleFieldChange('date', e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-[#0f2b5c] outline-none text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Wizard Nav Bottom Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                <div>
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(prev => prev - 1)}
                      className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-xs flex items-center gap-1.5 transition"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.clearDraft}</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {currentStep < 6 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(prev => prev + 1)}
                      className="px-5 py-2 rounded-lg bg-[#0f2b5c] hover:bg-blue-900 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                    >
                      <span>Next Step</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('preview')}
                      className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                    >
                      <span>Preview CV</span>
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-950">
                <p className="font-bold">Need help at Bapan Online Center?</p>
                <p className="text-[11px] text-amber-900/80 mt-0.5">
                  All personal data is stored exclusively in your own mobile phone browser and never sent to external servers.
                </p>
              </div>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: LIVE CV PREVIEW & TEMPLATE SWITCHER ================= */}
          <div className={`lg:col-span-6 space-y-4 ${activeTab === 'edit' ? 'hidden lg:block' : 'block'}`}>
            
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-3 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold text-slate-800">
                  {t.selectTemplate}:
                </span>
              </div>

              <div className="flex items-center gap-1.5 w-full sm:w-auto">
                {[
                  { id: 'classic', label: t.template1 },
                  { id: 'modern', label: t.template2 },
                  { id: 'student', label: t.template3 }
                ].map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => handleFieldChange('selectedTemplate', tpl.id)}
                    className={`flex-1 sm:flex-none px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
                      data.selectedTemplate === tpl.id
                        ? 'bg-[#0f2b5c] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-300 p-2 sm:p-4 rounded-2xl shadow-inner flex justify-center overflow-x-auto">
              <div 
                id="printable-cv-area"
                ref={cvPrintRef}
                className="bg-white text-slate-900 w-[210mm] min-h-[297mm] shadow-xl relative text-[11px] leading-normal font-sans print:shadow-none print:w-full print:m-0"
                style={{ boxSizing: 'border-box' }}
              >
                
                {/* ----------------- TEMPLATE 1: CLASSIC PROFESSIONAL ----------------- */}
                {data.selectedTemplate === 'classic' && (
                  <div className="p-8 space-y-4">
                    <div className="flex justify-between items-start border-b-2 border-[#0f2b5c] pb-4">
                      <div className="space-y-1 max-w-[70%]">
                        <h1 className="text-2xl font-black tracking-wide text-[#0f2b5c] uppercase">
                          {data.fullName || "YOUR FULL NAME"}
                        </h1>
                        <p className="text-xs font-bold text-slate-600">
                          CURRICULUM VITAE
                        </p>
                        <div className="text-[11px] text-slate-600 space-y-0.5 pt-1">
                          <p className="flex items-center gap-1.5">
                            <Phone className="w-3 h-3 text-[#0f2b5c]" />
                            <span>{data.phone}</span>
                            {data.email && (
                              <>
                                <span className="mx-1">•</span>
                                <Mail className="w-3 h-3 text-[#0f2b5c]" />
                                <span>{data.email}</span>
                              </>
                            )}
                          </p>
                          <p className="flex items-start gap-1.5">
                            <MapPin className="w-3 h-3 text-[#0f2b5c] shrink-0 mt-0.5" />
                            <span>{data.address}</span>
                          </p>
                        </div>
                      </div>

                      {data.photoUrl ? (
                        <div className="w-24 h-32 border-2 border-[#0f2b5c] p-0.5 rounded shadow-sm overflow-hidden bg-white shrink-0">
                          <img
                            src={data.photoUrl}
                            alt="Passport"
                            style={{ transform: `scale(${data.photoZoom})` }}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-24 h-32 border border-dashed border-slate-300 rounded flex items-center justify-center text-slate-400 text-[10px] text-center p-1 shrink-0">
                          Affix Photo
                        </div>
                      )}
                    </div>

                    {data.objective && (
                      <div className="space-y-1">
                        <h2 className="text-xs font-bold text-[#0f2b5c] uppercase tracking-wider bg-slate-100 px-2 py-1 border-l-4 border-[#0f2b5c]">
                          Career Objective
                        </h2>
                        <p className="text-[11px] text-slate-700 px-2 leading-relaxed">
                          {data.objective}
                        </p>
                      </div>
                    )}

                    <div className="space-y-1">
                      <h2 className="text-xs font-bold text-[#0f2b5c] uppercase tracking-wider bg-slate-100 px-2 py-1 border-l-4 border-[#0f2b5c]">
                        Academic Qualifications
                      </h2>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse border border-slate-300 text-[10.5px] mt-1 text-left">
                          <thead>
                            <tr className="bg-[#0f2b5c] text-white">
                              <th className="border border-slate-300 p-1.5">Exam Passed</th>
                              <th className="border border-slate-300 p-1.5">Board / University</th>
                              <th className="border border-slate-300 p-1.5">School / College</th>
                              <th className="border border-slate-300 p-1.5 text-center">Year</th>
                              <th className="border border-slate-300 p-1.5 text-center">% / Grade</th>
                            </tr>
                          </thead>
                          <tbody>
                            {data.educations.map((edu, i) => (
                              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                                <td className="border border-slate-300 p-1.5 font-bold text-slate-800">
                                  {edu.name || "-"}
                                </td>
                                <td className="border border-slate-300 p-1.5 text-slate-700">
                                  {edu.board || "-"}
                                </td>
                                <td className="border border-slate-300 p-1.5 text-slate-700">
                                  {edu.school || "-"}
                                </td>
                                <td className="border border-slate-300 p-1.5 text-center font-semibold">
                                  {edu.year || "-"}
                                </td>
                                <td className="border border-slate-300 p-1.5 text-center font-bold text-[#0f2b5c]">
                                  {edu.percentage ? `${edu.percentage}%` : (edu.division || "-")}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h2 className="text-xs font-bold text-[#0f2b5c] uppercase tracking-wider bg-slate-100 px-2 py-1 border-l-4 border-[#0f2b5c]">
                        Computer & Other Skills
                      </h2>
                      <div className="px-2 space-y-1 text-[11px] text-slate-700">
                        {data.computerSkills.length > 0 && (
                          <p>
                            <span className="font-bold text-slate-900">• Computer Knowledge:</span>{" "}
                            {data.computerSkills.join(", ")}
                          </p>
                        )}
                        {data.typingSkill && (
                          <p>
                            <span className="font-bold text-slate-900">• Typing Speed:</span>{" "}
                            {data.typingSkill}
                          </p>
                        )}
                        {data.otherSkills && (
                          <p>
                            <span className="font-bold text-slate-900">• Other Skills:</span>{" "}
                            {data.otherSkills}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h2 className="text-xs font-bold text-[#0f2b5c] uppercase tracking-wider bg-slate-100 px-2 py-1 border-l-4 border-[#0f2b5c]">
                        Work Experience
                      </h2>
                      <div className="px-2 text-[11px]">
                        {!data.isExperienced ? (
                          <p className="font-bold text-slate-700 py-1">
                            • Fresher (Ready for immediate employment and eager to learn)
                          </p>
                        ) : (
                          <div className="space-y-2 pt-1">
                            {data.experiences.map((exp, i) => (
                              <div key={i} className="border-l-2 border-slate-300 pl-2">
                                <p className="font-bold text-slate-900">
                                  {exp.designation || "Role"} – <span className="text-[#0f2b5c]">{exp.company}</span>
                                </p>
                                {exp.duration && (
                                  <p className="text-[10px] text-slate-500 font-semibold">{exp.duration}</p>
                                )}
                                {exp.responsibilities && (
                                  <p className="text-slate-600 mt-0.5">{exp.responsibilities}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h2 className="text-xs font-bold text-[#0f2b5c] uppercase tracking-wider bg-slate-100 px-2 py-1 border-l-4 border-[#0f2b5c]">
                        Personal Profile
                      </h2>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 px-2 text-[11px] text-slate-700">
                        <p><span className="font-semibold text-slate-900">Father's Name:</span> {data.fatherName || "-"}</p>
                        {data.motherName && <p><span className="font-semibold text-slate-900">Mother's Name:</span> {data.motherName}</p>}
                        <p><span className="font-semibold text-slate-900">Date of Birth:</span> {data.dob || "-"}</p>
                        <p><span className="font-semibold text-slate-900">Gender:</span> {data.gender}</p>
                        <p><span className="font-semibold text-slate-900">Nationality:</span> {data.nationality}</p>
                        {data.religion && <p><span className="font-semibold text-slate-900">Religion:</span> {data.religion}</p>}
                        <p><span className="font-semibold text-slate-900">Marital Status:</span> {data.maritalStatus}</p>
                        <p><span className="font-semibold text-slate-900">Languages Known:</span> {data.languages || "-"}</p>
                        {data.strengths && <p className="col-span-2"><span className="font-semibold text-slate-900">Key Strengths:</span> {data.strengths}</p>}
                        {data.hobbies && <p className="col-span-2"><span className="font-semibold text-slate-900">Hobbies:</span> {data.hobbies}</p>}
                      </div>
                    </div>

                    <div className="pt-4 space-y-4">
                      <div className="text-[10px] text-slate-600 leading-relaxed italic border-t border-slate-300 pt-2">
                        <span className="font-bold text-slate-800 not-italic">Declaration: </span>
                        {data.declaration}
                      </div>

                      <div className="flex justify-between items-end pt-2 text-[11px]">
                        <div>
                          <p><span className="font-bold">Place:</span> {data.place}</p>
                          <p><span className="font-bold">Date:</span> {data.date}</p>
                        </div>

                        <div className="text-center">
                          {data.signatureUrl ? (
                            <img
                              src={data.signatureUrl}
                              alt="Signature"
                              className="h-10 max-w-[130px] object-contain mx-auto mb-1"
                            />
                          ) : (
                            <div className="h-10 w-28 border-b border-slate-400 mb-1" />
                          )}
                          <p className="font-bold border-t border-slate-600 pt-1 text-slate-900">
                            (Signature of Applicant)
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="text-center pt-2 text-[9px] text-slate-400 border-t border-slate-200">
                      Powered by Bapan Online Center
                    </div>
                  </div>
                )}

                {/* ----------------- TEMPLATE 2: MODERN MINIMALIST ----------------- */}
                {data.selectedTemplate === 'modern' && (
                  <div className="grid grid-cols-12 min-h-[297mm]">
                    <div className="col-span-4 bg-[#0f2b5c] text-white p-6 space-y-5 flex flex-col justify-between">
                      <div className="space-y-5">
                        <div className="text-center">
                          {data.photoUrl ? (
                            <div className="w-28 h-28 rounded-full border-4 border-amber-400 mx-auto overflow-hidden shadow-md">
                              <img
                                src={data.photoUrl}
                                alt="Profile"
                                style={{ transform: `scale(${data.photoZoom})` }}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-24 h-24 rounded-full border-2 border-slate-400 mx-auto flex items-center justify-center text-slate-300 text-xs">
                              No Photo
                            </div>
                          )}
                        </div>

                        <div className="space-y-2 text-[10.5px]">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 border-b border-amber-400/40 pb-1">
                            Contact
                          </h3>
                          <p className="flex items-center gap-2">
                            <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span>{data.phone}</span>
                          </p>
                          {data.email && (
                            <p className="flex items-center gap-2 break-all">
                              <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                              <span>{data.email}</span>
                            </p>
                          )}
                          <p className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                            <span className="leading-tight">{data.address}</span>
                          </p>
                        </div>

                        <div className="space-y-2 text-[10.5px]">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 border-b border-amber-400/40 pb-1">
                            Key Skills
                          </h3>
                          <div className="flex flex-wrap gap-1">
                            {data.computerSkills.map((sk, idx) => (
                              <span key={idx} className="bg-blue-900 text-slate-100 px-2 py-0.5 rounded text-[10px]">
                                {sk}
                              </span>
                            ))}
                          </div>
                          {data.typingSkill && (
                            <p className="text-[10px] text-slate-200 pt-1">
                              • {data.typingSkill}
                            </p>
                          )}
                          {data.otherSkills && (
                            <p className="text-[10px] text-slate-300 pt-0.5">
                              • {data.otherSkills}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5 text-[10.5px]">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 border-b border-amber-400/40 pb-1">
                            Languages
                          </h3>
                          <p className="text-slate-200 leading-relaxed">
                            {data.languages}
                          </p>
                        </div>

                        <div className="space-y-1 text-[10px] text-slate-200">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 border-b border-amber-400/40 pb-1">
                            Personal Details
                          </h3>
                          <p>DOB: {data.dob}</p>
                          <p>Father: {data.fatherName}</p>
                          <p>Gender: {data.gender}</p>
                          <p>Status: {data.maritalStatus}</p>
                          <p>Nationality: {data.nationality}</p>
                        </div>
                      </div>

                      <div className="text-[9px] text-slate-400 text-center pt-3 border-t border-blue-800">
                        Bapan Online Center
                      </div>
                    </div>

                    <div className="col-span-8 p-6 space-y-4 bg-white flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="border-b-2 border-slate-200 pb-3">
                          <h1 className="text-2xl font-black text-[#0f2b5c] tracking-tight uppercase">
                            {data.fullName}
                          </h1>
                          <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mt-0.5">
                            {data.isExperienced ? "Experienced Professional" : "Fresher Candidate"}
                          </p>
                        </div>

                        {data.objective && (
                          <div className="space-y-1">
                            <h2 className="text-xs font-black text-[#0f2b5c] uppercase tracking-wider flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 bg-amber-500 rounded-sm" />
                              Professional Summary
                            </h2>
                            <p className="text-[11px] text-slate-700 leading-relaxed pl-4">
                              {data.objective}
                            </p>
                          </div>
                        )}

                        <div className="space-y-2">
                          <h2 className="text-xs font-black text-[#0f2b5c] uppercase tracking-wider flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 bg-amber-500 rounded-sm" />
                            Education History
                          </h2>
                          <div className="pl-4 space-y-2.5 border-l-2 border-slate-200 ml-1.5">
                            {data.educations.map((edu, idx) => (
                              <div key={idx} className="relative">
                                <span className="w-2 h-2 rounded-full bg-[#0f2b5c] absolute -left-[21px] top-1" />
                                <div className="flex justify-between items-start">
                                  <h4 className="text-xs font-bold text-slate-900">
                                    {edu.name}
                                  </h4>
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-[#0f2b5c]">
                                    {edu.year}
                                  </span>
                                </div>
                                <p className="text-[10.5px] text-slate-600">
