<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order Cookies</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1>🍪 Order Your Cookies 🍪</h1>
        <nav>
            <a href="index.html">Home</a>
            <a href="form.html" class="active">Order Now</a>
        </nav>
    </header>

    <section class="content">
        <form action="#" method="post" class="form-box">
            <label for="name">Full Name:</label>
            <input type="text" id="name" name="name" placeholder="Enter your name" required>

            <label for="flavor">Choose Flavor:</label>
            <select id="flavor" name="flavor">
                <option>Chocolate Chip</option>
                <option>Vanilla</option>
                <option>Peanut Butter</option>
                <option>Oat & Honey</option>
            </select>

            <label for="quantity">Quantity (boxes):</label>
            <input type="number" id="quantity" name="quantity" min="1" max="20" required>

            <label for="message">Special Instructions:</label>
            <textarea id="message" name="message" rows="4" placeholder="E.g., no nuts, gift wrap 🎁"></textarea>

            <button type="submit" class="button">Confirm Order 🍪</button>
        </form>

        <p class="link">
            <a href="index.html" class="button">⬅️ Back to Home</a>
        </p>
    </section>

    <footer>
        <p>© 2025 Cookie Paradise 🍪</p>
    </footer>
</body>
</html>