# Discogs Release Search & Collection Manager

This project is a simple web application that lets you search for music releases on Discogs and add them to your personal collection.  
It uses **FastAPI** on the backend, the **Discogs API (OAuth 1.0a)** for authentication, and **Jinja2 templates** for the frontend.

---

## Features

- **Release Search** – find album releases on Discogs.
- **Collection Management** – add releases to your personal Discogs collection.
- **OAuth Authentication** – secure login through Discogs.
- **Web Interface** – user-friendly form to add releases by ID.

---

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourname/discogs-collection.git
cd discogs-collection
```

### 2. Set up a virtual environment
```bash
conda create -n discogs python=3.10
conda activate discogs
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure environment variables  
Create a `.env` file in the project root:

```env
DISCOGS_KEY=your_discogs_consumer_key
DISCOGS_SECRET=your_discogs_consumer_secret
CALLBACK_URL=http://localhost:8000/auth/discogs/callback
USER_AGENT=MyDiscogsApp/1.0 (+http://localhost)
SESSION_SECRET=choose_a_random_secret
```

> You can obtain your `DISCOGS_KEY` and `DISCOGS_SECRET` by registering an app in your [Discogs Developer Settings](https://www.discogs.com/settings/developers).

### 5. Run the server
```bash
uvicorn main:app --reload
```

---

## Usage

1. Open `http://localhost:8000` in your browser.
2. Click **“Connect Discogs”** to log in and authorize the app.
3. Enter a release ID and add it to your collection.
4. Confirm it appears in your Discogs account.

---

## Tech Stack

- **FastAPI** – backend framework
- **Jinja2** – template engine
- **Discogs API (OAuth 1.0a)** – authentication & collection management

---

## Roadmap

- Improve search with natural language queries
- Add support for removing items from collection
- Persist user tokens in a database
- Collection browsing inside the app

---

## License

This project is licensed under the MIT License.
