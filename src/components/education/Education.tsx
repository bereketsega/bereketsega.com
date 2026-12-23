import './Education.css';
import { FaArrowRight } from 'react-icons/fa';
import { educations } from '../../data/Data';
import { EducationType } from '../../types/Education';

// University logos stored in public/assets/
const institutionLogos: Record<string, string> = {
    'University of Texas': '/assets/UTAustinLogo.png',
    'Towson University': '/assets/TowsonLogo.jpg',
};

const Education = () => {
    return (
        <div>
            <pre className="command">
                <FaArrowRight size=".6rem" className="commandArrow" />{' '}
                <span className="tilde">~</span> whois -u bereket --education
            </pre>

            {educations.map((education, index) => (
                <div key={`${education.institution}-${index}`}>
                    <EducationOutput {...education} />
                </div>
            ))}
        </div>
    );
};

/**
 * Displays education information including institution,
 * location, degree, GPA, coursework, and awards.
 */
const EducationOutput = (props: EducationType) => {
    const logo = institutionLogos[props.institution];

    return (
        <div className="outputWrapper educationContainer">
            {/* Left: dates and university logo */}
            <div className="educationLeftWrapper">
                <p className="educationDate">
                    {props.startDate} &mdash; {props.endDate}
                </p>

                {logo && (
                    <div className="schoolLogoWrapper">
                        <img
                            className="schoolLogo"
                            src={logo}
                            alt={`${props.institution} logo`}
                        />
                    </div>
                )}
            </div>

            {/* Right: education details */}
            <div className="educationInfoWrapper">
                <div className="educationTextWrapper">
                    <div className="educationHeader">
                        <p className="educationInstitution">
                            {props.institution}
                        </p>

                        <p className="educationLocation">
                            {props.city}, {props.state}
                        </p>
                    </div>

                    <p className="educationDegree">{props.degree}</p>
                </div>

                {props.courses.length > 0 && (
                    <div className="educationSection">
                        <p className="educationSectionTitle">
                            Relevant Coursework
                        </p>

                        <ul className="tools">
                            {props.courses.map((course) => (
                                <li className="tool" key={course}>
                                    {course}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {props.awardsOrEvolvements.length > 0 && (
                    <div className="educationSection">
                        <p className="educationSectionTitle">
                            Awards &amp; Involvement
                        </p>

                        <ul className="tools">
                            {props.awardsOrEvolvements.map((award) => (
                                <li className="tool" key={award}>
                                    {award}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Education;
