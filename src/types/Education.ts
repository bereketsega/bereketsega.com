/**
 * Education type
 */
export interface EducationType {
    id?: string;
    institution: string;
    city: string;
    state: string;
    degree: string;
    gpa: number;
    courses: string[];
    awardsOrEvolvements: string[];
    startDate: string;
    endDate: string;
}
