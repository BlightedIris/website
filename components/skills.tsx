interface Category {
    name: string
    item: {name: string, level: number}
}

export function SkillsComponent({ skills }: { skills: any }) {
    return (
        <div id="skills" class="section">
          
          <div class="container" id="skills_scale_container">
            <p>Scale:</p>
            <ul class="list" id="scale">
              {skills["scale"].map((element: string, index: number) => (
                <li>{index+1} - {element}</li>
              ))}
            </ul>   
          </div>
          
          {skills["categories"].map((category: Category, _: number) => (
            <div class="container" id={new String("skills_" + category).toString()}>
                <h3>{category["name"]}</h3>
                <ul>
                  {category["item"].map((element, _) => (
                <li>{element["name"]} ({element["level"]})</li>
                  ))}
                </ul>
            </div>
          ))}
      </div>
    )
}
