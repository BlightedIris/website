import { Navbar, NavbarStyle } from "../components/navbar";

// Contact page: a plain HTML form. Pressing "Send" POSTs the fields to /contact on our own server,
// which forwards them by email (see the POST route in index.tsx).
const MESSAGES: Record<string, string> = {
	sent: "Thanks, your message has been sent.",
	invalid: "Please fill in every field with a valid email address.",
	failed: "Sorry, something went wrong sending your message. Please try again later.",
};

// status: the result of the last submission, from the page address (?status=sent etc.), if any.
export function Contact({ status }: { status?: string | null }) {
	const notice = status ? MESSAGES[status] : undefined;
	return (
		<html>
		<head>
			<link rel="stylesheet" href="/styles/styles.css"/>
			<NavbarStyle />
			<link rel="stylesheet" href="/styles/contact.css"/>
		</head>
		<body>
		<canvas id="background"></canvas>
		<div class="page">
			<Navbar current="/contact" />
			<form class="contact" method="post" action="/contact">
				<h2>Contact</h2>
				{notice && <p class={`contact-notice ${status}`} role="status">{notice}</p>}
				<label>
					Your email
					<input type="email" name="email" required maxlength={200} autocomplete="email" />
				</label>
				<label>
					Subject
					<input type="text" name="subject" required maxlength={200} />
				</label>
				<label>
					Message
					<textarea name="message" required maxlength={5000} rows={10}></textarea>
				</label>
				{/* Honeypot: hidden from people, so only spam bots fill it in. See utils/contact.ts. */}
				<input class="contact-trap" type="text" name="website" tabindex={-1} autocomplete="off" aria-hidden="true" />
				<button type="submit">Send</button>
			</form>
		</div>
		</body>
		</html>
	)
}
