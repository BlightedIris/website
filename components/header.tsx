interface Contact {
    type: string
    value: string
}

export function HeaderComponent({ id }: { id: any }) {
    return (
        <div class="header">
          <div class="logo">
            <img src="/data/images/logo.png"></img>
            <svg class="ring" viewBox="0 0 100 100">
              <defs>
                <path id="logo-text-circle"
                      d="M 50,50 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
              </defs>
              <text>
                <textPath href="#logo-text-circle" textLength="264" lengthAdjust="spacing">
                  {`${id["name"]} • ${id["name"]} • \u00A0`}
                </textPath>
              </text>
            </svg>
          </div>
            
          <div class="right-section ">
            <div class="subheader">
                <h2>{id["subheading"]}</h2>
            </div>
            <div class="info">
                {id["contacts"].map((contact: Contact, _: number) => (
                <p>{contact["type"]} - {contact["value"]}</p>
                ))}
            </div>
          </div>
        </div>
    )
}
