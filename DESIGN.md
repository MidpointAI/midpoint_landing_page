# Midpoint website design system

The website looks like a subcontractor's file laid out on a desk. White document sheets, ruled lines and one red pencil mark do the work that icons and cards do on other sites. If a new piece would look odd in that file, leave it out.

Values live in `app/styles/system.css`. Change them there and every page follows.

## Type

Two typefaces, each with one job.

- **Hedvig Letters Serif** is the voice. It sets headlines, large figures and the words of customers. It has one weight, so size does all the emphasis. Kanon Foundry drew it for Hedvig, a Swedish insurance company. It's free to use under the SIL Open Font License.
- **Libre Franklin** is the paperwork. It sets everything people read, click or fill in.

Think of a contract: the title page has a voice, and the clauses just need to be clear.

| Step | Desktop | Tablet | Phone | Line height | Tracking | Use for |
| --- | --- | --- | --- | --- | --- | --- |
| Display | 72 | 56 | 40 | 1.0 | -0.022em | The page headline. One a page. |
| Title | 48 | 40 | 32 | 1.05 | -0.022em | Section headlines, results figures, the lead quote |
| Subtitle | 32 | 32 | 24 | 1.15 | -0.012em | Step numbers, claims findings |
| Heading | 24 | 24 | 20 | 1.33 | -0.012em | Form questions, captions, smaller quotes |
| Subheading | 20 | 20 | 18 | 1.33 | -0.012em | Row titles, sheet titles, names |
| Body | 18 | 18 | 18 | 1.6 | 0 | Reading text |
| Small | 16 | 16 | 16 | 1.5 | 0 | Buttons, menus, sheets |
| Note | 14 | 14 | 14 | 1.5 | 0 | Disclaimers, field labels on a sheet |

Display, Title and Subtitle are always the serif. Below Subtitle, only customer quotes use it. Libre Franklin uses 400 for text, 500 for menus and 600 for headings and buttons.

### What comes from Linear

- The steps are Linear's: 72, 48, 32, 24, 20, 18, 16 and 14. Its 64 is left out because 72 and 64 look like the same size.
- Tracking gets tighter as type gets bigger and returns to normal for reading text.
- Large type sits on a line height of 1.0. Small headings open up to 1.33 and body text to 1.6.
- Headlines get their weight from size. Linear uses a medium weight, and we use the serif's regular.

We changed two things. Linear sets everything in one sans typeface, and we give headlines to the serif. We also stop at 14, because Linear's 13 to 10 are app sizes and too small for our readers.

### Rules

- Don't add a size between steps. Move up or down one.
- Don't use bold or italic serif. The browser would have to fake it.
- Don't set the serif below 20.
- Keep reading text to about 65 characters a line.
- No small label above a headline. The headline does that job.

## Grid

Twelve columns, 24 apart, in a page up to 1200 wide. The page margin is 40 on a computer and 24 on a phone, where the space between columns drops to 16.

Text and objects can only start on a few lines, the way a form has set tab stops. The left column always starts on line 1. The right column starts on line 8 or line 6.

| Layout | Columns | Use for |
| --- | --- | --- |
| Split | 7 and 5 | A headline with its explanation or object beside it. Page openings and section heads. |
| Index | 4, one empty, 7 | A short label on the left with the detail on the right. Questions, tools, the consultation form. |
| Pair | 5, one empty, 5 | Two things of equal weight, such as two guides |
| Thirds | 4, 4, 4 | Document sheets in a row |
| Quarters | 3, 3, 3, 3 | Team portraits only |

- Below 900 wide, every layout stacks into one column. Portraits go to two, then one.
- Rows with more parts use the same lines. Steps start on 1, 2 and 6. The results table and the six-week timeline start on 1, 5 and 8.
- A colored band runs the full width of the screen. Its content stays on the grid.
- Don't center a block of text.

### Spacing

`4 8 16 24 40 64 96`

- Up to 16 inside a thing, 24 to 40 between things, and 64 or 96 between sections.
- If two gaps look alike but aren't equal, make them equal.

## Color

- **Forest** is for things you can click.
- **Flag red** marks words that disagree in a document. It never decorates, and form errors don't use it.
- **Cream** is the page, **sage** is the desk that sheets sit on, and **paper** is the sheet.
- **Night** appears once on a page, plus the footer.
- **Lime** appears in the logo on night, and nowhere else.

## Components

Thirteen pieces. Build a page from these before drawing a new one.

| Component | Use it when | Limit |
| --- | --- | --- |
| Header | Every page | Five links and one button |
| Opening | The top of a page | One headline, one paragraph, one button, one object |
| Button | The main action | One filled button in a section. Everything else is a text link. |
| Document sheet | Showing what paperwork says | Three in a row. One flagged problem in a set. |
| Questions | Answering what people ask | Always open. Seven at most. |
| Steps | Things that happen in order | Only when the order matters |
| Results | Rates before and after | Always with its disclaimer |
| Quote | A named customer's words | One large, the rest small |
| Tabs | Switching between views of one thing | Four at most, never wrapping on a computer |
| Disclosure row | Long reference lists | Resources pages. Never hide a sales answer in one. |
| Form fields | The consultation form | One question on screen at a time |
| Screenshot | Showing the product | Real product, with a caption that says what to notice |
| Closing and footer | The end of a page | Leave the closing off pages with their own form |

### Not in the kit

- Cards with rounded corners and shadows
- Icons in tinted tiles
- Badges and pills
- Small labels above headlines
- Carousels
- Things that fade in as you scroll

## Adding a component

1. Try to build it from the pieces above.
2. If you can't, write down what's missing and which page needs it.
3. Use only the type, spacing and color values here, on the grid lines here.
4. Design its hover, keyboard focus, disabled, error and long-text states, and its phone layout.
5. Add it to this list in the same change.

Every control is at least 44 tall, shows a 3-pixel focus ring and works from the keyboard. Text has a contrast of at least 4.5 to 1.
