window.PortfolioSections = window.PortfolioSections || {};

window.PortfolioSections.profile = function () {
  return `
    <section class="page-wrap" aria-labelledby="profile-heading">
      <div class="profile-layout">
        <img class="profile-photo" src="assets/profile.jpg" alt="Portrait of Jarell P. De Juan">
        <div class="profile-card">
          <h2 id="profile-heading">Profile</h2>
          <dl class="profile-details">
            <dt>Full name</dt><dd>Jarell P. De Juan</dd>
            <dt>Email</dt><dd><a href="mailto:jpdejuan@mymail.mapua.edu.ph">jpdejuan@mymail.mapua.edu.ph</a></dd>
            <dt>Degree program</dt><dd>Bachelor of Science in Computer Science</dd>
            <dt>Area of interest</dt><dd>Artificial Intelligence</dd>
            <dt>Batch</dt><dd>2022 (confirm the applicable cohort rule)</dd>
            <dt>University</dt><dd>Mapúa University</dd>
            <dt>Portfolio URL</dt><dd>sites.google.com/view/jpdejuan</dd>
          </dl>
        </div>
      </div>
    </section>
  `;
};
