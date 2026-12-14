---
type: concept-primer
title: Critical Thinking and Reasoning
status: review
node: thinking.critical-thinking
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, quotes, 8 quiz answers, cards. 1 fixed, 2 left for a person;
      see reports/fact-check/critical-thinking.md."
---
# Critical Thinking and Reasoning

Every day you meet claims: in the news, from friends, from adverts, at work, and in your own head. Some are true, some are false, and many are partly true. Critical thinking is the skill of judging them well: seeing what a claim rests on, how strong the reasons are, and how sure you should be. It is not the same as being negative or doubting everything. A good critical thinker accepts good arguments as readily as they reject bad ones. This primer covers the structure of arguments, the main kinds of reasoning, how to weigh evidence, the common fallacies, and the habits that make thinking clear.

Sister primers: [How We Think: Heuristics and Biases](thinking-biases.md), [News and Media Literacy](news-and-media-literacy.md), [How Science Works](../science/how-science-works.md), [Clear Writing](clear-writing.md)

---

## I. What Critical Thinking Is

### Careful judgement

In 1990, a panel of 46 experts in philosophy, education and psychology tried to agree on a definition (Facione 1990). Their summary: **critical thinking** is purposeful, self-regulating **judgement** about what to believe or do. It includes skills (interpreting, analysing, evaluating, inferring, explaining) and attitudes (curiosity, open-mindedness, honesty about one's own biases, and willingness to change one's mind).

The attitudes matter as much as the skills. A clever person who uses logic only to defend what they already believe is not thinking critically. They are building a case. Critical thinking aims at getting things right, not at winning.

---

## II. Arguments

### Premises and conclusions

In logic, an **argument** is not a quarrel. It is a set of reasons given to support a claim. The reasons are the **premises**. The claim they support is the **conclusion**.

```mermaid
flowchart TD
  C["Conclusion:<br/>We should take the train, not drive."]
  P1["Premise 1:<br/>The train is faster at rush hour."] --> C
  P2["Premise 2:<br/>It costs less than petrol plus parking."] --> C
  P3["Premise 3:<br/>We can work on the way."] --> C
  E["Evidence: last month's travel times"] --> P1
```

To judge an argument, ask two separate questions:

1. Are the premises true?
2. If they were true, would they give good reason to accept the conclusion?

An argument can fail on either. Words such as "because", "since" and "given that" often mark premises. "So", "therefore" and "this shows that" often mark conclusions. Many everyday arguments are not stated clearly, so the first job is to find what is claimed and why.

### Hidden assumptions

Most arguments rest on premises that are not stated. These **hidden** premises are **assumptions**. They are often where the argument is weakest.

Worked example: "Crime fell after the new police chief arrived, so she is doing a great job." The hidden assumptions include: the fall was caused by the chief, not by other changes; the fall is real, not a change in how crime is recorded; and crime would not have fallen anyway. Once the assumptions are written down, you can check each one.

A useful question for any argument: "What else would have to be true for this to follow?"

---

## III. Kinds of Reasoning

### Deduction: if the premises are true, the conclusion must be

In **deductive** reasoning, the conclusion follows with certainty from the premises.

- All mammals breathe air.
- Whales are mammals.
- So whales breathe air.

A deductive argument is **valid** if the conclusion must be true whenever the premises are true. It is **sound** if it is valid *and* its premises are in fact true.

Validity is about form, not truth. "All fish can fly; salmon are fish; so salmon can fly" is valid: the conclusion follows from the premises. But it is not sound, because the first premise is false. A valid argument with a false premise can give a false conclusion.

### Formal patterns

Some argument forms are always valid. Others look similar but are not.

- **Modus ponens** (valid): If it rains, the street gets wet. It is raining. So the street is wet.
- **Affirming the consequent** (invalid): If it rains, the street gets wet. The street is wet. So it rained. (A street cleaner could have done it.)

The second pattern is a common error in daily life and in diagnosis. "If he had the flu, he would have a fever. He has a fever. So he has the flu." Many other things cause fevers.

### Induction: from cases to a general rule

**Inductive** reasoning **generalises** from observed cases. "Every swan I have seen is white, so all swans are white." It is the reasoning behind most everyday learning and most of science.

Induction can be strong or weak, but it is never certain. Europeans saw only white swans for centuries, until they found black swans in Australia in 1697. A strong inductive argument rests on many cases, varied cases, and no known counterexamples. A weak one rests on a few similar cases: "My two neighbours from that town were rude, so people from that town are rude."

### Inference to the best explanation

