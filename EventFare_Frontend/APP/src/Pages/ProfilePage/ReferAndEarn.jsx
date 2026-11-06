import { useEffect, useState } from "react";
import { Award, Copy, Info, Link2, Share2, UserPlus } from "lucide-react";
import "./ReferAndEarn.css";

const REFERRAL_LINK = "https://eventsfare.com/refer/chandrika2025";
const CREDIT_PER_FRIEND = 20;

import MEGAPHONE_IMAGE from "../../assets/MEGAPHONE_IMAGE.png";

const STEPS = [
	{
		Icon: Share2,
		title: "Share your link",
		text: "Copy your unique invite link and share it with friends via WhatsApp, Instagram, or any app.",
	},
	{
		Icon: UserPlus,
		title: "Friend signs up",
		text: "Your friend creates an account on EventsFare using your link and completes their first booking.",
	},
	{
		Icon: Award,
		title: "Both earn ₹20",
		text: "You both get ₹20 credits added instantly to your EF Wallet. The more you invite, the more you earn!",
	},
];

const TIERS = [
	{ amount: 20, name: "Starter", friends: 1 },
	{ amount: 120, name: "Connector", friends: 5 },
	{ amount: 280, name: "Influencer", friends: 10 },
	{ amount: 750, name: "Champion", friends: 25 },
];

const SHARE_OPTIONS = [
	{ key: "whatsapp", label: "WhatsApp" },
	{ key: "instagram", label: "Instagram" },
	{ key: "twitter", label: "X (Twitter)" },
	{ key: "discord", label: "Discord" },
];

const TIER_BADGE = { unlocked: "Unlocked", progress: "In Progress", locked: "Locked" };

function BrandIcon({ name }) {
	switch (name) {
		case "whatsapp":
			return (
				<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="refer-brand-icon">
					<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
				</svg>
			);
		case "instagram":
			return (
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="refer-brand-icon">
					<rect x="3" y="3" width="18" height="18" rx="5" />
					<circle cx="12" cy="12" r="4" />
					<circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
				</svg>
			);
		case "twitter":
			return (
				<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="refer-brand-icon">
					<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
				</svg>
			);
		default:
			return (
				<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="refer-brand-icon">
					<path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
				</svg>
			);
	}
}

