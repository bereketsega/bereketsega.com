/**
 * Experience type
 */
export interface ExperienceType {
    id?: string;
    position: string;
    company: string;
    companyWebsite: string;
    companyLogo: string;
    description: string;
    tools: string[];
    startDate: string;
    endDate: string;
}