A third kind of reasoning asks which explanation best accounts for the facts. You come home and find the door open, muddy paw prints and the bin knocked over. The **best explanation** is the dog got out, not a burglar with a pet.

This is how detectives, doctors and scientists often reason. A good explanation fits all the facts, is simple, fits with what else we know, and makes predictions you can check.

| Kind | Moves from | Gives | Example |
|---|---|---|---|
| Deduction | General rules to a case | Certainty, if premises are true | All mammals breathe air; whales are mammals; so whales breathe air |
| Induction | Cases to a general rule | Probability; can be overturned | Every observed copper wire conducts; so copper conducts |
| Inference to the best explanation | Facts to their most likely cause | The best available account | Symptoms fit flu better than other illnesses |

---

## IV. Weighing Evidence

### Not all evidence is equal

**Evidence** is anything that makes a claim more or less likely to be true. It varies greatly in quality.

- An **anecdote** is a single story: "My uncle smoked and lived to 95." It is vivid and memorable, but one case cannot show a pattern. For every such uncle, many smokers died young.
- A survey or study of many people is stronger, especially if it was well designed.
- Many independent studies that agree are stronger still.

Also judge the **source**. Does the person have relevant expertise? Do they have a reason to mislead (money, politics, reputation)? Can you trace the claim back to original data? A claim that appears in many places may still come from one unreliable origin.

### Burden of proof

The person who makes a claim has the **burden of proof**: it is their job to support it. "You can't prove that ghosts don't exist" does not show that they do. If it did, any claim at all would stand until disproved.

The bar rises with the claim. An ordinary claim ("I had toast for breakfast") needs little evidence. A claim that would overturn well-tested knowledge needs much more. The astronomer Carl Sagan put this as "**extraordinary** claims require extraordinary evidence" (Sagan 1980). A claim of a perpetual motion machine conflicts with the laws of thermodynamics, which have been tested countless times. One demonstration video is not enough.

### Occam's razor

When two explanations fit the facts equally well, prefer the simpler one: the one that needs fewer extra assumptions. This rule of thumb is named after the 14th-century English friar William of **Occam**.

Occam's razor does not say that the simpler explanation is always true. It says where to start. If a light will not turn on, a dead bulb is a better first guess than a failure in the power station, even though both would explain it. Check the simple explanation first.

---

## V. Common Fallacies

### Errors that look like reasons

A fallacy is a common pattern of bad reasoning that can seem convincing. Some of the most frequent:

| Fallacy | What it does | Example |
|---|---|---|
| **Ad hominem** | Attacks the person instead of the argument | "You can't trust her climate figures; she drives a car." |
| **Straw man** | Attacks a weaker version of the other view | "They want better bike lanes, so they want to ban cars." |
| **False dilemma** | Offers only two options when there are more | "Either we cut all taxes or the economy collapses." |
| **Slippery slope** | Claims a small step must lead to a disaster, without showing why | "If we let students redo one test, soon no one will study." |
| Appeal to popularity | Treats something as true because many believe it | "Millions use this remedy, so it must work." |
| Post hoc | Assumes that because B followed A, A caused B | "I wore my lucky socks and we won." |

Naming a fallacy is not the end of the matter. Some slopes really are slippery, and some attacks on a person are relevant (a witness who has lied before). The question is always whether the reason given actually supports the conclusion.

### Appeal to authority

"Experts say it, so it is true" can be a fallacy or good reasoning. It depends on the **authority**.

Relying on an **expert** is reasonable when: the person is an expert in *this* field; most experts in the field agree; and the claim is the kind that expertise can settle. A Nobel-winning physicist speaking on vaccines is outside their field. A single doctor going against the consensus of thousands is weak evidence. No one can check everything themselves, so trusting real expertise is not a failure of critical thinking. Trusting the wrong expert is.

### Circular reasoning

A **circular** argument assumes what it sets out to prove. "This book is true, because the book says it is true." "He is trustworthy, because he told me he is honest." The conclusion is hidden in a premise, so the argument goes nowhere.

The phrase "begging the question" originally named this fallacy. In everyday speech, people now use it to mean "raising the question". Both uses exist; be clear which you mean.

### Shifting meanings

**Equivocation** is using a word in two senses in one argument. "A feather is light. What is light cannot be dark. So a feather cannot be dark." The word "light" means "not heavy" in the first premise and "bright" in the second.

Real cases are subtler. "Evolution is only a theory" uses "theory" in the everyday sense of a guess. In science, a theory is a well-tested explanation. Arguments about words like "natural", "freedom" or "fair" often fail because each side means something different. Defining key terms early saves much confusion.

