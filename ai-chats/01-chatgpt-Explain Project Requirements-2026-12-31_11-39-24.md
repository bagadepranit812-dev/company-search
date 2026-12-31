# Conversation with ChatGPT (raw export)
> Exported on 31/12/2026, 11:39:23 from ChatGPT  
> https://chatgpt.com/c/6b35117f-701c-83ec-9c4c-2e112955a31e
> Structured extraction could not find the messages: here is the text of the conversation as displayed.

---
Explain Project Requirements
Free offer
Yesterday 7:43 PM
You said:
Hey GPT,
I have one task to be done in very less time  and upload the required solutions asap.
Ill be sharing you the description of my project or task , please go through all the requirements and first of all explain me what exactly i need to do and what are the submission expectations from me and then we will be designing the complete solution for the project.
Ill attach screenshot of my task and also requirements of submission .
ChatGPT said:

Hey Pranit! I've gone through both screenshots carefully. This is a practical development assignment, and it looks like an opportunity to demonstrate your frontend development, AI-assisted development, problem-solving, UI/UX design, and system architecture skills.

Since you have limited time, we'll approach this strategically. First, let's understand exactly what they expect before writing any code.

1. What exactly is the project?
Project: Build a Company Search Application

You need to develop a web application that allows users to search for companies from a dataset containing 600 fictional companies.

Imagine someone wants to find a company but doesn't remember its exact registered name.

For example:

Actual company name: Bright Future Technologies Private Limited
User searches: Bright Future Tech
User searches: Bright Futer Technologies (spelling mistake)
User searches using an old company name.
User searches using a company registration number.

Your application should intelligently identify and display the correct company.

In simple words: You are building a smart company directory/search engine with filtering, typo tolerance and a professional user interface.

2. Functional requirements

There are four major features mentioned in the assignment.

Feature 1: Smart Company Search

Users should be able to search companies using:

Search type	Example
Current company name	Bright Future Technologies
Old company name	Bright Future Solutions
Company number	12345678
Partial name	Bright Future
Incorrect spelling	Bright Futer Tech

Important: Normal search is not enough.

You need to implement fuzzy searching, which means the application should find relevant results even when users make spelling mistakes.

Possible implementation:

Fuse.js
String similarity algorithms
Fuzzy matching
Search ranking and relevance scoring

My recommendation: Use Fuse.js for this assignment. It provides fuzzy search functionality and is relatively easy to integrate.

Feature 2: Distinguish Similar Companies

Suppose your dataset contains:

ABC Technologies Limited
ABC Technology Services Limited
ABC Technologies India Private Limited

Your application should display enough information to distinguish these companies.

Each result should ideally display:

Company name
Company registration number
Previous company name (if available)
State
Company status

This is important because displaying only company names will not be sufficient.

Feature 3: Filters

Users should be able to filter companies using:

State filter

Maharashtra
Karnataka
Delhi
Gujarat
Other available states

Status filter

Active
Inactive
Dissolved
Other statuses present in the dataset

The filters should work together with the search functionality.

For example:

Search: ABC Technologies

State: Maharashtra

Status: Active

The application should display only matching companies.

Feature 4: Empty and Error States

This is an important requirement that developers sometimes overlook.

Your application should handle different situations.

Situation	Expected behaviour
Empty search	Show all companies or an appropriate initial state
No matching results	Display a helpful no-results message
Spelling mistake	Suggest or find similar companies
Very long input	Handle it without breaking the UI
Invalid input	Display a meaningful response
No filters selected	Show results without unnecessary restrictions

For example:

If someone searches XYZ Technologies 999, your application could display:

"No companies found matching your search."

"Try checking the spelling, searching with a shorter name, or removing some filters."

This makes the application user-friendly.

3. What technology should we use?

Considering the requirements and limited development time, I recommend the following stack.

Component	Technology
Frontend	React.js
Build tool	Vite
Language	JavaScript
Styling	Tailwind CSS
Search engine	Fuse.js
Data processing	JavaScript
Icons	Lucide React
Hosting	Vercel
Version control	Git + GitHub
Why this stack?
React makes it easy to build reusable components.
Vite provides a fast development environment.
Fuse.js handles spelling mistakes and fuzzy searching.
Tailwind CSS helps create a professional interface quickly.
Vercel provides free deployment options.

My recommendation: Don't introduce an unnecessary backend or database.

The assignment provides a dataset of only 600 companies. We can implement the search and filtering functionality directly in the frontend.

This will save development time and simplify deployment.

4. What exactly do you need to submit?

This is probably the most important section.

According to your second screenshot, there are FOUR mandatory submission requirements.

1. Live Website Link

