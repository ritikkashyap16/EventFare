import "./TermsConditions.css";
import { Ban, ClipboardList, FileText, ScrollText, Shield, UserCheck } from "lucide-react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const META = [
  { label: "Jurisdiction", value: "India" },
  { label: "Entity", value: "Small Fare Services Pvt. Ltd." },
  { label: "Office", value: "Hyderabad, Telangana 500016" },
];

const REPRESENTATIONS = [
  "All registration information you submit will be true, accurate, current, and complete.",
  "You will maintain the accuracy of such information and promptly update it as necessary.",
  "You have the legal capacity and you agree to comply with these Terms of Use.",
  "You are not a minor in the jurisdiction in which you reside, or if a minor, you have received parental permission to use the Site.",
  "You will not access the Site through automated or non-human means, whether through a bot, script, or otherwise.",
  "You will not use the Site for any illegal or unauthorized purpose.",
  "Your use of the Site will not violate any applicable law or regulation.",
];

const PROHIBITED = [
  "Systematically retrieve data or other content from the Site to create or compile a collection, database, or directory without written permission from us.",
  "Trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account information such as user passwords.",
  "Circumvent, disable, or otherwise interfere with security-related features of the Site.",
  "Disparage, tarnish, or otherwise harm, in our opinion, us and/or the Site.",
  "Use any information obtained from the Site in order to harass, abuse, or harm another person.",
  "Make improper use of our support services or submit false reports of abuse or misconduct.",
  "Use the Site in a manner inconsistent with any applicable laws or regulations.",
  "Upload or transmit viruses, Trojan horses, or other malicious material that interferes with the Site.",
  "Engage in any automated use of the system, such as using scripts to send comments or messages.",
  "Delete the copyright or other proprietary rights notice from any Content.",
  "Attempt to impersonate another user or person or use the username of another user.",
];

const Strong = ({ children }) => <strong className="TermsConditions_strong">{children}</strong>;

const Warning = ({ children }) => <p className="TermsConditions_warning">{children}</p>;

const NumberedList = ({ items }) => (
  <ol className="TermsConditions_list">
    {items.map((text, index) => (
      <li key={text} className="TermsConditions_chip">
        <span className="TermsConditions_chip-mark TermsConditions_rep-num">{index + 1}</span>
        <span>{text}</span>
      </li>
    ))}
  </ol>
);

const ProhibitedList = ({ items }) => (
  <ul className="TermsConditions_list">
    {items.map((text) => (
      <li key={text} className="TermsConditions_chip TermsConditions_chip-danger">
        <span className="TermsConditions_chip-mark TermsConditions_red-cross" aria-hidden="true">
          ✕
        </span>
        <span>{text}</span>
      </li>
    ))}
  </ul>
);

