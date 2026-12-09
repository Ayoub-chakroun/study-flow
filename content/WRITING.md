# Writing lessons that are easy to read

Every topic should feel quick to study, even when you're tired. These rules keep it that way.

## Paragraphs

- One idea per paragraph. Start a new one when the idea changes.
- Three sentences at most, around 60 words. `npm run content` warns above that.
- Sentences of 20 words or fewer when you can, never more than 28.
- Put the main point first. Details and exceptions come after.

## Words

- Plain English. Write "uses" not "utilises", "so" not "therefore".
- Define a term the first time it appears, in the same sentence: "We call the input size **n**."
- Bold only the one term a paragraph introduces. Never bold whole sentences.
- No French in courses. French terms belong in exam files under `## Terms`.

## Examples

- Show an example right after the idea it explains, not at the end of the lesson.
- Use small numbers and short code: 3 to 8 lines.
- After code, one sentence on what to notice: "Double n and this code does four times the work."

## Structure

- A topic covers one concept you can explain in 15 minutes. Split bigger topics.
- Use `### Subheadings` when the Learn section has more than five paragraphs.
- Lists for steps or parallel items, paragraphs for explanations.

## Example

Hard to read:

> Big-O notation is a mathematical notation used in computer science to describe the asymptotic upper bound of the time complexity of an algorithm as a function of the input size, ignoring constant factors and lower-order terms.

Easy to read:

> Big-O tells you how fast an algorithm slows down as its input grows.
>
> It ignores the exact time. It only cares about the shape of the growth.
