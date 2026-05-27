## Common Questions & Answers

### Question 1:
How are URLs shortened in this project?

### Answer:
We are not actually compressing or reducing the original URL length.
Instead, we generate a unique short code and map it to the original URL in the database.

Example:

Original URL:
https://www.google.com/search?q=mern+developer

Generated short URL:
http://localhost:5000/abc123

The database stores the relation between the short code and the original URL.

---

### Question 2:
How is the short code generated and what format does it use?

### Answer:
The application generates a random 6-character alphanumeric short code for every URL.

The short code format includes:
- Uppercase letters (A-Z)
- Lowercase letters (a-z)
- Numbers (0-9)

Example short codes:

abc123
x7K9pQ
mN45zA

The backend randomly selects characters from this character set and combines them into a unique 6-character string.


---

### Question 3:
How does the redirect work after shortening the URL?

### Answer:
When a user opens the short URL, the backend extracts the short code from the route.

Example:

User visits:
http://localhost:5000/abc123

Backend process:
- Find `abc123` in MongoDB
- Retrieve the original URL
- Send a 302 redirect response

Then the browser automatically redirects the user to the original URL.

---

### Question 4:
Will the project use HTTP or HTTPS? Why is localhost used?

### Answer:
During development, the project uses:

http://localhost:5000

because the application runs locally on the developer machine.

If the project is deployed later on services like Render or Vercel, it can use HTTPS automatically.

Example after deployment:
https://my-url-shortener.onrender.com/abc123

---

### Question 5:
What happens if an already short URL is shortened again?

### Answer:
The project does not analyze whether the input URL is already short or long.
It simply generates a new short code for every valid URL.

Example:

Input URL:
https://bit.ly/xyz789

Generated short URL:
http://localhost:5000/ab12cd

Even if the final URL appears longer because of localhost, the purpose of the system is to create:
- URL mapping
- Database storage
- Redirection handling
- Backend routing

The focus is functionality and routing logic rather than reducing the total visible character count.