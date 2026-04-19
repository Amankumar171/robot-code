function changeColor() {
    const colors = ["red", "yellow", "green", "blue", "purple", "orange"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.background = randomColor;

    alert("🎉 Happy Holi! Enjoy the colors!");
}