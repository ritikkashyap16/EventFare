import { useState } from "react";
import "./HelpAndSupport.css";

const faqs = [
	["How do I cancel my booking?", "Open Profile > My Tickets, select the active ticket, and choose Cancel Ticket."],
	["How long does a refund take?", "EF Wallet refunds are instant. Refunds to the original payment method take 3–5 working days."],
	["How do I download my ticket?", "Your M-Ticket is available on the Order Confirmation page and in your registered email."],
	["Can I transfer my ticket to someone else?", "Yes. Share the booking confirmation QR code with the person attending the event."],
	["How do I apply EF Wallet credits?", "Wallet credits are applied during checkout when you redeem them on the payment page."],
];

export default function HelpAndSupport() {
	const [openFaq, setOpenFaq] = useState(null);
	const [message, setMessage] = useState("");
	const [subject, setSubject] = useState("");
	const [file, setFile] = useState("");
	const [showChat, setShowChat] = useState(false);
	const [copied, setCopied] = useState(false);

	const callSupport = async () => {
		await navigator.clipboard.writeText("+918815983268");
		setCopied(true);
		window.setTimeout(() => setCopied(false), 2000);
	};

	const submit = (event) => {
		event.preventDefault();
		if (!message.trim()) return;
		window.alert("Thanks! Your support request has been submitted. Our team will respond within 2 hours.");
		setSubject("");
		setMessage("");
		setFile("");
	};

	return (
		<div className="help-support-page">
			<main className="help-main-wrapper">
				<section className="help-hero-card"><span className="support-tag">◉ SUPPORT</span><h1>How can we <strong>help you</strong> today?</h1><p>Search our knowledge base or reach out to our support team.</p></section>
				<section className="support-channels">
					<div><b>☎</b><h3>Call Support</h3><p>Available 24/7</p><button onClick={callSupport}>{copied ? "Copied!" : "+91 88159 83268"}</button></div>
					<div><b>✉</b><h3>Email Support</h3><p>Response within 2 hours</p><button onClick={() => { window.location.href = "mailto:support@eventsfare.com?subject=Support%20Inquiry"; }}>support@eventsfare.com</button></div>
					<div><b>◌</b><h3>Live Chat Support</h3><p>Instant assistance</p><button onClick={() => setShowChat(true)}>Start Live Chat</button></div>
				</section>

				<section className="support-faq"><div className="support-section-heading"><h2>Frequently asked questions</h2><span>{faqs.length} results</span></div>{faqs.map(([question, answer], index) => <div className={`support-faq-item ${openFaq === index ? "open" : ""}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><span>{openFaq === index ? "⌃" : "›"}</span></button>{openFaq === index && <p>{answer}</p>}</div>)}</section>

				<section className="support-form-card"><h2>Submit a Support Request</h2><p>Can't find what you're looking for? Send us a message and we'll get back to you.</p><form onSubmit={submit}><label>Subject<select value={subject} onChange={(event) => setSubject(event.target.value)}><option value="">Select subject...</option><option>Booking &amp; Cancellation</option><option>Refund Status</option><option>Payment Issue</option><option>General Inquiry</option></select></label><label>Message<textarea required value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Describe your issue in detail..." /></label><label className="support-file">{file ? `Attached: ${file}` : "Attach a screenshot or file (optional)"}<input type="file" onChange={(event) => setFile(event.target.files?.[0]?.name || "")} /></label><div className="support-form-actions"><button type="button" onClick={() => { setSubject(""); setMessage(""); setFile(""); }}>Clear</button><button type="submit">➤ Submit Request</button></div></form></section>
			</main>
			{showChat && <div className="support-chat-backdrop" onClick={() => setShowChat(false)}><div className="support-chat" onClick={(event) => event.stopPropagation()}><h3>EventsFare Live Support <button onClick={() => setShowChat(false)}>×</button></h3><p>👋 Hi there! How can we help you today?</p><div><input placeholder="Type your message..." /><button onClick={() => setShowChat(false)}>Send</button></div></div></div>}
		</div>
	);
}