---

## VI. Habits of a Good Thinker

### Argue with the strongest version

The **principle of charity** says: when you assess an argument, take it in its strongest reasonable form. If someone's words can be read in a sensible way or a silly way, assume the sensible one. Some people call building the best version of an opposing view **steelmanning**, the opposite of a straw man.

There are two reasons. It is fair to the other person. And it tests your own view: if you can only beat a weak version of the other side, you have not shown much. The philosopher Daniel Dennett gave a rule from the game theorist Anatol Rapoport: before you criticise a view, state it so well that its holder says, "Thanks, I wish I'd thought of putting it that way" (Dennett 2013).

### Confidence that matches the evidence

Beliefs are not just on or off. You can be 50% sure, 90% sure or 99.9% sure. Good thinkers hold each belief with **confidence** that matches the strength of the evidence, and they **update** it when new evidence arrives.

People are often overconfident. In studies where people give 90% ranges for facts they do not know (such as the length of the Nile), the true answer falls outside their range far more than 10% of the time (Lichtenstein, Fischhoff & Phillips 1982). Practice with feedback improves this. In a large forecasting tournament, a group of carefully trained forecasters predicted world events more accurately than others, and one key habit was frequent, small updates to their estimates (Tetlock & Gardner 2015).

Changing your mind when the evidence changes is a strength, not a weakness.

### Questions to ask of any claim

A short routine to use on any **claim** you meet:

```mermaid
flowchart LR
  A["What exactly<br/>is claimed?"] --> B["What is the<br/>evidence? Who<br/>says so?"]
  B --> C["What is assumed?<br/>What else must<br/>be true?"]
  C --> D["What are other<br/>explanations?"]
  D --> E["How sure should<br/>I be? What would<br/>change my mind?"]
```

Each **question** slows you down just enough to catch the most common mistakes. The last one is the most powerful. If you cannot imagine any evidence that would change your mind, you are not holding the belief for reasons.

---

## VII. How We Know

- **Logic.** The rules of valid deduction have been studied since Aristotle's *Prior Analytics* (4th century BCE). Modern formal logic, from Gottlob Frege (1879) on, makes them precise.
- **Expert consensus.** The Delphi Report (Facione 1990) gathered 46 experts' views on what critical thinking is.
- **Studies of reasoning.** Psychologists have measured how often people make errors such as affirming the consequent, and how instruction affects them. A meta-analysis found that teaching critical thinking explicitly, with practice, improves it modestly (Abrami et al. 2015).
- **Forecasting tournaments.** Tetlock's research tested which habits of thought lead to accurate predictions.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Critical thinking means criticising everything." | It means judging fairly. It accepts good arguments as well as rejecting bad ones. |
| "If an argument has a fallacy, its conclusion is false." | A bad argument does not make the conclusion false. It just fails to support it. (This mistake is called the fallacy fallacy.) |
| "A valid argument has a true conclusion." | Validity is about form. A valid argument with a false premise can have a false conclusion. |
| "Changing your mind shows weakness." | Updating on evidence is what good thinkers do. |
| "Trusting experts is lazy." | No one can check everything. Trusting the consensus of real experts in their field is reasonable. |
| "Everyone's opinion is equally valid." | Everyone has a right to an opinion, but opinions differ in how well they are supported by evidence. |

---

## IX. Open Questions

