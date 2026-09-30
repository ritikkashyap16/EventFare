import { useState } from "react";
import "./ReferAndEarn.css";

const referralLink = "https://eventsfare.com/refer/chandrika2025";

export default function ReferAndEarn() {
	const [copied, setCopied] = useState(false);
	const [friendsCount] = useState(2);
	const [showTerms, setShowTerms] = useState(false);

	const copyLink = async () => {
		await navigator.clipboard.writeText(referralLink);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 2500);
	};

	const share = (platform) => {
		const message = encodeURIComponent(`Join me on EventsFare and get ₹20 credits on your first booking! ${referralLink}`);
		const urls = {
			whatsapp: `https://api.whatsapp.com/send?text=${message}`,
			twitter: `https://twitter.com/intent/tweet?text=${message}`,
		};

		if (urls[platform]) {
			window.open(urls[platform], "_blank", "noopener,noreferrer");
			return;
		}

		copyLink();
		window.alert("Invite link copied. Share it with your friends.");
	};

	const progress = Math.min(100, (friendsCount / 10) * 100);

	return (
		<div className="refer-earn-page">
			<main className="refer-main-wrapper">
				<section className="refer-hero-card">
					<span className="refer-tag">⚡ REFER &amp; EARN</span>
					<h1>Refer friends &amp; earn up to <strong>₹20 credits</strong></h1>
					<p>Bring your friends along for bigger discounts. You both save when they complete their first booking.</p>
					<div className="refer-stats">
						<div><strong>₹{friendsCount * 20}</strong><span>Credits Earned</span></div>
						<div><strong>{friendsCount}</strong><span>Friends Invited</span></div>
						<div><strong>₹0</strong><span>Pending Payouts</span></div>
					</div>
				</section>

				<div className="refer-content-grid">
					<section className="refer-panel">
						<h2>How it works</h2>
						<p className="refer-muted">Three simple steps to start earning</p>
						<ol className="refer-steps">
							<li><b>01</b><div><strong>Share your link</strong><span>Send your unique invite link through any app.</span></div></li>
							<li><b>02</b><div><strong>Friend signs up</strong><span>Your friend signs up and completes their first booking.</span></div></li>
							<li><b>03</b><div><strong>Both earn ₹20</strong><span>Credits are added to both EF Wallets instantly.</span></div></li>
						</ol>
					</section>

					<div className="refer-side-panels">
						<section className="refer-panel">
							<h2>Your invite link</h2>
							<p className="refer-muted">Share your unique link with friends</p>
							<input className="refer-link-input" readOnly value={referralLink} aria-label="Referral link" />
							<button className="refer-primary-button" onClick={copyLink}>{copied ? "✓ Copied to Clipboard" : "Copy link"}</button>
						</section>
						<section className="refer-panel">
							<h2>Invite via</h2>
							<p className="refer-muted">Share through your favourite apps</p>
							<div className="refer-share-grid">
								<button onClick={() => share("whatsapp")}>WhatsApp</button>
								<button onClick={() => share("instagram")}>Instagram</button>
								<button onClick={() => share("twitter")}>X (Twitter)</button>
								<button onClick={() => share("discord")}>Discord</button>
							</div>
						</section>
					</div>
				</div>

				<section className="refer-panel refer-milestones">
					<div className="refer-milestone-heading"><div><h2>Reward milestones</h2><p className="refer-muted">Unlock bigger rewards as you invite more friends</p></div><span>2 / 4 unlocked</span></div>
					<div className="refer-tier-grid">
						<div><strong>₹20</strong><span>Starter · 1 friend</span></div>
						<div><strong>₹120</strong><span>Connector · 5 friends</span></div>
						<div><strong>₹280</strong><span>Influencer · 10 friends</span></div>
						<div><strong>₹750</strong><span>Champion · 25 friends</span></div>
					</div>
					<div className="refer-progress"><div><span>Progress toward Influencer tier</span><span>{friendsCount} / 10 friends</span></div><div className="refer-progress-track"><i style={{ width: `${progress}%` }} /></div><small>Invite {10 - friendsCount} more friends to unlock ₹280 total earnings</small></div>
				</section>

				<div className="refer-terms">Credits are added after your referred friend completes their first booking. <button onClick={() => setShowTerms(true)}>View full terms →</button></div>
			</main>

			{showTerms && <div className="refer-modal-backdrop" onClick={() => setShowTerms(false)}><div className="refer-modal" onClick={(event) => event.stopPropagation()}><h2>Referral Program Terms &amp; Conditions</h2><p>Referral credits are awarded to both users after the first completed booking. Credits are non-transferable and may be redeemed on future event bookings.</p><button onClick={() => setShowTerms(false)}>Got it</button></div></div>}
		</div>
	);
}
