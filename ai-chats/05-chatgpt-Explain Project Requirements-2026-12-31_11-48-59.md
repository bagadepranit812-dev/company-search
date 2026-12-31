# Conversation with ChatGPT (raw export)
> Exported on 31/12/2026, 11:48:57 from ChatGPT  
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

You said:
All looks good and the problem is solved successfully.
move further to implement next steps
ChatGPT said:

Excellent, Pranit! Now that the application is running successfully, we'll move towards making it a submission-ready professional application.

The basic functionality is implemented. However, before deployment, we need to improve search accuracy, user experience, responsiveness and error handling.

We'll do this in stages without unnecessarily changing the working architecture.

PHASE 6: Advanced Search & UI Improvements

Our next objectives:

Task	Priority
Improve fuzzy search accuracy	Critical
Prioritize exact company-number matches	Critical
Highlight matching search text	High
Add better search suggestions	High
Improve result presentation	High
Improve filter interactions	High
Handle long and invalid inputs	Critical
Improve mobile responsiveness	High
STEP 1. Improve the search algorithm

Currently, our search algorithm combines direct and fuzzy matches.

However, there is an improvement we should make: results should be displayed according to their relevance.

For example, suppose someone searches:

Chandika Textiles

The result priority should be:

Exact company name.
Exact previous company name.
Exact company registration number.
Partial company name.
Partial previous company name.
Approximate spelling matches.
Replace src/utils/searchCompanies.js

Use this improved implementation:

JavaScript
import Fuse from "fuse.js";

export const createCompanySearch = (companies) => {

  return new Fuse(companies, {

    keys: [
      {
        name: "name",
        weight: 0.55,
      },
      {
        name: "old_name",
        weight: 0.30,
      },
      {
        name: "company_number",
        weight: 0.15,
      },
    ],

    threshold: 0.38,
    ignoreLocation: true,
    minMatchCharLength: 2,
    includeScore: true,
    shouldSort: true,

  });

};

export const searchCompanies = (companies, fuse, query) => {

  const value = query.trim().toLowerCase();

  if (!value) {
    return companies;
  }

  // Exact company registration number
  const exactNumber = companies.filter(
    (company) =>
      company.company_number.toLowerCase() === value
  );

  // Exact current company name
  const exactName = companies.filter(
    (company) =>
      company.name.toLowerCase() === value
  );

  // Exact previous company name
  const exactOldName = companies.filter(
    (company) =>
      company.old_name?.toLowerCase() === value
  );

  // Partial matches
  const partialMatches = companies.filter((company) => {

    return [
      company.name,
      company.old_name,
      company.company_number,
    ].some((field) =>
      String(field || "").toLowerCase().includes(value)
    );

  });

  // Approximate matches
  const fuzzyMatches = fuse.search(value);

  // Maintain relevance priority and remove duplicate records
  const results = new Map();

  [
    ...exactNumber,
    ...exactName,
    ...exactOldName,
    ...partialMatches,
    ...fuzzyMatches.map((result) => result.item),

  ].forEach((company) => {

    results.set(company.company_number, company);

  });

  return Array.from(results.values());

};

What improved?

Exact registration numbers receive priority.
Exact names appear before approximate matches.
Previous company names are searchable.
Duplicate results are removed.
Fuzzy search still handles spelling mistakes.
STEP 2. Add matching-text highlighting

When users search for a company, the matching text should be visually highlighted.

For example:

Search: Chandika

Result:

Chandika Textiles Private Limited

This makes the search experience easier to understand.

Create a new file:

src/components/HighlightText.jsx

Paste:

JavaScript
function HighlightText({ text, query }) {

  if (!query || !text) {
    return <>{text}</>;
  }

  const cleanQuery = query.trim();

  if (!cleanQuery || cleanQuery.length < 2) {
    return <>{text}</>;
  }

  const escapedQuery = cleanQuery.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );

  const regex = new RegExp(`(${escapedQuery})`, "gi");

  const parts = String(text).split(regex);

  return (

    <>
      {parts.map((part, index) =>

        part.toLowerCase() === cleanQuery.toLowerCase() ? (

          <mark
            key={index}
            className="bg-yellow-200 text-slate-900 rounded px-0.5"
          >
            {part}
          </mark>

        ) : (

          part

        )

      )}
    </>

  );

}

export default HighlightText;
Update CompanyCard.jsx

At the top, import:

JavaScript
import HighlightText from "./HighlightText";

Change the component declaration:

JavaScript
function CompanyCard({ company, query }) {

Find:

Replace with:

Similarly, replace:

With:

Update App.jsx

Find:

Replace with:

Now exact and partial text matches will be highlighted.

Note: For misspelled queries, fuzzy matching can find a company even when there is no exact text to highlight. That's expected.

STEP 3. Improve the SearchBar

We should make the search input more informative.

Open:

src/components/SearchBar.jsx

Replace its contents:

This improves usability and prevents unnecessarily long search inputs.

PHASE 7: Improve result presentation

Now let's improve the company results section.

Currently, we show:

Showing 10 of 600 companies

We should make this clearer.

In App.jsx, find:

Replace it with:

Also add an active filter indicator below the filter panel.

Inside the search/filter section, immediately after <FilterPanel />, add:

This helps users understand which filters are currently active.

PHASE 8: Test the complete application

Before deployment, we need to verify every important requirement.

Use this testing checklist.

No.	Test case	Expected result
1	Search exact company name	Correct company
2	Search partial company name	Relevant companies
3	Search misspelled company name	Approximate match
4	Search old company name	Correct company
5	Search registration number	Correct company
6	Select Maharashtra	Maharashtra companies only
7	Select Active	Active companies only
8	Apply both filters	Both conditions satisfied
9	Search random text	No-results message
10	Enter empty search	All companies
11	Enter long search	Input restricted to 200 characters
12	Clear filters	Original results restored
13	Open on mobile	Responsive layout
14	Refresh browser	Application loads correctly
Additional important test

Search for two companies with the same registered name.

Check whether both appear with their respective company numbers and other distinguishing information.

Remember, your dataset contains duplicate company names. This is an important scenario for your assignment.

PHASE 9: Prepare for deployment

Once all tests pass, we'll move to deployment.

Our remaining workflow:

Phase	Activity
9	Final UI polish
10	GitHub repository creation and push
11	Vercel deployment
12	Live website testing
13	AI conversation Markdown exports
14	README preparation
15	Five-minute demonstration video
16	Final submission
One important thing about your AI chats

Start maintaining your ai-chats folder now.

Your assignment explicitly requires complete, unedited AI conversations.

Save this conversation and subsequent development conversations using the original chat export, not a reconstructed summary.

Your immediate task

Complete Steps 1–3 and the result presentation improvement.

Then run:

Check the following:

Does fuzzy search still work?
Are exact matches appearing first?
Is matching text highlighted?
Are the active filters visible?
Does the application work on a mobile-sized screen?

After this, share your updated application screenshot.

We'll then focus on final design polish and deployment. I want to avoid spending time on unnecessary features because our priority is to submit a fully working project with all four mandatory deliverables.

Latest response

Think
