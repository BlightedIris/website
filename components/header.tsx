interface Contact {
    type: string
    value: string
}

const stroke = { fill: "none", stroke: "currentColor", "stroke-width": 1.5, "stroke-linecap": "square", "stroke-linejoin": "miter" } as const;

// Contacts that can be clicked: the address to open for a given value.
const LINKS: Record<string, (value: string) => string> = {
    github: (user) => `https://github.com/${encodeURIComponent(user)}`,
};

const ICONS: Record<string, preact.JSX.Element> = {
    github: (
        <svg class="icon" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
    ),
    location: (
        <svg class="icon" viewBox="0 0 24 24" {...stroke}>
            <path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z" />
            <circle cx="12" cy="9" r="2.5" />
        </svg>
    ),
};

export function HeaderComponent({ id }: { id: any }) {
    return (
        <div class="header">

          <div class="logo">
            <img src="/data/images/logo.png"></img>
          </div>

          <h1 class="name">{id["name"]}</h1>

          <div class="right-section ">
            <div class="subheader">
                <h2>{id["subheading"]}</h2>
            </div>
            <div class="info">
                {id["contacts"].map((contact: Contact, _: number) => {
                    const icon = ICONS[contact["type"]] ?? contact["type"];
                    const link = LINKS[contact["type"]];
                    return (
                    <p class="contact" title={contact["type"]}>
                        {link
                            ? <a href={link(contact["value"])} target="_blank" rel="noopener noreferrer">{icon}<span>{contact["value"]}</span></a>
                            : <>{icon}<span>{contact["value"]}</span></>}
                    </p>
                    );
                })}
            </div>
          </div>
        </div>
    )
}
