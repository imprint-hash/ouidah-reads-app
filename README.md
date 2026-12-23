# Ouidah Reads

A small app for a community library. Members can see the books and borrow one that is available. The librarian can see who has each book.

It is built with Django (backend) and React (frontend).

## 1. How to run it

You need Python 3.10 or newer, and Node.js. You also need two terminals, because the backend and the frontend both have to be running.

**Backend (terminal 1)**

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install django==5.2.20 django-cors-headers==4.9.0
python3 manage.py migrate
python3 manage.py loaddata sample_data
python3 manage.py createsuperuser
python3 manage.py runserver
```

On Windows, use `venv\Scripts\activate` instead of the `source` line.

The database is not on GitHub, so it starts empty. The `loaddata` line adds 2 members, 5 books and 1 loan to a new database. The app borrows as member number 1, Ada Obi. The librarian can add more books and members at http://localhost:8000/admin.

**Frontend (terminal 2)**

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173.

**Run the test**

```bash
cd backend
source venv/bin/activate
python3 manage.py test
```

The librarian sees who has each book in the admin, under Loans.

## 2. Video of the app working

[Watch the demo video](https://drive.google.com/file/d/1AUNNKyyeiLEDE7NZ0-eB9MJHbtq-F8GK/view?usp=sharing)

## 3. AI prompts I used

I used Claude as a tutor while building this. I asked it to:

- show me a template for the Member model and explain what each line means
- explain things I didn't understand, like why we test the borrow rule in the browser console
- help me fix bugs and get moving again when I was stuck, like the IndentationError in `views.py`

Some of my actual prompts:

- "give me a template on what it should look like"
- "why am i adding this tho"

Claude gave me the code for each step, including the test. I ran it and tested it myself.

## 4. What AI got wrong and what I changed

- **It didn't tell me to clear the file first.** When we added the borrow rule, it said to make `views.py` look like the new code. I pasted it under the old code, so I had two `book_list` functions and an IndentationError. I deleted the old copy and the extra space.
- **It gave me a rule that wasn't always true.** It said "refused to connect" means Django is off. Later I got the same message because a space before `import json` was stopping Django from starting. I removed the space and it worked. Now I check the terminal first.

## 5. Open questions for the librarian

I did not build these because they were not asked for.

- How should a returned book be recorded? For now the librarian has to tick Available on the book again in the admin.
- How long can a member keep a book?
- Should members log in? For now the app always borrows as member number 1.
