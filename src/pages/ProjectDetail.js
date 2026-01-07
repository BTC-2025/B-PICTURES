import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import './ProjectDetail.css';

const projectsData = {
    'project-aurora': {
        title: 'Project Aurora',
        genre: 'Drama / Thriller',
        status: 'In Development',
        year: '2025',
        director: 'TBA',
        synopsis: 'A gripping psychological thriller that explores the depths of human consciousness. When a renowned neuroscientist discovers a way to access suppressed memories, she must confront the ethical implications of her breakthrough while racing against those who would weaponize her research.',
        details: [
            { label: 'Genre', value: 'Drama / Psychological Thriller' },
            { label: 'Status', value: 'In Development' },
            { label: 'Expected Release', value: '2025' },
            { label: 'Format', value: 'Feature Film' },
        ],
    },
    'midnight-sun': {
        title: 'Midnight Sun',
        genre: 'Romance / Drama',
        status: 'Pre-Production',
        year: '2025',
        director: 'TBA',
        synopsis: 'A sweeping romantic drama set against the backdrop of the Arctic winter. Two strangers from different worlds find themselves stranded together in a remote research station, discovering that the longest night can lead to the most unexpected dawn.',
        details: [
            { label: 'Genre', value: 'Romance / Drama' },
            { label: 'Status', value: 'Pre-Production' },
            { label: 'Expected Release', value: '2025' },
            { label: 'Format', value: 'Feature Film' },
        ],
    },
    'the-silent-echo': {
        title: 'The Silent Echo',
        genre: 'Mystery / Suspense',
        status: 'Coming Soon',
        year: '2026',
        director: 'TBA',
        synopsis: 'An atmospheric mystery that unravels secrets buried for decades. When a young journalist inherits her grandmother\'s estate, she discovers a series of cryptic letters that lead her down a dangerous path of family secrets and hidden identities.',
        details: [
            { label: 'Genre', value: 'Mystery / Suspense' },
            { label: 'Status', value: 'Coming Soon' },
            { label: 'Expected Release', value: '2026' },
            { label: 'Format', value: 'Feature Film' },
        ],
    },
    'beyond-horizons': {
        title: 'Beyond Horizons',
        genre: 'Sci-Fi / Adventure',
        status: 'In Development',
        year: '2026',
        director: 'TBA',
        synopsis: 'An epic science fiction adventure exploring humanity\'s journey to the stars. As Earth faces an uncertain future, a diverse crew of astronauts embark on humanity\'s first interstellar mission, discovering that the universe holds wonders and dangers beyond imagination.',
        details: [
            { label: 'Genre', value: 'Sci-Fi / Adventure' },
            { label: 'Status', value: 'In Development' },
            { label: 'Expected Release', value: '2026' },
            { label: 'Format', value: 'Feature Film' },
        ],
    },
    'echoes-series': {
        title: 'Echoes',
        genre: 'Drama Series',
        status: 'In Development',
        year: '2025',
        director: 'TBA',
        synopsis: 'A limited series exploring interconnected lives across different timelines. Spanning three generations, this anthology series weaves together stories of love, loss, and redemption, revealing how our choices echo through time.',
        details: [
            { label: 'Genre', value: 'Drama' },
            { label: 'Status', value: 'In Development' },
            { label: 'Expected Release', value: '2025' },
            { label: 'Format', value: 'Limited Series (8 Episodes)' },
        ],
    },
    'short-film-collection': {
        title: 'Visions',
        genre: 'Short Film Collection',
        status: 'Coming Soon',
        year: '2025',
        director: 'Various',
        synopsis: 'A collection of experimental short films pushing creative boundaries. Each film explores different aspects of the human experience through innovative cinematography, unconventional narratives, and bold artistic choices.',
        details: [
            { label: 'Genre', value: 'Experimental / Various' },
            { label: 'Status', value: 'Coming Soon' },
            { label: 'Expected Release', value: '2025' },
            { label: 'Format', value: 'Short Film Collection' },
        ],
    },
};

const ProjectDetail = () => {
    const { projectId } = useParams();
    const project = projectsData[projectId];

    if (!project) {
        return (
            <PageTransition>
                <div className="project-detail__not-found">
                    <div className="container">
                        <h1>Project Not Found</h1>
                        <Link to="/projects" className="btn-primary">Back to Projects</Link>
                    </div>
                </div>
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            <div className="project-detail">
                {/* Hero Section */}
                <section className="project-detail__hero">
                    <div className="project-detail__hero-bg" />
                    <div className="project-detail__hero-overlay" />

                    <div className="container">
                        <motion.div
                            className="project-detail__hero-content"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <Link to="/projects" className="project-detail__back">
                                ← Back to Projects
                            </Link>
                            <span className="project-detail__status">{project.status}</span>
                            <h1 className="project-detail__title">{project.title}</h1>
                            <span className="project-detail__genre">{project.genre}</span>
                        </motion.div>
                    </div>
                </section>

                {/* Content */}
                <section className="project-detail__content">
                    <div className="container">
                        <div className="project-detail__grid">
                            <motion.div
                                className="project-detail__poster"
                                initial={{ opacity: 0, x: -40 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                <div className="project-detail__poster-inner">
                                    <span className="project-detail__poster-icon">🎬</span>
                                    <span className="project-detail__poster-text">Coming {project.year}</span>
                                </div>
                            </motion.div>

                            <motion.div
                                className="project-detail__info"
                                initial={{ opacity: 0, x: 40 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                <h2>Synopsis</h2>
                                <p className="project-detail__synopsis">{project.synopsis}</p>

                                <div className="project-detail__details">
                                    {project.details.map((detail, index) => (
                                        <div key={index} className="project-detail__detail">
                                            <span className="project-detail__detail-label">{detail.label}</span>
                                            <span className="project-detail__detail-value">{detail.value}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="project-detail__actions">
                                    <Link to="/contact" className="btn-primary">
                                        Inquire About This Project →
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Related Projects */}
                <section className="project-detail__related">
                    <div className="container">
                        <h3>Other Projects</h3>
                        <div className="project-detail__related-grid">
                            {Object.entries(projectsData)
                                .filter(([id]) => id !== projectId)
                                .slice(0, 3)
                                .map(([id, proj]) => (
                                    <Link key={id} to={`/projects/${id}`} className="project-detail__related-card">
                                        <span className="project-detail__related-title">{proj.title}</span>
                                        <span className="project-detail__related-genre">{proj.genre}</span>
                                    </Link>
                                ))}
                        </div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default ProjectDetail;
