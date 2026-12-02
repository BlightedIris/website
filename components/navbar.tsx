// Put <NavbarStyle /> in the <head> of every page that uses <Navbar />.
export function NavbarStyle() {
	return <link rel="stylesheet" href="/styles/navbar.css" />
}

const LINKS = [
	{ href: "/", label: "Home" },
	{ href: "/profile", label: "Profile" },
	{ href: "/experience", label: "Experience" },
	{ href: "/projects", label: "Projects" },
	{ href: "/contact", label: "Contact" },
];

// current: the href of the page being shown, so its link is marked (underlined) as the current page.
export function Navbar({ current }: { current?: string }) {
	return (
		<nav class="navbar container">
			{LINKS.map((link, i) => (
				<>
					{i > 0 && <p class="bullet" aria-hidden="true">•</p>}
					<a class="bullet" href={link.href} aria-current={link.href === current ? "page" : undefined}>{link.label}</a>
				</>
			))}
		</nav>
	)
}
