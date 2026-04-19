document.addEventListener('DOMContentLoaded', () => {
  const postListSection = document.getElementById('post-list');
  const postListUl = document.getElementById('post-list-ul');
  const postViewerSection = document.getElementById('post-viewer');
  const postContent = document.getElementById('post-content');
  const backButton = document.getElementById('back-button');
  const homeLink = document.getElementById('home-link');
  const loadingSpinner = document.getElementById('loading-spinner');

  const totalPosts = 50;

  // Load all posts
  async function loadPosts() {
    loadingSpinner.classList.remove('hidden');
    postListUl.innerHTML = ''; // Clear existing

    // Create an array of post indices
    const indices = Array.from({ length: totalPosts }, (_, i) => i + 1);

    // Render placeholders first to maintain order
    indices.forEach(index => {
      const li = document.createElement('li');
      li.className = 'post-item';
      li.id = `post-item-${index}`;
      
      const title = document.createElement('h3');
      title.className = 'post-title';
      title.innerText = `Post #${index} 🎀`;

      const summary = document.createElement('p');
      summary.className = 'post-summary';
      summary.innerText = 'Click to read this cute post! 🍰';

      li.appendChild(title);
      li.appendChild(summary);

      li.addEventListener('click', () => {
        openPost(index);
      });

      postListUl.appendChild(li);
    });

    // Optionally fetch titles asynchronously to avoid blocking
    // For local files, this is very fast
    for (const index of indices) {
      try {
        const response = await fetch(`post${index}.md`);
        if (response.ok) {
          const text = await response.text();
          // Extract first heading
          const match = text.match(/^#\s+(.*)/m);
          if (match && match[1]) {
            const titleEl = document.getElementById(`post-item-${index}`).querySelector('.post-title');
            titleEl.innerText = match[1] + ' 🎀';
          }
        }
      } catch (err) {
        console.error(`Failed to load post ${index}`, err);
      }
    }

    loadingSpinner.classList.add('hidden');
  }

  // Open a specific post
  async function openPost(id) {
    postListSection.classList.add('hidden');
    postViewerSection.classList.remove('hidden');
    postContent.innerHTML = '<p style="text-align: center; font-family: \'Jua\';">Loading content... ✨</p>';

    try {
      const response = await fetch(`post${id}.md`);
      if (response.ok) {
        const markdown = await response.text();
        postContent.innerHTML = marked.parse(markdown);
      } else {
        postContent.innerHTML = '<p>Sorry, this post could not be loaded! 😿</p>';
      }
    } catch (err) {
      postContent.innerHTML = '<p>Error loading post! 😿</p>';
      console.error(err);
    }
    
    window.scrollTo(0, 0);
  }

  // Go back to list
  function goBack(e) {
    if (e) e.preventDefault();
    postViewerSection.classList.add('hidden');
    postListSection.classList.remove('hidden');
  }

  backButton.addEventListener('click', goBack);
  homeLink.addEventListener('click', goBack);

  // Initialize
  loadPosts();
});
