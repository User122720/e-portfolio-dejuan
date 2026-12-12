window.PortfolioSections = window.PortfolioSections || {};

window.PortfolioSections.achievements = function () {
  return `
    <section class="page-wrap content-section" aria-labelledby="achievements-heading">
      <h2 class="section-heading" id="achievements-heading">Coursework Highlights</h2>
      <div class="highlight-grid">
        <article class="highlight">
          <strong>Web Systems 1</strong>
          <span>Project files, consent letter, LE 2.1, and grade evidence</span>
        </article>
        <article class="highlight">
          <strong>Web Systems 2</strong>
          <span>Car catalog activity, XML schema, and grade evidence</span>
        </article>
        <article class="highlight">
          <strong>24 courses</strong>
          <span>Program artifact checklist tracked in Student Outcomes</span>
        </article>
      </div>
      <div class="notice">
        <strong>Submission checklist:</strong> The official process requires the
        <a href="${window.PortfolioData.submission.template}" target="_blank" rel="noopener noreferrer">SOIT Computer Science Google Sites template</a>.
        Publish using your Mapúa username, then submit the site through
        <a href="${window.PortfolioData.submission.submit}" target="_blank" rel="noopener noreferrer">the SOIT e-Portfolio form</a>.
        This portfolio source is not itself a published Google Site.
      </div>
      <p class="smallprint">The guidance provided mentions both Batch 2021 and Batch 2022 onward. Confirm which requirement applies to your cohort with your instructor or program chair.</p>
    </section>
  `;
};
