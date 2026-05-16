  // CURSOR
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx+'px'; cursor.style.top = my+'px'; });
  function animRing() { rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12; ring.style.left = rx+'px'; ring.style.top = ry+'px'; requestAnimationFrame(animRing); }
  animRing();

  // TYPEWRITER
  const phrases = ['Software Engineer Student.', 'Python Developer.', 'Web Designer.', 'Problem Solver.', 'Open Source Enthusiast.'];
  let pi = 0, ci = 0, del = false;
  const tw = document.getElementById('typewriter');
  function type() {
    const p = phrases[pi];
    if (!del) {
      tw.textContent = p.slice(0, ++ci);
      if (ci === p.length) { del = true; setTimeout(type, 1600); return; }
    } else {
      tw.textContent = p.slice(0, --ci);
      if (ci === 0) { del = false; pi = (pi+1)%phrases.length; }
    }
    setTimeout(type, del ? 50 : 80);
  }
  type();

  // SCROLL REVEAL
  const reveals = document.querySelectorAll('.reveal');
  const tl = document.querySelectorAll('.timeline-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));
  tl.forEach(t => observer.observe(t));

  // SKILL BARS
  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
        barObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.about-skills-wrap').forEach(w => barObserver.observe(w));

  // FORM SUBMIT
  function handleSubmit() {
    const n = document.getElementById('fname').value;
    const e = document.getElementById('femail').value;
    const m = document.getElementById('fmsg').value;
    if (!n || !e || !m) { alert('Please fill all fields!'); return; }
    window.location.href = `mailto:janishahzada4@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(n)}&body=${encodeURIComponent(m)}%0A%0AFrom: ${encodeURIComponent(e)}`;
  }

  // PARALLAX ORBS
  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    document.querySelector('.orb1').style.transform = `translate(${x*0.5}px, ${y*0.5}px)`;
    document.querySelector('.orb2').style.transform = `translate(${-x*0.3}px, ${-y*0.3}px)`;
    document.querySelector('.orb3').style.transform = `translate(${x*0.4}px, ${y*0.4}px)`;
  })