- **Does it transfer?** Does critical thinking taught in one subject carry over to others? Evidence suggests transfer is limited unless it is practised across many contexts (Willingham 2007).
- **General skill or domain knowledge?** How much of good reasoning in a field depends on knowing the field, rather than on general skills?
- **Teaching methods.** Which ways of teaching critical thinking produce lasting change?
- **Reasoning and identity.** Why do smart people sometimes reason worse on topics tied to their group identity, and what helps?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz thinking.critical-thinking` to record how you did and schedule reviews.

1. [recall] What are premises and a conclusion?
   <details><summary>Answer</summary>

   Premises are the reasons given. The conclusion is the claim that the reasons are meant to support.
   </details>

2. [explain] What is the difference between a valid argument and a sound one?
   <details><summary>Answer</summary>

   A valid argument has a form where the conclusion must be true if the premises are true. A sound argument is valid and its premises are in fact true.
   </details>

3. [apply] "If the battery is dead, the car won't start. The car won't start. So the battery is dead." What is wrong?
   <details><summary>Answer</summary>

   It affirms the consequent. Other things can stop a car starting (no fuel, a bad starter). The conclusion does not follow.
   </details>

4. [apply] "We must either ban all phones in school or accept that students will never concentrate." Name the fallacy.
   <details><summary>Answer</summary>

   False dilemma. There are other options, such as rules for phone use in class.
   </details>

5. [explain] When is relying on an expert's opinion good reasoning?
   <details><summary>Answer</summary>

   When the person is an expert in that field, most experts in the field agree, and the question is one that expertise can settle.
   </details>

6. [misconception] "Your argument has a fallacy, so your conclusion is wrong." What is the mistake?
   <details><summary>Answer</summary>

   A bad argument does not make the conclusion false; it just fails to support it. The conclusion could still be true for other reasons.
   </details>

7. [apply] Find the hidden assumption: "Sales rose after we changed the logo, so the new logo works."
   <details><summary>Answer</summary>

   That the logo caused the rise, and nothing else did (season, prices, a competitor's problems, an advert). Also that the rise is more than normal variation.
   </details>

8. [explain] Why does Sagan say extraordinary claims need extraordinary evidence?
   <details><summary>Answer</summary>

   A claim that conflicts with well-tested knowledge has a lot of evidence against it already. To overturn that, the new evidence must be strong enough to outweigh it.
   </details>

---

## Key References

- **Facione, P. A.** *Critical Thinking: A Statement of Expert Consensus for Purposes of Educational Assessment and Instruction* (The Delphi Report). American Philosophical Association, 1990. https://eric.ed.gov/?id=ED315423
- **Smith, N., et al.** *Introduction to Philosophy.* OpenStax, Rice University, 2022. Chapter 5, Logic and Reasoning. https://openstax.org/books/introduction-philosophy/pages/5-introduction
- **Abrami, P. C., et al.** "Strategies for Teaching Students to Think Critically: A Meta-Analysis." *Review of Educational Research* 85, 2015. https://doi.org/10.3102/0034654314551063
- **Willingham, D. T.** "Critical Thinking: Why Is It So Hard to Teach?" *American Educator* 31, 2007.
- **Lichtenstein, S., Fischhoff, B., & Phillips, L. D.** "Calibration of Probabilities: The State of the Art to 1980." In *Judgment under Uncertainty: Heuristics and Biases,* Cambridge University Press, 1982.
- **Tetlock, P. E., & Gardner, D.** *Superforecasting: The Art and Science of Prediction.* Crown, 2015.
- **Dennett, D. C.** *Intuition Pumps and Other Tools for Thinking.* W. W. Norton, 2013.
- **Sagan, C.** *Cosmos.* Random House, 1980. And *The Demon-Haunted World,* 1995.
- **Kahane, H., & Cavender, N.** *Logic and Contemporary Rhetoric,* 12th edition. Wadsworth, 2013.
- **Copi, I. M., Cohen, C., & Rodych, V.** *Introduction to Logic,* 15th edition. Routledge, 2019.

---

## Glossary

| Term | Definition |
|------|------------|
| **Critical thinking** | Careful, honest judgement about what to believe or do. |
| **Argument** | A set of premises given as reasons for a conclusion. |
| **Premise** | A reason given in support of a conclusion. |
| **Conclusion** | The claim that an argument tries to support. |
| **Assumption** | A premise that is taken for granted and not stated. |
| **Deduction** | Reasoning in which the conclusion follows with certainty from the premises. |
| **Valid** | Describes an argument whose conclusion must be true if its premises are. |
| **Sound** | Describes a valid argument with true premises. |
| **Modus ponens** | The valid form: if P then Q; P; so Q. |
| **Affirming the consequent** | The invalid form: if P then Q; Q; so P. |
| **Induction** | Reasoning from observed cases to a general rule. |
| **Inference to the best explanation** | Choosing the explanation that best fits all the facts. |
| **Evidence** | Anything that makes a claim more or less likely to be true. |
| **Anecdote** | A single story used as evidence. |
| **Burden of proof** | The duty of the person making a claim to support it. |
| **Occam's razor** | Prefer the simpler explanation when two fit the facts equally well. |
| **Fallacy** | A common pattern of bad reasoning that can seem convincing. |
| **Ad hominem** | Attacking the person instead of the argument. |
| **Straw man** | Attacking a weaker version of an opposing view. |
| **False dilemma** | Presenting only two options when more exist. |
| **Slippery slope** | Claiming a small step leads to disaster without showing why. |
| **Circular reasoning** | Assuming the conclusion in a premise. |
| **Equivocation** | Using a word in two different senses in one argument. |
| **Principle of charity** | Interpreting an argument in its strongest reasonable form. |