export default function ReferAndEarn() {
	const [copied, setCopied] = useState(false);
	const [friendsCount] = useState(2);
	const [showTerms, setShowTerms] = useState(false);

	useEffect(() => {
		if (!showTerms) return undefined;
		const onKeyDown = (event) => {
			if (event.key === "Escape") setShowTerms(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [showTerms]);

	const copyLink = async () => {
		try {
			await navigator.clipboard.writeText(REFERRAL_LINK);
		} catch {
			// Clipboard blocked: the link is still visible in the input to copy by hand
		}
		setCopied(true);
		window.setTimeout(() => setCopied(false), 2500);
	};

	const share = (platform) => {
		const message = encodeURIComponent(
			`Join me on EventsFare and get ₹${CREDIT_PER_FRIEND} credits on your first booking! ${REFERRAL_LINK}`
		);
		const urls = {
			whatsapp: `https://api.whatsapp.com/send?text=${message}`,
			twitter: `https://twitter.com/intent/tweet?text=${message}`,
		};

		if (urls[platform]) {
			window.open(urls[platform], "_blank", "noopener,noreferrer");
			return;
		}

		// Instagram and Discord have no web share link: copy the invite instead
		copyLink();
	};

	// Tier status comes from the friends count
	const unlockedCount = TIERS.filter((tier) => friendsCount >= tier.friends).length;
	const nextIndex = TIERS.findIndex((tier) => friendsCount < tier.friends);
	const nextTier = nextIndex === -1 ? null : TIERS[nextIndex];
	const progress = nextTier ? Math.min(100, (friendsCount / nextTier.friends) * 100) : 100;
	const tierStatus = (index) => (index < unlockedCount ? "unlocked" : index === nextIndex ? "progress" : "locked");

	return (
		<div className="refer-page">
			<main className="refer-main">
				
				<section className="refer-hero">
					<div className="refer-hero-text">
						<h1>
							Refer friends &amp; earn up to <strong>₹{CREDIT_PER_FRIEND} credits</strong>
						</h1>
						<p>Bring your friends along for bigger discounts! The more friends you invite, the more you all save together.</p>

						<div className="refer-stats">
							<div className="refer-stat">
								<strong>₹{friendsCount * CREDIT_PER_FRIEND}</strong>
								<span>Credits Earned</span>
							</div>
							<div className="refer-stat">
								<strong>{friendsCount}</strong>
								<span>Friends Invited</span>
							</div>
							<div className="refer-stat">
								<strong>₹0</strong>
								<span>Pending Payouts</span>
							</div>
						</div>
					</div>

					{MEGAPHONE_IMAGE && <img className="refer-hero-art" src={MEGAPHONE_IMAGE} alt="" aria-hidden="true" />}
				</section>

				<div className="refer-grid">
					<section className="refer-panel refer-how">
						<h2>How it works</h2>
						<p className="refer-muted">Three simple steps to start earning</p>

						<ol className="refer-steps">
							{STEPS.map(({ Icon, title, text }, index) => (
								<li key={title} className="refer-step">
									<span className="refer-step-icon">
										<Icon size={22} strokeWidth={1.8} aria-hidden="true" />
										<b className="refer-step-num">{String(index + 1).padStart(2, "0")}</b>
									</span>
									<div>
										<strong>{title}</strong>
										<span>{text}</span>
									</div>
								</li>
							))}
						</ol>
					</section>

					<div className="refer-side">
						<section className="refer-panel refer-invite">
							<h2 className="refer-title-icon">
								<Link2 size={20} strokeWidth={2} aria-hidden="true" />
								Your invite link
							</h2>
							<p className="refer-muted">Share your unique link with friends</p>
							<input className="refer-link-input" readOnly value={REFERRAL_LINK} aria-label="Referral link" />
							<button type="button" className="refer-copy-button" onClick={copyLink}>
								<Copy size={15} strokeWidth={2} aria-hidden="true" />
								{copied ? "Copied to clipboard" : "Copy link"}
							</button>
						</section>

						<section className="refer-panel refer-share">
							<h2>Invite via</h2>
							<p className="refer-muted">Share through your favourite apps</p>
							<div className="refer-share-grid">
								{SHARE_OPTIONS.map(({ key, label }) => (
									<button key={key} type="button" className={`refer-share-button is-${key}`} onClick={() => share(key)}>
										<BrandIcon name={key} />
										{label}
									</button>
								))}
							</div>
						</section>
					</div>
				</div>

				<section className="refer-panel refer-milestones">
					<div className="refer-milestone-head">
						<div>
							<h2>Reward milestones</h2>
							<p className="refer-muted">Unlock bigger rewards as you invite more friends</p>
						</div>
						<span className="refer-pill">
							<i aria-hidden="true" />
							{unlockedCount} / {TIERS.length} unlocked
						</span>
					</div>

					<ul className="refer-tier-grid">
						{TIERS.map((tier, index) => {
							const status = tierStatus(index);
							return (
								<li key={tier.name} className={`refer-tier is-${status}`}>
									<span className="refer-tier-badge">{TIER_BADGE[status]}</span>
									<span className="refer-tier-icon" aria-hidden="true">
										<em>₹</em>
									</span>
									<strong>₹{tier.amount}</strong>
									<b>{tier.name}</b>
									<small>
										{tier.friends} {tier.friends === 1 ? "friend" : "friends"}
									</small>
								</li>
							);
						})}
					</ul>

					<div className="refer-progress">
						{nextTier ? (
							<>
								<div className="refer-progress-head">
									<span>Progress toward {nextTier.name} tier</span>
									<b>
										{friendsCount} / {nextTier.friends} friends
									</b>
								</div>
								<div
									className="refer-progress-track"
									role="progressbar"
									aria-valuenow={Math.round(progress)}
									aria-valuemin={0}
									aria-valuemax={100}
								>
									<i style={{ width: `${progress}%` }} />
								</div>
								<small>
									Invite {nextTier.friends - friendsCount} more friends to unlock ₹{nextTier.amount} total earnings
								</small>
							</>
						) : (
							<small>You have unlocked every reward tier. Thank you for spreading the word!</small>
						)}
					</div>
				</section>

				<div className="refer-terms">
					<Info size={15} strokeWidth={2} aria-hidden="true" />
					<p>
						Credits are added to EF Wallet after your referred friend completes their first booking.{" "}
						<button type="button" onClick={() => setShowTerms(true)}>
							View full terms →
						</button>
					</p>
				</div>
			</main>

			{showTerms && (
				<div className="refer-modal-backdrop" onClick={() => setShowTerms(false)}>
					<div
						className="refer-modal"
						role="dialog"
						aria-modal="true"
						aria-labelledby="refer-terms-title"
						onClick={(event) => event.stopPropagation()}
					>
						<h2 id="refer-terms-title">Referral Program Terms &amp; Conditions</h2>
						<p>
							Referral credits are awarded to both users after the first completed booking. Credits are non-transferable
							and may be redeemed on future event bookings.
						</p>
						<button type="button" onClick={() => setShowTerms(false)}>
							Got it
						</button>
					</div>
				</div>
			)}
		</div>
	);
}