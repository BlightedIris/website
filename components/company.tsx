import { get_json } from "../utils/json.ts"
import { join } from 'path'

interface Company {
    name: string
    picture: string
    website: string
}

interface Role {
    name: string
    service_start: string
    service_end: string
    functions: string[]
}

interface CompanyData {
    company: Company
    roles: Role[]
}

const company_dir = join("data","companies")
const image_dir = join("data","images")

export function CompanyComponent({ company_names }: {company_names: string[]}) {
    const company_data: CompanyData[] = []
    
    for (let company of company_names) {
        let data: CompanyData = get_json(join(company_dir, company))
        company_data.push(data)
    }

    return (
    <div class="section" id="experience">
    {company_data.map((data: CompanyData, _: number) => {
        const company = data["company"]
        const company_picture = join(image_dir, company["picture"])
        const roles = data["roles"]
        return (
        <div class="company_data">
            <div class="company">
                <img class="company_icon" src={company_picture}/>
                <a href={company["website"]}>{company["name"]}</a>
            </div>
            <div class="roles"></div>
            {
                roles.map((role, _) => (
                    <div>
                        <h2>{role["name"]}</h2>
                        <h4>{role["service_start"]} - {role["service_end"]}</h4>
                        <div>
                            <ul>
                                {role["functions"].map((func, _) => (
                                        <li>{func}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))
            }
        </div>
        )
    })}
    </div>
    )
}
