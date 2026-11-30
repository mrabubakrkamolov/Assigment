# Week 13 · Part 1 — React Forms

Six React form builds from the Week 13 Part 1 reference archive. The Student Profile Editor is the `week13-1/index.html` page; the other five projects each live in their own folder.

## Structure

```text
week13-1/
├── index.html                         Student Profile Editor
├── styles.css                         Shared Spider-Man theme
├── multi-step-registration/index.html Multi-Step Registration
├── course-feedback/index.html         Course Feedback Form
├── bio-field/index.html               Bio Field
├── contact-form/index.html            Contact Form with Validation
└── skill-checklist/index.html         Skill Checklist with Counter
```

There is no separate projects index page. The root `index.html` lists all six projects directly under the `week13-1` heading.

## Homework details

### Student Profile Editor (`index.html`)
- `name`, `studentId` (exactly 10 digits per the Week 13 PDF), `major`, `year`, `bio`, `photo`
- All fields required, live bio counter, profile preview card, skill tags (`Enter` / `×`)
- `useRef` for the file input

### Multi-Step Registration
- Step 1: full name (2+ chars) and valid email
- Step 2: username (3+ chars), password (8+ chars), matching confirmation
- Step 3: role radios (Student / TA / Professor / Parents / Staff), notifications checkbox, review grid
- `Previous` / `Next` / `Register`, then a success panel

### Course Feedback Form
- Student name and **9-digit** student ID (matching the reference page and the university ID format)
- Rating radios (3, 4, 5 stars), topic checkboxes (HTML, CSS, JavaScript, Git, React)
- Comments textarea with `n / 300 characters` counter
- Valid submit shows a feedback summary card

### Bio Field
- `maxLength=200`, live `n / 200 characters` counter, remaining characters, limit message
- `Clear Bio` button and instant preview card

### Contact Form
- Name, email and message validation with an `errors` object
- Invalid email is rejected with a custom message
- Valid submit shows the message summary

### Skill Checklist
- HTML, CSS, JavaScript, React, Node.js, Python checkboxes
- Maximum three selections; unchecked boxes become disabled at the limit
- Live `n / 3` counter, selection tags, `Clear all`

## React patterns used

- `value={state}` + `onChange` for controlled inputs
- One shared `handleChange` using `e.target.name` and computed key `[name]` where applicable
- Radio inputs use `checked`; checkboxes update either a field or a derived array
- `e.preventDefault()` in `onSubmit`
- An `errors` object; an empty object means valid
- `useRef` for the uncontrolled file input in the profile editor
- Accessibility: `label htmlFor`, `aria-invalid`, `aria-describedby`, `role="alert"`, `sr-only`

## Spider-Man theme

- Red/blue suit contrast on card borders, buttons, pills and progress bars
- A large **CSS-drawn Spider-Man mask watermark** with white eyes and black web lines on every card
- CSS-only web fans in card corners, diagonal suit split and web grids behind panels
- Comic `Thwip!` burst, spider emblems, halftone/suit-line textures and offset comic shadows
- No external image assets required

## Local verification

- All six pages render with the red top border, blue bottom border, CSS mask watermark, 6-link project nav and no console errors.
- Multi-step: valid data moves through all 3 steps and reaches the success panel.
- Feedback: empty submit shows 5 errors; valid submit shows rating, topics and comments summary.
- Bio: 200 characters shows `200 / 200` and `Character limit reached`; Clear returns to `0 / 200`.
- Contact: empty submit shows 3 errors; invalid email shows a custom error; valid submit succeeds.
- Skills: 3 selections show `3 / 3`, disable the other 3, and produce 3 tags; Clear returns to `0 / 3`.
- Profile editor still shows 6 errors on empty submit and keeps the `your name` placeholder.

## Deployment

New pages are **not deployed yet**. The structure and links above are local only. After approval, deployment will publish:

- `https://mrabubakrkamolov.github.io/Assigment/week13-1/`
- `https://mrabubakrkamolov.github.io/Assigment/week13-1/multi-step-registration/`
- `https://mrabubakrkamolov.github.io/Assigment/week13-1/course-feedback/`
- `https://mrabubakrkamolov.github.io/Assigment/week13-1/bio-field/`
- `https://mrabubakrkamolov.github.io/Assigment/week13-1/contact-form/`
- `https://mrabubakrkamolov.github.io/Assigment/week13-1/skill-checklist/`
