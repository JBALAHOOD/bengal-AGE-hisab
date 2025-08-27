import React, { useState, useEffect } from 'react';
import './AgeCalculator.css';

const AgeCalculator = () => {
  const [birthDate, setBirthDate] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [age, setAge] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    // SEO and Page Setup
    document.title = "বয়স ক্যালকুলেটর - অনলাইনে আপনার বয়স গণনা করুন | Bengali Age Calculator";

    // Helper function to create/update meta tags
    const setMetaTag = (name, content) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Set Meta Description & Keywords
    setMetaTag('description', 'সহজে আপনার জন্ম তারিখ থেকে বয়স গণনা করুন বছর, মাস ও দিনে। বিনামূল্যে অনলাইন বাংলা বয়স ক্যালকুলেটর। Calculate your exact age in Bengali.');
    setMetaTag('keywords', 'বয়স ক্যালকুলেটর, age calculator bengali, বয়স গণনা অনলাইন, bengali age calculator, বাংলা বয়স ক্যালকুলেটর, জন্ম তারিখ থেকে বয়স, age calculator bangladesh, বয়স নির্ণয়, online age calculator, বয়স হিসাব');

    // Add Bengali Font
    const fontLinkId = 'bengali-font';
    if (!document.getElementById(fontLinkId)) {
      const fontLink = document.createElement('link');
      fontLink.id = fontLinkId;
      fontLink.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap";
      fontLink.rel = "stylesheet";
      document.head.appendChild(fontLink);
    }

    // Set current date on component mount
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];
    setCurrentDate(formattedDate);
  }, []);

  const calculateAge = () => {
    if (!birthDate || !currentDate) return;
    
    setIsCalculating(true);
    
    setTimeout(() => {
      const birth = new Date(birthDate);
      const current = new Date(currentDate);
      
      let years = current.getFullYear() - birth.getFullYear();
      let months = current.getMonth() - birth.getMonth();
      let days = current.getDate() - birth.getDate();

      if (days < 0) {
        months--;
        const daysInLastMonth = new Date(current.getFullYear(), current.getMonth(), 0).getDate();
        days += daysInLastMonth;
      }

      if (months < 0) {
        years--;
        months += 12;
      }

      setAge({ years, months, days });
      setIsCalculating(false);
    }, 800);
  };

  const clearData = () => {
    setBirthDate('');
    setAge(null);
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];
    setCurrentDate(formattedDate);
  };

  const numberToBengali = (num) => {
    if (typeof num !== 'number') return '';
    const bengaliNumbers = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return num.toString().replace(/\d/g, (digit) => bengaliNumbers[digit]);
  };

  return (
    <div className="age-calculator">
      {/* Decorative background elements */}
      <div className="bg-decorations">
        <div className="bg-circle bg-circle-1"></div>
        <div className="bg-circle bg-circle-2"></div>
        <div className="bg-circle bg-circle-3"></div>
      </div>

      <div className="container">
        {/* Header */}
        <div className="header">
          <div className="icon-wrapper">
            <svg className="calendar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
          
          <h1 className="title">
            বয়স ক্যালকুলেটর
          </h1>
          
          <p className="subtitle">
            সহজে আপনার জন্ম তারিখ থেকে বয়স গণনা করুন বছর, মাস ও দিনে
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="calculator-card">
          <div className="form-group">
            <label htmlFor="birthDate" className="label">
              জন্ম তারিখ
              <svg className="heart-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </label>
            <input
              id="birthDate"
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="date-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="currentDate" className="label">
              বর্তমান তারিখ
            </label>
            <input
              id="currentDate"
              type="date"
              value={currentDate}
              onChange={(e) => setCurrentDate(e.target.value)}
              className="date-input"
            />
          </div>

          <div className="button-group">
            <button
              onClick={calculateAge}
              disabled={!birthDate || !currentDate || isCalculating}
              className="calculate-btn"
            >
              {isCalculating ? (
                <div className="loading-spinner"></div>
              ) : (
                'বয়স গণনা করুন'
              )}
            </button>

            <button
              onClick={clearData}
              className="clear-btn"
            >
              <svg className="reset-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="1,4 1,10 7,10"></polyline>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Results Display */}
        {age && (
          <div className="results-card">
            <h2 className="results-title">
              আপনার বয়স
            </h2>
            
            <div className="age-display">
              <div className="age-item">
                <div className="age-number years">
                  {numberToBengali(age.years)}
                </div>
                <div className="age-label">
                  বছর
                </div>
              </div>

              <div className="age-item">
                <div className="age-number months">
                  {numberToBengali(age.months)}
                </div>
                <div className="age-label">
                  মাস
                </div>
              </div>

              <div className="age-item">
                <div className="age-number days">
                  {numberToBengali(age.days)}
                </div>
                <div className="age-label">
                  দিন
                </div>
              </div>
            </div>

            <div className="summary">
              <p>
                আপনার বয়স <span className="highlight years-highlight">{numberToBengali(age.years)} বছর</span>, <span className="highlight months-highlight">{numberToBengali(age.months)} মাস</span> এবং <span className="highlight days-highlight">{numberToBengali(age.days)} দিন</span>
              </p>
            </div>
          </div>
        )}

        {/* SEO Content & Information Section */}
        <div className="info-section">
          {/* About Section */}
          <div className="info-card">
            <h2 className="info-title">
              বয়স ক্যালকুলেটর সম্পর্কে
            </h2>
            <div className="info-content">
              <p>
                আমাদের <strong>বাংলা বয়স ক্যালকুলেটর</strong> একটি সহজ এবং নির্ভুল অনলাইন টুল যা আপনাকে আপনার সঠিক বয়স জানতে সাহায্য করে। 
                এটি বিশেষভাবে <strong>বাংলাদেশ</strong> এবং <strong>পশ্চিমবঙ্গের</strong> মানুষদের জন্য ডিজাইন করা হয়েছে।
              </p>
              <p>
                আপনি কেবল আপনার <strong>জন্ম তারিখ</strong> দিয়ে আপনার বয়স <strong>বছর, মাস এবং দিনে</strong> জানতে পারবেন। 
                এটি সম্পূর্ণ বিনামূল্যে এবং কোনো রেজিস্ট্রেশনের প্রয়োজন নেই।
              </p>
            </div>
          </div>

          {/* Features Section */}
          <div className="info-card">
            <h3 className="info-title">
              বৈশিষ্ট্যসমূহ
            </h3>
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-dot emerald"></div>
                <div>
                  <h4 className="feature-title">সঠিক গণনা</h4>
                  <p className="feature-desc">বছর, মাস এবং দিনে নির্ভুল বয়স গণনা</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-dot amber"></div>
                <div>
                  <h4 className="feature-title">বাংলা সংখ্যা</h4>
                  <p className="feature-desc">ফলাফল বাংলা সংখ্যায় প্রদর্শিত হয়</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-dot emerald"></div>
                <div>
                  <h4 className="feature-title">মোবাইল ফ্রেন্ডলি</h4>
                  <p className="feature-desc">যেকোনো ডিভাইসে সহজে ব্যবহার করুন</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-dot amber"></div>
                <div>
                  <h4 className="feature-title">সম্পূর্ণ বিনামূল্যে</h4>
                  <p className="feature-desc">কোনো খরচ বা রেজিস্ট্রেশন নেই</p>
                </div>
              </div>
            </div>
          </div>

          {/* Useful Links Section */}
          <div className="info-card">
            <h3 className="info-title">
              গুরুত্বপূর্ণ লিংক এবং রিসোর্স
            </h3>
            <div className="links-grid">
              <div className="links-column">
                <h4 className="links-category">সরকারি সাইট</h4>
                <div className="links-list">
                  <a href="https://bangladesh.gov.bd" target="_blank" rel="noopener noreferrer" className="link emerald">• বাংলাদেশ সরকার</a>
                  <a href="https://bdris.gov.bd" target="_blank" rel="noopener noreferrer" className="link emerald">• জন্ম নিবন্ধন (BDRIS)</a>
                  <a href="https://www.educationboard.gov.bd" target="_blank" rel="noopener noreferrer" className="link emerald">• শিক্ষা বোর্ড</a>
                  <a href="https://www.du.ac.bd" target="_blank" rel="noopener noreferrer" className="link emerald">• ঢাকা বিশ্ববিদ্যালয়</a>
                </div>
              </div>
              
              <div className="links-column">
                <h4 className="links-category">সংবাদ ও তথ্য</h4>
                <div className="links-list">
                  <a href="https://bn.wikipedia.org" target="_blank" rel="noopener noreferrer" className="link amber">• বাংলা উইকিপিডিয়া</a>
                  <a href="https://prothomalo.com" target="_blank" rel="noopener noreferrer" className="link amber">• প্রথম আলো</a>
                  <a href="https://www.bbc.com/bengali" target="_blank" rel="noopener noreferrer" className="link amber">• বিবিসি বাংলা</a>
                  <a href="https://www.kalerkantho.com" target="_blank" rel="noopener noreferrer" className="link amber">• কালের কণ্ঠ</a>
                </div>
              </div>

              <div className="links-column">
                <h4 className="links-category">আন্তর্জাতিক রিসোর্স</h4>
                <div className="links-list">
                  <a href="https://www.timeanddate.com" target="_blank" rel="noopener noreferrer" className="link gray">• Time and Date</a>
                  <a href="https://time.is" target="_blank" rel="noopener noreferrer" className="link gray">• Time.is - সঠিক সময়</a>
                  <a href="https://www.worldbank.org" target="_blank" rel="noopener noreferrer" className="link gray">• বিশ্বব্যাংক</a>
                  <a href="https://www.un.org" target="_blank" rel="noopener noreferrer" className="link gray">• জাতিসংঘ</a>
                </div>
              </div>
            </div>
          </div>

          {/* Keywords Section for SEO */}
          <div className="info-card">
            <h3 className="info-title">
              জনপ্রিয় অনুসন্ধান
            </h3>
            <div className="keywords-container">
              {[
                'বয়স ক্যালকুলেটর',
                'age calculator',
                'বয়স গণনা',
                'জন্ম তারিখ',
                'বাংলা ক্যালকুলেটর',
                'age calculator bengali',
                'বয়স হিসাব',
                'online age calculator',
                'বয়স নির্ণয়',
                'bengali age calculator'
              ].map((keyword, index) => (
                <span key={index} className="keyword-tag">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p className="footer-text">
            সহজে আপনার সঠিক বয়স জানুন • দ্রুত এবং নির্ভুল
          </p>
          <div className="footer-info">
            <span>© ২০২৪ বয়স ক্যালকুলেটর</span>
            <span>•</span>
            <span>সব অধিকার সংরক্ষিত</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgeCalculator;