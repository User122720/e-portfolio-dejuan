window.PortfolioSections = window.PortfolioSections || {};

window.PortfolioSections.studentOutcomes = function () {
  const outcomes = window.PortfolioData.studentOutcomes.map(function (outcome) {
    return `
      <article class="card outcome-card">
        <h2 class="outcome-number">Student Outcome ${outcome.number}</h2>
        <div class="outcome-body"><p>${outcome.description}</p></div>
        <div class="outcome-band"><div><span aria-hidden="true">${outcome.number}</span>${outcome.focus}</div></div>
      </article>
    `;
  }).join("");
  const artifacts = window.PortfolioData.requiredArtifacts.map(function (item) {
    return `
      <article class="checklist-item">
        <strong>${item[0]}</strong>
        <span>${item[1]}</span>
        <span class="status">Artifact not added</span>
      </article>
    `;
  }).join("");

  return `
    <div class="attribute-header">
      <div class="page-wrap">
        <p class="eyebrow">Computer Science</p>
        <h1>Student Outcomes</h1>
        <p>Program outcomes provide a framework for documenting what I learn and demonstrate throughout the degree.</p>
      </div>
    </div>
    <section class="page-wrap content-section">
      <div class="grid">${outcomes}</div>
      <div class="split-banner">Tagged Courses and Required Artifacts</div>
      <p class="notice"><strong>Checklist status:</strong> The course list below follows the CS/BSMS-CS program guidance provided. The exact artifact format is course-specific; check the course instructions and confirm batch applicability with your instructor. Items are marked pending until evidence is added.</p>
      <div class="checklist">${artifacts}</div>
      <p class="smallprint">Sharing each artifact with <a href="mailto:soit-mkt@mapua.edu.ph">soit-mkt@mapua.edu.ph</a> and the relevant professor/instructor is part of the submission guidance.</p>
    </section>
  `;
};
