(function () {
  const sections = window.PortfolioSections;
  const data = window.PortfolioData;
  const pages = {
    home: function () {
      return [
        sections.hero(),
        sections.about(),
        sections.profile(),
        sections.achievements(),
        sections.strengths(),
        sections.goals(),
        sections.contact()
      ].join("");
    },
    activities: sections.activities,
    coursework: sections.courseGrades,
    "student-outcomes": sections.studentOutcomes,
    "graduate-attributes": sections.graduateAttributes
  };

  data.graduateAttributes.forEach(function (attribute) {
    pages[attribute.id] = function () {
      const items = attribute.artifacts.map(function (course) {
        return `
          <article class="artifact-item">
            <strong>${course}</strong>
            <p>Required course evidence — add the instructor-approved artifact and share access.</p>
            <span class="status">Not added yet</span>
          </article>
        `;
      }).join("");

      return `
        <div class="attribute-header">
          <div class="page-wrap">
            <p class="eyebrow">Graduate Attribute</p>
            <h1>${attribute.title}</h1>
            <p>${attribute.description}</p>
          </div>
        </div>
        <div class="attribute-standard">
          <strong>Target outcomes and artifacts</strong>
          Course groupings are a portfolio guide based on the provided checklist. Confirm exact artifact requirements and mapping with your instructors.
        </div>
        <section class="page-wrap attribute-content" aria-label="Required course evidence">
          <div class="artifact-list">${items}</div>
          <p class="notice"><strong>Sharing reminder:</strong> Give <a href="mailto:soit-mkt@mapua.edu.ph">soit-mkt@mapua.edu.ph</a> and your course professors/instructors access to each artifact.</p>
        </section>
      `;
    };
  });

  const navItems = [
    ["home", "Home", "⌂"],
    ["activities", "Activities", "✦"],
    ["coursework", "Coursework", "▤"],
    ["student-outcomes", "Student Outcomes", "◎"]
  ];

  function renderNavigation(activePage) {
    const activeTop = activePage.indexOf("ga-") === 0 ? "graduate-attributes" : activePage;
    const links = navItems.map(function (item) {
      const current = item[0] === activeTop ? ' aria-current="page"' : "";
      return `<a class="nav-link" href="#${item[0]}"${current}><span class="nav-icon" aria-hidden="true">${item[2]}</span>${item[1]}</a>`;
    }).join("");
    const open = activeTop === "graduate-attributes" ? " open" : "";
    const attributeLinks = data.graduateAttributes.map(function (attribute) {
      const current = activePage === attribute.id ? ' aria-current="page"' : "";
      return `<a class="nav-sub-link" href="#${attribute.id}"${current}>${attribute.title}</a>`;
    }).join("");

    document.getElementById("nav").innerHTML = links + `
      <details class="nav-group"${open}>
        <summary class="nav-parent"><span><span class="nav-icon" aria-hidden="true">✧</span>Graduate Attributes</span></summary>
        <div class="nav-subnav">
          <a class="nav-sub-link" href="#graduate-attributes"${activeTop === "graduate-attributes" && activePage === "graduate-attributes" ? ' aria-current="page"' : ""}>Overview</a>
          ${attributeLinks}
        </div>
      </details>
    `;
  }

  function route() {
    let page = (window.location.hash || "#home").slice(1);
    if (!pages[page]) page = "home";

    renderNavigation(page);
    document.getElementById("app").innerHTML = pages[page]();
    const pageTitle = page === "home"
      ? "Computer Science Portfolio"
      : page === "graduate-attributes"
        ? "Graduate Attributes"
        : page.indexOf("ga-") === 0
          ? data.graduateAttributes.find(function (item) { return item.id === page; }).title
          : page === "coursework"
            ? "Coursework"
            : page === "student-outcomes"
              ? "Student Outcomes"
              : "Activities";
    document.title = pageTitle + " | Jarell P. De Juan";
    document.getElementById("sidebar").classList.remove("is-open");
    document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }

  document.getElementById("menu-toggle").addEventListener("click", function () {
    const sidebar = document.getElementById("sidebar");
    const isOpen = sidebar.classList.toggle("is-open");
    this.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      document.getElementById("sidebar").classList.remove("is-open");
      document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
    }
  });
  window.addEventListener("hashchange", route);
  route();
}());
