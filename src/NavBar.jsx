import { useRef, useState } from 'react'
import { CodeXml, Download, Menu, Moon, Sun, X } from 'lucide-react'
import cvUrl from '@/assets/Ilias_Dimitrakakis_CV.pdf?url'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/theme/useTheme.js'

const navigationLinks = [
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#playground', label: 'Playground' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
]
function NavBar() {
    const { isDark, toggleTheme } = useTheme()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuButton = useRef(null)

    function closeMenuOnEscape(event) {
        if (event.key === 'Escape' && isMenuOpen) {
            setIsMenuOpen(false)
            menuButton.current.focus()
        }
    }

    return (
        <header className="bg-background">
            <nav
                aria-label="Main navigation"
                onKeyDown={closeMenuOnEscape}
                className="mx-auto flex min-h-[61px] max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-8 md:py-3"
            >
                <a href="#top" className="flex min-h-11 shrink-0 items-center gap-2 font-bold md:min-h-8">
                    <span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-foreground">
                        <CodeXml aria-hidden="true" className="size-4" />
                    </span>
                    <span>
                        liakourinoos
                        <span className='text-accent-foreground'>.</span>
                    </span>
                </a>

                <Button
                    ref={menuButton}
                    type="button"
                    variant="outline"
                    size="icon"
                    className="size-11 md:hidden"
                    aria-label="Navigation menu"
                    aria-expanded={isMenuOpen}
                    aria-controls="navigation-panel"
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </Button>

                <div
                    id="navigation-panel"
                    className={`${isMenuOpen ? 'flex' : 'hidden'} w-full flex-col gap-2 border-t pt-2 md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:border-0 md:pt-0`}
                >
                    <ul className="flex flex-col text-sm md:flex-row md:items-center md:gap-5">
                        {navigationLinks.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    className="flex min-h-11 items-center rounded-md px-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground md:min-h-8 md:px-0 md:hover:bg-transparent md:hover:text-primary"
                                    href={href}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="flex shrink-0 items-center gap-2 md:ml-auto">
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="size-11 md:size-8"
                            aria-label="Dark mode"
                            aria-pressed={isDark}
                            onClick={toggleTheme}
                        >
                            {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
                        </Button>
                        <Button asChild className="h-11 px-3 text-xs md:h-8 md:px-2.5">
                            <a href={cvUrl} download="Ilias_Dimitrakakis_CV.pdf" aria-label="Download CV">
                                <Download aria-hidden="true" />
                                CV
                            </a>
                        </Button>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default NavBar;
