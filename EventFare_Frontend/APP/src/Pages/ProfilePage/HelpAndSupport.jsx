import { useEffect, useState } from "react";
import {
	ChevronDown,
	ChevronRight,
	Headphones,
	Mail,
	MessageSquare,
	Phone,
	Send,
	Upload,
	X,
} from "lucide-react";
import "./HelpAndSupport.css";

const SUPPORT_PHONE = "+918815983268";
const SUPPORT_PHONE_LABEL = "+91 88159 83268";
const SUPPORT_EMAIL = "support@eventsfare.com";

import NEED_HELP_IMAGE from "../../assets/NEED_HELP_IMAGE.png";
const faqs = [
	["How do I cancel my booking?", "Open Profile > My Tickets, select the active ticket, and choose Cancel Ticket."],
	["How long does a refund take?", "EF Wallet refunds are instant. Refunds to the original payment method take 3–5 working days."],
	["How do I download my ticket?", "Your M-Ticket is available on the Order Confirmation page and in your registered email."],
	["Can I transfer my ticket to someone else?", "Yes. Share the booking confirmation QR code with the person attending the event."],
	["How do I apply EF Wallet credits?", "Wallet credits are applied during checkout when you redeem them on the payment page."],
];

const SUBJECTS = ["Booking & Cancellation", "Refund Status", "Payment Issue", "General Inquiry"];

