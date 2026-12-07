import React, { useState, useEffect, useRef } from "react";
import { 
  Download, Eye, Edit3, Plus, 
  Camera, PenTool, CheckCircle2, QrCode, ArrowRight
} from "lucide-react";

export default function SmartCVMaker() {
  const [lang, setLang] = useState("bn");
  const [activeTab, setActiveTab] = useState("edit");
  const [currentStep, setCurrentStep] = useState(1);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  const canvasRef = useRef(null);

  // ডিটেইলস ফাঁকা রাখা হলো
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem("bapan_smart_cv_pay_v1");
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn(e);
    }
    return {
      fullName: "",
      fatherName: "",
      dob: "",
      gender: "Male",
      nationality: "Indian",
      religion: "",
      maritalStatus: "Unmarried",
      phone: "",
      email: "",
      address: "",
      photoUrl: "",
      signatureUrl: "",
      educations: [
        {
          id: 1,
          name: "Madhyamik / 10th",
          board: "WBBSE",
          school: "",
          year: "",
          totalMarks: "",
          obtainedMarks: "",
          percentage: ""
        },
        {
          id: 2,
          name: "Higher Secondary (10+2)",
          board: "WBCHSE",
          school: "",
          year: "",
          totalMarks: "",
          obtainedMarks: "",
          percentage: ""
        }
      ],
      computerSkills: [],
      typingSkill: "",
      languages: "Bengali, English",
      isExperienced: false,
      experiences: [
        {
          id: 1,
          company: "",
          designation: "",
          duration: ""
        }
      ],
      objective: "To secure a responsible career opportunity where I can fully utilize my knowledge and skills for the success of the organization.",
      declaration: "I hereby declare that all the information provided above is true and correct to the best of my knowledge and belief.",
      place: "",
      date: new Date().toISOString().split("T")[0],
      selectedTemplate: "classic"
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem("bapan_smart_cv_pay_v1", JSON.stringify(data));
    } catch (err) {
      console.error(err);
    }
  }, [data]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const handleFieldChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setData((prev) => ({ ...prev, photoUrl: event.target.result }));
        showToast("Photo uploaded!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignatureUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setData((prev) => ({ ...prev, signatureUrl: event.target.result }));
        showToast("Signature uploaded!");
      };
      reader.readAsDataURL(file);
    }
  };

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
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
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
    const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#0f2b5c";
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const saveDrawnSign = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      setData((prev) => ({ ...prev, signatureUrl: canvas.toDataURL("image/png") }));
      setShowSignatureModal(false);
      showToast("Signature saved!");
    }
  };

  const handleEducationChange = (id, field, value) => {
    const updated = data.educations.map((item) => {
      if (item.id === id) {
        const next = { ...item, [field]: value };
        if (field === "totalMarks" || field === "obtainedMarks") {
          const tot = parseFloat(field === "totalMarks" ? value : next.totalMarks) || 0;
          const obt = parseFloat(field === "obtainedMarks" ? value : next.obtainedMarks) || 0;
          if (tot > 0 && obt >= 0) {
            next.percentage = ((obt / tot) * 100).toFixed(1);
          }
        }
        return next;
      }
      return item;
    });
    setData((prev) => ({ ...prev, educations: updated }));
  };

  const addEducationRow = () => {
    setData((prev) => ({
      ...prev,
      educations: [
        ...prev.educations,
        { id: Date.now(), name: "Graduation (B.A / B.Sc / B.Com)", board: "University Name", school: "", year: "", totalMarks: "", obtainedMarks: "", percentage: "" }
      ]
    }));
  };

  const removeEducationRow = (id) => {
    if (data.educations.length <= 1) return;
    setData((prev) => ({ ...prev, educations: prev.educations.filter((x) => x.id !== id) }));
  };

  const toggleSkill = (skill) => {
    setData((prev) => {
      const exists = prev.computerSkills.includes(skill);
      return {
        ...prev,
        computerSkills: exists ? prev.computerSkills.filter((s) => s !== skill) : [...prev.computerSkills, skill]
      };
    });
  };

  // ডাউনলোড চাপলে পেমেন্ট পপআপ খুলবে
  const handleInitiateDownload = () => {
    if (!data.fullName.trim()) {
      showToast(lang === "bn" ? "অনুগ্রহ করে আপনার নাম লিখুন" : "Please enter your name");
      setActiveTab("edit");
      setCurrentStep(1);
      return;
    }
    setShowPaymentModal(true);
  };

  // পেমেন্ট কনফার্ম হলে আসল PDF তৈরি হবে
  const handleExecutePdfDownload = () => {
    setShowPaymentModal(false);
    const element = document.getElementById("printable-cv-area");
    if (!element) return;
    setIsGeneratingPdf(true);

    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
    script.onload = () => {
      const opt = {
        margin: 5,
        filename: `${data.fullName.trim().replace(/\s+/g, '_')}_CV.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
      };
      window.html2pdf().set(opt).from(element).save().then(() => {
        setIsGeneratingPdf(false);
        showToast("CV Downloaded Successfully!");
      });
    };
    script.onerror = () => {
      setIsGeneratingPdf(false);
      window.print();
    };
    document.body.appendChild(script);
  };

  // UPI লিঙ্ক তৈরি করা হলো (অ্যামাউন্ট ২৫ টাকা ফিক্সড)
  const upiId = "7001794927@ybl";
  const upiName = "Bapan Online Center";
  const upiAmount = "25";
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=${upiId}%26pn=${encodeURIComponent(upiName)}%26am=${upiAmount}%26cu=INR`;

  const commonSkills = ["MS Word", "MS Excel", "PowerPoint", "Internet Browsing", "Data Entry", "Photoshop", "Tally Prime"];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans">
      
      {/* Header */}
      <header className="bg-[#0f2b5c] text-white shadow-md sticky top-0 z-40 border-b-2 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded bg-amber-500 text-slate-900 flex items-center justify-center font-black text-lg">
              B
            </div>
            <div>
              <span className="text-[10px] text-amber-300 font-bold block uppercase tracking-wider">
                Bapan Online Center
              </span>
              <h1 className="text-base sm:text-lg font-black leading-none">
                SMART CV MAKER
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "bn" ? "en" : "bn")}
              className="bg-slate-800 text-amber-400 font-bold px-2 py-1 rounded text-xs border border-slate-700"
            >
              {lang === "bn" ? "English" : "বাংলা"}
            </button>
            <button
              onClick={handleInitiateDownload}
              disabled={isGeneratingPdf}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded text-xs shadow flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isGeneratingPdf ? "..." : (lang === "bn" ? "ডাউনলোড PDF (₹25)" : "Download PDF (₹25)")}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Switcher */}
      <div className="lg:hidden bg-white border-b sticky top-[53px] z-30 grid grid-cols-2 text-center text-xs font-bold shadow-xs">
        <button
          onClick={() => setActiveTab("edit")}
          className={`py-2.5 flex items-center justify-center gap-1.5 ${activeTab === "edit" ? "text-[#0f2b5c] border-b-2 border-[#0f2b5c] bg-blue-50/50" : "text-slate-500"}`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>{lang === "bn" ? "ফর্ম পূরণ / এডিট" : "Fill Details"}</span>
        </button>
        <button
          onClick={() => setActiveTab("preview")}
          className={`py-2.5 flex items-center justify-center gap-1.5 ${activeTab === "preview" ? "text-[#0f2b5c] border-b-2 border-amber-500 bg-amber-50/50" : "text-slate-500"}`}
        >
          <Eye className="w-3.5 h-3.5 text-amber-600" />
          <span>{lang === "bn" ? "সিভি প্রিভিউ" : "Preview CV"}</span>
        </button>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto w-full px-3 py-4 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Left Form Column */}
          <div className={`lg:col-span-6 space-y-3 ${activeTab === "preview" ? "hidden lg:block" : "block"}`}>
            
            <div className="bg-white rounded-xl shadow-xs border p-2 flex overflow-x-auto gap-1 text-[11px] font-bold">
              {[
                { step: 1, label: lang === "bn" ? "১. পরিচয়" : "1. Info" },
                { step: 2, label: lang === "bn" ? "২. ছবি/সই" : "2. Media" },
                { step: 3, label: lang === "bn" ? "৩. শিক্ষা" : "3. Edu" },
                { step: 4, label: lang === "bn" ? "৪. দক্ষতা" : "4. Skills" },
                { step: 5, label: lang === "bn" ? "৫. কাজ" : "5. Work" }
              ].map((s) => (
                <button
                  key={s.step}
                  onClick={() => setCurrentStep(s.step)}
                  className={`flex-1 py-1.5 px-2 rounded whitespace-nowrap ${currentStep === s.step ? "bg-[#0f2b5c] text-amber-400" : "bg-slate-100 text-slate-700"}`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-xs border p-4 text-xs space-y-3">
              
              {currentStep === 1 && (
                <div className="space-y-3">
                  <h2 className="font-bold text-sm text-[#0f2b5c] border-b pb-1">
                    {lang === "bn" ? "ব্যক্তিগত তথ্য (Personal Info)" : "Personal Information"}
                  </h2>
                  <div>
                    <label className="block font-bold mb-1">{lang === "bn" ? "সম্পূর্ণ নাম" : "Full Name"} *</label>
                    <input
                      type="text"
                      value={data.fullName}
                      onChange={(e) => handleFieldChange("fullName", e.target.value)}
                      placeholder={lang === "bn" ? "যেমন: রাহুল শর্মা" : "e.g. Rahul Sharma"}
                      className="w-full border rounded p-2 uppercase font-bold text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-medium mb-1">{lang === "bn" ? "পিতার নাম" : "Father's Name"} *</label>
                      <input
                        type="text"
                        value={data.fatherName}
                        onChange={(e) => handleFieldChange("fatherName", e.target.value)}
                        placeholder={lang === "bn" ? "পিতার নাম লিখুন" : "Father's Name"}
                        className="w-full border rounded p-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-medium mb-1">{lang === "bn" ? "জন্ম তারিখ" : "DOB"} *</label>
                      <input
                        type="date"
                        value={data.dob}
                        onChange={(e) => handleFieldChange("dob", e.target.value)}
                        className="w-full border rounded p-1.5 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-[#0f2b5c] mb-1">
                        {lang === "bn" ? "লিঙ্গ (Gender)" : "Gender"} *
                      </label>
                      <select
                        value={data.gender}
                        onChange={(e) => handleFieldChange("gender", e.target.value)}
                        className="w-full border-2 border-blue-300 bg-white rounded p-2 text-xs font-semibold"
                      >
                        <option value="Male">{lang === "bn" ? "পুরুষ (Male)" : "Male"}</option>
                        <option value="Female">{lang === "bn" ? "মহিলা (Female)" : "Female"}</option>
                        <option value="Other">{lang === "bn" ? "অন্যান্য / রূপান্তরকামী" : "Other"}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-[#0f2b5c] mb-1">
                        {lang === "bn" ? "বৈবাহিক অবস্থা" : "Marital Status"} *
                      </label>
                      <select
                        value={data.maritalStatus}
                        onChange={(e) => handleFieldChange("maritalStatus", e.target.value)}
                        className="w-full border-2 border-blue-300 bg-white rounded p-2 text-xs font-semibold"
                      >
                        <option value="Unmarried">{lang === "bn" ? "অবিবাহিত (Single)" : "Unmarried"}</option>
                        <option value="Married">{lang === "bn" ? "বিবাহিত (Married)" : "Married"}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block font-medium mb-1">{lang === "bn" ? "ধর্ম (Religion)" : "Religion"}</label>
                      <input
                        type="text"
                        value={data.religion}
                        onChange={(e) => handleFieldChange("religion", e.target.value)}
                        placeholder="Hinduism / Islam / etc."
                        className="w-full border rounded p-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-medium mb-1">{lang === "bn" ? "মোবাইল নম্বর" : "Mobile"} *</label>
                      <input
                        type="tel"
                        value={data.phone}
                        onChange={(e) => handleFieldChange("phone", e.target.value)}
                        placeholder="10-digit Phone"
                        className="w-full border rounded p-1.5 text-xs font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium mb-1">{lang === "bn" ? "ইমেল (Email)" : "Email"}</label>
                    <input
                      type="email"
                      value={data.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      placeholder="name@example.com"
                      className="w-full border rounded p-1.5 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-1">{lang === "bn" ? "স্থায়ী ঠিকানা (Address)" : "Address"} *</label>
                    <textarea
                      rows={2}
                      value={data.address}
                      onChange={(e) => handleFieldChange("address", e.target.value)}
                      placeholder={lang === "bn" ? "গ্রাম, পোস্ট, থানা, জেলা, পিন কোড" : "Village, Post, P.S, District, State, PIN"}
                      className="w-full border rounded p-1.5 text-xs"
                    />
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-3">
                  <h2 className="font-bold text-sm text-[#0f2b5c] border-b pb-1">
                    {lang === "bn" ? "ছবি ও স্বাক্ষর" : "Photo & Signature"}
                  </h2>
                  <div className="border p-2.5 rounded bg-slate-50 flex items-center gap-3">
                    <div className="w-16 h-20 border border-dashed bg-white rounded flex items-center justify-center overflow-hidden">
                      {data.photoUrl ? <img src={data.photoUrl} alt="Photo" className="w-full h-full object-cover" /> : <Camera className="w-5 h-5 text-slate-400" />}
                    </div>
                    <div>
                      <span className="font-bold block mb-1">{lang === "bn" ? "পাসপোর্ট ছবি" : "Passport Photo"}</span>
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} className="text-xs" />
                    </div>
                  </div>
                  <div className="border p-2.5 rounded bg-slate-50 flex items-center gap-3">
                    <div className="w-24 h-12 border border-dashed bg-white rounded flex items-center justify-center overflow-hidden">
                      {data.signatureUrl ? <img src={data.signatureUrl} alt="Sign" className="max-h-full" /> : <PenTool className="w-5 h-5 text-slate-400" />}
                    </div>
                    <div className="space-y-1">
                      <input type="file" accept="image/*" onChange={handleSignatureUpload} className="text-xs block" />
                      <button
                        onClick={() => setShowSignatureModal(true)}
                        className="bg-amber-500 text-slate-900 font-bold px-2 py-0.5 rounded text-[11px]"
                      >
                        {lang === "bn" ? "স্ক্রিনে সই করুন" : "Draw on Screen"}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b pb-1">
                    <h2 className="font-bold text-sm text-[#0f2b5c]">
                      {lang === "bn" ? "শিক্ষাগত যোগ্যতা" : "Education"}
                    </h2>
                    <button onClick={addEducationRow} className="bg-[#0f2b5c] text-amber-400 px-2 py-0.5 rounded font-bold text-xs">
                      + Add
                    </button>
                  </div>
                  {data.educations.map((edu) => (
                    <div key={edu.id} className="p-2 border rounded bg-slate-50 space-y-1.5 relative">
                      {data.educations.length > 1 && (
                        <button onClick={() => removeEducationRow(edu.id)} className="absolute top-1 right-2 text-red-500 font-bold">
                          ✕
                        </button>
                      )}
                      <div className="grid grid-cols-2 gap-1.5">
                        <input
                          type="text"
                          value={edu.name}
                          onChange={(e) => handleEducationChange(edu.id, "name", e.target.value)}
                          placeholder="Exam Name"
                          className="border rounded p-1 bg-white font-bold"
                        />
                        <input
                          type="text"
                          value={edu.board}
                          onChange={(e) => handleEducationChange(edu.id, "board", e.target.value)}
                          placeholder="Board / Council"
                          className="border rounded p-1 bg-white"
                        />
                      </div>
                      <input
                        type="text"
                        value={edu.school}
                        onChange={(e) => handleEducationChange(edu.id, "school", e.target.value)}
                        placeholder="School / College Name"
                        className="w-full border rounded p-1 bg-white"
                      />
                      <div className="grid grid-cols-3 gap-1.5">
                        <input
                          type="text"
                          value={edu.year}
                          onChange={(e) => handleEducationChange(edu.id, "year", e.target.value)}
                          placeholder="Year"
                          className="border rounded p-1 bg-white"
                        />
                        <input
                          type="number"
                          value={edu.totalMarks}
                          onChange={(e) => handleEducationChange(edu.id, "totalMarks", e.target.value)}
                          placeholder="Total"
                          className="border rounded p-1 bg-white"
                        />
                        <input
                          type="number"
                          value={edu.obtainedMarks}
                          onChange={(e) => handleEducationChange(edu.id, "obtainedMarks", e.target.value)}
                          placeholder="Obtained"
                          className="border rounded p-1 bg-white"
                        />
                      </div>
                      <p className="font-bold text-emerald-800">
                        Score: {edu.percentage ? `${edu.percentage}%` : "0%"}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-3">
                  <h2 className="font-bold text-sm text-[#0f2b5c] border-b pb-1">
                    {lang === "bn" ? "কম্পিউটার জ্ঞান ও ভাষা" : "Skills & Languages"}
                  </h2>
                  <div className="flex flex-wrap gap-1">
                    {commonSkills.map((sk) => (
                      <button
                        key={sk}
                        type="button"
                        onClick={() => toggleSkill(sk)}
                        className={`px-2 py-1 rounded text-xs font-semibold ${data.computerSkills.includes(sk) ? "bg-[#0f2b5c] text-white" : "bg-slate-200 text-slate-700"}`}
                      >
                        {sk}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="block font-medium mb-1">{lang === "bn" ? "টাইপিং স্পিড" : "Typing"}</label>
                    <input
                      type="text"
                      value={data.typingSkill}
                      onChange={(e) => handleFieldChange("typingSkill", e.target.value)}
                      placeholder="e.g. 35 WPM in English"
                      className="w-full border rounded p-1.5"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">{lang === "bn" ? "জানা ভাষা" : "Languages"}</label>
                    <input
                      type="text"
                      value={data.languages}
                      onChange={(e) => handleFieldChange("languages", e.target.value)}
                      className="w-full border rounded p-1.5"
                    />
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-3">
                  <h2 className="font-bold text-sm text-[#0f2b5c] border-b pb-1">
                    {lang === "bn" ? "কাজের অভিজ্ঞতা ও ঘোষণা" : "Experience & Declaration"}
                  </h2>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleFieldChange("isExperienced", false)}
                      className={`p-2 rounded font-bold border ${!data.isExperienced ? "bg-[#0f2b5c] text-white" : "bg-slate-50"}`}
                    >
                      Fresher
                    </button>
                    <button
                      onClick={() => handleFieldChange("isExperienced", true)}
                      className={`p-2 rounded font-bold border ${data.isExperienced ? "bg-[#0f2b5c] text-white" : "bg-slate-50"}`}
                    >
                      Experienced
                    </button>
                  </div>
                  {data.isExperienced && (
                    <div className="p-2 border rounded bg-slate-50 space-y-1.5">
                      <input
                        type="text"
                        value={data.experiences[0]?.company || ""}
                        onChange={(e) => {
                          const ex = [...data.experiences];
                          ex[0] = { ...ex[0], company: e.target.value };
                          setData((prev) => ({ ...prev, experiences: ex }));
                        }}
                        placeholder="Company Name"
                        className="w-full border rounded p-1 bg-white"
                      />
                      <input
                        type="text"
                        value={data.experiences[0]?.designation || ""}
                        onChange={(e) => {
                          const ex = [...data.experiences];
                          ex[0] = { ...ex[0], designation: e.target.value };
                          setData((prev) => ({ ...prev, experiences: ex }));
                        }}
                        placeholder="Role / Designation"
                        className="w-full border rounded p-1 bg-white"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block font-medium mb-1">{lang === "bn" ? "ঘোষণাপত্র" : "Declaration"}</label>
                    <textarea
                      rows={2}
                      value={data.declaration}
                      onChange={(e) => handleFieldChange("declaration", e.target.value)}
                      className="w-full border rounded p-1.5 italic"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={data.place}
                      onChange={(e) => handleFieldChange("place", e.target.value)}
                      placeholder="Place"
                      className="border rounded p-1"
                    />
                    <input
                      type="date"
                      value={data.date}
                      onChange={(e) => handleFieldChange("date", e.target.value)}
                      className="border rounded p-1"
                    />
                  </div>
                </div>
              )}

              <div className="pt-2 border-t flex justify-between">
                {currentStep > 1 ? (
                  <button onClick={() => setCurrentStep((p) => p - 1)} className="border px-3 py-1 rounded">
                    Back
                  </button>
                ) : <div />}
                {currentStep < 5 ? (
                  <button onClick={() => setCurrentStep((p) => p + 1)} className="bg-[#0f2b5c] text-white px-4 py-1 rounded font-bold">
                    Next
                  </button>
                ) : (
                  <button onClick={() => setActiveTab("preview")} className="bg-emerald-600 text-white px-4 py-1 rounded font-bold">
                    Preview CV
                  </button>
                )}
              </div>

            </div>
          </div>

          {/* Right Preview Column */}
          <div className={`lg:col-span-6 space-y-3 ${activeTab === "edit" ? "hidden lg:block" : "block"}`}>
            
            <div className="bg-white p-3 rounded-xl border flex flex-wrap justify-between items-center gap-2 shadow-xs">
              <button
                onClick={() => {
                  setActiveTab("edit");
                  setCurrentStep(1);
                }}
                className="bg-blue-50 text-[#0f2b5c] border border-blue-200 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{lang === "bn" ? "তথ্যে পরিবর্তন করুন (Edit)" : "Edit Details"}</span>
              </button>

              <button
                onClick={handleInitiateDownload}
                disabled={isGeneratingPdf}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-1.5 rounded-lg text-xs shadow flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>{lang === "bn" ? "ডাউনলোড PDF (₹25)" : "DOWNLOAD CV (₹25)"}</span>
              </button>
            </div>

            <div className="bg-slate-300 p-2 rounded-xl overflow-x-auto flex justify-center shadow-inner">
              <div
                id="printable-cv-area"
                className="bg-white text-slate-900 w-[210mm] min-h-[297mm] p-8 relative text-[11px] leading-relaxed shadow"
                style={{ boxSizing: "border-box" }}
              >
                <div className="flex justify-between items-start border-b-2 border-[#0f2b5c] pb-3">
                  <div>
                    <h1 className="text-2xl font-black uppercase tracking-wider text-[#0f2b5c]">
                      {data.fullName || "YOUR FULL NAME"}
                    </h1>
                    <p className="text-[10px] font-bold text-slate-600">CURRICULUM VITAE</p>
                    <p className="text-[10px] text-slate-600 mt-1">
                      {data.phone ? `📞 ${data.phone}` : "📞 Mobile Number"} {data.email ? `| ✉️ ${data.email}` : ""}
                    </p>
                    <p className="text-[10px] text-slate-600">📍 {data.address || "Permanent Address"}</p>
                  </div>
                  {data.photoUrl ? (
                    <div className="w-20 h-24 border border-slate-400 p-0.5 bg-white shrink-0">
                      <img src={data.photoUrl} alt="Photo" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-20 h-24 border border-dashed border-slate-300 rounded flex items-center justify-center text-[10px] text-slate-400 shrink-0">
                      Affix Photo
                    </div>
                  )}
                </div>

                {data.objective && (
                  <div className="mt-3">
                    <h2 className="font-bold text-xs uppercase bg-slate-100 px-2 py-0.5 border-l-4 border-[#0f2b5c]">
                      Career Objective
                    </h2>
                    <p className="px-2 mt-1 text-slate-700">{data.objective}</p>
                  </div>
                )}

                <div className="mt-3">
                  <h2 className="font-bold text-xs uppercase bg-slate-100 px-2 py-0.5 border-l-4 border-[#0f2b5c]">
                    Academic Qualifications
                  </h2>
                  <table className="w-full border-collapse border border-slate-300 text-[10px] mt-1 text-center">
                    <thead>
                      <tr className="bg-slate-100">
                        <th className="border p-1">Exam</th>
                        <th className="border p-1">Board</th>
                        <th className="border p-1">School / College</th>
                        <th className="border p-1">Year</th>
                        <th className="border p-1">Marks</th>
                        <th className="border p-1">%</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.educations.map((edu) => (
                        <tr key={edu.id}>
                          <td className="border p-1 font-semibold">{edu.name || "-"}</td>
                          <td className="border p-1">{edu.board || "-"}</td>
                          <td className="border p-1">{edu.school || "-"}</td>
                          <td className="border p-1">{edu.year || "-"}</td>
                          <td className="border p-1">{edu.obtainedMarks ? `${edu.obtainedMarks}/${edu.totalMarks}` : "-"}</td>
                          <td className="border p-1 font-bold text-[#0f2b5c]">{edu.percentage ? `${edu.percentage}%` : "-"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-3">
                  <h2 className="font-bold text-xs uppercase bg-slate-100 px-2 py-0.5 border-l-4 border-[#0f2b5c]">
                    Skills & Competencies
                  </h2>
                  <p className="px-2 mt-1 text-slate-700">
                    <strong>Computer:</strong> {data.computerSkills.length > 0 ? data.computerSkills.join(", ") : "Basic Computer Operations"}
                  </p>
                  {data.typingSkill && <p className="px-2 text-slate-700"><strong>Typing:</strong> {data.typingSkill}</p>}
                </div>

                <div className="mt-3">
                  <h2 className="font-bold text-xs uppercase bg-slate-100 px-2 py-0.5 border-l-4 border-[#0f2b5c]">
                    Experience
                  </h2>
                  <div className="px-2 mt-1 text-slate-700">
                    {!data.isExperienced ? (
                      <p>Fresher (Ready to contribute with sincerity and dedication)</p>
                    ) : (
                      data.experiences.map((exp) => (
                        <p key={exp.id}><strong>{exp.designation || "Role"}</strong> at {exp.company || "Organization"} ({exp.duration || "Duration"})</p>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-3">
                  <h2 className="font-bold text-xs uppercase bg-slate-100 px-2 py-0.5 border-l-4 border-[#0f2b5c]">
                    Personal Details
                  </h2>
                  <div className="grid grid-cols-2 gap-1 px-2 mt-1 text-[10px]">
                    <p><strong>Father's Name:</strong> {data.fatherName || "-"}</p>
                    <p><strong>Date of Birth:</strong> {data.dob || "-"}</p>
                    <p><strong>Gender:</strong> {data.gender}</p>
                    <p><strong>Nationality:</strong> {data.nationality}</p>
                    <p><strong>Religion:</strong> {data.religion || "-"}</p>
                    <p><strong>Marital Status:</strong> {data.maritalStatus}</p>
                    <p><strong>Languages Known:</strong> {data.languages || "-"}</p>
                  </div>
                </div>

                <div className="mt-4 border-t pt-2 text-[9.5px] italic text-slate-600">
                  {data.declaration}
                </div>

                <div className="mt-6 flex justify-between items-end px-2">
                  <div>
                    <p>Place: {data.place || "...................."}</p>
                    <p>Date: {data.date}</p>
                  </div>
                  <div className="text-center">
                    {data.signatureUrl ? (
                      <img src={data.signatureUrl} alt="Sign" className="h-8 mx-auto object-contain mb-1" />
                    ) : (
                      <div className="h-8"></div>
                    )}
                    <p className="border-t border-slate-700 pt-0.5 font-bold text-[10px]">
                      Candidate Signature
                    </p>
                  </div>
                </div>

                <div className="text-center text-[9px] text-slate-400 mt-6 border-t pt-1">
                  Generated via SMART CV MAKER • Powered by Bapan Online Center
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* --- PAYMENT POPUP MODAL (₹25 UPI QR CODE) --- */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 text-center space-y-4 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-xs font-bold px-2 py-0.5 bg-amber-100 text-amber-900 rounded-full">
                One-Time Download Fee
              </span>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-base"
              >
                ✕
              </button>
            </div>

            <div>
              <h3 className="text-base font-extrabold text-[#0f2b5c]">
                Bapan Online Center
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                হাই-কোয়ালিটি PDF আনলক করতে স্ক্যান করে পে করুন
              </p>
              <div className="my-2">
                <span className="text-2xl font-black text-emerald-600">₹25</span>
                <span className="text-xs text-slate-400 ml-1">মাত্র</span>
              </div>
            </div>

            {/* QR Code Container */}
            <div className="flex justify-center">
              <div className="p-2 border-2 border-dashed border-[#0f2b5c] rounded-xl bg-white shadow-inner">
                <img
                  src={qrCodeUrl}
                  alt="PhonePe GPay UPI QR"
                  className="w-44 h-44 object-contain"
                />
              </div>
            </div>

            <div className="text-[11px] text-slate-600 space-y-0.5 bg-slate-50 p-2 rounded-lg border">
              <p className="font-semibold text-slate-800">PhonePe / GPay / Paytm / UPI</p>
              <p className="text-[10px] text-slate-500 font-mono">UPI ID: {upiId}</p>
            </div>

            {/* Pay Done & Download Button */}
            <div className="space-y-2 pt-1">
              <button
                onClick={handleExecutePdfDownload}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs shadow flex items-center justify-center gap-1.5 transition active:scale-95"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                <span>পেমেন্ট করেছি, সিভি ডাউনলোড করুন</span>
              </button>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-slate-400 text-[11px] hover:text-slate-600 block w-full"
              >
                পরে করব (Cancel)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Signature Modal */}
      {showSignatureModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-4 max-w-sm w-full space-y-3">
            <h3 className="font-bold text-sm text-[#0f2b5c]">Draw Signature</h3>
            <div className="border border-dashed border-slate-400 bg-white">
              <canvas
                ref={canvasRef}
                width={300}
                height={120}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="w-full h-28 bg-white cursor-crosshair block"
              />
            </div>
            <div className="flex justify-between">
              <button onClick={clearCanvas} className="text-xs border px-2 py-1 rounded">
                Clear
              </button>
              <div className="space-x-2">
                <button onClick={() => setShowSignatureModal(false)} className="text-xs text-slate-500">
                  Cancel
                </button>
                <button onClick={saveDrawnSign} className="text-xs bg-[#0f2b5c] text-white px-3 py-1 rounded font-bold">
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-full shadow">
          {toastMessage}
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#0f2b5c] text-white text-center py-2.5 text-xs border-t-2 border-amber-500 mt-4">
        Designed & Powered by <span className="text-amber-400 font-bold">Bapan Online Center</span>
      </footer>

    </div>
  );
}
