window.PortfolioSections = window.PortfolioSections || {};

window.PortfolioSections.activities = function () {
  const coursework = window.PortfolioData.coursework.map(function (course) {
    return `
      <article class="card course-card">
        <p class="card-kicker">${course.code}</p>
        <h3>${course.course}</h3>
        <p>${course.description}</p>
        <p class="smallprint">Course files are kept off this public portfolio.</p>
      </article>
    `;
  }).join("");

  return `
    <div class="attribute-header">
      <div class="page-wrap">
        <p class="eyebrow">Portfolio</p>
        <h1>Activities and Projects</h1>
        <p>Selected academic work and activities for which supporting files are currently available.</p>
      </div>
    </div>
    <section class="page-wrap content-section">
      <h2 class="section-heading">Course Projects and Activities</h2>
      <div class="grid">${coursework}</div>
      <h2 class="subheading">Seminars, Certificates, and Extracurricular Activities</h2>
      <p class="notice">No supporting records for seminars, certificates, or extracurricular activities were included in the provided project files. Add verified entries and evidence here when available.</p>
      <p><a class="evidence-link" href="#coursework">View course grades and evidence →</a></p>
    </section>
  `;
};
