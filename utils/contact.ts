// Handles the contact form: checks the fields, then asks Resend (an email-sending service) to email them to us.
// Settings come from .env, which Bun loads automatically:
//   EMAIL_API_KEY  the Resend API key
//   CONTACT_TO     where the messages go (the Resend account's address, until a domain is verified there)

const RESEND_URL = "https://api.resend.com/emails";
// Resend's shared test sender. Works without owning a domain, but can only deliver to the account's own address.
const FROM = "Website contact <onboarding@resend.dev>";

// What the contact page shows after a submission. Sent back as ?status=... on the page address.
export type ContactStatus = "sent" | "invalid" | "failed";

export async function handle_contact(req: Request): Promise<ContactStatus> {
	const form = await req.formData();
	const field = (name: string) => String(form.get(name) ?? "").trim();

	// Honeypot: a field hidden from people. Spam bots fill in every field, so if it has a value we pretend
	// it worked and drop the message.
	if (field("website") !== "") return "sent";

	const email = field("email");
	const subject = field("subject").replace(/[\r\n]+/g, " "); // keep the subject on one line
	const message = field("message");

	// The browser already checks these, but anyone can send a request without using our page.
	const looks_like_email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	if (!looks_like_email || email.length > 200 || !subject || subject.length > 200 || !message || message.length > 5000) {
		return "invalid";
	}

	const key = Bun.env.EMAIL_API_KEY;
	const to = Bun.env.CONTACT_TO;
	if (!key || !to) {
		console.error("Contact form: EMAIL_API_KEY or CONTACT_TO is not set in .env");
		return "failed";
	}

	const res = await fetch(RESEND_URL, {
		method: "POST",
		headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
		body: JSON.stringify({
			from: FROM,
			to: [to],
			reply_to: email, // so pressing Reply answers the visitor
			subject: `[Website] ${subject}`,
			text: `From: ${email}\n\n${message}`,
		}),
	});
	if (!res.ok) {
		console.error(`Contact form: Resend answered ${res.status}: ${await res.text()}`);
		return "failed";
	}
	return "sent";
}