export default function HelpAndSupport() {
	const [openFaq, setOpenFaq] = useState(null);
	const [message, setMessage] = useState("");
	const [subject, setSubject] = useState("");
	const [file, setFile] = useState("");
	const [sent, setSent] = useState(false);
	const [showChat, setShowChat] = useState(false);
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!showChat) return undefined;
		const onKeyDown = (event) => {
			if (event.key === "Escape") setShowChat(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [showChat]);

	const callSupport = async () => {
		try {
			await navigator.clipboard.writeText(SUPPORT_PHONE);
		} catch {
			// Clipboard blocked: the number stays visible on screen
		}
		setCopied(true);
		window.setTimeout(() => setCopied(false), 2000);
	};

	const clearForm = () => {
		setSubject("");
		setMessage("");
		setFile("");
		setSent(false);
	};

	const submit = (event) => {
		event.preventDefault();
		if (!message.trim()) return;
		// TODO: send { subject, message, file } to your support API
		setSubject("");
		setMessage("");
		setFile("");
		setSent(true);
	};

	return (
		<div className="help-page">
			<main className="help-main">
			
				<section className="help-hero">
					<div className="help-hero-text">
						<h1>
							How can we <strong>help you</strong> today?
						</h1>
						<p>Search our knowledge base or reach out to our support team.</p>
					</div>
					{NEED_HELP_IMAGE && <img className="help-hero-art" src={NEED_HELP_IMAGE} alt="" aria-hidden="true" />}
				</section>

				<section className="help-block">
					<h2 className="help-heading">Get Quick Help</h2>

					<div className="help-channels">
						<div className="help-channel">
							<div className="help-channel-head">
								<span className="help-icon-box">
									<Phone size={22} strokeWidth={1.8} aria-hidden="true" />
								</span>
								<div>
									<h3>Call Support</h3>
									<p>Available 24/7</p>
								</div>
							</div>
							<div className="help-channel-action">
								<button type="button" className="help-link-button" onClick={callSupport}>
									{copied ? "Copied!" : SUPPORT_PHONE_LABEL}
								</button>
							</div>
						</div>

						<div className="help-channel">
							<div className="help-channel-head">
								<span className="help-icon-box">
									<Mail size={22} strokeWidth={1.8} aria-hidden="true" />
								</span>
								<div>
									<h3>Email Support</h3>
									<p>Response within 2 hours</p>
								</div>
							</div>
							<div className="help-channel-action">
								<a className="help-link-button" href={`mailto:${SUPPORT_EMAIL}?subject=Support%20Inquiry`}>
									{SUPPORT_EMAIL}
								</a>
							</div>
						</div>

						<div className="help-channel">
							<div className="help-channel-head">
								<span className="help-icon-box">
									<MessageSquare size={22} strokeWidth={1.8} aria-hidden="true" />
								</span>
								<div>
									<h3>Live Chat</h3>
									<p>Instant assistance</p>
								</div>
							</div>
							<div className="help-channel-action">
								<button type="button" className="help-chat-button" onClick={() => setShowChat(true)}>
									Start Live Chat
								</button>
							</div>
						</div>
					</div>
				</section>

				{/* FAQ */}
				<section className="help-block">
					<h2 className="help-heading">Frequently Asked Questions</h2>

					<div className="help-faq-list">
						{faqs.map(([question, answer], index) => {
							const isOpen = openFaq === index;
							return (
								<div className={`help-faq-item ${isOpen ? "is-open" : ""}`} key={question}>
									<button
										type="button"
										aria-expanded={isOpen}
										onClick={() => setOpenFaq(isOpen ? null : index)}
									>
										<span>{question}</span>
										<span className="help-faq-chevron" aria-hidden="true">
											<ChevronRight size={14} strokeWidth={2} />
										</span>
									</button>
									{isOpen && <p>{answer}</p>}
								</div>
							);
						})}
					</div>
				</section>

				<section className="help-form-card" aria-labelledby="help-form-title">
					<header className="help-form-head">
						<span className="help-icon-box">
							<Headphones size={22} strokeWidth={1.8} aria-hidden="true" />
						</span>
						<div>
							<h2 id="help-form-title">Submit a Support Request</h2>
							<p>Can't find what you're looking for? Send us a message and we'll get back to you.</p>
						</div>
					</header>

					<form className="help-form" onSubmit={submit}>
						<label>
							Subject
							<span className="help-select-wrap">
								<select
									className={subject ? "" : "is-empty"}
									value={subject}
									onChange={(event) => setSubject(event.target.value)}
								>
									<option value="">Choose topic</option>
									{SUBJECTS.map((item) => (
										<option key={item} value={item}>
											{item}
										</option>
									))}
								</select>
								<ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
							</span>
						</label>

						<label>
							Message
							<textarea
								required
								value={message}
								onChange={(event) => {
									setMessage(event.target.value);
									setSent(false);
								}}
								placeholder="Describe your issue in detail."
							/>
						</label>

						<label className="help-attach">
							<Upload size={15} strokeWidth={2} aria-hidden="true" />
							{file ? `Attached: ${file}` : "Attach a screenshot or file (optional)"}
							<input type="file" onChange={(event) => setFile(event.target.files?.[0]?.name || "")} />
						</label>

						{sent && (
							<p className="help-status" role="status">
								Thanks! Your support request has been submitted. Our team will respond within 2 hours.
							</p>
						)}

						<div className="help-actions">
							<button type="button" className="help-clear" onClick={clearForm}>
								Clear
							</button>
							<button type="submit" className="help-submit">
								<Send size={16} strokeWidth={2} aria-hidden="true" />
								Submit Request
							</button>
						</div>
					</form>
				</section>
			</main>

			{showChat && (
				<div className="help-chat-backdrop" onClick={() => setShowChat(false)}>
					<div
						className="help-chat"
						role="dialog"
						aria-modal="true"
						aria-labelledby="help-chat-title"
						onClick={(event) => event.stopPropagation()}
					>
						<div className="help-chat-top">
							<h3 id="help-chat-title">EventsFare Live Support</h3>
							<button type="button" aria-label="Close chat" onClick={() => setShowChat(false)}>
								<X size={18} strokeWidth={2} />
							</button>
						</div>
						<p>👋 Hi there! How can we help you today?</p>
						<div className="help-chat-input">
							<input placeholder="Type your message..." aria-label="Your message" />
							<button type="button" onClick={() => setShowChat(false)}>
								Send
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}