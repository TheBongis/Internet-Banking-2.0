const stars = document.querySelectorAll('.star');
const ratingText = document.getElementById('rating-text');
const ratingLabels = [
  "I hate this",
  "I don't like this",
  "It's okay",
  "I like this",
  "I love this"
];

stars.forEach((star, index) => {
  star.addEventListener('mouseenter', () => {
    // Change color for the hovered stars up to the current star
    stars.forEach((s, i) => {
      s.style.color = i <= index ? 'orange' : 'gray';
    });
    // Show the text label based on the rating
    ratingText.textContent = ratingLabels[index];
  });

  star.addEventListener('mouseleave', () => {
    // Reset color to default when not hovering
    stars.forEach(s => s.style.color = 'gray');
    ratingText.textContent = ""; // Clear rating text on mouse leave
  });
});
