(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
        return;
    }

    const isHomePage = document.querySelector("#home") !== null;
    const santaSessionKey = "hairByTiffanySantaFlybyShown";
    let showSanta = false;

    if (isHomePage) {
        const hasSeenSanta = () => document.cookie
            .split(";")
            .some((cookie) => cookie.trim() === `${santaSessionKey}=true`);

        try {
            showSanta = !hasSeenSanta();
            if (showSanta) {
                document.cookie = `${santaSessionKey}=true; path=/; SameSite=Lax`;
                if (!hasSeenSanta()) {
                    showSanta = window.sessionStorage.getItem(santaSessionKey) !== "true";
                    if (showSanta) {
                        window.sessionStorage.setItem(santaSessionKey, "true");
                    }
                }
            }
        } catch {
            try {
                showSanta = window.sessionStorage.getItem(santaSessionKey) !== "true";
                if (showSanta) {
                    window.sessionStorage.setItem(santaSessionKey, "true");
                }
            } catch {
                showSanta = true;
            }
        }
    }

    const snow = document.createElement("div");
    snow.id = "snowfall";
    snow.setAttribute("aria-hidden", "true");

    const snowflakeCount = window.matchMedia("(max-width: 600px)").matches ? 14 : 26;
    const svgNamespace = "http://www.w3.org/2000/svg";

    for (let index = 0; index < snowflakeCount; index += 1) {
        const flake = document.createElement("span");
        flake.className = "snowflake";

        const size = 10 + Math.random() * 18;
        const svg = document.createElementNS(svgNamespace, "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("focusable", "false");

        const arms = document.createElementNS(svgNamespace, "path");
        arms.setAttribute("d", "M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2 4.2 19.8M12 1l-2 2m2-2 2 2m-2 20-2-2m2 2 2-2M1 12l2-2m-2 2 2 2m18-2 2-2m-2 2 2 2M4.2 4.2h2.8V7m10.2 10v2.8H20M19.8 4.2H17V7M7 17H4.2v2.8");
        arms.setAttribute("fill", "none");
        arms.setAttribute("stroke", "currentColor");
        arms.setAttribute("stroke-width", "1.5");
        arms.setAttribute("stroke-linecap", "round");

        flake.style.left = `${Math.random() * 100}%`;
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;
        flake.style.color = "#ffffff";
        flake.style.setProperty("--flake-opacity", `${0.55 + Math.random() * 0.4}`);
        flake.style.setProperty("--fall-duration", `${7 + Math.random() * 6}s`);
        flake.style.setProperty("--fall-delay", `${(showSanta ? 1.2 : 0) + Math.random() * 3}s`);
        flake.style.setProperty("--drift", `${Math.round(Math.random() * 100 - 50)}px`);
        flake.style.setProperty("--drift-end", `${Math.round(Math.random() * 180 - 90)}px`);

        svg.append(arms);
        flake.append(svg);
        snow.append(flake);
    }

    document.body.append(snow);
    window.setTimeout(() => snow.remove(), 17000);

    if (showSanta) {
        const santa = document.createElement("div");
        santa.id = "santa-flyby";
        santa.setAttribute("aria-hidden", "true");

        const illustration = document.createElement("img");
        illustration.src = "santa-sleigh.svg";
        illustration.alt = "";
        illustration.draggable = false;

        santa.append(illustration);
        document.body.append(santa);
        window.setTimeout(() => santa.remove(), 11000);
    }
})();