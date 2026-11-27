const themeButton = document.querySelector(".theme-button");
const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector("#site-nav");
if (themeButton) {
    const root = document.documentElement;
    themeButton.hidden = false;
    themeButton.setAttribute("aria-pressed", String(root.dataset.theme === "light"));
    themeButton.addEventListener("click", () => {
        const light = root.dataset.theme !== "light";
        if (light)
            root.dataset.theme = "light";
        else
            delete root.dataset.theme;
        themeButton.setAttribute("aria-pressed", String(light));
        try {
            localStorage.setItem("portfolio-theme", light ? "light" : "dark");
        }
        catch {
            // The current page still reflects the user's choice.
        }
    });
}
if (menuButton && siteNav) {
    const header = menuButton.closest(".site-header");
    const mobile = matchMedia("(max-width: 700px)");
    function setMenu(open) {
        siteNav?.toggleAttribute("data-open", open);
        menuButton?.setAttribute("aria-expanded", String(open));
        menuButton?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    header?.classList.add("nav-enhanced");
    menuButton.hidden = false;
    menuButton.addEventListener("click", () => setMenu(!siteNav.hasAttribute("data-open")));
    mobile.addEventListener("change", () => {
        if (mobile.matches && siteNav.contains(document.activeElement))
            menuButton.focus();
        setMenu(false);
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && siteNav.hasAttribute("data-open")) {
            setMenu(false);
            menuButton.focus();
        }
    });
    document.addEventListener("click", event => {
        if (event.target instanceof Node && !header?.contains(event.target))
            setMenu(false);
    });
    const links = [...siteNav.querySelectorAll('a[href^="#"]')];
    const sections = links.flatMap(link => {
        const section = document.getElementById(link.hash.slice(1));
        if (!section)
            return [];
        link.addEventListener("click", () => {
            if (!mobile.matches)
                return;
            setMenu(false);
            section.tabIndex = -1;
            section.focus({ preventScroll: true });
        });
        return [{ link, section }];
    });
    if (sections.length) {
        function markCurrent() {
            const cutoff = window.innerHeight * 0.35;
            const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
            const visible = sections.filter(({ section }) => section.getBoundingClientRect().top <= cutoff);
            const current = bottom ? sections.at(-1) : visible.at(-1) ?? sections[0];
            for (const entry of sections) {
                if (entry === current)
                    entry.link.setAttribute("aria-current", "location");
                else
                    entry.link.removeAttribute("aria-current");
            }
        }
        markCurrent();
        let pending = false;
        function scheduleNavigationUpdate() {
            if (pending)
                return;
            pending = true;
            requestAnimationFrame(() => {
                pending = false;
                markCurrent();
            });
        }
        addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
        addEventListener("resize", scheduleNavigationUpdate);
        addEventListener("hashchange", scheduleNavigationUpdate);
    }
}
export {};
