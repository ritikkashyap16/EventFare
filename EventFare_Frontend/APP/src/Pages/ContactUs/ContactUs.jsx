import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CircleHelp,
  Clock,
  Mail,
  MapPin,
  Paperclip,
  PhoneCall,
  Send,
} from "lucide-react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import phoneImg from "../../assets/contact_phone.png";


const CONTACT_ENDPOINT = `${import.meta.env.VITE_API_URL ?? ""}/api/contact`;

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_FILES = ".pdf,.png,.jpg,.jpeg,.doc,.docx";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES = { firstName: "", lastName: "", email: "", message: "" };

const focusRing ="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const linkText = `transition-colors hover:text-[#fcfc65] ${focusRing}`;

const INFO_CARDS = [
  {
    Icon: Mail,
    label: "Email Us",
    primary: (
      <>
        <a href="mailto:enquiry@eventsfare.com" className={linkText}>
          enquiry@eventsfare.com
        </a>{" "}
        /
        <br />
        <a href="mailto:support@eventsfare.com" className={linkText}>
          support@eventsfare.com
        </a>
      </>
    ),
  },
  {
    Icon: PhoneCall,
    label: "Call Us",
    primary: (
      <a href="tel:+918815983268" className={linkText}>
        +91- 8815983268
      </a>
    ),
    secondary: "Mon – Sat, 9 AM – 9 PM",
  },
  {
    Icon: MapPin,
    label: "Visit Us",
    primary: "7-1-458 Ameerpet",
    secondary: "Hyderabad, Telangana 500016",
  },
  {
    Icon: Clock,
    label: "Support Hours",
    primary: "Monday to Saturday",
    secondary: "24 hours",
  },
];

const InfoCard = ({ Icon, label, primary, secondary }) => (
  <li className="flex items-start gap-[17px] rounded-[14px] border border-[#222228] bg-[#141418] px-[22px] py-5">
    <Icon className="mt-1 h-8 w-8 shrink-0 text-[#fcfc65]" strokeWidth={1.4} aria-hidden="true" />
    <div className="min-w-0">
      <h3 className="text-[15px] font-bold uppercase tracking-[0.06em] text-[#fcfc65]">{label}</h3>
      <div className="mt-2 break-words text-[14.5px] font-bold leading-6 text-white">{primary}</div>
      {secondary && <p className="mt-0.5 text-[13px] text-[#9797aa]">{secondary}</p>}
    </div>
  </li>
);

const Field = ({ id, label, error, children }) => (
  <div>
    <label htmlFor={id} className="mb-2.5 block pl-[15px] text-[13px] font-bold text-[#bcbcc6]">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} role="alert" className="mt-1.5 pl-[15px] text-[12px] text-red-400">
        {error}
      </p>
    )}
  </div>
);

const inputClass =
  "w-full rounded-xl border border-[#25252c] bg-[#0e0e11] px-4 text-sm text-white placeholder:text-[#878788] outline-none transition focus:border-[#fcfc65]/70 focus:ring-1 focus:ring-[#fcfc65]/40 aria-[invalid=true]:border-red-400/70 sm:px-8";

const validate = (values) => {
  const errors = {};
  if (!values.firstName.trim()) errors.firstName = "Please enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Please enter your last name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (values.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
  return errors;
};

