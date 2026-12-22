# AWT Lab Task 03 - AIUB Transport Pass

## Run locally

1. Create your local `.env` file using the project's existing `.env.example` and fill in the values required by your setup.
2. Install dependencies: `pnpm install`
3. Start the development server: `pnpm dev`
4. Open `http://localhost:3000/transport` (or use the home page link).

## Implementation

- Client-side validation is implemented in `src/app/transport/validate.ts` without a validation library.
- Form fields display errors after blur and update errors live after a field has been touched.
- The Apply button remains disabled until every field is valid.
- The confirmation card calculates the fare at 1,500 Tk per month.
- Password show/hide and last-application localStorage persistence are included as bonus features.
- Tailwind utility classes are used for the task UI.

## Screenshots

The task's eight required screenshots must be captured from the running app and saved under `Final/Lab Task 3/screenshots/`. See that folder's README for exact filenames. No screenshots have been fabricated.
