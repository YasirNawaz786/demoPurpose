async function loadAnnouncement() {
  try {
    const res = await fetch("http://localhost:5000/api/admin/announcements");
    const announcements = await res.json();

    if (!announcements.length) return;

    const bar = document.getElementById("announcementBar");
    bar.innerText = announcements[0].message;
    bar.classList.remove("hidden");

  } catch (err) {
    console.error("Failed to load announcements");
  }
}

loadAnnouncement();