You must deploy your application online.

They specifically mention:

GitHub Pages
Vercel
Netlify

My recommendation: Vercel.

Your website must:

Open for anyone.
Not require login.
Work without authentication.
Be accessible to the evaluation team.

Example:

https://company-search-yourname.vercel.app

2. Public GitHub Repository

You must create a public GitHub repository containing your complete source code.

It should contain something similar to:

Plain text
company-search/
│
├── public/
│   └── companies.csv
│
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── CompanyCard.jsx
│   │   ├── FilterPanel.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── README.md
└── .gitignore

The actual structure can change depending on implementation.

Make sure all your code is pushed to GitHub.

3. Full AI Chats (VERY IMPORTANT)

This is a special requirement.

They explicitly want to evaluate how you use AI during development.

You must submit:

A. Share links to your AI conversations.

B. Save every AI conversation as a Markdown file (.md).

Create a folder inside your GitHub repository:

Plain text
company-search/
│
└── ai-chats/
    ├── chat-01.md
    ├── chat-02.md
    ├── chat-03.md
    └── chat-04.md

Important instructions:

Save the complete conversations.
Include your original prompts and AI responses.
Do not rewrite the conversations yourself.
Do not submit screenshots or PDFs instead of Markdown.
They specifically recommend using a chat-export browser extension.

We should maintain this folder throughout development rather than trying to recreate everything at the end.

4. Project Demonstration Video

You need to record a video demonstrating your project.

Duration: Approximately 5 minutes (maximum 10 minutes).

They want you to imagine that you are sitting in front of an interviewer who asks:

"Show us what you built."

You should:

Turn on your camera.
Share your screen.
Open your deployed application.
Demonstrate how it works.
Explain how different components connect.
Discuss what could go wrong and how you would identify and fix it.

This is not just a screen recording.

They want to understand whether you genuinely understand your implementation.

5. How will they evaluate your project?

This is the scoring distribution provided in the screenshot.

Evaluation criteria	Marks
AI steering	35
System architecture	20
Functionality	20
Presentation	15
Design	10
Total	100

Let's understand what these mean.

AI Steering – 35 marks

This has the highest weightage.

They want to understand:

How you communicate with AI.
How you explain requirements.
How you guide AI towards a solution.
How you identify mistakes.
How you improve AI-generated implementations.

System Architecture – 20 marks

They will evaluate:

Project structure.
Component organization.
Search implementation.
Data handling.
Code quality.

Functionality – 20 marks

They will test whether:

Search works correctly.
Typo tolerance works.
Filters work.
Similar companies can be distinguished.
Empty and invalid inputs are handled.

Presentation – 15 marks

Your demonstration video should clearly explain the project and its implementation.

Design – 10 marks

They will evaluate:

Typography.
Spacing.
Colour combinations.
Responsiveness.
Overall appearance.
6. My recommended development strategy

Since you have limited time, I suggest dividing the work into six phases.

Phase	Work	Priority
1	Download and understand the CSV dataset	Critical
2	Plan architecture and search logic	Critical
3	Build the complete React application	Critical
4	Implement fuzzy search, filters and edge cases	Critical
5	Polish UI, test and deploy	High
6	GitHub submission, AI chat exports and video	Critical
Design direction

I recommend building a modern company-search dashboard rather than a basic search form.

The interface could contain:

Clean navigation/header.
Large search bar with search icon.
Search suggestions.
State and status filters.
Results count.
Company result cards.
Company registration details.
Clear empty-state messages.
Responsive mobile layout.

The goal is to make it look like a professional business-information platform.

7. Things we must NOT forget

There are a few potential mistakes that could cost you marks:

Implementing normal search instead of fuzzy search.
Ignoring old company names.
Displaying insufficient company information.
Implementing filters that don't work together.
Not testing mobile responsiveness.
Deploying the application but forgetting to make the repository public.
Forgetting the AI conversation Markdown files.
Submitting without a demonstration video.

Most importantly: They explicitly state that without AI chats and the video, the project will not be reviewed.

8. Before we start development

I want to follow a proper development process rather than immediately generating code.

There is one important thing missing from the screenshots: the actual CSV dataset containing the 600 companies.

Please download the company list using the button shown in your first screenshot and upload that CSV file here.

Once you upload it, our next step will be:

Examine the complete dataset.
Understand all available columns and data formats.
Identify how company names, old names, registration numbers, states and statuses are represented.
Design the search algorithm based on the actual dataset.
Finalize the UI and architecture.
Start implementing the application step by step.

My goal is to help you build a complete, functional and professionally presented project that you can confidently explain in your interview—not just something that looks good in screenshots.

Latest response

Think
