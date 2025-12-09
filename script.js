/* Clean, modular rewrite of script.js
   Preserves: dynamic page injection, hash routing, sidebar generation, menu toggle,
   and card equalization (height matching per .site-row). */

(function () {
  'use strict';

  // DOM refs (graceful fallbacks)
  const content = document.getElementById('content') || document.querySelector('.main-content');
  const sidebar = document.querySelector('.sidebar');

  // Pages content (kept as HTML strings for simple injection)
  const pages = {
    home: `
      <h1>Welcome to Site Finder</h1>
      <p>Discover curated websites across popular categories.</p>

      <section class="site-section">
        <h2>Browse Categories</h2>
        <div class="site-row">
          <div class="site-card">
            <div class="site-card-container">
              <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff' font-family='Arial'%3EN%3C/text%3E%3C/svg%3E" alt="News category">
              <div class="site-card-content"><h3>News</h3><p>Stay informed with trusted news sources.</p></div>
              <div class="site-card-action"><a href="news.html">Explore</a></div>
            </div>
          </div>

          <div class="site-card">
            <div class="site-card-container">
              <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff' font-family='Arial'%3EE%3C/text%3E%3C/svg%3E" alt="Education category">
              <div class="site-card-content"><h3>Education</h3><p>Learn from top educational platforms.</p></div>
              <div class="site-card-action"><a href="education.html">Explore</a></div>
            </div>
          </div>

          <div class="site-card">
            <div class="site-card-container">
              <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff' font-family='Arial'%3ET%3C/text%3E%3C/svg%3E" alt="Technology category">
              <div class="site-card-content"><h3>Technology</h3><p>Explore tech news and resources.</p></div>
              <div class="site-card-action"><a href="technology.html">Explore</a></div>
            </div>
          </div>
        
          <div class="site-card">
            <div class="site-card-container">
              <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff' font-family='Arial'%3EE%3C/text%3E%3C/svg%3E" alt="Entertainment category">
              <div class="site-card-content"><h3>Entertainment</h3><p>Find streaming and media content.</p></div>
              <div class="site-card-action"><a href="entertainment.html">Explore</a></div>
            </div>
          </div>

          <div class="site-card">
            <div class="site-card-container">
              <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff' font-family='Arial'%3ES%3C/text%3E%3C/svg%3E" alt="Sports category">
              <div class="site-card-content"><h3>Sports</h3><p>Get latest sports updates and news.</p></div>
              <div class="site-card-action"><a href="sports.html">Explore</a></div>
            </div>
          </div>
       

<!-- ✅ HEALTH -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3EH%3C/text%3E%3C/svg%3E" alt="Health category">
    <div class="site-card-content">
      <h3>Health</h3>
      <p>Trusted health, wellness & medical sites.</p>
    </div>
    <div class="site-card-action">
      <a href="health.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ FINANCE -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3EF%3C/text%3E%3C/svg%3E" alt="Finance category">
    <div class="site-card-content">
      <h3>Finance</h3>
      <p>Banking, budgeting, and financial tools.</p>
    </div>
    <div class="site-card-action">
      <a href="finance.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ SHOPPING -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3ES%3C/text%3E%3C/svg%3E" alt="Shopping category">
    <div class="site-card-content">
      <h3>Shopping</h3>
      <p>Top online stores and deal sites.</p>
    </div>
    <div class="site-card-action">
      <a href="shopping.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ TRAVEL -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3ET%3C/text%3E%3C/svg%3E" alt="Travel category">
    <div class="site-card-content">
      <h3>Travel</h3>
      <p>Flights, hotels, and travel planning tools.</p>
    </div>
    <div class="site-card-action">
      <a href="travel.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ GAMING -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3EG%3C/text%3E%3C/svg%3E" alt="Gaming category">
    <div class="site-card-content">
      <h3>Gaming</h3>
      <p>Game news, reviews, and platforms.</p>
    </div>
    <div class="site-card-action">
      <a href="gaming.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ RECIPES -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3ER%3C/text%3E%3C/svg%3E" alt="Recipes category">
    <div class="site-card-content">
      <h3>Recipes</h3>
      <p>Cooking, meal ideas & food guides.</p>
    </div>
    <div class="site-card-action">
      <a href="recipes.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ BUSINESS -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3EB%3C/text%3E%3C/svg%3E" alt="Business category">
    <div class="site-card-content">
      <h3>Business</h3>
      <p>Business tools, news, and resources.</p>
    </div>
    <div class="site-card-action">
      <a href="business.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ REAL ESTATE -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3ERe%3C/text%3E%3C/svg%3E" alt="Real Estate category">
    <div class="site-card-content">
      <h3>Real Estate</h3>
      <p>Housing listings & property tools.</p>
    </div>
    <div class="site-card-action">
      <a href="realestate.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ WEATHER -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3EW%3C/text%3E%3C/svg%3E" alt="Weather category">
    <div class="site-card-content">
      <h3>Weather</h3>
      <p>Forecasts, climate maps & alerts.</p>
    </div>
    <div class="site-card-action">
      <a href="weather.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ ART & DESIGN -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3EA%3C/text%3E%3C/svg%3E" alt="Art category">
    <div class="site-card-content">
      <h3>Art & Design</h3>
      <p>Creative tools, galleries & inspiration.</p>
    </div>
    <div class="site-card-action">
      <a href="art.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ JOBS -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3EJ%3C/text%3E%3C/svg%3E" alt="Jobs category">
    <div class="site-card-content">
      <h3>Jobs</h3>
      <p>Job search engines and career tools.</p>
    </div>
    <div class="site-card-action">
      <a href="jobs.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ SCIENCE -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3ESc%3C/text%3E%3C/svg%3E" alt="Science category">
    <div class="site-card-content">
      <h3>Science</h3>
      <p>Research, discoveries & scientific learning.</p>
    </div>
    <div class="site-card-action">
      <a href="science.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ MOVIES & TV -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3EM%3C/text%3E%3C/svg%3E" alt="Movies category">
    <div class="site-card-content">
      <h3>Movies & TV</h3>
      <p>Streaming, reviews & entertainment lists.</p>
    </div>
    <div class="site-card-action">
      <a href="movies.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ DEV TOOLS -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3EP%3C/text%3E%3C/svg%3E" alt="Programming tools category">
    <div class="site-card-content">
      <h3>Programming Tools</h3>
      <p>Developer platforms, APIs & code tools.</p>
    </div>
    <div class="site-card-action">
      <a href="devtools.html">Explore</a>
    </div>
  </div>
</div>

<!-- ✅ SECRET SITES -->
<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%230066ff'/%3E%3Ctext x='50' y='58' font-size='48' text-anchor='middle' fill='%23fff'%3EP%3C/text%3E%3C/svg%3E" alt="Programming tools category">
    <div class="site-card-content">
      <h3>Secret Sites</h3>
      <p>Sites you won't be recommeneded else where</p>
    </div>
    <div class="site-card-action">
      <a href="secret.html">Explore</a>
    </div>
  </div>
</div>

        </div>
        </div>
      </section>

      <section class="about">
        <h2>About Site Finder</h2>
        <p>Site Finder curates useful websites across popular categories so you can quickly discover reliable resources for learning, news, entertainment, technology and more.</p>
        <ul class="features-list">
          <li>Curated lists of reputable websites by category</li>
          <li>Short descriptions to help you decide quickly</li>
          <li>Mobile-friendly layout and fast navigation</li>
          <li>Regular updates with new resources</li>
        </ul>
      </section>
      <div class="ad-slot" id="ad-top">Advertisement — your ad will display here</div>
    `,

    // other pages (news, education, technology, entertainment, sports)
    // Keep the same HTML snippets that were previously present to avoid losing content
    news: `
    <h1>News Websites</h1>
    <section class="site-section">
      <h2>Premium News Sites</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/wsj.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=wsj.com&sz=128'" alt="WSJ logo">
            <div class="site-card-content"><h3>The Wall Street Journal</h3><p>Premium business and financial news.</p></div>
            <div class="site-card-action"><a href="https://www.wsj.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/ft.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=ft.com&sz=128'" alt="Financial Times logo">
            <div class="site-card-content"><h3>Financial Times</h3><p>Global business and economic coverage.</p></div>
            <div class="site-card-action"><a href="https://www.ft.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/nytimes.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=nytimes.com&sz=128'" alt="NY Times logo">
            <div class="site-card-content"><h3>The New York Times</h3><p>Award-winning global journalism.</p></div>
            <div class="site-card-action"><a href="https://www.nytimes.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/bloomberg.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=bloomberg.com&sz=128'" alt="Bloomberg logo">
            <div class="site-card-content"><h3>Bloomberg</h3><p>Global business and market news.</p></div>
            <div class="site-card-action"><a href="https://www.bloomberg.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>News & Analysis</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/theguardian.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=theguardian.com&sz=128'" alt="The Guardian logo">
            <div class="site-card-content"><h3>The Guardian Labs</h3><p>Innovative digital journalism.</p></div>
            <div class="site-card-action"><a href="https://www.theguardian.com/labs" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/theepochtimes.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=theepochtimes.com&sz=128'" alt="The Epoch Times logo">
            <div class="site-card-content"><h3>The Epoch Times</h3><p>Independent news and analysis.</p></div>
            <div class="site-card-action"><a href="https://www.theepochtimes.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/reuters.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=reuters.com&sz=128'" alt="Reuters logo">
            <div class="site-card-content"><h3>Reuters</h3><p>Breaking international news.</p></div>
            <div class="site-card-action"><a href="https://www.reuters.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/newsmax.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=newsmax.com&sz=128'" alt="Newsmax logo">
            <div class="site-card-content"><h3>Newsmax</h3><p>Conservative news coverage.</p></div>
            <div class="site-card-action"><a href="https://www.newsmax.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Digital News Platforms</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/pressreader.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=pressreader.com&sz=128'" alt="PressReader logo">
            <div class="site-card-content"><h3>PressReader</h3><p>Digital newspapers and magazines.</p></div>
            <div class="site-card-action"><a href="https://www.pressreader.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/newsbreak.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=newsbreak.com&sz=128'" alt="NewsBreak logo">
            <div class="site-card-content"><h3>NewsBreak</h3><p>Local and trending news app.</p></div>
            <div class="site-card-action"><a href="https://www.newsbreak.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/medium.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=medium.com&sz=128'" alt="Medium logo">
            <div class="site-card-content"><h3>Medium Partner Program</h3><p>Premium journalism platform.</p></div>
            <div class="site-card-action"><a href="https://medium.com/creators" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/flipboard.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=flipboard.com&sz=128'" alt="Flipboard logo">
            <div class="site-card-content"><h3>Flipboard</h3><p>Personalized news aggregator.</p></div>
            <div class="site-card-action"><a href="https://flipboard.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>


<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="https://logo.clearbit.com/aljazeera.com?size=200" alt="Al Jazeera logo">
    <div class="site-card-content">
      <h3>Al Jazeera</h3>
      <p>International news and in-depth analysis.</p>
    </div>
    <div class="site-card-action">
      <a href="https://www.aljazeera.com" target="_blank">Visit</a>
    </div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="https://logo.clearbit.com/axios.com?size=200" alt="Axios logo">
    <div class="site-card-content">
      <h3>Axios</h3>
      <p>Smartly written news and insights in business, tech & politics.</p>
    </div>
    <div class="site-card-action">
      <a href="https://www.axios.com" target="_blank">Visit</a>
    </div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/npr.org?size=200" alt="NPR logo">
    <div class="site-card-content"><h3>NPR</h3><p>Public radio news and features.</p></div>
    <div class="site-card-action"><a href="https://www.npr.org" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/bbc.com?size=200" alt="BBC logo">
    <div class="site-card-content"><h3>BBC News</h3><p>British global news coverage.</p></div>
    <div class="site-card-action"><a href="https://www.bbc.com/news" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/cnn.com?size=200" alt="CNN logo">
    <div class="site-card-content"><h3>CNN</h3><p>24-hour news network.</p></div>
    <div class="site-card-action"><a href="https://www.cnn.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/foxnews.com?size=200" alt="Fox News logo">
    <div class="site-card-content"><h3>Fox News</h3><p>Conservative news network.</p></div>
    <div class="site-card-action"><a href="https://www.foxnews.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/theverge.com?size=200" alt="The Verge logo">
    <div class="site-card-content"><h3>The Verge</h3><p>Tech and culture news.</p></div>
    <div class="site-card-action"><a href="https://www.theverge.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/wired.com?size=200" alt="Wired logo">
    <div class="site-card-content"><h3>Wired</h3><p>Technology and culture magazine.</p></div>
    <div class="site-card-action"><a href="https://www.wired.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/busiensider.com?size=200" alt="Business Insider logo">
    <div class="site-card-content"><h3>Business Insider</h3><p>Business and tech news.</p></div>
    <div class="site-card-action"><a href="https://www.businessinsider.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/politico.com?size=200" alt="Politico logo">
    <div class="site-card-content"><h3>Politico</h3><p>Politics and policy news.</p></div>
    <div class="site-card-action"><a href="https://www.politico.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/huffpost.com?size=200" alt="HuffPost logo">
    <div class="site-card-content"><h3>HuffPost</h3><p>News and opinion.</p></div>
    <div class="site-card-action"><a href="https://www.huffpost.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>



      </div>
    </section>
    `,

    education: `
    <h1>Education Websites</h1>
    <section class="site-section">
      <h2>University-Style Learning</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/coursera.org?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=coursera.org&sz=128'" alt="Coursera logo">
            <div class="site-card-content"><h3>Coursera</h3><p>Learn from top universities worldwide.</p></div>
            <div class="site-card-action"><a href="https://www.coursera.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/edx.org?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=edx.org&sz=128'" alt="edX logo">
            <div class="site-card-content"><h3>edX</h3><p>University courses and professional certificates.</p></div>
            <div class="site-card-action"><a href="https://www.edx.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/futurelearn.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=futurelearn.com&sz=128'" alt="FutureLearn logo">
            <div class="site-card-content"><h3>FutureLearn</h3><p>Online courses from leading institutions.</p></div>
            <div class="site-card-action"><a href="https://www.futurelearn.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/linkedin.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=linkedin.com&sz=128'" alt="LinkedIn Learning logo">
            <div class="site-card-content"><h3>LinkedIn Learning</h3><p>Professional development courses.</p></div>
            <div class="site-card-action"><a href="https://www.linkedin.com/learning" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Skill-Based Learning</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/udemy.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=udemy.com&sz=128'" alt="Udemy logo">
            <div class="site-card-content"><h3>Udemy</h3><p>Practical courses from industry experts.</p></div>
            <div class="site-card-action"><a href="https://www.udemy.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/skillshare.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=skillshare.com&sz=128'" alt="Skillshare logo">
            <div class="site-card-content"><h3>Skillshare</h3><p>Creative and practical skill courses.</p></div>
            <div class="site-card-action"><a href="https://www.skillshare.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/masterclass.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=masterclass.com&sz=128'" alt="MasterClass logo">
            <div class="site-card-content"><h3>MasterClass</h3><p>Learn from world-class instructors.</p></div>
            <div class="site-card-action"><a href="https://www.masterclass.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/creativelive.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=creativelive.com&sz=128'" alt="CreativeLive logo">
            <div class="site-card-content"><h3>CreativeLive</h3><p>Creative and business skills education.</p></div>
            <div class="site-card-action"><a href="https://www.creativelive.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Tech & Programming</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/codecademy.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=codecademy.com&sz=128'" alt="Codecademy logo">
            <div class="site-card-content"><h3>Codecademy</h3><p>Interactive programming courses.</p></div>
            <div class="site-card-action"><a href="https://www.codecademy.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/teachable.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=teachable.com&sz=128'" alt="Teachable logo">
            <div class="site-card-content"><h3>Teachable</h3><p>Platform for online course creators.</p></div>
            <div class="site-card-action"><a href="https://www.teachable.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/khanacademy.org?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=khanacademy.org&sz=128'" alt="Khan Academy logo">
            <div class="site-card-content"><h3>Khan Academy</h3><p>Free educational resources for everyone.</p></div>
            <div class="site-card-action"><a href="https://www.khanacademy.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/freecodecamp.org?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=freecodecamp.org&sz=128'" alt="freeCodeCamp logo">
            <div class="site-card-content"><h3>freeCodeCamp</h3><p>Free coding tutorials and certificates.</p></div>
            <div class="site-card-action"><a href="https://www.freecodecamp.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="site-section">
      <h2>Additional Platforms</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/khanacademy.org?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=khanacademy.org&sz=128'" alt="Khan Academy Kids logo">
            <div class="site-card-content"><h3>Khan Academy Kids+</h3><p>Free educational content for younger learners.</p></div>
            <div class="site-card-action"><a href="https://www.khanacademy.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/rosettastone.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=rosettastone.com&sz=128'" alt="Rosetta Stone logo">
            <div class="site-card-content"><h3>Rosetta Stone</h3><p>Language learning focused on immersion.</p></div>
            <div class="site-card-action"><a href="https://www.rosettastone.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/babbel.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=babbel.com&sz=128'" alt="Babbel logo">
            <div class="site-card-content"><h3>Babbel</h3><p>Practical courses for real conversations.</p></div>
            <div class="site-card-action"><a href="https://www.babbel.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/preply.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=preply.com&sz=128'" alt="Preply logo">
            <div class="site-card-content"><h3>Preply</h3><p>Find tutors for language and subject learning.</p></div>
            <div class="site-card-action"><a href="https://www.preply.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>

      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/chegg.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=chegg.com&sz=128'" alt="Chegg logo">
            <div class="site-card-content"><h3>Chegg</h3><p>Study help, textbook solutions and tutoring.</p></div>
            <div class="site-card-action"><a href="https://www.chegg.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/brilliant.org?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=brilliant.org&sz=128'" alt="Brilliant logo">
            <div class="site-card-content"><h3>Brilliant</h3><p>Interactive problem-solving and math courses.</p></div>
            <div class="site-card-action"><a href="https://www.brilliant.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/treehouse.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=treehouse.com&sz=128'" alt="Treehouse logo">
            <div class="site-card-content"><h3>Treehouse</h3><p>Beginner-friendly developer courses and tracks.</p></div>
            <div class="site-card-action"><a href="https://teamtreehouse.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/pluralsight.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=pluralsight.com&sz=128'" alt="Pluralsight logo">
            <div class="site-card-content"><h3>Pluralsight</h3><p>Skill development for technologists and teams.</p></div>
            <div class="site-card-action"><a href="https://www.pluralsight.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>

      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/alison.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=alison.com&sz=128'" alt="Alison logo">
            <div class="site-card-content"><h3>Alison</h3><p>Free online courses and certificate programs.</p></div>
            <div class="site-card-action"><a href="https://alison.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/wondrium.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=wondrium.com&sz=128'" alt="Wondrium logo">
            <div class="site-card-content"><h3>Wondrium</h3><p>Documentary-style courses, lectures and series.</p></div>
            <div class="site-card-action"><a href="https://www.wondrium.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="https://logo.clearbit.com/saylor.org?size=200" alt="Saylor Academy logo">
    <div class="site-card-content">
      <h3>Saylor Academy</h3>
      <p>Free online college-level courses and certificates.</p>
    </div>
    <div class="site-card-action">
      <a href="https://www.saylor.org" target="_blank">Visit</a>
    </div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="https://logo.clearbit.com/codecademy.com?size=200" alt="Codecademy logo">
    <div class="site-card-content">
      <h3>Codecademy</h3>
      <p>Interactive learning for programming and tech skills.</p>
    </div>
    <div class="site-card-action">
      <a href="https://www.codecademy.com" target="_blank">Visit</a>
    </div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/duolingo.com?size=200" alt="Duolingo logo">
    <div class="site-card-content"><h3>Duolingo</h3><p>Language learning made fun and free.</p></div>
    <div class="site-card-action"><a href="https://www.duolingo.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/skillshare.com?size=200" alt="Skillshare logo">
    <div class="site-card-content"><h3>Skillshare</h3><p>Online classes for creative skills.</p></div>
    <div class="site-card-action"><a href="https://www.skillshare.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/masterclass.com?size=200" alt="MasterClass logo">
    <div class="site-card-content"><h3>MasterClass</h3><p>Learn from world-class experts.</p></div>
    <div class="site-card-action"><a href="https://www.masterclass.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/udemy.com?size=200" alt="Udemy logo">
    <div class="site-card-content"><h3>Udemy</h3><p>Affordable online courses.</p></div>
    <div class="site-card-action"><a href="https://www.udemy.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/britishcouncil.org?size=200" alt="British Council logo">
    <div class="site-card-content"><h3>British Council</h3><p>English language learning and exams.</p></div>
    <div class="site-card-action"><a href="https://www.britishcouncil.org" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/lynda.com?size=200" alt="LinkedIn Learning logo">
    <div class="site-card-content"><h3>LinkedIn Learning</h3><p>Professional development courses.</p></div>
    <div class="site-card-action"><a href="https://www.linkedin.com/learning" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/treehouse.com?size=200" alt="Treehouse logo">
    <div class="site-card-content"><h3>Treehouse</h3><p>Tech and design courses.</p></div>
    <div class="site-card-action"><a href="https://www.treehouse.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/datacamp.com?size=200" alt="DataCamp logo">
    <div class="site-card-content"><h3>DataCamp</h3><p>Data science and analytics training.</p></div>
    <div class="site-card-action"><a href="https://www.datacamp.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>



      </div>
    </section>
    `,

    technology: `
    <h1>Technology Websites</h1>
    <section class="site-section">
      <h2>Major Tech Companies</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/microsoft.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=microsoft.com&sz=128'" alt="Microsoft logo">
            <div class="site-card-content"><h3>Microsoft</h3><p>Windows, Office 365, and cloud services.</p></div>
            <div class="site-card-action"><a href="https://www.microsoft.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/apple.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=apple.com&sz=128'" alt="Apple logo">
            <div class="site-card-content"><h3>Apple Services</h3><p>iCloud, App Store, and Apple ecosystem.</p></div>
            <div class="site-card-action"><a href="https://www.apple.com/services" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/adobe.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=adobe.com&sz=128'" alt="Adobe logo">
            <div class="site-card-content"><h3>Adobe</h3><p>Creative and document cloud solutions.</p></div>
            <div class="site-card-action"><a href="https://www.adobe.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/norton.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=norton.com&sz=128'" alt="Norton logo">
            <div class="site-card-content"><h3>Norton</h3><p>Security and antivirus solutions.</p></div>
            <div class="site-card-action"><a href="https://www.norton.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Computer Manufacturers</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/lenovo.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=lenovo.com&sz=128'" alt="Lenovo logo">
            <div class="site-card-content"><h3>Lenovo</h3><p>Laptops, desktops, and workstations.</p></div>
            <div class="site-card-action"><a href="https://www.lenovo.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/dell.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=dell.com&sz=128'" alt="Dell logo">
            <div class="site-card-content"><h3>Dell</h3><p>Business and consumer computing solutions.</p></div>
            <div class="site-card-action"><a href="https://www.dell.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/hp.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=hp.com&sz=128'" alt="HP logo">
            <div class="site-card-content"><h3>HP</h3><p>Computers, printers, and enterprise solutions.</p></div>
            <div class="site-card-action"><a href="https://www.hp.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/asus.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=asus.com&sz=128'" alt="ASUS logo">
            <div class="site-card-content"><h3>ASUS</h3><p>Gaming and consumer electronics.</p></div>
            <div class="site-card-action"><a href="https://www.asus.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Tech Retail & News</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/newegg.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=newegg.com&sz=128'" alt="Newegg logo">
            <div class="site-card-content"><h3>Newegg</h3><p>Computer parts and electronics retailer.</p></div>
            <div class="site-card-action"><a href="https://www.newegg.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/bestbuy.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=bestbuy.com&sz=128'" alt="Best Buy logo">
            <div class="site-card-content"><h3>Best Buy</h3><p>Consumer electronics and appliances.</p></div>
            <div class="site-card-action"><a href="https://www.bestbuy.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/techradar.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=techradar.com&sz=128'" alt="TechRadar logo">
            <div class="site-card-content"><h3>TechRadar</h3><p>Tech news, reviews, and buying guides.</p></div>
            <div class="site-card-action"><a href="https://www.techradar.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/theverge.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=theverge.com&sz=128'" alt="The Verge logo">
            <div class="site-card-content"><h3>The Verge</h3><p>Technology news and product reviews.</p></div>
            <div class="site-card-action"><a href="https://www.theverge.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    </section>

    <section class="site-section">
      <h2>Devices & Components</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/amazon.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=amazon.com&sz=128'" alt="Amazon Devices logo">
            <div class="site-card-content"><h3>Amazon Devices</h3><p>Echo, Fire TV and Kindle devices.</p></div>
            <div class="site-card-action"><a href="https://www.amazon.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/samsung.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=samsung.com&sz=128'" alt="Samsung logo">
            <div class="site-card-content"><h3>Samsung</h3><p>Smartphones, TVs and consumer electronics.</p></div>
            <div class="site-card-action"><a href="https://www.samsung.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/logitech.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=logitech.com&sz=128'" alt="Logitech logo">
            <div class="site-card-content"><h3>Logitech</h3><p>Peripherals: mice, keyboards, webcams and audio.</p></div>
            <div class="site-card-action"><a href="https://www.logitech.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/gopro.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=gopro.com&sz=128'" alt="GoPro logo">
            <div class="site-card-content"><h3>GoPro</h3><p>Action cameras and accessories.</p></div>
            <div class="site-card-action"><a href="https://gopro.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>

      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/intel.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=intel.com&sz=128'" alt="Intel logo">
            <div class="site-card-content"><h3>Intel</h3><p>Processors, chipsets and platform technologies.</p></div>
            <div class="site-card-action"><a href="https://www.intel.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/nvidia.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=nvidia.com&sz=128'" alt="NVIDIA logo">
            <div class="site-card-content"><h3>NVIDIA</h3><p>Graphics cards, AI and compute platforms.</p></div>
            <div class="site-card-action"><a href="https://www.nvidia.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/acer.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=acer.com&sz=128'" alt="Acer logo">
            <div class="site-card-content"><h3>Acer</h3><p>Laptops, monitors and gaming hardware.</p></div>
            <div class="site-card-action"><a href="https://www.acer.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/hostgator.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=hostgator.com&sz=128'" alt="HostGator logo">
            <div class="site-card-content"><h3>HostGator</h3><p>Web hosting and domain services.</p></div>
            <div class="site-card-action"><a href="https://www.hostgator.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Web Hosting & Services</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/bluehost.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=bluehost.com&sz=128'" alt="Bluehost logo">
            <div class="site-card-content"><h3>Bluehost</h3><p>Shared hosting, WordPress and domain services.</p></div>
            <div class="site-card-action"><a href="https://www.bluehost.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/hostgator.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=hostgator.com&sz=128'" alt="HostGator logo">
            <div class="site-card-content"><h3>HostGator</h3><p>Reliable web hosting and site management tools.</p></div>
            <div class="site-card-action"><a href="https://www.hostgator.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="https://logo.clearbit.com/arstechnica.com?size=200" alt="Ars Technica logo">
    <div class="site-card-content">
      <h3>Ars Technica</h3>
      <p>Dive deep into tech news, science and IT policy.</p>
    </div>
    <div class="site-card-action">
      <a href="https://arstechnica.com" target="_blank">Visit</a>
    </div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="https://logo.clearbit.com/thenextweb.com?size=200" alt="The Next Web logo">
    <div class="site-card-content">
      <h3>The Next Web</h3>
      <p>Technology, business and culture insights from around the globe.</p>
    </div>
    <div class="site-card-action">
      <a href="https://thenextweb.com" target="_blank">Visit</a>
    </div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/techradar.com?size=200" alt="TechRadar logo">
    <div class="site-card-content"><h3>TechRadar</h3><p>Tech reviews and news.</p></div>
    <div class="site-card-action"><a href="https://www.techradar.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/pcmag.com?size=200" alt="PCMag logo">
    <div class="site-card-content"><h3>PCMag</h3><p>Product reviews and tech news.</p></div>
    <div class="site-card-action"><a href="https://www.pcmag.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/engadget.com?size=200" alt="Engadget logo">
    <div class="site-card-content"><h3>Engadget</h3><p>Consumer tech and gadgets.</p></div>
    <div class="site-card-action"><a href="https://www.engadget.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/computerworld.com?size=200" alt="Computerworld logo">
    <div class="site-card-content"><h3>Computerworld</h3><p>IT business and technology news.</p></div>
    <div class="site-card-action"><a href="https://www.computerworld.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/infoworld.com?size=200" alt="InfoWorld logo">
    <div class="site-card-content"><h3>InfoWorld</h3><p>Enterprise technology news.</p></div>
    <div class="site-card-action"><a href="https://www.infoworld.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/anandtech.com?size=200" alt="AnandTech logo">
    <div class="site-card-content"><h3>AnandTech</h3><p>Hardware reviews and benchmarks.</p></div>
    <div class="site-card-action"><a href="https://www.anandtech.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/tomshardware.com?size=200" alt="Tom's Hardware logo">
    <div class="site-card-content"><h3>Tom's Hardware</h3><p>Computer hardware reviews.</p></div>
    <div class="site-card-action"><a href="https://www.tomshardware.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/tomsguide.com?size=200" alt="Tom's Guide logo">
    <div class="site-card-content"><h3>Tom's Guide</h3><p>Tech buying guides and reviews.</p></div>
    <div class="site-card-action"><a href="https://www.tomsguide.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>




      </div>
    </section>
    `,

    entertainment: `
    <h1>Entertainment Websites</h1>
    <section class="site-section">
      <h2>Premium Streaming Services</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/netflix.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=netflix.com&sz=128'" alt="Netflix logo">
            <div class="site-card-content"><h3>Netflix</h3><p>Premium streaming movies and TV shows.</p></div>
            <div class="site-card-action"><a href="https://www.netflix.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/primevideo.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=primevideo.com&sz=128'" alt="Prime Video logo">
            <div class="site-card-content"><h3>Prime Video</h3><p>Amazon's streaming service with original content.</p></div>
            <div class="site-card-action"><a href="https://www.primevideo.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/disneyplus.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=disneyplus.com&sz=128'" alt="Disney+ logo">
            <div class="site-card-content"><h3>Disney+</h3><p>Disney, Marvel, Star Wars streaming.</p></div>
            <div class="site-card-action"><a href="https://www.disneyplus.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/hbomax.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=hbomax.com&sz=128'" alt="HBO Max logo">
            <div class="site-card-content"><h3>HBO Max</h3><p>Premium streaming entertainment.</p></div>
            <div class="site-card-action"><a href="https://www.hbomax.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Media Management & Audio</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/plex.tv?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=plex.tv&sz=128'" alt="Plex logo">
            <div class="site-card-content"><h3>Plex</h3><p>Stream and organize your media library.</p></div>
            <div class="site-card-action"><a href="https://www.plex.tv" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/spotify.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=spotify.com&sz=128'" alt="Spotify logo">
            <div class="site-card-content"><h3>Spotify</h3><p>Music and podcast streaming platform.</p></div>
            <div class="site-card-action"><a href="https://www.spotify.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/audible.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=audible.com&sz=128'" alt="Audible logo">
            <div class="site-card-content"><h3>Audible</h3><p>Premium audiobooks and podcasts.</p></div>
            <div class="site-card-action"><a href="https://www.audible.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/rifftrax.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=rifftrax.com&sz=128'" alt="RiffTrax logo">
            <div class="site-card-content"><h3>RiffTrax</h3><p>Comedy commentary for movies.</p></div>
            <div class="site-card-action"><a href="https://www.rifftrax.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Tickets & Events</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/fandango.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=fandango.com&sz=128'" alt="Fandango logo">
            <div class="site-card-content"><h3>Fandango</h3><p>Movie tickets and showtimes.</p></div>
            <div class="site-card-action"><a href="https://www.fandango.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/tiqets.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=tiqets.com&sz=128'" alt="Tiqets logo">
            <div class="site-card-content"><h3>Tiqets</h3><p>Tickets for attractions worldwide.</p></div>
            <div class="site-card-action"><a href="https://www.tiqets.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/ticketmaster.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=ticketmaster.com&sz=128'" alt="Ticketmaster logo">
            <div class="site-card-content"><h3>Ticketmaster</h3><p>Concert and event tickets.</p></div>
            <div class="site-card-action"><a href="https://www.ticketmaster.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/stubhub.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=stubhub.com&sz=128'" alt="StubHub logo">
            <div class="site-card-content"><h3>StubHub</h3><p>Event tickets marketplace.</p></div>
            <div class="site-card-action"><a href="https://www.stubhub.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Information & Reviews</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/imdb.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=imdb.com&sz=128'" alt="IMDb logo">
            <div class="site-card-content"><h3>IMDb</h3><p>Movies, TV, and celebrity database.</p></div>
            <div class="site-card-action"><a href="https://www.imdb.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/rottentomatoes.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=rottentomatoes.com&sz=128'" alt="Rotten Tomatoes logo">
            <div class="site-card-content"><h3>Rotten Tomatoes</h3><p>Movie and TV reviews.</p></div>
            <div class="site-card-action"><a href="https://www.rottentomatoes.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/metacritic.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=metacritic.com&sz=128'" alt="Metacritic logo">
            <div class="site-card-content"><h3>Metacritic</h3><p>Reviews and ratings aggregator.</p></div>
            <div class="site-card-action"><a href="https://www.metacritic.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/letterboxd.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=letterboxd.com&sz=128'" alt="Letterboxd logo">
            <div class="site-card-content"><h3>Letterboxd</h3><p>Social movie tracking and reviews.</p></div>
            <div class="site-card-action"><a href="https://www.letterboxd.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/variety.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=variety.com&sz=128 alt="Variety logo">
    <div class="site-card-content"><h3>Variety</h3><p>Entertainment news, film reviews and celebrity coverage.</p></div>
    <div class="site-card-action"><a href="https://variety.com" target="_blank">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" src="https://logo.clearbit.com/ign.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=ign.com&sz=128 alt="IGN logo">
    <div class="site-card-content"><h3>IGN</h3><p>Entertainment & gaming media network with reviews, news and more.</p></div>
    <div class="site-card-action"><a href="https://www.ign.com" target="_blank">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/paramount.com?size=200" alt="Paramount+ logo">
    <div class="site-card-content"><h3>Paramount+</h3><p>Streaming movies, shows and sports.</p></div>
    <div class="site-card-action"><a href="https://www.paramountplus.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/peacocktv.com?size=200" alt="Peacock logo">
    <div class="site-card-content"><h3>Peacock</h3><p>NBC streaming service.</p></div>
    <div class="site-card-action"><a href="https://www.peacocktv.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/disneyplus.com?size=200" alt="Disney+ logo">
    <div class="site-card-content"><h3>Disney+</h3><p>Family entertainment streaming.</p></div>
    <div class="site-card-action"><a href="https://www.disneyplus.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/apple.com?size=200" alt="Apple TV+ logo">
    <div class="site-card-content"><h3>Apple TV+</h3><p>Premium Apple streaming content.</p></div>
    <div class="site-card-action"><a href="https://tv.apple.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/hulu.com?size=200" alt="Hulu logo">
    <div class="site-card-content"><h3>Hulu</h3><p>Movies and TV shows streaming.</p></div>
    <div class="site-card-action"><a href="https://www.hulu.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/spotify.com?size=200" alt="Spotify logo">
    <div class="site-card-content"><h3>Spotify</h3><p>Music and podcast streaming.</p></div>
    <div class="site-card-action"><a href="https://www.spotify.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/youtube.com?size=200" alt="YouTube logo">
    <div class="site-card-content"><h3>YouTube</h3><p>Video sharing and streaming platform.</p></div>
    <div class="site-card-action"><a href="https://www.youtube.com" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>

<div class="site-card">
  <div class="site-card-container">
    <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/twitch.tv?size=200" alt="Twitch logo">
    <div class="site-card-content"><h3>Twitch</h3><p>Live streaming platform.</p></div>
    <div class="site-card-action"><a href="https://www.twitch.tv" target="_blank" rel="noopener">Visit</a></div>
  </div>
</div>



      </div>
    </section>
    `,

    sports: `
    <h1>Sports Websites</h1>
    <section class="site-section">
      <h2>Live Sports & Coverage</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/espn.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=espn.com&sz=128'" alt="ESPN+ logo">
            <div class="site-card-content"><h3>ESPN+</h3><p>Premium sports streaming and exclusive content.</p></div>
            <div class="site-card-action"><a href="https://plus.espn.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/fubotv.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=fubotv.com&sz=128'" alt="FuboTV logo">
            <div class="site-card-content"><h3>FuboTV</h3><p>Live sports streaming platform.</p></div>
            <div class="site-card-action"><a href="https://www.fubo.tv" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/skysports.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=skysports.com&sz=128'" alt="Sky Sports logo">
            <div class="site-card-content"><h3>Sky Sports</h3><p>Premium sports coverage and live events.</p></div>
            <div class="site-card-action"><a href="https://www.skysports.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/draftkings.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=draftkings.com&sz=128'" alt="DraftKings logo">
            <div class="site-card-content"><h3>DraftKings</h3><p>Sports betting and daily fantasy sports.</p></div>
            <div class="site-card-action"><a href="https://www.draftkings.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Sports Apparel & Equipment</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/nike.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=nike.com&sz=128'" alt="Nike logo">
            <div class="site-card-content"><h3>Nike</h3><p>Premium sports gear and apparel.</p></div>
            <div class="site-card-action"><a href="https://www.nike.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/adidas.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=adidas.com&sz=128'" alt="Adidas logo">
            <div class="site-card-content"><h3>Adidas</h3><p>Sports footwear and accessories.</p></div>
            <div class="site-card-action"><a href="https://www.adidas.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/underarmour.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=underarmour.com&sz=128'" alt="Under Armour logo">
            <div class="site-card-content"><h3>Under Armour</h3><p>Performance sports apparel.</p></div>
            <div class="site-card-action"><a href="https://www.underarmour.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/reebok.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=reebok.com&sz=128'" alt="Reebok logo">
            <div class="site-card-content"><h3>Reebok</h3><p>Athletic footwear and sportswear.</p></div>
            <div class="site-card-action"><a href="https://www.reebok.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="site-section">
      <h2>Sports Shopping & Tickets</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/fanatics.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=fanatics.com&sz=128'" alt="Fanatics logo">
            <div class="site-card-content"><h3>Fanatics</h3><p>Official sports merchandise and jerseys.</p></div>
            <div class="site-card-action"><a href="https://www.fanatics.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/decathlon.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=decathlon.com&sz=128'" alt="Decathlon logo">
            <div class="site-card-content"><h3>Decathlon</h3><p>Affordable sports gear and equipment.</p></div>
            <div class="site-card-action"><a href="https://www.decathlon.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/tiqets.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=tiqets.com&sz=128'" alt="Tiqets logo">
            <div class="site-card-content"><h3>Tiqets</h3><p>Sports events and attraction tickets.</p></div>
            <div class="site-card-action"><a href="https://www.tiqets.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/stubhub.com?size=200" onerror="this.onerror=null;this.src='https://www.google.com/s2/favicons?domain=stubhub.com&sz=128'" alt="StubHub logo">
            <div class="site-card-content"><h3>StubHub</h3><p>Sports tickets marketplace.</p></div>
            <div class="site-card-action"><a href="https://www.stubhub.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/bleacherreport.com?size=200" alt="Bleacher Report logo">
            <div class="site-card-content"><h3>Bleacher Report</h3><p>Sports news and analysis.</p></div>
            <div class="site-card-action"><a href="https://bleacherreport.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/si.com?size=200" alt="Sports Illustrated logo">
            <div class="site-card-content"><h3>Sports Illustrated</h3><p>Sports news and stories.</p></div>
            <div class="site-card-action"><a href="https://www.si.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/thescore.com?size=200" alt="theScore logo">
            <div class="site-card-content"><h3>theScore</h3><p>Sports scores and stats.</p></div>
            <div class="site-card-action"><a href="https://www.thescore.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/yahoo.com?size=200" alt="Yahoo Sports logo">
            <div class="site-card-content"><h3>Yahoo Sports</h3><p>Sports news and fantasy sports.</p></div>
            <div class="site-card-action"><a href="https://sports.yahoo.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/mlb.com?size=200" alt="MLB logo">
            <div class="site-card-content"><h3>MLB.com</h3><p>Major League Baseball official site.</p></div>
            <div class="site-card-action"><a href="https://www.mlb.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/nfl.com?size=200" alt="NFL logo">
            <div class="site-card-content"><h3>NFL.com</h3><p>National Football League official site.</p></div>
            <div class="site-card-action"><a href="https://www.nfl.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/nba.com?size=200" alt="NBA logo">
            <div class="site-card-content"><h3>NBA.com</h3><p>National Basketball Association official site.</p></div>
            <div class="site-card-action"><a href="https://www.nba.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    art: `
    <h1>Art & Design Websites</h1>
    <section class="site-section">
      <h2>Galleries & Inspiration</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/behance.net?size=200" alt="Behance logo">
            <div class="site-card-content"><h3>Behance</h3><p>Creative portfolios and design showcases.</p></div>
            <div class="site-card-action"><a href="https://www.behance.net" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/dribbble.com?size=200" alt="Dribbble logo">
            <div class="site-card-content"><h3>Dribbble</h3><p>Design inspiration and community for creatives.</p></div>
            <div class="site-card-action"><a href="https://dribbble.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/deviantart.com?size=200" alt="DeviantArt logo">
            <div class="site-card-content"><h3>DeviantArt</h3><p>Artist community for illustration and digital art.</p></div>
            <div class="site-card-action"><a href="https://www.deviantart.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/artstation.com?size=200" alt="ArtStation logo">
            <div class="site-card-content"><h3>ArtStation</h3><p>Portfolio platform for game, film and concept artists.</p></div>
            <div class="site-card-action"><a href="https://www.artstation.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/designboom.com?size=200" alt="DesignBoom logo">
            <div class="site-card-content"><h3>DesignBoom</h3><p>Architecture, design and visual culture magazine.</p></div>
            <div class="site-card-action"><a href="https://www.designboom.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/creativebloq.com?size=200" alt="CreativeBloq logo">
            <div class="site-card-content"><h3>Creative Bloq</h3><p>Design news, tutorials and resources.</p></div>
            <div class="site-card-action"><a href="https://www.creativebloq.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/etsy.com?size=200" alt="Etsy logo">
            <div class="site-card-content"><h3>Etsy</h3><p>Marketplace for handcrafted and creative goods.</p></div>
            <div class="site-card-action"><a href="https://www.etsy.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/deviantart.com?size=200" alt="DeviantArt logo">
            <div class="site-card-content"><h3>DeviantArt</h3><p>Digital art community.</p></div>
            <div class="site-card-action"><a href="https://www.deviantart.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/artstation.com?size=200" alt="ArtStation logo">
            <div class="site-card-content"><h3>ArtStation</h3><p>Digital art portfolio platform.</p></div>
            <div class="site-card-action"><a href="https://www.artstation.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/behance.net?size=200" alt="Behance logo">
            <div class="site-card-content"><h3>Behance</h3><p>Adobe creative portfolio platform.</p></div>
            <div class="site-card-action"><a href="https://www.behance.net" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/dribbble.com?size=200" alt="Dribbble logo">
            <div class="site-card-content"><h3>Dribbble</h3><p>Design showcase community.</p></div>
            <div class="site-card-action"><a href="https://www.dribbble.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/pinterest.com?size=200" alt="Pinterest logo">
            <div class="site-card-content"><h3>Pinterest</h3><p>Visual inspiration and ideas.</p></div>
            <div class="site-card-action"><a href="https://www.pinterest.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/moma.org?size=200" alt="MoMA logo">
            <div class="site-card-content"><h3>MoMA</h3><p>Museum of Modern Art.</p></div>
            <div class="site-card-action"><a href="https://www.moma.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    business: `
    <h1>Business Websites</h1>
    <section class="site-section">
      <h2>Business Tools & News</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/forbes.com?size=200" alt="Forbes logo">
            <div class="site-card-content"><h3>Forbes</h3><p>Business news, leadership and finance insights.</p></div>
            <div class="site-card-action"><a href="https://www.forbes.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/entrepreneur.com?size=200" alt="Entrepreneur logo">
            <div class="site-card-content"><h3>Entrepreneur</h3><p>Startup advice and small business resources.</p></div>
            <div class="site-card-action"><a href="https://www.entrepreneur.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/hbr.org?size=200" alt="Harvard Business Review logo">
            <div class="site-card-content"><h3>Harvard Business Review</h3><p>In-depth analysis on management and strategy.</p></div>
            <div class="site-card-action"><a href="https://hbr.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/marketwatch.com?size=200" alt="MarketWatch logo">
            <div class="site-card-content"><h3>MarketWatch</h3><p>Market news, stock data and business coverage.</p></div>
            <div class="site-card-action"><a href="https://www.marketwatch.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/quickbooks.intuit.com?size=200" alt="QuickBooks logo">
            <div class="site-card-content"><h3>QuickBooks</h3><p>Accounting and invoicing for small businesses.</p></div>
            <div class="site-card-action"><a href="https://quickbooks.intuit.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/sba.gov?size=200" alt="SBA logo">
            <div class="site-card-content"><h3>SBA</h3><p>Guidance and resources from the U.S. Small Business Administration.</p></div>
            <div class="site-card-action"><a href="https://www.sba.gov" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/slack.com?size=200" alt="Slack logo">
            <div class="site-card-content"><h3>Slack</h3><p>Team communication and collaboration platform.</p></div>
            <div class="site-card-action"><a href="https://slack.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/asana.com?size=200" alt="Asana logo">
            <div class="site-card-content"><h3>Asana</h3><p>Project management and collaboration tool.</p></div>
            <div class="site-card-action"><a href="https://asana.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/monday.com?size=200" alt="monday.com logo">
            <div class="site-card-content"><h3>monday.com</h3><p>Work operating system.</p></div>
            <div class="site-card-action"><a href="https://monday.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/hubspot.com?size=200" alt="HubSpot logo">
            <div class="site-card-content"><h3>HubSpot</h3><p>CRM and marketing automation platform.</p></div>
            <div class="site-card-action"><a href="https://www.hubspot.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/salesforce.com?size=200" alt="Salesforce logo">
            <div class="site-card-content"><h3>Salesforce</h3><p>Enterprise CRM solution.</p></div>
            <div class="site-card-action"><a href="https://www.salesforce.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/zoho.com?size=200" alt="Zoho logo">
            <div class="site-card-content"><h3>Zoho</h3><p>Business software suite.</p></div>
            <div class="site-card-action"><a href="https://www.zoho.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/quickbooks.com?size=200" alt="QuickBooks logo">
            <div class="site-card-content"><h3>QuickBooks</h3><p>Accounting software for small business.</p></div>
            <div class="site-card-action"><a href="https://quickbooks.intuit.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    devtools: `
    <h1>Developer Tools</h1>
    <section class="site-section">
      <h2>Tools & Platforms for Developers</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/github.com?size=200" alt="GitHub logo">
            <div class="site-card-content"><h3>GitHub</h3><p>Code hosting, collaboration and version control.</p></div>
            <div class="site-card-action"><a href="https://github.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/gitlab.com?size=200" alt="GitLab logo">
            <div class="site-card-content"><h3>GitLab</h3><p>CI/CD and DevOps platform for the whole lifecycle.</p></div>
            <div class="site-card-action"><a href="https://gitlab.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/npmjs.com?size=200" alt="npm logo">
            <div class="site-card-content"><h3>npm</h3><p>Package manager for JavaScript and frontend packages.</p></div>
            <div class="site-card-action"><a href="https://www.npmjs.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/stackblitz.com?size=200" alt="StackBlitz logo">
            <div class="site-card-content"><h3>StackBlitz</h3><p>Online IDE for web development and live previews.</p></div>
            <div class="site-card-action"><a href="https://stackblitz.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/codepen.io?size=200" alt="CodePen logo">
            <div class="site-card-content"><h3>CodePen</h3><p>Frontend playground and experimentation platform.</p></div>
            <div class="site-card-action"><a href="https://codepen.io" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/stackoverflow.com?size=200" alt="Stack Overflow logo">
            <div class="site-card-content"><h3>Stack Overflow</h3><p>Community Q&A for programming problems.</p></div>
            <div class="site-card-action"><a href="https://stackoverflow.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/devdocs.io?size=200" alt="DevDocs logo">
            <div class="site-card-content"><h3>DevDocs</h3><p>Fast, offline-capable API documentation for developers.</p></div>
            <div class="site-card-action"><a href="https://devdocs.io" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/heroku.com?size=200" alt="Heroku logo">
            <div class="site-card-content"><h3>Heroku</h3><p>Cloud platform for app deployment.</p></div>
            <div class="site-card-action"><a href="https://www.heroku.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/vercel.com?size=200" alt="Vercel logo">
            <div class="site-card-content"><h3>Vercel</h3><p>Frontend hosting and deployment platform.</p></div>
            <div class="site-card-action"><a href="https://vercel.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/aws.amazon.com?size=200" alt="AWS logo">
            <div class="site-card-content"><h3>AWS</h3><p>Amazon Web Services cloud computing.</p></div>
            <div class="site-card-action"><a href="https://aws.amazon.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/digitalocean.com?size=200" alt="DigitalOcean logo">
            <div class="site-card-content"><h3>DigitalOcean</h3><p>Cloud infrastructure for developers.</p></div>
            <div class="site-card-action"><a href="https://www.digitalocean.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/netlify.com?size=200" alt="Netlify logo">
            <div class="site-card-content"><h3>Netlify</h3><p>Web development and deployment platform.</p></div>
            <div class="site-card-action"><a href="https://www.netlify.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/firebase.google.com?size=200" alt="Firebase logo">
            <div class="site-card-content"><h3>Firebase</h3><p>Google backend development platform.</p></div>
            <div class="site-card-action"><a href="https://firebase.google.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    finance: `
    <h1>Finance Websites</h1>
    <section class="site-section">
      <h2>Banks, Markets & Tools</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/bloomberg.com?size=200" alt="Bloomberg logo">
            <div class="site-card-content"><h3>Bloomberg</h3><p>Market news and financial data.</p></div>
            <div class="site-card-action"><a href="https://www.bloomberg.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/wsj.com?size=200" alt="WSJ logo">
            <div class="site-card-content"><h3>WSJ</h3><p>Business and financial news.</p></div>
            <div class="site-card-action"><a href="https://www.wsj.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/coinbase.com?size=200" alt="Coinbase logo">
            <div class="site-card-content"><h3>Coinbase</h3><p>Buy/sell crypto and market data.</p></div>
            <div class="site-card-action"><a href="https://www.coinbase.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/robinhood.com?size=200" alt="Robinhood logo">
            <div class="site-card-content"><h3>Robinhood</h3><p>Commission-free investing and trading.</p></div>
            <div class="site-card-action"><a href="https://robinhood.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/nerdwallet.com?size=200" alt="NerdWallet logo">
            <div class="site-card-content"><h3>NerdWallet</h3><p>Compare credit cards, loans and financial tools.</p></div>
            <div class="site-card-action"><a href="https://www.nerdwallet.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/finance.yahoo.com?size=200" alt="Yahoo Finance logo">
            <div class="site-card-content"><h3>Yahoo Finance</h3><p>Market summaries, charts and news.</p></div>
            <div class="site-card-action"><a href="https://finance.yahoo.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/paypal.com?size=200" alt="PayPal logo">
            <div class="site-card-content"><h3>PayPal</h3><p>Payments, sending money and business tools.</p></div>
            <div class="site-card-action"><a href="https://www.paypal.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/mint.com?size=200" alt="Mint logo">
            <div class="site-card-content"><h3>Mint</h3><p>Personal finance and budgeting tool.</p></div>
            <div class="site-card-action"><a href="https://www.mint.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/betterment.com?size=200" alt="Betterment logo">
            <div class="site-card-content"><h3>Betterment</h3><p>Robo-advisor for automated investing.</p></div>
            <div class="site-card-action"><a href="https://www.betterment.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/wealthfront.com?size=200" alt="Wealthfront logo">
            <div class="site-card-content"><h3>Wealthfront</h3><p>Automated investment management.</p></div>
            <div class="site-card-action"><a href="https://www.wealthfront.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/charles schwab.com?size=200" alt="Charles Schwab logo">
            <div class="site-card-content"><h3>Charles Schwab</h3><p>Investment brokerage services.</p></div>
            <div class="site-card-action"><a href="https://www.schwab.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/etoro.com?size=200" alt="eToro logo">
            <div class="site-card-content"><h3>eToro</h3><p>Social trading and cryptocurrency platform.</p></div>
            <div class="site-card-action"><a href="https://www.etoro.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/kraken.com?size=200" alt="Kraken logo">
            <div class="site-card-content"><h3>Kraken</h3><p>Cryptocurrency exchange platform.</p></div>
            <div class="site-card-action"><a href="https://www.kraken.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    gaming: `
    <h1>Gaming Websites</h1>
    <section class="site-section">
      <h2>Game Stores & News</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/ign.com?size=200" alt="IGN logo">
            <div class="site-card-content"><h3>IGN</h3><p>Game reviews, news and guides.</p></div>
            <div class="site-card-action"><a href="https://www.ign.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/steamcommunity.com?size=200" alt="Steam logo">
            <div class="site-card-content"><h3>Steam</h3><p>PC game store and community hub.</p></div>
            <div class="site-card-action"><a href="https://store.steampowered.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/gog.com?size=200" alt="GOG logo">
            <div class="site-card-content"><h3>GOG</h3><p>DRM-free PC games and classics.</p></div>
            <div class="site-card-action"><a href="https://www.gog.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/ign.com?size=200" alt="GameSpot logo">
            <div class="site-card-content"><h3>GameSpot</h3><p>Reviews, news and gaming culture.</p></div>
            <div class="site-card-action"><a href="https://www.gamespot.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/epicgames.com?size=200" alt="Epic Games logo">
            <div class="site-card-content"><h3>Epic Games Store</h3><p>PC game store with free titles and exclusives.</p></div>
            <div class="site-card-action"><a href="https://www.epicgames.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/twitch.tv?size=200" alt="Twitch logo">
            <div class="site-card-content"><h3>Twitch</h3><p>Live streaming for games and creators.</p></div>
            <div class="site-card-action"><a href="https://www.twitch.tv" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/steamdeck.com?size=200" alt="Polygon logo">
            <div class="site-card-content"><h3>Polygon</h3><p>Gaming news, reviews and features.</p></div>
            <div class="site-card-action"><a href="https://www.polygon.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/metacritic.com?size=200" alt="Metacritic logo">
            <div class="site-card-content"><h3>Metacritic</h3><p>Game reviews and ratings aggregator.</p></div>
            <div class="site-card-action"><a href="https://www.metacritic.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/reddit.com?size=200" alt="Reddit logo">
            <div class="site-card-content"><h3>Reddit Gaming</h3><p>Gaming communities and discussions.</p></div>
            <div class="site-card-action"><a href="https://www.reddit.com/r/gaming" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/discord.com?size=200" alt="Discord logo">
            <div class="site-card-content"><h3>Discord</h3><p>Community chat and gaming servers.</p></div>
            <div class="site-card-action"><a href="https://discord.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/destructoid.com?size=200" alt="Destructoid logo">
            <div class="site-card-content"><h3>Destructoid</h3><p>Gaming blog with reviews and news.</p></div>
            <div class="site-card-action"><a href="https://www.destructoid.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/rpgdb.org?size=200" alt="RPGDB logo">
            <div class="site-card-content"><h3>RPGsite</h3><p>RPG and indie game coverage.</p></div>
            <div class="site-card-action"><a href="https://www.rpgsite.net" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    health: `
    <h1>Health Websites</h1>
    <section class="site-section">
      <h2>Health & Wellness Resources</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/webmd.com?size=200" alt="WebMD logo">
            <div class="site-card-content"><h3>WebMD</h3><p>Medical information and symptom checking.</p></div>
            <div class="site-card-action"><a href="https://www.webmd.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/nhs.uk?size=200" alt="NHS logo">
            <div class="site-card-content"><h3>NHS</h3><p>Health services and guidance (UK).</p></div>
            <div class="site-card-action"><a href="https://www.nhs.uk" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/mayoclinic.org?size=200" alt="Mayo Clinic logo">
            <div class="site-card-content"><h3>Mayo Clinic</h3><p>Trusted medical information and research.</p></div>
            <div class="site-card-action"><a href="https://www.mayoclinic.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/cdc.gov?size=200" alt="CDC logo">
            <div class="site-card-content"><h3>CDC</h3><p>Public health information and guidelines.</p></div>
            <div class="site-card-action"><a href="https://www.cdc.gov" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/healthline.com?size=200" alt="Healthline logo">
            <div class="site-card-content"><h3>Healthline</h3><p>Wellness articles and medically reviewed health content.</p></div>
            <div class="site-card-action"><a href="https://www.healthline.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/nih.gov?size=200" alt="NIH logo">
            <div class="site-card-content"><h3>NIH</h3><p>Medical research, studies and resources.</p></div>
            <div class="site-card-action"><a href="https://www.nih.gov" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/clevelandclinic.org?size=200" alt="Cleveland Clinic logo">
            <div class="site-card-content"><h3>Cleveland Clinic</h3><p>Health information and patient care resources.</p></div>
            <div class="site-card-action"><a href="https://my.clevelandclinic.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/myfitnesspal.com?size=200" alt="MyFitnessPal logo">
            <div class="site-card-content"><h3>MyFitnessPal</h3><p>Fitness tracking and nutrition app.</p></div>
            <div class="site-card-action"><a href="https://www.myfitnesspal.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/fitbit.com?size=200" alt="Fitbit logo">
            <div class="site-card-content"><h3>Fitbit</h3><p>Fitness wearables and health tracking.</p></div>
            <div class="site-card-action"><a href="https://www.fitbit.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/calm.com?size=200" alt="Calm logo">
            <div class="site-card-content"><h3>Calm</h3><p>Meditation and sleep wellness app.</p></div>
            <div class="site-card-action"><a href="https://www.calm.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/headspace.com?size=200" alt="Headspace logo">
            <div class="site-card-content"><h3>Headspace</h3><p>Meditation and mental health app.</p></div>
            <div class="site-card-action"><a href="https://www.headspace.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/goodrx.com?size=200" alt="GoodRx logo">
            <div class="site-card-content"><h3>GoodRx</h3><p>Prescription drug price comparisons.</p></div>
            <div class="site-card-action"><a href="https://www.goodrx.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    jobs: `
    <h1>Jobs & Career Sites</h1>
    <section class="site-section">
      <h2>Job Boards & Career Tools</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/linkedin.com?size=200" alt="LinkedIn logo">
            <div class="site-card-content"><h3>LinkedIn Jobs</h3><p>Professional network with job listings.</p></div>
            <div class="site-card-action"><a href="https://www.linkedin.com/jobs" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/indeed.com?size=200" alt="Indeed logo">
            <div class="site-card-content"><h3>Indeed</h3><p>Job search engine with millions of listings.</p></div>
            <div class="site-card-action"><a href="https://www.indeed.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/glassdoor.com?size=200" alt="Glassdoor logo">
            <div class="site-card-content"><h3>Glassdoor</h3><p>Company reviews, salaries and openings.</p></div>
            <div class="site-card-action"><a href="https://www.glassdoor.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/monster.com?size=200" alt="Monster logo">
            <div class="site-card-content"><h3>Monster</h3><p>Job postings and career advice.</p></div>
            <div class="site-card-action"><a href="https://www.monster.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/remotive.io?size=200" alt="Remotive logo">
            <div class="site-card-content"><h3>Remotive</h3><p>Remote job listings and community.</p></div>
            <div class="site-card-action"><a href="https://remotive.io" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/angel.co?size=200" alt="AngelList logo">
            <div class="site-card-content"><h3>AngelList</h3><p>Startup job listings and hiring tools.</p></div>
            <div class="site-card-action"><a href="https://angel.co" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/careerbuilder.com?size=200" alt="CareerBuilder logo">
            <div class="site-card-content"><h3>CareerBuilder</h3><p>Job search and résumé tools.</p></div>
            <div class="site-card-action"><a href="https://www.careerbuilder.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/ziprecruiter.com?size=200" alt="ZipRecruiter logo">
            <div class="site-card-content"><h3>ZipRecruiter</h3><p>Job search and application platform.</p></div>
            <div class="site-card-action"><a href="https://www.ziprecruiter.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/flexjobs.com?size=200" alt="FlexJobs logo">
            <div class="site-card-content"><h3>FlexJobs</h3><p>Remote and flexible job listings.</p></div>
            <div class="site-card-action"><a href="https://www.flexjobs.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/meetup.com?size=200" alt="Meetup logo">
            <div class="site-card-content"><h3>Meetup</h3><p>Networking events and job opportunities.</p></div>
            <div class="site-card-action"><a href="https://www.meetup.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/linkedin.com?size=200" alt="LinkedIn logo">
            <div class="site-card-content"><h3>LinkedIn Jobs</h3><p>Professional networking and job search.</p></div>
            <div class="site-card-action"><a href="https://www.linkedin.com/jobs" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/dice.com?size=200" alt="Dice logo">
            <div class="site-card-content"><h3>Dice</h3><p>Tech and engineering job board.</p></div>
            <div class="site-card-action"><a href="https://www.dice.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    movies: `
    <h1>Movies & TV</h1>
    <section class="site-section">
      <h2>Streaming, Reviews & Schedules</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/imdb.com?size=200" alt="IMDb logo">
            <div class="site-card-content"><h3>IMDb</h3><p>Film and TV database with reviews and ratings.</p></div>
            <div class="site-card-action"><a href="https://www.imdb.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/rottentomatoes.com?size=200" alt="Rotten Tomatoes logo">
            <div class="site-card-content"><h3>Rotten Tomatoes</h3><p>Critic and audience reviews with fresh/rotten scores.</p></div>
            <div class="site-card-action"><a href="https://www.rottentomatoes.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/netflix.com?size=200" alt="Netflix logo">
            <div class="site-card-content"><h3>Netflix</h3><p>Streaming platform for movies and TV shows.</p></div>
            <div class="site-card-action"><a href="https://www.netflix.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/primevideo.com?size=200" alt="Prime Video logo">
            <div class="site-card-content"><h3>Prime Video</h3><p>Amazon's streaming service for films and series.</p></div>
            <div class="site-card-action"><a href="https://www.primevideo.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/hbomax.com?size=200" alt="HBO Max logo">
            <div class="site-card-content"><h3>HBO Max</h3><p>Premium streaming with movies and originals.</p></div>
            <div class="site-card-action"><a href="https://www.hbomax.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/letterboxd.com?size=200" alt="Letterboxd logo">
            <div class="site-card-content"><h3>Letterboxd</h3><p>Social film diary and reviews.</p></div>
            <div class="site-card-action"><a href="https://letterboxd.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/justwatch.com?size=200" alt="JustWatch logo">
            <div class="site-card-content"><h3>JustWatch</h3><p>Find where to stream or buy movies and shows.</p></div>
            <div class="site-card-action"><a href="https://www.justwatch.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/thetvdb.com?size=200" alt="TheTVDB logo">
            <div class="site-card-content"><h3>TheTVDB</h3><p>TV show database and episode guides.</p></div>
            <div class="site-card-action"><a href="https://www.thetvdb.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/themoviedb.org?size=200" alt="TMDB logo">
            <div class="site-card-content"><h3>The Movie Database</h3><p>Movie and TV show database.</p></div>
            <div class="site-card-action"><a href="https://www.themoviedb.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/tv.com?size=200" alt="TV.com logo">
            <div class="site-card-content"><h3>TV.com</h3><p>TV show database and guides.</p></div>
            <div class="site-card-action"><a href="https://www.tv.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/tunein.com?size=200" alt="TuneIn logo">
            <div class="site-card-content"><h3>TuneIn</h3><p>Live TV and radio streaming.</p></div>
            <div class="site-card-action"><a href="https://tunein.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/pluto.tv?size=200" alt="Pluto TV logo">
            <div class="site-card-content"><h3>Pluto TV</h3><p>Free streaming TV service.</p></div>
            <div class="site-card-action"><a href="https://www.pluto.tv" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/filmrise.com?size=200" alt="FilmRise logo">
            <div class="site-card-content"><h3>FilmRise</h3><p>Free streaming movies and shows.</p></div>
            <div class="site-card-action"><a href="https://www.filmrise.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    realestate: `
    <h1>Real Estate Websites</h1>
    <section class="site-section">
      <h2>Listings & Property Tools</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/zillow.com?size=200" alt="Zillow logo">
            <div class="site-card-content"><h3>Zillow</h3><p>Homes for sale, rent and property estimates.</p></div>
            <div class="site-card-action"><a href="https://www.zillow.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/realtor.com?size=200" alt="Realtor logo">
            <div class="site-card-content"><h3>Realtor.com</h3><p>Property listings and neighborhood data.</p></div>
            <div class="site-card-action"><a href="https://www.realtor.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/redfin.com?size=200" alt="Redfin logo">
            <div class="site-card-content"><h3>Redfin</h3><p>Real estate brokerage and listings.</p></div>
            <div class="site-card-action"><a href="https://www.redfin.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/loopnet.com?size=200" alt="LoopNet logo">
            <div class="site-card-content"><h3>LoopNet</h3><p>Commercial real estate listings.</p></div>
            <div class="site-card-action"><a href="https://www.loopnet.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/movoto.com?size=200" alt="Movoto logo">
            <div class="site-card-content"><h3>Movoto</h3><p>Homes for sale and neighborhood info.</p></div>
            <div class="site-card-action"><a href="https://www.movoto.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/streeteasy.com?size=200" alt="StreetEasy logo">
            <div class="site-card-content"><h3>StreetEasy</h3><p>NYC-focused rentals and sales portal.</p></div>
            <div class="site-card-action"><a href="https://streeteasy.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/apartments.com?size=200" alt="Apartments.com logo">
            <div class="site-card-content"><h3>Apartments.com</h3><p>Apartment rentals and housing search.</p></div>
            <div class="site-card-action"><a href="https://www.apartments.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/trulia.com?size=200" alt="Trulia logo">
            <div class="site-card-content"><h3>Trulia</h3><p>Home search and real estate listings.</p></div>
            <div class="site-card-action"><a href="https://www.trulia.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/estately.com?size=200" alt="Estately logo">
            <div class="site-card-content"><h3>Estately</h3><p>Real estate marketplace and auctions.</p></div>
            <div class="site-card-action"><a href="https://www.estately.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/openrent.com?size=200" alt="OpenRent logo">
            <div class="site-card-content"><h3>OpenRent</h3><p>UK property rentals direct from landlords.</p></div>
            <div class="site-card-action"><a href="https://www.openrent.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/rightmove.co.uk?size=200" alt="Rightmove logo">
            <div class="site-card-content"><h3>Rightmove</h3><p>UK's largest property portal.</p></div>
            <div class="site-card-action"><a href="https://www.rightmove.co.uk" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/houzz.com?size=200" alt="Houzz logo">
            <div class="site-card-content"><h3>Houzz</h3><p>Home design inspiration and professionals.</p></div>
            <div class="site-card-action"><a href="https://www.houzz.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    recipes: `
    <h1>Recipes & Food</h1>
    <section class="site-section">
      <h2>Cooking Guides & Recipe Sites</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/allrecipes.com?size=200" alt="Allrecipes logo">
            <div class="site-card-content"><h3>Allrecipes</h3><p>User-submitted recipes and reviews.</p></div>
            <div class="site-card-action"><a href="https://www.allrecipes.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/foodnetwork.com?size=200" alt="Food Network logo">
            <div class="site-card-content"><h3>Food Network</h3><p>Recipes, videos and celebrity chef content.</p></div>
            <div class="site-card-action"><a href="https://www.foodnetwork.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/seriouseats.com?size=200" alt="Serious Eats logo">
            <div class="site-card-content"><h3>Serious Eats</h3><p>Well-tested recipes and cooking science.</p></div>
            <div class="site-card-action"><a href="https://www.seriouseats.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/newyorker.com?size=200" alt="New York Times Cooking logo">
            <div class="site-card-content"><h3>NYT Cooking</h3><p>Recipes and guides from The New York Times.</p></div>
            <div class="site-card-action"><a href="https://cooking.nytimes.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/epicurious.com?size=200" alt="Epicurious logo">
            <div class="site-card-content"><h3>Epicurious</h3><p>Tested recipes and cooking tips.</p></div>
            <div class="site-card-action"><a href="https://www.epicurious.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/bbcgoodfood.com?size=200" alt="BBC Good Food logo">
            <div class="site-card-content"><h3>BBC Good Food</h3><p>Recipes and seasonal cooking ideas.</p></div>
            <div class="site-card-action"><a href="https://www.bbcgoodfood.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/yummly.com?size=200" alt="Yummly logo">
            <div class="site-card-content"><h3>Yummly</h3><p>Personalized recipe discovery platform.</p></div>
            <div class="site-card-action"><a href="https://www.yummly.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/tasty.co?size=200" alt="Tasty logo">
            <div class="site-card-content"><h3>Tasty</h3><p>Quick, easy and fun recipe videos.</p></div>
            <div class="site-card-action"><a href="https://www.tasty.co" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/gimmesomeoven.com?size=200" alt="Gimme Some Oven logo">
            <div class="site-card-content"><h3>Gimme Some Oven</h3><p>Healthy and delicious recipes.</p></div>
            <div class="site-card-action"><a href="https://www.gimmesomeoven.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/cookinglight.com?size=200" alt="Cooking Light logo">
            <div class="site-card-content"><h3>Cooking Light</h3><p>Healthy recipes and nutrition tips.</p></div>
            <div class="site-card-action"><a href="https://www.cookinglight.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/skinnytaste.com?size=200" alt="Skinny Taste logo">
            <div class="site-card-content"><h3>Skinny Taste</h3><p>Healthy and easy weeknight recipes.</p></div>
            <div class="site-card-action"><a href="https://www.skinnytaste.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    science: `
    <h1>Science Websites</h1>
    <section class="site-section">
      <h2>Research & Popular Science</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/nature.com?size=200" alt="Nature logo">
            <div class="site-card-content"><h3>Nature</h3><p>High-impact scientific research and news.</p></div>
            <div class="site-card-action"><a href="https://www.nature.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/sciencemag.org?size=200" alt="Science Magazine logo">
            <div class="site-card-content"><h3>Science</h3><p>Research articles and news from AAAS.</p></div>
            <div class="site-card-action"><a href="https://www.sciencemag.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/sciencedaily.com?size=200" alt="ScienceDaily logo">
            <div class="site-card-content"><h3>ScienceDaily</h3><p>Latest research news across many fields.</p></div>
            <div class="site-card-action"><a href="https://www.sciencedaily.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/phys.org?size=200" alt="Phys.org logo">
            <div class="site-card-content"><h3>Phys.org</h3><p>Science news, discoveries and tech developments.</p></div>
            <div class="site-card-action"><a href="https://phys.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/npn.us?size=200" alt="Scientific American logo">
            <div class="site-card-content"><h3>Scientific American</h3><p>Popular science articles and commentary.</p></div>
            <div class="site-card-action"><a href="https://www.scientificamerican.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/pubmed.ncbi.nlm.nih.gov?size=200" alt="PubMed logo">
            <div class="site-card-content"><h3>PubMed</h3><p>Biomedical literature and abstracts.</p></div>
            <div class="site-card-action"><a href="https://pubmed.ncbi.nlm.nih.gov" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/nasa.gov?size=200" alt="NASA logo">
            <div class="site-card-content"><h3>NASA</h3><p>Space exploration and Earth science research.</p></div>
            <div class="site-card-action"><a href="https://www.nasa.gov" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/cosmosmagazine.com?size=200" alt="Cosmos Magazine logo">
            <div class="site-card-content"><h3>Cosmos</h3><p>Science and culture exploration.</p></div>
            <div class="site-card-action"><a href="https://www.cosmosmagazine.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/discovery.com?size=200" alt="Discovery Channel logo">
            <div class="site-card-content"><h3>Discovery Channel</h3><p>Science documentaries and videos.</p></div>
            <div class="site-card-action"><a href="https://www.discovery.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/theguardian.com?size=200" alt="The Guardian Science logo">
            <div class="site-card-content"><h3>Guardian Science</h3><p>Science news and investigations.</p></div>
            <div class="site-card-action"><a href="https://www.theguardian.com/science" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    shopping: `
    <h1>Shopping Websites</h1>
    <section class="site-section">
      <h2>Top Stores & Marketplaces</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/amazon.com?size=200" alt="Amazon logo">
            <div class="site-card-content"><h3>Amazon</h3><p>Global marketplace for nearly anything.</p></div>
            <div class="site-card-action"><a href="https://www.amazon.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/ebay.com?size=200" alt="eBay logo">
            <div class="site-card-content"><h3>eBay</h3><p>Auctions, used gear, and marketplace listings.</p></div>
            <div class="site-card-action"><a href="https://www.ebay.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/walmart.com?size=200" alt="Walmart logo">
            <div class="site-card-content"><h3>Walmart</h3><p>Big-box retail and online shopping.</p></div>
            <div class="site-card-action"><a href="https://www.walmart.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/etsy.com?size=200" alt="Etsy logo">
            <div class="site-card-content"><h3>Etsy</h3><p>Handmade and vintage goods marketplace.</p></div>
            <div class="site-card-action"><a href="https://www.etsy.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/target.com?size=200" alt="Target logo">
            <div class="site-card-content"><h3>Target</h3><p>Retailer with in-store pickup and online deals.</p></div>
            <div class="site-card-action"><a href="https://www.target.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/shopify.com?size=200" alt="Shopify logo">
            <div class="site-card-content"><h3>Shopify</h3><p>Platform powering many independent online stores.</p></div>
            <div class="site-card-action"><a href="https://www.shopify.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/aliexpress.com?size=200" alt="AliExpress logo">
            <div class="site-card-content"><h3>AliExpress</h3><p>International shopping from China.</p></div>
            <div class="site-card-action"><a href="https://www.aliexpress.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/wish.com?size=200" alt="Wish logo">
            <div class="site-card-content"><h3>Wish</h3><p>Budget-friendly products and deals.</p></div>
            <div class="site-card-action"><a href="https://www.wish.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/costco.com?size=200" alt="Costco logo">
            <div class="site-card-content"><h3>Costco</h3><p>Warehouse club with bulk items and deals.</p></div>
            <div class="site-card-action"><a href="https://www.costco.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/bestbuy.com?size=200" alt="Best Buy logo">
            <div class="site-card-content"><h3>Best Buy</h3><p>Electronics and tech products retailer.</p></div>
            <div class="site-card-action"><a href="https://www.bestbuy.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    travel: `
    <h1>Travel Websites</h1>
    <section class="site-section">
      <h2>Booking & Planning</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/expedia.com?size=200" alt="Expedia logo">
            <div class="site-card-content"><h3>Expedia</h3><p>Flights, hotels and travel packages.</p></div>
            <div class="site-card-action"><a href="https://www.expedia.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/booking.com?size=200" alt="Booking logo">
            <div class="site-card-content"><h3>Booking.com</h3><p>Hotel reservations and accommodations worldwide.</p></div>
            <div class="site-card-action"><a href="https://www.booking.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/skyscanner.net?size=200" alt="Skyscanner logo">
            <div class="site-card-content"><h3>Skyscanner</h3><p>Flight search and price comparisons.</p></div>
            <div class="site-card-action"><a href="https://www.skyscanner.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/airbnb.com?size=200" alt="Airbnb logo">
            <div class="site-card-content"><h3>Airbnb</h3><p>Unique stays and experiences around the world.</p></div>
            <div class="site-card-action"><a href="https://www.airbnb.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/tripadvisor.com?size=200" alt="Tripadvisor logo">
            <div class="site-card-content"><h3>Tripadvisor</h3><p>Reviews, things to do and travel planning.</p></div>
            <div class="site-card-action"><a href="https://www.tripadvisor.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/google.com?size=200" alt="Google Flights logo">
            <div class="site-card-content"><h3>Google Flights</h3><p>Fast flight search and price tracking.</p></div>
            <div class="site-card-action"><a href="https://www.google.com/flights" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/kayak.com?size=200" alt="Kayak logo">
            <div class="site-card-content"><h3>Kayak</h3><p>Travel search and price comparison engine.</p></div>
            <div class="site-card-action"><a href="https://www.kayak.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/hotels.com?size=200" alt="Hotels.com logo">
            <div class="site-card-content"><h3>Hotels.com</h3><p>Hotel bookings and rewards program.</p></div>
            <div class="site-card-action"><a href="https://www.hotels.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/vrbo.com?size=200" alt="VRBO logo">
            <div class="site-card-content"><h3>VRBO</h3><p>Vacation rentals and vacation homes.</p></div>
            <div class="site-card-action"><a href="https://www.vrbo.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/cruises.com?size=200" alt="Cruises.com logo">
            <div class="site-card-content"><h3>Cruises.com</h3><p>Cruise ship bookings and deals.</p></div>
            <div class="site-card-action"><a href="https://www.cruises.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `,

    weather: `
    <h1>Weather Websites</h1>
    <section class="site-section">
      <h2>Forecasts & Alerts</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/weather.com?size=200" alt="The Weather Channel logo">
            <div class="site-card-content"><h3>The Weather Channel</h3><p>Local forecasts, radar and alerts.</p></div>
            <div class="site-card-action"><a href="https://weather.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/accuweather.com?size=200" alt="AccuWeather logo">
            <div class="site-card-content"><h3>AccuWeather</h3><p>Global forecasting and minute-by-minute predictions.</p></div>
            <div class="site-card-action"><a href="https://www.accuweather.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/noaa.gov?size=200" alt="NOAA logo">
            <div class="site-card-content"><h3>NOAA</h3><p>Official U.S. government weather and climate resources.</p></div>
            <div class="site-card-action"><a href="https://www.noaa.gov" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/metoffice.gov.uk?size=200" alt="Met Office logo">
            <div class="site-card-content"><h3>Met Office</h3><p>UK national weather service and forecasts.</p></div>
            <div class="site-card-action"><a href="https://www.metoffice.gov.uk" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/windy.com?size=200" alt="Windy logo">
            <div class="site-card-content"><h3>Windy</h3><p>Interactive weather maps and forecasting tools.</p></div>
            <div class="site-card-action"><a href="https://www.windy.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/weather.gov?size=200" alt="NWS logo">
            <div class="site-card-content"><h3>National Weather Service</h3><p>U.S. official forecasts, warnings and radar.</p></div>
            <div class="site-card-action"><a href="https://www.weather.gov" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/wunderground.com?size=200" alt="Weather Underground logo">
            <div class="site-card-content"><h3>Weather Underground</h3><p>Weather data from personal weather stations worldwide.</p></div>
            <div class="site-card-action"><a href="https://www.wunderground.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/timeanddate.com?size=200" alt="Time and Date logo">
            <div class="site-card-content"><h3>Time and Date</h3><p>Weather and world clock information.</p></div>
            <div class="site-card-action"><a href="https://www.timeanddate.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/worldweatheronline.com?size=200" alt="World Weather Online logo">
            <div class="site-card-content"><h3>World Weather Online</h3><p>Global weather forecasts and climate data.</p></div>
            <div class="site-card-action"><a href="https://www.worldweatheronline.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/bbc.com?size=200" alt="BBC Weather logo">
            <div class="site-card-content"><h3>BBC Weather</h3><p>Global forecasts and weather news.</p></div>
            <div class="site-card-action"><a href="https://www.bbc.com/weather" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>
      </div>
    </section>
    `
  };

    secret: `
    <h1>Secret / Privacy Sites</h1>
    <section class="site-section">
      <h2>Privacy & Security Tools</h2>
      <div class="site-row">
        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/torproject.org?size=200" alt="Tor Project logo">
            <div class="site-card-content"><h3>Tor Project</h3><p>Browse anonymously and access onion services.</p></div>
            <div class="site-card-action"><a href="https://www.torproject.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/tails.boum.org?size=200" alt="Tails logo">
            <div class="site-card-content"><h3>Tails</h3><p>A live OS to preserve privacy and anonymity.</p></div>
            <div class="site-card-action"><a href="https://tails.boum.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/proton.me?size=200" alt="ProtonMail logo">
            <div class="site-card-content"><h3>ProtonMail</h3><p>Encrypted email and secure communication services.</p></div>
            <div class="site-card-action"><a href="https://proton.me" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/mullvad.net?size=200" alt="Mullvad VPN logo">
            <div class="site-card-content"><h3>Mullvad VPN</h3><p>Privacy-focused VPN with anonymous accounts.</p></div>
            <div class="site-card-action"><a href="https://mullvad.net" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/signal.org?size=200" alt="Signal logo">
            <div class="site-card-content"><h3>Signal</h3><p>Private messaging app with end-to-end encryption.</p></div>
            <div class="site-card-action"><a href="https://signal.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/wireguard.com?size=200" alt="WireGuard logo">
            <div class="site-card-content"><h3>WireGuard</h3><p>Modern VPN tunnel protocol and implementations.</p></div>
            <div class="site-card-action"><a href="https://www.wireguard.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/bitwarden.com?size=200" alt="Bitwarden logo">
            <div class="site-card-content"><h3>Bitwarden</h3><p>Open-source password manager with secure storage.</p></div>
            <div class="site-card-action"><a href="https://bitwarden.com" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/keepassxc.org?size=200" alt="KeePassXC logo">
            <div class="site-card-content"><h3>KeePassXC</h3><p>Local open-source password manager for strong offline security.</p></div>
            <div class="site-card-action"><a href="https://keepassxc.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

        <div class="site-card">
          <div class="site-card-container">
            <img class="site-logo" loading="lazy" src="https://logo.clearbit.com/eff.org?size=200" alt="EFF logo">
            <div class="site-card-content"><h3>Electronic Frontier Foundation</h3><p>Privacy rights, guides and tools from EFF.</p></div>
            <div class="site-card-action"><a href="https://www.eff.org" target="_blank" rel="noopener">Visit</a></div>
          </div>
        </div>

      </div>
    </section>
    `

  /* ----------------- Utility helpers ----------------- */
  function safeQuery(selector, root = document) {
    try { return root.querySelector(selector); } catch (e) { return null; }
  }

  function debounce(fn, wait = 120) {
    let t = null;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  /* ----------------- Sidebar generation ----------------- */
  function buildSidebar() {
    if (!sidebar) return;
    const heading = sidebar.querySelector('h2');
    
    // Don't overwrite if sidebar already has links
    const existingLinks = sidebar.querySelectorAll('a');
    if (existingLinks.length > 0) {
      // Just ensure all links have click handlers
      existingLinks.forEach(link => {
        if (!link.dataset.slug) {
          const href = link.getAttribute('href');
          link.dataset.slug = href.replace(/^#?/, '').replace('.html', '') || 'home';
        }
        // Re-add event listener in case it got lost
        link.removeEventListener('click', onSidebarLink);
        link.addEventListener('click', onSidebarLink);
      });
      return;
    }

    sidebar.innerHTML = '';
    if (heading) sidebar.appendChild(heading);

    // Show only the 5 primary links
    const primaryLinks = ['home', 'news', 'education', 'technology', 'entertainment'];
    
    primaryLinks.forEach(slug => {
      const a = document.createElement('a');
      a.href = `#${slug}`;
      a.textContent = slug === 'home' ? 'Home' : slug[0].toUpperCase() + slug.slice(1);
      a.dataset.slug = slug;
      a.addEventListener('click', onSidebarLink);
      sidebar.appendChild(a);
    });

    // Add "More" button that navigates to home
    const moreBtn = document.createElement('a');
    moreBtn.href = '#home';
    moreBtn.textContent = 'More';
    moreBtn.className = 'sidebar-more-btn';
    moreBtn.dataset.slug = 'home';
    moreBtn.addEventListener('click', onSidebarLink);
    sidebar.appendChild(moreBtn);
  }

  function onSidebarLink(e) {
    // internal navigation only
    if (this && this.dataset && this.dataset.slug) {
      e.preventDefault();
      const slug = this.dataset.slug;
      history.pushState(null, '', `#${slug}`);
      loadPage(slug);

      // Close sidebar on mobile
      const sb = document.querySelector('.sidebar');
      if (window.innerWidth < 768 && sb) sb.classList.remove('open');
    }
  }

  /* ----------------- Page loader + transitions ----------------- */
  function setActiveSidebarLink(slug) {
    const links = document.querySelectorAll('.sidebar a');
    links.forEach(link => link.classList.toggle('active', link.dataset.slug === slug));
  }

  function attachHomeCategoryHandlers(root) {
    if (!root) return;
    const categoryLinks = root.querySelectorAll('.site-card-action a');
    categoryLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = link.getAttribute('href');
        if (!href) return;
        const category = href.replace('.html', '');
        history.pushState(null, '', `#${category}`);
        loadPage(category);
      });
    });
  }

  function loadPage(page) {
    const slug = page || 'home';
    setActiveSidebarLink(slug);
    if (!content) return;

    // Fade out -> replace -> fade in
    content.style.transition = 'opacity 0.28s ease';
    content.style.opacity = '0';

    setTimeout(() => {
      content.innerHTML = pages[slug] || pages.home;

      // Attach category handlers if on home
      if (slug === 'home') attachHomeCategoryHandlers(content);

      // After DOM insertion, watch images and equalize
      watchImagesForEqualize(content);
      scheduleEqualize();

      // Smooth scroll to top and reveal
      window.scrollTo({ top: 0, behavior: 'smooth' });
      content.style.opacity = '1';
    }, 300);
  }

  // Handle back/forward navigation
  window.addEventListener('hashchange', () => {
    const page = location.hash.replace('#', '') || 'home';
    loadPage(page);
  });

  /* ----------------- Menu toggle ----------------- */
  function initMenuToggle() {
    const sb = document.querySelector('.sidebar');
    if (!sb) return;

    // Direct click handler on the button (preferred). Stop propagation
    // so delegated handler doesn't run twice.
    const btn = document.getElementById('menu-btn');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const opened = sb.classList.toggle('open');
        try { btn.setAttribute('aria-expanded', opened ? 'true' : 'false'); } catch (err) {}
      });
    }

    // Delegated fallback: handles outside-click to close the sidebar on small screens
    document.addEventListener('click', (e) => {
      // If sidebar is open on small screens and user clicked outside, close it.
      if (window.innerWidth >= 768) return;
      if (!sb.classList.contains('open')) return;
      if (!sb.contains(e.target)) {
        sb.classList.remove('open');
        if (btn) try { btn.setAttribute('aria-expanded', 'false'); } catch (err) {}
      }
    });
  }

  /* ----------------- Card equalization ----------------- */
  function equalizeSiteRows() {
    const rows = document.querySelectorAll('.site-row');
    rows.forEach(row => {
      const cards = Array.from(row.querySelectorAll('.site-card'));
      if (!cards.length) return;
      // Reset heights for accurate measurement
      cards.forEach(c => c.style.height = '');
      const heights = cards.map(c => Math.ceil(c.getBoundingClientRect().height));
      const max = Math.max(...heights, 0);
      if (max > 0) cards.forEach(c => c.style.height = max + 'px');
    });
  }

  const scheduleEqualize = debounce(() => {
    equalizeSiteRows();
    setTimeout(equalizeSiteRows, 260);
  }, 140);

  function watchImagesForEqualize(root = document) {
    const imgs = Array.from(root.querySelectorAll('.site-card img'));
    if (!imgs.length) {
      // ensure equalize runs even if no images
      scheduleEqualize();
      return;
    }
    let remaining = imgs.length;
    const done = () => { remaining -= 1; if (remaining <= 0) scheduleEqualize(); };
    imgs.forEach(img => {
      if (img.complete) { done(); return; }
      img.addEventListener('load', done);
      img.addEventListener('error', done);
    });
    // Fallback in case load/error don't fire
    setTimeout(scheduleEqualize, 700);
  }

  // Re-run on resize
  window.addEventListener('resize', debounce(equalizeSiteRows, 160));

  /* ----------------- Init ----------------- */
  document.addEventListener('DOMContentLoaded', () => {
    buildSidebar();
    initMenuToggle();

    // Load initial route
    const page = location.hash.replace('#', '') || 'home';
    loadPage(page);
  });

})();


// script.js

// Wait until DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuBtn = document.getElementById('menu-btn');
  const sidebar = document.querySelector('.sidebar');
  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Optional: Close sidebar when a link is clicked (for small screens)
  const links = document.querySelectorAll('.sidebar a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900 && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
      }
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const collapseBtn = document.querySelector(".collapse-btn");
  const collapseContainer = document.querySelector(".collapse-container");

  if (collapseBtn && collapseContainer) {
    collapseBtn.addEventListener("click", () => {
      const isOpen = collapseContainer.style.display === "block";
      collapseContainer.style.display = isOpen ? "none" : "block";
      collapseBtn.textContent = isOpen
        ? "More Categories ▼"
        : "More Categories ▲";
    });
  }
});

// Global back button support for static pages: any element with id="back-btn"
document.addEventListener('click', function (e) {
  try {
    var btn = e.target.closest && e.target.closest('#back-btn');
    if (!btn) return;
    if (window.history && window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = 'index.html';
    }
  } catch (err) {
    // Defensive: swallow any errors so this doesn't break other scripts
    console.error('Back button handler error:', err);
  }
});
