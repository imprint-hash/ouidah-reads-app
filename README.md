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
python3 manage.py createsuperuser
python3 manage.py runserver
```

On Windows, use `venv\Scripts\activate` instead of the `source` line.

The database is not on GitHub, so it starts empty. Log in at http://localhost:8000/admin and add two members and some books. The app borrows as member number 1, so add at least one member before you try the Borrow button.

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

VIDEO LINK GOES HERE

## 3. My AI prompts

I used Claude as a tutor. It gave me the code one step at a time and explained it. I put it in the files, ran it and tested it. These are some of the things I asked:

- "walk me through what was taught and what i need to do for the assessment"
- "pls teach me like you are my tutor"
- "give me a template on what it should look like" (for the Member model)
- "like i dont know what im writing" (it then explained a model as a page in a notebook, with columns)
- "why am i adding this tho" (when I was testing the borrow rule in the browser console)

Claude also wrote the test, following the instruction in the assessment. I ran it and saw OK, changed 400 to 200 to watch it fail, then changed it back.

## 4. What AI got wrong and what I changed

- **It didn't tell me to clear the file first.** When we added the borrow rule, it said to make `views.py` look like the new code. I pasted it under the old code, so I had two `book_list` functions and an IndentationError. I deleted the old copy and the extra space.
- **It gave me a rule that wasn't always true.** It said "refused to connect" means Django is off. Later I got the same message because a space before `import json` was stopping Django from starting. I removed the space and it worked. Now I check the terminal first.

## 5. Open questions for the librarian

I did not build these because they were not asked for.

- How should a returned book be recorded? For now the librarian has to tick Available on the book again in the admin.
- How long can a member keep a book?
- Should members log in? For now the app always borrows as member number 1.
