import "./TermsConditions.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

// SVG Icons
const DocumentScrollIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d2e038" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 17V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2z" />
    <path d="M5 8h-2a1.5 1.5 0 0 1 0-3h2" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="9" y1="12" x2="15" y2="12" />
    <path d="M15 17c0 1.1.9 2 2 2h2" />
  </svg>
);

const SectionIcon = ({ iconType }) => {
  if (iconType === "handshake") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d2e038" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="12" x2="11" y2="12" />
        <line x1="8" y1="16" x2="16" y2="16" />
      </svg>
    );
  }
  if (iconType === "copyright") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d2e038" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    );
  }
  if (iconType === "users") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d2e038" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (iconType === "lock") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d2e038" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 2h6a1 1 0 0 1 1 1v1H8V3a1 1 0 0 1 1-1z" />
        <circle cx="9.5" cy="10" r="1" fill="#d2e038" />
        <line x1="12.5" y1="10" x2="15.5" y2="10" />
        <circle cx="9.5" cy="14" r="1" fill="#d2e038" />
        <line x1="12.5" y1="14" x2="15.5" y2="14" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d2e038" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    </svg>
  );
};

export default function TermsConditions({ embedded = false }) {
  return (
    <div className="TermsConditions_terms-page TermsConditions_all TermsConditions_div">
      {!embedded && <Navbar />}

      <main className="TermsConditions_terms-main-wrapper TermsConditions_all TermsConditions_main">
        {/* ==========================================
            HEADER METADATA CARD
        ========================================== */}
        <div className="TermsConditions_terms-header-card TermsConditions_all TermsConditions_div">
          <div className="TermsConditions_terms-header-top TermsConditions_all TermsConditions_div">
            <div className="TermsConditions_title-left TermsConditions_all TermsConditions_div">
              <div className="TermsConditions_icon-box-yellow TermsConditions_all TermsConditions_div">
                <DocumentScrollIcon />
              </div>
              <div className="TermsConditions_title-text TermsConditions_all TermsConditions_div">
                <h1 className="TermsConditions_all TermsConditions_h1">Terms & Conditions</h1>
                <p className="TermsConditions_all TermsConditions_p">EventsFare · Last updated: January 2025</p>
              </div>
            </div>

            <div className="TermsConditions_badge-yellow-binding TermsConditions_all TermsConditions_div">
              <span className="TermsConditions_dot TermsConditions_all TermsConditions_span">•</span>
              <span className="TermsConditions_all TermsConditions_span">Legally Binding</span>
            </div>
          </div>

          <div className="TermsConditions_terms-meta-grid TermsConditions_all TermsConditions_div">
            <div className="TermsConditions_meta-col TermsConditions_all TermsConditions_div">
              <span className="TermsConditions_meta-label TermsConditions_all TermsConditions_span">JURISDICTION</span>
              <span className="TermsConditions_meta-value TermsConditions_all TermsConditions_span">India</span>
            </div>
            <div className="TermsConditions_meta-col TermsConditions_all TermsConditions_div">
              <span className="TermsConditions_meta-label TermsConditions_all TermsConditions_span">ENTITY</span>
              <span className="TermsConditions_meta-value TermsConditions_all TermsConditions_span">Small Fare Services Pvt. Ltd.</span>
            </div>
            <div className="TermsConditions_meta-col TermsConditions_all TermsConditions_div">
              <span className="TermsConditions_meta-label TermsConditions_all TermsConditions_span">OFFICE</span>
              <span className="TermsConditions_meta-value TermsConditions_all TermsConditions_span">Hyderabad, Telangana 500016</span>
            </div>
            <div className="TermsConditions_meta-col no-border TermsConditions_all TermsConditions_div">
              <span className="TermsConditions_meta-label TermsConditions_all TermsConditions_span">SECTIONS</span>
              <span className="TermsConditions_meta-value TermsConditions_all TermsConditions_span">5 sections</span>
            </div>
          </div>
        </div>

        {/* ==========================================
            SECTION 01: AGREEMENT TO TERMS
        ========================================== */}
        <div className="TermsConditions_terms-section-card TermsConditions_all TermsConditions_div">
          <div className="TermsConditions_section-header-row TermsConditions_all TermsConditions_div">
            <div className="TermsConditions_section-title-wrap TermsConditions_all TermsConditions_div">
              <div className="TermsConditions_section-icon-box TermsConditions_all TermsConditions_div">
                <SectionIcon iconType="handshake" />
              </div>
              <span className="TermsConditions_section-num TermsConditions_all TermsConditions_span">01</span>
              <h2 className="TermsConditions_all TermsConditions_h2">Agreement to Terms</h2>
            </div>
          </div>

          <div className="TermsConditions_section-content-body TermsConditions_all TermsConditions_div">
            <p className="TermsConditions_all TermsConditions_p">
              These Terms of Use constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and Small Fare Services Private Limited, doing business as EventsFare (“EventsFare,” “we,” “us,” or “our”), concerning your access to and use of the <strong className="TermsConditions_all TermsConditions_strong">eventsfare.com</strong> website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the “Site”).
            </p>

            <p className="TermsConditions_all TermsConditions_p">
              We are registered in India and have our registered office at <strong className="TermsConditions_all TermsConditions_strong">7-1-458 Ameerpet, Hyderabad, Telangana 500016</strong>. You agree that by accessing the Site, you have read, understood, and agreed to be bound by all of these Terms of Use.
            </p>

            {/* Warning Olive Highlight Box */}
            <div className="TermsConditions_terms-warning-box TermsConditions_all TermsConditions_div">
              <p className="TermsConditions_all TermsConditions_p">
                If you do not agree with all of these Terms of Use, then you are expressly prohibited from using the Site and you must discontinue use immediately.
              </p>
            </div>

            <p className="TermsConditions_all TermsConditions_p">
              Supplemental terms and conditions or documents that may be posted on the Site from time to time are hereby expressly incorporated herein by reference. We reserve the right, in our sole discretion, to make changes or modifications to these Terms of Use at any time and for any reason.
            </p>

            <p className="TermsConditions_all TermsConditions_p">
              All users who are minors in the jurisdiction in which they reside (generally under the age of 18) must have the permission of, and be directly supervised by, their parent or guardian to use the Site.
            </p>
          </div>
        </div>

        {/* ==========================================
            SECTION 02: INTELLECTUAL PROPERTY RIGHTS
        ========================================== */}
        <div className="TermsConditions_terms-section-card TermsConditions_all TermsConditions_div">
          <div className="TermsConditions_section-header-row TermsConditions_all TermsConditions_div">
            <div className="TermsConditions_section-title-wrap TermsConditions_all TermsConditions_div">
              <div className="TermsConditions_section-icon-box TermsConditions_all TermsConditions_div">
                <SectionIcon iconType="copyright" />
              </div>
              <span className="TermsConditions_section-num TermsConditions_all TermsConditions_span">02</span>
              <h2 className="TermsConditions_all TermsConditions_h2">Intellectual Property Rights</h2>
            </div>
          </div>

          <div className="TermsConditions_section-content-body TermsConditions_all TermsConditions_div">
            <p className="TermsConditions_all TermsConditions_p">
              Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and logos contained therein (the “Marks”) are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
            </p>

            <p className="TermsConditions_all TermsConditions_p">
              The Content and the Marks are provided on the Site <strong className="TermsConditions_all TermsConditions_strong">“AS IS”</strong> for your information and personal use only. Except as expressly provided in these Terms of Use, no part of the Site and no Content or Marks may be copied, reproduced, aggregated, republished, uploaded, posted, publicly displayed, encoded, translated, transmitted, distributed, sold, licensed, or otherwise exploited for any commercial purpose whatsoever, without our express prior written permission.
            </p>

            <p className="TermsConditions_all TermsConditions_p">
              Provided that you are eligible to use the Site, you are granted a <strong className="TermsConditions_all TermsConditions_strong">limited license</strong> to access and use the Site and to download or print a copy of any portion of the Content to which you have properly gained access solely for your personal, non-commercial use. We reserve all rights not expressly granted to you in and to the Site, the Content, and the Marks.
            </p>
          </div>
        </div>

        {/* ==========================================
            SECTION 03: USER REPRESENTATIONS
        ========================================== */}
        <div className="TermsConditions_terms-section-card TermsConditions_all TermsConditions_div">
          <div className="TermsConditions_section-header-row TermsConditions_all TermsConditions_div">
            <div className="TermsConditions_section-title-wrap TermsConditions_all TermsConditions_div">
              <div className="TermsConditions_section-icon-box TermsConditions_all TermsConditions_div">
                <SectionIcon iconType="users" />
              </div>
              <span className="TermsConditions_section-num TermsConditions_all TermsConditions_span">03</span>
              <h2 className="TermsConditions_all TermsConditions_h2">User Representations</h2>
            </div>
          </div>

          <div className="TermsConditions_section-content-body TermsConditions_all TermsConditions_div">
            <p className="TermsConditions_all TermsConditions_p">By using the Site, you represent and warrant that:</p>

            <div className="TermsConditions_representations-list TermsConditions_all TermsConditions_div">
              <div className="TermsConditions_rep-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_rep-num TermsConditions_all TermsConditions_span">1</span>
                <span className="TermsConditions_all TermsConditions_span">All registration information you submit will be true, accurate, current, and complete.</span>
              </div>

              <div className="TermsConditions_rep-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_rep-num TermsConditions_all TermsConditions_span">2</span>
                <span className="TermsConditions_all TermsConditions_span">You will maintain the accuracy of such information and promptly update it as necessary.</span>
              </div>

              <div className="TermsConditions_rep-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_rep-num TermsConditions_all TermsConditions_span">3</span>
                <span className="TermsConditions_all TermsConditions_span">You have the legal capacity and you agree to comply with these Terms of Use.</span>
              </div>

              <div className="TermsConditions_rep-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_rep-num TermsConditions_all TermsConditions_span">4</span>
                <span className="TermsConditions_all TermsConditions_span">You are not a minor in the jurisdiction in which you reside, or if a minor, you have received parental permission to use the Site.</span>
              </div>

              <div className="TermsConditions_rep-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_rep-num TermsConditions_all TermsConditions_span">5</span>
                <span className="TermsConditions_all TermsConditions_span">You will not access the Site through automated or non-human means, whether through a bot, script, or otherwise.</span>
              </div>

              <div className="TermsConditions_rep-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_rep-num TermsConditions_all TermsConditions_span">6</span>
                <span className="TermsConditions_all TermsConditions_span">You will not use the Site for any illegal or unauthorized purpose.</span>
              </div>

              <div className="TermsConditions_rep-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_rep-num TermsConditions_all TermsConditions_span">7</span>
                <span className="TermsConditions_all TermsConditions_span">Your use of the Site will not violate any applicable law or regulation.</span>
              </div>
            </div>

            <p className="TermsConditions_mt-16 TermsConditions_all TermsConditions_p">
              If you provide any information that is untrue, inaccurate, not current, or incomplete, we have the right to suspend or terminate your account and refuse any and all current or future use of the Site.
            </p>
          </div>
        </div>

        {/* ==========================================
            SECTION 04: USER REGISTRATION
        ========================================== */}
        <div className="TermsConditions_terms-section-card TermsConditions_all TermsConditions_div">
          <div className="TermsConditions_section-header-row TermsConditions_all TermsConditions_div">
            <div className="TermsConditions_section-title-wrap TermsConditions_all TermsConditions_div">
              <div className="TermsConditions_section-icon-box TermsConditions_all TermsConditions_div">
                <SectionIcon iconType="lock" />
              </div>
              <span className="TermsConditions_section-num TermsConditions_all TermsConditions_span">04</span>
              <h2 className="TermsConditions_all TermsConditions_h2">User Registration</h2>
            </div>
          </div>

          <div className="TermsConditions_section-content-body TermsConditions_all TermsConditions_div">
            <p className="TermsConditions_all TermsConditions_p">
              You may be required to register with the Site. You agree to keep your password confidential and will be responsible for all use of your account and password.
            </p>

            <p className="TermsConditions_all TermsConditions_p">
              We reserve the right to remove, reclaim, or change a username you select if we determine, in our sole discretion, that such username is inappropriate, obscene, or otherwise objectionable.
            </p>
          </div>
        </div>

        {/* ==========================================
            SECTION 05: PROHIBITED ACTIVITIES
        ========================================== */}
        <div className="TermsConditions_terms-section-card TermsConditions_all TermsConditions_div">
          <div className="TermsConditions_section-header-row TermsConditions_all TermsConditions_div">
            <div className="TermsConditions_section-title-wrap TermsConditions_all TermsConditions_div">
              <div className="TermsConditions_section-icon-box TermsConditions_all TermsConditions_div">
                <SectionIcon iconType="prohibited" />
              </div>
              <span className="TermsConditions_section-num TermsConditions_all TermsConditions_span">05</span>
              <h2 className="TermsConditions_all TermsConditions_h2">Prohibited Activities</h2>
            </div>
          </div>

          <div className="TermsConditions_section-content-body TermsConditions_all TermsConditions_div">
            <p className="TermsConditions_all TermsConditions_p">
              You may not access or use the Site for any purpose other than that for which we make the Site available. As a user of the Site, you agree not to:
            </p>

            <div className="TermsConditions_prohibited-list TermsConditions_all TermsConditions_div">
              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Systematically retrieve data or other content from the Site to create or compile a collection, database, or directory without written permission from us.</span>
              </div>

              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account information such as user passwords.</span>
              </div>

              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Circumvent, disable, or otherwise interfere with security-related features of the Site.</span>
              </div>

              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Disparage, tarnish, or otherwise harm, in our opinion, us and/or the Site.</span>
              </div>

              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Use any information obtained from the Site in order to harass, abuse, or harm another person.</span>
              </div>

              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Make improper use of our support services or submit false reports of abuse or misconduct.</span>
              </div>

              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Use the Site in a manner inconsistent with any applicable laws or regulations.</span>
              </div>

              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Upload or transmit viruses, Trojan horses, or other malicious material that interferes with the Site.</span>
              </div>

              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Engage in any automated use of the system, such as using scripts to send comments or messages.</span>
              </div>

              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Delete the copyright or other proprietary rights notice from any Content.</span>
              </div>

              <div className="TermsConditions_prohibited-item-chip TermsConditions_all TermsConditions_div">
                <span className="TermsConditions_red-cross TermsConditions_all TermsConditions_span">✕</span>
                <span className="TermsConditions_all TermsConditions_span">Attempt to impersonate another user or person or use the username of another user.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Notice */}
        <div className="TermsConditions_terms-bottom-copyright TermsConditions_all TermsConditions_div">
          © 2025 EventsFare Pvt. Ltd. All rights reserved · Unauthorized use is prohibited and punishable by law.
        </div>
      </main>

      {!embedded && <Footer />}
    </div>
  );
}
