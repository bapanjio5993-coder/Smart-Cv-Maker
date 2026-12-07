import React, { useState, useRef } from 'react';

export default function App() {
  const [lang, setLang] = useState('bn'); // 'bn' or 'en'
  const [template, setTemplate] = useState('modern'); // 'modern', 'classic', 'minimal'
  const [photo, setPhoto] = useState(null);
  const [signature, setSignature] = useState(null);

  // Personal Info
  const [personal, setPersonal] = useState({
    name: '',
    fatherName: '',
    motherName: '',
    dob: '',
    gender: 'Male',
    maritalStatus: 'Unmarried',
    religion: 'Islam',
    nationality: 'Indian',
    mobile: '',
    email: '',
    address: '',
    experienceType: 'fresher', // 'fresher' or 'experienced'
    experienceDetails: '',
    skills: 'Computer Basics, MS Office, Internet Browsing',
    declaration: 'I hereby declare that all the information provided above is true and correct to the best of my knowledge.',
  });

  // Education list
  const [education, setEducation] = useState([
    { exam: 'Madhyamik', board: 'WBBSE', year: '', totalMarks: '', obtainedMarks: '', percent: '' },
    { exam: 'Higher Secondary', board: 'WBCHSE', year: '', totalMarks: '', obtainedMarks: '', percent: '' },
  ]);

  // Handle Photo & Signature Upload
  const handleImageUpload = (e, setter) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => setter(uploadEvent.target.result);
      reader.readAsDataURL(file);
    }
  };

  // Education Change with Auto Percentage
  const handleEduChange = (index, field, value) => {
    const updated = [...education];
    updated[index][field] = value;

    if (field === 'totalMarks' || field === 'obtainedMarks') {
      const total = parseFloat(field === 'totalMarks' ? value : updated[index].totalMarks);
      const obtained = parseFloat(field === 'obtainedMarks' ? value : updated[index].obtainedMarks);
      if (total > 0 && obtained >= 0) {
        updated[index].percent = ((obtained / total) * 100).toFixed(2) + '%';
      } else {
        updated[index].percent = '';
      }
    }
    setEducation(updated);
  };

  const addEducation = () => {
    setEducation([...education, { exam: '', board: '', year: '', totalMarks: '', obtainedMarks: '', percent: '' }]);
  };

  const removeEducation = (index) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  // Print / Save to PDF
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-2 sm:p-6 text-slate-800 font-sans print:p-0 print:bg-white">
      {/* Top Header - Online Center Branding */}
      <header className="max-w-6xl mx-auto bg-blue-900 text-white p-4 rounded-xl shadow-md mb-6 flex flex-wrap justify-between items-center print:hidden">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-wide text-yellow-400">SMART CV MAKER</h1>
          <p className="text-xs sm:text-sm text-slate-200">Bapan Online Center Digital Assistance</p>
        </div>
        <div className="flex gap-2 items-center mt-3 sm:mt-0">
          <button
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className="px-3 py-1.5 bg-yellow-500 hover:bg-yellow-400 text-blue-950 font-bold rounded text-xs transition"
          >
            {lang === 'bn' ? 'English Interface' : 'বাংলা ইন্টারফেস'}
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-1.5 bg-green-600 hover:bg-green-500 text-white font-bold rounded text-xs flex items-center gap-1 shadow transition"
          >
            🖨️ {lang === 'bn' ? 'PDF ডাউনলোড / প্রিন্ট' : 'Download PDF / Print'}
          </button>
        </div>
      </header>

      {/* Main Grid: Left Editor & Right Live Preview */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 print:block">
        
        {/* Editor Form (Hidden on Print) */}
        <div className="lg:col-span-5 bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-4 print:hidden">
          <h2 className="font-bold text-lg text-blue-900 border-b pb-2">
            {lang === 'bn' ? 'প্রয়োজনীয় তথ্য পূরণ করুন' : 'Fill Your Information'}
          </h2>

          {/* Template Selection */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">
              {lang === 'bn' ? 'টেমপ্লেট সিলেক্ট করুন' : 'Select Template'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['modern', 'classic', 'minimal'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTemplate(t)}
                  className={`py-1.5 px-2 text-xs font-semibold rounded border capitalize transition ${
                    template === t ? 'bg-blue-900 text-yellow-400 border-blue-900' : 'bg-slate-50 text-slate-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Image & Signature Upload */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">
                {lang === 'bn' ? 'পাসপোর্ট ছবি' : 'Photo'}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, setPhoto)}
                className="text-xs w-full file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:bg-blue-50 file:text-blue-900"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">
                {lang === 'bn' ? 'স্বাক্ষর (Signature)' : 'Signature'}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, setSignature)}
                className="text-xs w-full file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:bg-blue-50 file:text-blue-900"
              />
            </div>
          </div>

          {/* Personal Inputs */}
          <div className="space-y-2">
            <input
              type="text"
              placeholder={lang === 'bn' ? 'পূর্ণ নাম' : 'Full Name'}
              value={personal.name}
              onChange={(e) => setPersonal({ ...personal, name: e.target.value })}
              className="w-full text-xs p-2 border rounded focus:ring-1 focus:ring-blue-900 outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder={lang === 'bn' ? 'পিতার নাম' : "Father's Name"}
                value={personal.fatherName}
                onChange={(e) => setPersonal({ ...personal, fatherName: e.target.value })}
                className="text-xs p-2 border rounded focus:ring-1 focus:ring-blue-900 outline-none"
              />
              <input
                type="text"
                placeholder={lang === 'bn' ? 'মাতার নাম' : "Mother's Name"}
                value={personal.motherName}
                onChange={(e) => setPersonal({ ...personal, motherName: e.target.value })}
                className="text-xs p-2 border rounded focus:ring-1 focus:ring-blue-900 outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={personal.dob}
                onChange={(e) => setPersonal({ ...personal, dob: e.target.value })}
                className="text-xs p-2 border rounded focus:ring-1 focus:ring-blue-900 outline-none"
              />
              <input
                type="text"
                placeholder={lang === 'bn' ? 'মোবাইল নম্বর' : 'Mobile Number'}
                value={personal.mobile}
                onChange={(e) => setPersonal({ ...personal, mobile: e.target.value })}
                className="text-xs p-2 border rounded focus:ring-1 focus:ring-blue-900 outline-none"
              />
            </div>
            <input
              type="email"
              placeholder={lang === 'bn' ? 'ইমেল আইডি' : 'Email Address'}
              value={personal.email}
              onChange={(e) => setPersonal({ ...personal, email: e.target.value })}
              className="w-full text-xs p-2 border rounded focus:ring-1 focus:ring-blue-900 outline-none"
            />
            <textarea
              rows="2"
              placeholder={lang === 'bn' ? 'সম্পূর্ণ ঠিকানা (গ্রাম, ডাকঘর, থানা, জেলা, পিন)' : 'Address Details'}
              value={personal.address}
              onChange={(e) => setPersonal({ ...personal, address: e.target.value })}
              className="w-full text-xs p-2 border rounded focus:ring-1 focus:ring-blue-900 outline-none"
            ></textarea>
          </div>

          {/* Experience / Fresher Toggle */}
          <div className="pt-2 border-t">
            <label className="text-xs font-semibold text-slate-600 block mb-1">
              {lang === 'bn' ? 'কাজের অভিজ্ঞতা' : 'Experience Type'}
            </label>
            <div className="flex gap-4 text-xs">
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="exp"
                  value="fresher"
                  checked={personal.experienceType === 'fresher'}
                  onChange={() => setPersonal({ ...personal, experienceType: 'fresher' })}
                />
                Fresher
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="exp"
                  value="experienced"
                  checked={personal.experienceType === 'experienced'}
                  onChange={() => setPersonal({ ...personal, experienceType: 'experienced' })}
                />
                Experienced
              </label>
            </div>
            {personal.experienceType === 'experienced' && (
              <textarea
                rows="2"
                placeholder={lang === 'bn' ? 'অভিজ্ঞতার বিবরণ দিন' : 'Enter experience details'}
                value={personal.experienceDetails}
                onChange={(e) => setPersonal({ ...personal, experienceDetails: e.target.value })}
                className="w-full text-xs p-2 mt-2 border rounded focus:ring-1 focus:ring-blue-900 outline-none"
              ></textarea>
            )}
          </div>

          {/* Education Details Section */}
          <div className="pt-2 border-t">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-600">
                {lang === 'bn' ? 'শিক্ষাগত যোগ্যতা (Auto %)' : 'Education (Auto %)'}
              </label>
              <button
                onClick={addEducation}
                className="text-[11px] text-blue-800 font-bold hover:underline"
              >
                + Add More
              </button>
            </div>
            {education.map((edu, idx) => (
              <div key={idx} className="p-2 mb-2 bg-slate-50 border rounded text-xs space-y-1 relative">
                <div className="grid grid-cols-3 gap-1">
                  <input
                    type="text"
                    placeholder="Exam"
                    value={edu.exam}
                    onChange={(e) => handleEduChange(idx, 'exam', e.target.value)}
                    className="p-1 border rounded"
                  />
                  <input
                    type="text"
                    placeholder="Board"
                    value={edu.board}
                    onChange={(e) => handleEduChange(idx, 'board', e.target.value)}
                    className="p-1 border rounded"
                  />
                  <input
                    type="text"
                    placeholder="Year"
                    value={edu.year}
                    onChange={(e) => handleEduChange(idx, 'year', e.target.value)}
                    className="p-1 border rounded"
                  />
                </div>
                <div className="grid grid-cols-3 gap-1">
                  <input
                    type="number"
                    placeholder="Total Marks"
                    value={edu.totalMarks}
                    onChange={(e) => handleEduChange(idx, 'totalMarks', e.target.value)}
                    className="p-1 border rounded"
                  />
                  <input
                    type="number"
                    placeholder="Obtained"
                    value={edu.obtainedMarks}
                    onChange={(e) => handleEduChange(idx, 'obtainedMarks', e.target.value)}
                    className="p-1 border rounded"
                  />
                  <div className="p-1 bg-yellow-100 text-slate-800 rounded font-semibold text-center">
                    {edu.percent || '0%'}
                  </div>
                </div>
                {education.length > 1 && (
                  <button
                    onClick={() => removeEducation(idx)}
                    className="text-[10px] text-red-600 hover:underline block text-right w-full"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Skills */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Skills</label>
            <input
              type="text"
              value={personal.skills}
              onChange={(e) => setPersonal({ ...personal, skills: e.target.value })}
              className="w-full text-xs p-2 border rounded focus:ring-1 focus:ring-blue-900 outline-none"
            />
          </div>
        </div>

        {/* Live A4 CV Preview (Print View) */}
        <div className="lg:col-span-7 flex justify-center">
          <div
            id="cv-preview-area"
            className="w-full max-w-[210mm] min-h-[297mm] bg-white p-8 shadow-lg border border-slate-300 relative print:shadow-none print:border-none print:w-[210mm] print:h-[297mm] print:p-8"
          >
            {/* Template Header */}
            <div className={`pb-4 border-b-2 flex justify-between items-start ${
              template === 'modern' ? 'border-blue-900' : template === 'classic' ? 'border-slate-800' : 'border-yellow-500'
            }`}>
              <div>
                <h1 className="text-2xl font-black text-slate-900 uppercase tracking-wider">
                  {personal.name || 'YOUR FULL NAME'}
                </h1>
                <p className="text-xs text-slate-600 font-semibold tracking-wide uppercase mt-1">
                  {personal.experienceType === 'experienced' ? 'Professional Curriculum Vitae' : 'Fresher Curriculum Vitae'}
                </p>
                <div className="text-xs text-slate-600 mt-2 space-y-0.5">
                  {personal.mobile && <p>📞 Mobile: {personal.mobile}</p>}
                  {personal.email && <p>✉️ Email: {personal.email}</p>}
                  {personal.address && <p>📍 Address: {personal.address}</p>}
                </div>
              </div>
              {photo && (
                <div className="w-24 h-28 border-2 border-slate-300 p-0.5 rounded overflow-hidden shadow-sm">
                  <img src={photo} alt="Profile" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            {/* Personal Details Section */}
            <div className="mt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-800 px-2 py-1 mb-2">
                Personal Information
              </h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-700">
                <p><span className="font-semibold">Father's Name:</span> {personal.fatherName || '---'}</p>
                <p><span className="font-semibold">Mother's Name:</span> {personal.motherName || '---'}</p>
                <p><span className="font-semibold">Date of Birth:</span> {personal.dob || '---'}</p>
                <p><span className="font-semibold">Nationality:</span> {personal.nationality}</p>
                <p><span className="font-semibold">Gender:</span> {personal.gender}</p>
                <p><span className="font-semibold">Religion:</span> {personal.religion}</p>
              </div>
            </div>

            {/* Education Table */}
            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-800 px-2 py-1 mb-2">
                Academic Qualification
              </h3>
              <table className="w-full text-left text-xs border-collapse border border-slate-300">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="border border-slate-300 p-1.5">Exam</th>
                    <th className="border border-slate-300 p-1.5">Board/Univ</th>
                    <th className="border border-slate-300 p-1.5">Year</th>
                    <th className="border border-slate-300 p-1.5 text-center">Marks</th>
                    <th className="border border-slate-300 p-1.5 text-center">%</th>
                  </tr>
                </thead>
                <tbody>
                  {education.map((edu, idx) => (
                    <tr key={idx}>
                      <td className="border border-slate-300 p-1.5 font-medium">{edu.exam || '---'}</td>
                      <td className="border border-slate-300 p-1.5">{edu.board || '---'}</td>
                      <td className="border border-slate-300 p-1.5">{edu.year || '---'}</td>
                      <td className="border border-slate-300 p-1.5 text-center">
                        {edu.obtainedMarks ? `${edu.obtainedMarks}/${edu.totalMarks}` : '---'}
                      </td>
                      <td className="border border-slate-300 p-1.5 text-center font-bold text-slate-900">
                        {edu.percent || '---'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Work Experience */}
            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-800 px-2 py-1 mb-2">
                Work Experience
              </h3>
              <p className="text-xs text-slate-700">
                {personal.experienceType === 'fresher'
                  ? 'Fresher (Eager to learn and apply technical and professional skills in a dynamic environment).'
                  : personal.experienceDetails || '---'}
              </p>
            </div>

            {/* Skills */}
            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-800 px-2 py-1 mb-2">
                Key Skills & Competencies
              </h3>
              <p className="text-xs text-slate-700">{personal.skills || '---'}</p>
            </div>

            {/* Declaration & Signature */}
            <div className="mt-8 pt-4 border-t border-slate-200">
              <p className="text-[11px] text-slate-600 italic">{personal.declaration}</p>
              <div className="mt-6 flex justify-between items-end">
                <div className="text-xs text-slate-700">
                  <p>Date: ____________</p>
                  <p className="mt-1">Place: ____________</p>
                </div>
                <div className="text-center">
                  {signature ? (
                    <div className="w-28 h-10 mb-1 flex items-center justify-center">
                      <img src={signature} alt="Signature" className="max-h-full max-w-full object-contain" />
                    </div>
                  ) : (
                    <div className="w-28 h-8"></div>
                  )}
                  <p className="text-xs font-semibold border-t border-slate-400 pt-1">
                    Signature of Candidate
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
