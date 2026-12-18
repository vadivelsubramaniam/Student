<!DOCTYPE html>
<html>
<head><title>Student Feedback</title></head>
<body>
  <h2>Feedback Form</h2>
  <form id="f">
    <input name="name" placeholder="Name" required><br>
    <textarea name="message" placeholder="Feedback" required></textarea><br>
    <button type="submit">Submit</button>
  </form>
  <p id="status"></p>
  <script>
    document.getElementById('f').addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target));
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      });
      document.getElementById('status').textContent =
        res.ok ? 'Thank you!' : 'Error, try again';
      e.target.reset();
    });
  </script>
</body>
</html>