const SECTIONS = [
  {
    title: "Agreement to Terms",
    Icon: FileText,
    content: (
      <>
        <p>
          These Terms of Use constitute a legally binding agreement made between you, whether
          personally or on behalf of an entity (“you”) and Small Fare Services Private Limited,
          doing business as EventsFare (“EventsFare,” “we,” “us,” or “our”), concerning your access
          to and use of the <Strong>eventsfare.com</Strong> website as well as any other media
          form, media channel, mobile website or mobile application related, linked, or otherwise
          connected thereto (collectively, the “Site”).
        </p>
        <p>
          We are registered in India and have our registered office at{" "}
          <Strong>7-1-458 Ameerpet, Hyderabad, Telangana 500016</Strong>. You agree that by
          accessing the Site, you have read, understood, and agreed to be bound by all of these
          Terms of Use.
        </p>
        <Warning>
          If you do not agree with all of these Terms of Use, then you are expressly prohibited
          from using the Site and you must discontinue use immediately.
        </Warning>
        <p>
          Supplemental terms and conditions or documents that may be posted on the Site from time
          to time are hereby expressly incorporated herein by reference. We reserve the right, in
          our sole discretion, to make changes or modifications to these Terms of Use at any time
          and for any reason.
        </p>
        <p>
          All users who are minors in the jurisdiction in which they reside (generally under the
          age of 18) must have the permission of, and be directly supervised by, their parent or
          guardian to use the Site.
        </p>
      </>
    ),
  },
  {
    title: "Intellectual Property Rights",
    Icon: Shield,
    content: (
      <>
        <p>
          Unless otherwise indicated, the Site is our proprietary property and all source code,
          databases, functionality, software, website designs, audio, video, text, photographs, and
          graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and
          logos contained therein (the “Marks”) are owned or controlled by us or licensed to us,
          and are protected by copyright and trademark laws.
        </p>
        <p>
          The Content and the Marks are provided on the Site <Strong>“AS IS”</Strong> for your
          information and personal use only. Except as expressly provided in these Terms of Use, no
          part of the Site and no Content or Marks may be copied, reproduced, aggregated,
          republished, uploaded, posted, publicly displayed, encoded, translated, transmitted,
          distributed, sold, licensed, or otherwise exploited for any commercial purpose
          whatsoever, without our express prior written permission.
        </p>
        <p>
          Provided that you are eligible to use the Site, you are granted a{" "}
          <Strong>limited license</Strong> to access and use the Site and to download or print a
          copy of any portion of the Content to which you have properly gained access solely for
          your personal, non-commercial use. We reserve all rights not expressly granted to you in
          and to the Site, the Content, and the Marks.
        </p>
      </>
    ),
  },
  {
    title: "User Representations",
    Icon: UserCheck,
    content: (
      <>
        <p>By using the Site, you represent and warrant that:</p>
        <NumberedList items={REPRESENTATIONS} />
        <p>
          If you provide any information that is untrue, inaccurate, not current, or incomplete, we
          have the right to suspend or terminate your account and refuse any and all current or
          future use of the Site.
        </p>
      </>
    ),
  },
  {
    title: "User Registration",
    Icon: ClipboardList,
    content: (
      <>
        <p>
          You may be required to register with the Site. You agree to keep your password
          confidential and will be responsible for all use of your account and password.
        </p>
        <p>
          We reserve the right to remove, reclaim, or change a username you select if we determine,
          in our sole discretion, that such username is inappropriate, obscene, or otherwise
          objectionable.
        </p>
      </>
    ),
  },
  {
    title: "Prohibited Activities",
    Icon: Ban,
    content: (
      <>
        <p>
          You may not access or use the Site for any purpose other than that for which we make the
          Site available. As a user of the Site, you agree not to:
        </p>
        <ProhibitedList items={PROHIBITED} />
      </>
    ),
  },
];

const SectionCard = ({ number, title, Icon, children }) => (
  <section className="TermsConditions_section-card" aria-labelledby={`terms-section-${number}`}>
    <header className="TermsConditions_section-header">
      <Icon className="TermsConditions_section-icon" size={26} strokeWidth={1.5} aria-hidden="true" />
      <span className="TermsConditions_section-num">{number}</span>
      <span className="TermsConditions_section-dot" aria-hidden="true">
        ·
      </span>
      <h2 className="TermsConditions_section-title" id={`terms-section-${number}`}>
        {title}
      </h2>
    </header>

    <div className="TermsConditions_section-body">{children}</div>
  </section>
);

export default function TermsConditions({ embedded = false, showFooter = false }) {
  return (
    <div className="TermsConditions_page">
      {!embedded && <Navbar />}

      <main className="TermsConditions_main">
       
        <header className="TermsConditions_header-card">
          <div className="TermsConditions_header-top">
            <div className="TermsConditions_title-left">
              <ScrollText className="TermsConditions_header-icon" size={40} strokeWidth={1.4} aria-hidden="true" />
              <div>
                <h1 className="TermsConditions_title">Terms &amp; Conditions</h1>
                <p className="TermsConditions_subtitle">EventsFare · Last updated: January 2025</p>
              </div>
            </div>

            <span className="TermsConditions_badge">
              <span className="TermsConditions_badge-dot" aria-hidden="true" />
              Legally Binding
            </span>
          </div>

          <dl className="TermsConditions_meta">
            {META.map(({ label, value }) => (
              <div key={label} className="TermsConditions_meta-item">
                <dt className="TermsConditions_meta-label">{label}</dt>
                <dd className="TermsConditions_meta-value">{value}</dd>
              </div>
            ))}
            <div className="TermsConditions_meta-item">
              <dt className="TermsConditions_meta-label">Sections</dt>
              <dd className="TermsConditions_meta-value">{SECTIONS.length} sections</dd>
            </div>
          </dl>
        </header>

        {SECTIONS.map(({ title, Icon, content }, index) => (
          <SectionCard
            key={title}
            number={String(index + 1).padStart(2, "0")}
            title={title}
            Icon={Icon}
          >
            {content}
          </SectionCard>
        ))}

        <p className="TermsConditions_copyright">
          © 2025 EventsFare Pvt. Ltd. All rights reserved · Unauthorized use is prohibited and
          punishable by law.
        </p>
      </main>

      {!embedded && showFooter && <Footer />}
    </div>
  );
}