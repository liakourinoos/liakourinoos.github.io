import { Button } from '@/components/ui/button';
import knnImage from '@/assets/knn.png';
import shellImage from '@/assets/myShell.png';
import nannyImage from '@/assets/nanny.webp';

const projects = [
    {
        title: 'MyShell',
        image: shellImage,
        imageAlt: 'MyShell terminal showing commands and their output',
        imageStyle: 'object-cover object-top',
        summary: 'A custom Unix-style shell written in C for a systems programming course.',
        tags: ['C', 'Linux'],
        code: 'https://github.com/liakourinoos/basic-shell',
        demo: 'https://hub.docker.com/r/liakourinoos/my-shell',
    },
    {
        title: 'k-Approximate Nearest Neighbor Search (k-anns)',
        image: knnImage,
        imageAlt: 'Diagram showing the nearest points to a query point',
        imageStyle: 'object-contain',
        summary: 'An academic project on approximate nearest-neighbor search and computational efficiency.',
        tags: ['Algorithms', 'Search'],
        code: 'https://github.com/vicroshi/projectJJ',
        playground: '#playground',
    },
    {
        title: 'Nanny Booking Service',
        image: nannyImage,
        imageAlt: 'A caregiver smiling at a baby',
        imageStyle: 'object-cover object-center',
        summary: 'A web application that helps parents find and book nanny services.',
        tags: ['Full-stack', 'Web app'],
        code: 'https://github.com/liakourinoos/Nanika',
        demo: 'https://hub.docker.com/r/liakourinoos/nanika-site',
    },
];

function ProjectCard({ project }) {
    const { title, image, imageAlt, imageStyle, summary, tags, code, demo, playground } = project;

    return (
        <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
            <div className="h-36 border-b bg-muted px-4 py-3 sm:h-32 sm:px-5">
                <img src={image} alt={imageAlt} loading="lazy" className={`mx-auto h-full w-full max-w-64 rounded-md ${imageStyle}`} />
            </div>

            <div className="flex flex-1 flex-col p-3.5">
                <div className="flex-1 pb-3">
                    <h3 className="text-sm font-bold">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed sm:text-xs">{summary}</p>
                    <ul aria-label="Topics" role="list" className="mt-3 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                            <li key={tag} className="rounded-md border bg-muted px-1.5 py-1 text-[11px] leading-none">
                                {tag}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="grid grid-cols-3 items-center gap-2 border-t pt-2.5">
                    {demo && (
                        <Button asChild size="sm" className="col-start-1 justify-self-start">
                            <a href={demo} target="_blank" rel="noreferrer" aria-label={`Demo for ${title}`}>Demo</a>
                        </Button>
                    )}
                    {playground && (
                        <Button asChild size="sm" className="col-start-2 justify-self-center">
                            <a href={playground} aria-label={`Try ${title}`}>Try</a>
                        </Button>
                    )}
                    <Button asChild variant="link" className="col-start-3 h-11 min-w-11 justify-self-end px-1 text-sm text-accent-foreground md:h-8 md:min-w-0">
                        <a href={code} target="_blank" rel="noreferrer" aria-label={`Code for ${title}`}>
                            Code
                        </a>
                    </Button>
                </div>
            </div>
        </article>
    );
}

function Projects() {
    return (
        <section id="projects" aria-labelledby="projects-heading" className="mx-auto max-w-5xl px-4 py-6 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <div>
                    <h2 id="projects-heading" className="text-2xl font-bold tracking-tight">Selected projects</h2>
                    <p className="mt-1 text-xs text-muted-foreground">Academic and personal work across web development and systems.</p>
                </div>
                <a href="https://github.com/liakourinoos?tab=repositories" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-sm text-xs text-accent-foreground hover:underline sm:px-4">
                    All repositories
                </a>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
            </div>
        </section>
    );
}

export default Projects;
