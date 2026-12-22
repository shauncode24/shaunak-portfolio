import McPanel, { McButton } from '@/components/ui/McPanel';
import logoFrame from '@/assets/experience/logo_frame.png';
import './ExperienceDetail.css';

/**
 * Advancement detail screen for one internship, built on McPanel so it matches
 * the About screen: title bar, glass body, stone footer buttons.
 */
const ExperienceDetail = ({ experience, onClose }) => {
    if (!experience) return null;

    // Full write-up when an entry has one, otherwise the short bullets
    const bullets = experience.details?.length ? experience.details : experience.description;

    return (
        <McPanel
            title={experience.company}
            onClose={onClose}
            closeOnEsc={false /* Experience.jsx already handles Esc */}
            bodyClassName="exp-detail"
            footer={
                <>
                    {experience.linkedIn && (
                        <McButton as="a" href={experience.linkedIn} target="_blank" rel="noopener noreferrer">
                            LinkedIn Post
                        </McButton>
                    )}
                    {experience.presentation && (
                        <McButton as="a" href={experience.presentation} target="_blank" rel="noopener noreferrer">
                            Presentation
                        </McButton>
                    )}
                    {experience.offerLetter && (
                        <McButton as="a" href={experience.offerLetter} download>
                            Offer Letter
                        </McButton>
                    )}
                    {experience.certificate && (
                        <McButton as="a" href={experience.certificate} download>
                            Certificate
                        </McButton>
                    )}
                    <McButton onClick={onClose}>Done</McButton>
                </>
            }
        >
            <div className="exp-detail__head">
                <div className="exp-detail__frame" style={{ backgroundImage: `url(${logoFrame})` }}>
                    {experience.companyLogo ? (
                        <img src={experience.companyLogo} alt={`${experience.company} logo`} className="exp-detail__logo" />
                    ) : (
                        <span className="exp-detail__initial">{experience.company?.[0] ?? 'C'}</span>
                    )}
                </div>
                <div className="exp-detail__info">
                    {experience.advancement && (
                        <p className="exp-detail__advancement">Advancement made: {experience.advancement}</p>
                    )}
                    <h2 className="exp-detail__role">{experience.role}</h2>
                    <p className="exp-detail__meta">
                        {[experience.date, experience.type, experience.location].filter(Boolean).join('  |  ')}
                    </p>
                </div>
            </div>

            {experience.highlights?.length > 0 && (
                <ul className="exp-detail__stats" aria-label="Highlights">
                    {experience.highlights.map((h) => (
                        <li key={h.label} className="exp-detail__stat">
                            <span className="exp-detail__stat-value">{h.value}</span>
                            <span className="exp-detail__stat-label">{h.label}</span>
                        </li>
                    ))}
                </ul>
            )}

            <section className="exp-detail__section">
                <h3 className="exp-detail__heading">What I Did</h3>
                <ul className="exp-detail__list">
                    {bullets.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </section>

            {experience.techStack?.length > 0 && (
                <section className="exp-detail__section">
                    <h3 className="exp-detail__heading">What I Worked With</h3>
                    <ul className="exp-detail__chips">
                        {experience.techStack.map((tech) => (
                            <li key={tech} className="exp-detail__chip">{tech}</li>
                        ))}
                    </ul>
                </section>
            )}
        </McPanel>
    );
};

export default ExperienceDetail;