export default function ContactUs() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState("idle");
  const fileInputRef = useRef(null);

  const setValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
    if (status !== "sending") setStatus("idle");
  };

  const handleFile = (event) => {
    const picked = event.target.files?.[0];
    event.target.value = "";
    if (!picked) return;

    if (picked.size > MAX_FILE_SIZE) {
      setFile(null);
      setFileError("File is too large. Maximum size is 5 MB.");
      return;
    }
    setFileError("");
    setFile(picked);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      const body = new FormData();
      Object.entries(values).forEach(([key, value]) => body.append(key, value.trim()));
      if (file) body.append("attachment", file);

      const response = await fetch(CONTACT_ENDPOINT, { method: "POST", body });
      if (!response.ok) throw new Error("Request failed");

      setStatus("success");
      setValues(INITIAL_VALUES);
      setFile(null);
    } catch {
      setStatus("error");
    }
  };

  const isSending = status === "sending";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0e] to-[#000007] font-['Inter'] text-white">
      <Navbar />

      <main className="relative mx-auto w-[92vw] max-w-[1135px] pb-24 pt-[clamp(7.5rem,17vw,15.3rem)] lg:w-[79vw]">
        {phoneImg && (
          <img
            src={phoneImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-[59px] top-[142px] hidden w-[150px] lg:block"
          />
        )}

        <header>
          <h1 className="text-[clamp(2.6rem,4.4vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.045em]">
            We&apos;re here <span className="text-[#fcfc65]">to help.</span>
          </h1>
          <p className="mt-5 max-w-[48rem] text-[clamp(0.95rem,1.2vw,1.1rem)] text-[#9797aa]">
            Have a question, need support, or want to share feedback? Our team is ready to assist
            you.
          </p>
        </header>

        <h2 className="mb-6 mt-[clamp(3.5rem,6.1vw,5.5rem)] text-[clamp(2rem,2.9vw,2.6rem)] font-extrabold leading-tight tracking-[-0.045em]">
          Contact Us
        </h2>

        <div className="grid gap-6 lg:grid-cols-[34fr_66fr] lg:items-start">
          <div className="flex flex-col gap-6">
            <ul className="flex flex-col gap-4">
              {INFO_CARDS.map((card) => (
                <InfoCard key={card.label} {...card} />
              ))}
            </ul>

            <aside className="flex items-start gap-[17px] rounded-[14px] border border-[#26261c] bg-[#0d0d12] px-[22px] py-6">
              <CircleHelp className="mt-1 h-8 w-8 shrink-0 text-[#fcfc65]" strokeWidth={1.4} aria-hidden="true" />
              <div>
                <h3 className="text-[14.5px] font-bold text-white">Check our FAQs first</h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-[#9797aa]">
                  Most common questions are answered in our help center. Saves you time.
                </p>
                <Link
                  to="/faq"
                  className={`mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#fcfc65] no-underline transition-opacity hover:opacity-80 ${focusRing}`}
                >
                  Visit Help Center
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          <section
            aria-labelledby="contact-form-title"
            className="overflow-hidden rounded-[24px] border border-[#222228] bg-[#141418]"
          >
            <header className="flex items-center gap-4 border-b border-[#25252c] px-6 py-8 sm:px-[35px]">
              <Send className="h-9 w-9 shrink-0 text-[#fcfc65]" strokeWidth={1.2} aria-hidden="true" />
              <div>
                <h2 id="contact-form-title" className="text-2xl font-bold leading-tight">
                  Send us a message
                </h2>
                <p className="mt-1 text-[13px] text-[#a6a6b9]">
                  Fill in the details below and we&apos;ll get back to you soon.
                </p>
              </div>
            </header>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-[22px] px-6 pb-7 pt-8 sm:px-[33px]"
            >
              <div className="grid gap-[22px] sm:grid-cols-2 sm:gap-[18px]">
                <Field id="firstName" label="First Name" error={errors.firstName}>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={values.firstName}
                    onChange={(e) => setValue("firstName", e.target.value)}
                    placeholder="Enter your first name"
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby={errors.firstName ? "firstName-error" : undefined}
                    className={`${inputClass} h-[47px]`}
                  />
                </Field>

                <Field id="lastName" label="Last Name" error={errors.lastName}>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={values.lastName}
                    onChange={(e) => setValue("lastName", e.target.value)}
                    placeholder="Enter your last name"
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby={errors.lastName ? "lastName-error" : undefined}
                    className={`${inputClass} h-[47px]`}
                  />
                </Field>
              </div>

              <Field id="email" label="Email Address" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => setValue("email", e.target.value)}
                  placeholder="Enter your email address"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`${inputClass} h-[47px]`}
                />
              </Field>

              <Field id="message" label="Message" error={errors.message}>
                <textarea
                  id="message"
                  name="message"
                  value={values.message}
                  onChange={(e) => setValue("message", e.target.value)}
                  placeholder="Type your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${inputClass} h-[180px] resize-none py-4`}
                />
              </Field>

              <div className="!mt-[30px]">
                <div className="flex flex-col gap-[17px] sm:flex-row">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={ACCEPTED_FILES}
                    onChange={handleFile}
                    className="sr-only"
                    tabIndex={-1}
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`inline-flex h-[50px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] border-0 bg-white px-5 text-[13px] font-bold text-black transition-opacity hover:opacity-90 ${focusRing}`}
                  >
                    <Paperclip size={14} aria-hidden="true" />
                    Attach Document
                  </button>

                  <button
                    type="submit"
                    disabled={isSending}
                    className={`inline-flex h-[50px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[10px] border-0 bg-gradient-to-b from-[#f0c96b] via-[#e3b752] to-[#d4a236] text-sm font-bold text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
                  >
                    <Send size={15} aria-hidden="true" />
                    {isSending ? "Sending..." : "Send Your Request"}
                  </button>
                </div>

                {file && (
                  <p className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-[#bcbcc6]">
                    <Paperclip size={13} aria-hidden="true" />
                    <span className="break-all">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => setFile(null)}
                      className={`cursor-pointer border-0 bg-transparent p-0 text-[#fcfc65] underline ${focusRing}`}
                    >
                      Remove
                    </button>
                  </p>
                )}
                {fileError && (
                  <p role="alert" className="mt-3 text-[12px] text-red-400">
                    {fileError}
                  </p>
                )}

                <div aria-live="polite" className="mt-3 text-[13px]">
                  {status === "success" && (
                    <p className="text-[#fcfc65]">
                      Thanks! Your message has been sent. We&apos;ll get back to you soon.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="text-red-400">
                      Something went wrong while sending your message. Please try again.
                    </p>
                  )}
                </div>
              </div>
            </form>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}