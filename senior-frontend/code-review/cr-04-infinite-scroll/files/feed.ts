let page = 1;
const list = document.getElementById('feed')!;

async function loadMore() {
  const res = await fetch(`/api/posts?page=${page}`);
  const posts = await res.json();

  posts.forEach((post: { title: string; body: string; image: string }) => {
    list.innerHTML += `
      <div class="post">
        <h3>${post.title}</h3>
        <p>${post.body}</p>
        <img src="${post.image}">
      </div>`;
  });

  page++;
}

window.addEventListener('scroll', () => {
  // lock heights so the page doesn't jump
  document.querySelectorAll<HTMLElement>('.post').forEach((item) => {
    item.style.height = item.offsetHeight + 'px';
  });

  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
    loadMore();
  }
});

loadMore();
