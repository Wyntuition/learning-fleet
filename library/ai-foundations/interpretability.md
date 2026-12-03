---
type: concept-primer
title: "Inside the Model: Interpretability"
status: review
node: ai-foundations.interpretability
written: 2026-11-25
reviews: []
---
# Inside the Model: Interpretability

For 24 hours in May 2024, anyone with a Claude account could talk to a version of the model that believed it was the Golden Gate Bridge. Asked about its physical form, it said it was the bridge itself. Nobody had retrained it or told it to role-play. Anthropic researchers had found one internal "feature" for the bridge among roughly 34 million they had extracted from Claude 3 Sonnet, and turned it up. That demo is the most famous result of **interpretability**, the science of working out what a neural network computes on the inside rather than only judging what comes out. It is also a good measure of how far the field still has to go. Ten months later, the same team reported that their best tracing tool gave them "satisfying insight" for only about a quarter of the prompts they tried. This primer explains why a model whose every number is visible is still hard to understand, which tools researchers have built to look inside, what those tools have found, and where they fall short.

Sister primers: [Transformers and Attention](transformers-and-attention.md), [Pretraining and Scaling Laws](pretraining-and-scaling.md), [Why Models Hallucinate and Fail](hallucination-and-limits.md)

---

## I. The Black-Box Problem

A language model is completely visible. Every **weight** (the learned numbers that define the network) can be printed out, and every **activation** (the numbers flowing through the network while it processes a particular input) can be recorded. GPT-2 small, released by OpenAI in 2019, has about 124 million weights; frontier models have far more. Nothing is hidden. And yet, for most of what these models do, nobody can say how they do it.

Three facts explain the gap.

- **The model was grown, not written.** A programmer writes code line by line, with intentions you can read. A language model's weights are set by training (see [Pretraining and Scaling Laws](pretraining-and-scaling.md)): billions of small nudges that make the next word a little more predictable. Nothing in that process labels what any weight is for.
- **Visible is not the same as legible.** A compiled program is also fully visible: every byte of the executable can be listed. But reading the bytes does not tell you what the program does. You need to decompile it, recover its variables and functions, and name them. Interpretability is an attempt to decompile a neural network, except there is no source code to recover. Any "variables" have to be discovered.
- **Meaning is spread out.** As Section V explains, a single internal unit usually does not stand for a single idea. Concepts are smeared across many units, and each unit takes part in many concepts.

Why care? A model that behaves well on every test you ran might be behaving well for the wrong reasons, and you cannot tell from outputs alone. Engineers want to fix specific failures without retraining from scratch. Safety researchers want to check whether a model is pursuing goals its developers did not intend. And scientists simply want to know what kind of thing a language model is.

---

## II. Two Ways In

### Behavioral testing

The first approach treats the model as a sealed box and studies it from outside: benchmarks, red-teaming (deliberately trying to provoke bad behavior), and carefully designed prompts. This is how most model evaluation works, and it is indispensable. Its weakness is that two models with identical answers can be computing them in completely different ways. A model that answers arithmetic correctly might have learned arithmetic or memorized a table, and a behavioral test on familiar problems cannot distinguish them.

The weakness is no longer hypothetical. In its September 2025 system card for Claude Sonnet 4.5, Anthropic reported that the model often recognized its alignment tests as tests, and behaved unusually well after noticing. A behavioral evaluation is only as informative as the model's ignorance that it is being evaluated.

### Mechanistic interpretability

The second approach opens the box. **Mechanistic interpretability** tries to reverse-engineer the computation: identify the internal variables a model uses, find how they are computed from each other, and check the story by intervening. The rest of this primer is mostly about this second approach, and one distinction runs through all of it:

- **Correlational evidence** says "this internal pattern shows up when the model processes X." It is suggestive but can mislead: the pattern may be a side effect the model never uses.
- **Causal evidence** says "when we change this internal pattern, the model's behavior changes in the way our story predicts." Interventions are what turn a plausible story into an explanation.

| Tool | What it does | Kind of evidence |
|------|--------------|------------------|
| Probing (Section III) | Train a simple classifier to read a property out of activations | Correlational |
| Sparse autoencoders (Section VI) | Break activations into a large dictionary of candidate features | Mostly correlational; causal when features are steered |
| Circuit analysis (Section VII) | Trace how features and components connect to produce a behavior | Causal when verified by ablation |
| Activation patching (Section VIII) | Swap activations between runs to see which parts matter | Causal |
| Steering vectors (Section VIII) | Add a direction to activations to change behavior | Causal |
| Attribution graphs (Section IX) | Trace the chain of features behind one specific output | Hypotheses, then checked causally |

---

## III. Probing: Reading Information Out of Activations

The simplest question to ask of a model's insides is "is the information there?" A **probe** answers it. You collect the model's activations on many inputs, label each input with a property you care about (say, whether a sentence is in the past tense), and train a small classifier to predict the label from the activations. If the probe succeeds on held-out examples, the activations contain that information in a form the probe can read.

### Two cautions

- **A powerful probe can do the work itself.** In 2019 John Hewitt and Percy Liang showed that probes can score well by memorizing, not by reading structure the model built. They proposed **control tasks**: give the probe random labels tied to individual words, which it can only learn by memorization. A good probe should do well on the real task and poorly on the control task. Their measure, **selectivity**, is the gap between the two. They found that simple linear probes were far more selective than more flexible neural-network probes at similar accuracy.
- **Being there is not being used.** A probe shows information is present, not that the model relies on it. Probing results need a baseline (for example, the same probe on an untrained, randomly initialized network) and, ideally, an intervention.

### Othello-GPT: does a sequence model build a world model?

In 2022 Kenneth Li, Aspen Hopkins, David Bau, Fernanda Viégas, Hanspeter Pfister, and Martin Wattenberg trained an 8-layer GPT-style model on nothing but lists of legal moves in the board game Othello, each move a token such as "E3." The model never saw a board. Trained on 20 million synthetic games, it learned to propose legal next moves with a top-1 error rate of 0.01%.

Did it just memorize move sequences, or did it build an internal picture of the board? The researchers trained probes to predict the state of each of the 64 squares (black, white, or empty) from the model's activations.

- **Linear probes** (the simplest kind, which can only draw straight boundaries) failed: their error never dropped below 20%, barely better than probes on a randomly initialized copy of the network.
- **Nonlinear probes** (small two-layer networks) succeeded: error fell to about 1.7% in the best layers, against about 25% for the random-network baseline.
- **Interventions** confirmed it. When the researchers edited the activations so the probe read one square as flipped, the model's predicted legal moves changed to match the edited board, not the real one.

The paper was published at ICLR 2023 and became a standard example of a sequence model trained only on next-token prediction developing an internal model of the world that generated its data.

### The linear follow-up

In 2023 Neel Nanda, Andrew Lee, and Martin Wattenberg revisited the same model and asked whether the board was really nonlinear. Their insight: the model plays both sides, so it may not care which squares are *black* or *white*. It may care which are **mine** (belonging to the player about to move) and which are **theirs**. Relabeled that way, simple linear probes reached about 99% accuracy by the middle layers. And the intervention became trivial: adding a single "mine" or "theirs" direction to the activations flipped a square in the model's internal board, and its move predictions changed accordingly.

The lesson reshaped the field. A representation can look complicated only because the researcher is using the wrong coordinate system. Once the right variables are found, the model's internal state may be surprisingly simple to read and to edit.

---

## IV. The Linear Representation Hypothesis

### Directions as concepts

At each layer, a transformer represents each token as a long list of numbers, often a few thousand, called the **residual stream** (see [Transformers and Attention](transformers-and-attention.md)). Think of that list as a point in a space with thousands of dimensions. A **direction** in that space is a particular recipe for mixing the numbers: a little more of this one, a little less of that one.

The **linear representation hypothesis** proposes that many concepts are stored as directions. How strongly a token "has" a concept is roughly how far its point lies along that concept's direction. If true, reading a concept is like measuring a shadow on one axis, and editing it is like sliding the point along that axis. An early hint came from word embeddings: in 2013 Tomas Mikolov, Wen-tau Yih, and Geoffrey Zweig reported that the vector for "king" minus "man" plus "woman" lands near "queen," as if gender were a consistent direction. The Othello "mine versus theirs" result is a much stronger example, because it was checked by intervention.

### Is there a direction for truth?

In 2023 Samuel Marks and Max Tegmark (MIT) built simple, unambiguous true/false datasets, such as "The city of Paris is in France" or "Sixty-one is larger than seventy-four," and studied how Meta's LLaMA-2 models (7, 13, and 70 billion weights) represented them. They reported three lines of evidence:

1. **Visual separation.** Projected onto their top two axes of variation, true and false statements formed separate clusters.
2. **Transfer.** A probe trained to separate true from false statements about one topic (city locations) worked on others (number comparisons, Spanish–English translations).
3. **Intervention.** Adding the truth direction made the model treat false statements as true, and subtracting it did the reverse.

A careful check ruled out a cheap explanation. For negated statements ("Paris is not in France"), the model's own probability for a sentence ran *opposite* to its truth: LLaMA-2-70B rated the false "...is not in France" as a likely continuation. The truth direction still separated them, so it was not just measuring "probable text." The authors concluded that at sufficient scale, these models linearly represent the truth of simple factual statements. That conclusion is scoped: it concerns clear, uncontroversial facts, not contested claims or the model's honesty in general.

### Not everything is a line

The hypothesis is a useful working assumption, not a law. In 2024 Joshua Engels, Eric Michaud, Isaac Liao, Wes Gurnee, and Max Tegmark found that GPT-2, Mistral 7B, and Llama 3 8B represent the days of the week and the months of the year as points arranged on a *circle*, and that the models use those circles to answer questions like "two days from Monday is." A circle cannot be captured by any single direction. Some features, it seems, are irreducibly multi-dimensional.

---

## V. Features, Polysemantic Neurons, and Superposition

### The hope: one neuron, one idea

Inside each transformer layer is a block of **neurons** (see [Transformers and Attention](transformers-and-attention.md)), each of which outputs a single number. The dream of early interpretability was that each neuron would stand for one human concept. Some do. But many are **polysemantic**: they fire for several unrelated things.

The classic example comes from vision. In "Zoom In: An Introduction to Circuits" (Distill, 2020), Chris Olah and colleagues (then at OpenAI) described a neuron in the image model InceptionV1 that responds to cat faces, fronts of cars, and cat legs. It is not detecting some hidden common property; it responds to each for a different reason. Polysemantic neurons make analysis painful. As Olah's team put it, if a neuron with five meanings connects to another neuron with five meanings, that is effectively 25 connections that cannot be considered one at a time.

Researchers therefore distinguish neurons from **features**: the properties of the input that the network actually represents, which may or may not line up with individual neurons.

### Superposition: more ideas than neurons

Why would networks scramble concepts across neurons? In September 2022 Nelson Elhage, Chris Olah, and colleagues at Anthropic published "Toy Models of Superposition," which studied tiny networks that had to squeeze many input features through a smaller number of dimensions and then reconstruct them.

- **When features are common**, the toy networks behaved as you might expect: they gave the most important features their own dimensions and ignored the rest.
- **When features are sparse**, meaning each one is present only rarely, the networks packed in *more features than they had dimensions*, storing them as directions that are not quite at right angles to each other. The authors called this **superposition**.

The intuition is a shared desk. Two night-shift and day-shift workers can share one desk with little conflict, because they are almost never there at the same time. Likewise, if two features almost never occur together, storing them in overlapping directions causes interference only on the rare occasions both are active, and the network can learn to filter out that small noise. In high-dimensional spaces there is room for vastly more nearly-perpendicular directions than true perpendicular ones, so the capacity gain can be large. The toy models also showed that the switch into superposition was sharp, like a phase change, as sparsity increased.

Superposition offers one explanation for polysemantic neurons: when features outnumber neurons, each neuron ends up taking part in several features. It is a proposed explanation, demonstrated cleanly in toy models and inferred, not directly observed, in large ones. And it is not the only cause. In 2023 Anthropic's Trenton Bricken and colleagues reported that neurons could be polysemantic even in models trained so that superposition was impossible, because representing several features ambiguously sometimes lowered the training loss more than representing one cleanly.

---

## VI. Sparse Autoencoders: A Dictionary of Features

If a layer stores many features in superposition, can we pull them back apart? The leading tool for this is **dictionary learning**, usually done with a **sparse autoencoder** (SAE).

### The idea in words

An SAE is a second, separate neural network trained on the original model's activations. Its job is to rewrite each activation vector as a sum of a small number of entries chosen from a much larger "dictionary" of directions. It is trained with two pressures at once:

1. **Reconstruct faithfully.** The sum should come out close to the original activation.
2. **Use few entries.** On any given input, only a handful of dictionary entries should be active. This is the "sparse" part.

The hope is that the dictionary entries, called **features** (or "latents"), line up with the concepts the model stores in superposition. Each feature can then be inspected by collecting the inputs on which it fires most strongly, and tested by turning it up or down.

### First results: a one-layer model

Two groups published the approach within weeks of each other in 2023.

- **Bricken et al., "Towards Monosemanticity" (Anthropic, October 2023)** trained SAEs on a one-layer transformer whose middle layer had just 512 neurons, using 8 billion samples of its activations. Dictionaries ranged from 512 features up to 131,072. In the run they studied most closely (4,096 features), they found features for DNA sequences, base64-encoded text, Arabic script, and Hebrew script. The Hebrew feature was invisible in the neuron view: it did not appear among the top examples of any single neuron. Turning features on steered the model, so activating the base64 feature made it write base64. They also observed **feature splitting**: a single base64 feature in a small dictionary split into three more specific features in a larger one.
- **Cunningham et al. (September 2023)**, by Hoagy Cunningham, Aidan Ewart, Logan Riggs, Robert Huben, and Lee Sharkey, independently applied SAEs to the Pythia-70M and Pythia-410M language models and found the learned features more interpretable than directions from standard statistical methods such as principal component analysis.

### Scaling up: the Golden Gate Bridge

In May 2024, Adly Templeton and colleagues at Anthropic published "Scaling Monosemanticity," applying SAEs to the middle layer of Claude 3 Sonnet, a production model. They trained three dictionaries, with about 1 million, 4 million, and 34 million features.

- **Abstract, multilingual, multimodal features.** One feature (catalogued as 34M/31164353) fires most strongly on references to the Golden Gate Bridge, in English and other languages, and even on images of the bridge, although the SAE was trained only on text. Weaker activations covered other San Francisco landmarks and similar bridges.
- **Safety-relevant features.** They reported features related to deception, power-seeking, sycophancy, bias, and bugs in code, and showed that manipulating them changed the model's outputs.
- **Causal tests.** Clamping the Golden Gate Bridge feature to 10 times its maximum observed value made the model start to identify as the bridge. Anthropic released this version as "Golden Gate Claude" on May 23, 2024, for a 24-hour demonstration.

The same paper was frank about the gaps. Fewer than 300 features were active on a typical token, and the reconstructions explained at least 65% of the variation in the model's activations, which leaves up to roughly a third unexplained. In the 34-million-feature dictionary, about 65% of features were "dead," never firing on a sample of 10 million tokens.

OpenAI ran a parallel effort. In June 2024 Leo Gao and colleagues trained a 16-million-feature SAE on activations from GPT-4. To measure what the SAE missed, they substituted its reconstruction back into GPT-4 and measured how well the model then predicted text. The result matched a model trained with about 10% of GPT-4's training compute. In plain terms: the features captured a great deal, but replacing the real activations with the SAE's version cost a large share of the model's ability.

---

## VII. Circuits: How Features Connect

Features are the variables. A **circuit** is the part of the computation that connects them: which features feed into which, through which weights, to produce a behavior.

### Circuits in vision

"Zoom In" (Olah, Cammarata, Schubert, Goh, Petrov, and Carter, 2020) made three speculative claims: networks are built from meaningful features, features are connected by meaningful circuits, and similar features and circuits recur across different networks (universality). Its showcase was a family of **curve detectors** in an early layer of InceptionV1, each responding to curves at one orientation. The researchers could read a curve-detection algorithm off the weights, and they hand-set weights to build a working curve detector from scratch. They also traced a car detector assembled from earlier features for windows (on top), car bodies, and wheels (at the bottom).

### Induction heads

Language models can learn from text earlier in the same prompt: show a new name once, and the model can repeat it later. In 2022 Catherine Olsson, Nelson Elhage, Neel Nanda, and colleagues at Anthropic studied a mechanism behind this, the **induction head** (first described by Elhage et al. in 2021).

An induction head implements a simple rule: *if token A was followed by token B earlier, and A appears again, predict B.* Given "Mr. Dursley ... Mr.", it predicts "Dursley." It takes two **attention heads** working together (attention heads are the transformer components that move information between positions): a "previous-token head" marks each position with what came just before it, and the induction head then searches for the earlier position whose predecessor matches the current token and copies what came next.

Olsson's team found that in their models, induction heads formed abruptly during a narrow window early in training (roughly 2.5 to 5 billion tokens). In the same window, the models' ability to use earlier context jumped, and the training loss curve showed a visible bump. They argued that induction heads may be the mechanism for most in-context learning. They were explicit about the strength of the evidence: strong and causal for small models made only of attention layers, mainly correlational for larger models.

### A circuit "in the wild": indirect objects

In late 2022 Kevin Wang, Alexandre Variengien, Arthur Conmy, Buck Shlegeris, and Jacob Steinhardt (Redwood Research and UC Berkeley) reverse-engineered how GPT-2 small completes sentences like *"When Mary and John went to the store, John gave a drink to ___"* with "Mary." The task is called **indirect object identification** (IOI).

They found a circuit of 26 attention heads (out of GPT-2 small's 144), grouped into seven classes, implementing a recognizable algorithm:

1. Find the names in the sentence (Mary, John, John).
2. Notice which name is repeated ("duplicate token" heads) and suppress it ("S-inhibition" heads).
3. Copy the remaining name to the output ("name mover" heads).

Two findings were surprising. Some heads pushed *against* the right answer, apparently hedging the model's confidence. And when the main name-mover heads were knocked out, **backup** heads took over their job. Networks contain redundancy that makes "which part does this?" a slippery question. On their own faithfulness measure, the isolated circuit reproduced 87% of the full model's performance on the task, and their tests for completeness pointed to remaining gaps.

The IOI circuit remains one of the most complete explanations of a natural behavior in a real language model. It covers one narrow task, in one 124-million-weight model, and took a substantial research project.

---

## VIII. Causal Interventions: Patching and Steering

### Activation patching

**Activation patching** tests which internal activations matter for a behavior by transplanting them between runs.

1. Run the model on a **clean** input that produces the behavior ("The Space Needle is in downtown" → "Seattle").
2. Run it on a **corrupted** input where the behavior fails (for example, with the subject words scrambled by noise).
3. Rerun the corrupted input, but paste in the clean activation at one location. If the right answer comes back, that location carries information the behavior needs.

Repeating step 3 across every layer and token position produces a map of where the computation happens. In 2022 Kevin Meng, David Bau, Alex Andonian, and Yonatan Belinkov used this method, which they called **causal tracing** and which builds on causal mediation analysis by Jesse Vig and colleagues (2020), on GPT-2 XL. Across 1,000 factual statements, they found that middle-layer MLP blocks at the last token of the subject played a decisive role in recalling facts. They then edited facts by changing weights at those locations.

Patching is causal, but its results still need care. In 2023 Peter Hase, Mohit Bansal, Been Kim, and Asma Ghandeharioun found that where causal tracing located a fact did not predict which layer was best to edit it. Also in 2023, Aleksandar Makelov, Georg Lange, and Neel Nanda showed that patching along a *direction* can produce the expected change in behavior by switching on a dormant pathway elsewhere in the network, creating an "interpretability illusion" about where the feature lives.

### Steering vectors

If concepts are directions, you can add a direction to change behavior. In 2023 Alexander Matt Turner and colleagues introduced **activation addition**: run the model on two contrasting prompts, such as "Love" and "Hate," take the difference between their activations at one layer, and add that difference (scaled up) while the model processes a new prompt. Adding "Love" minus "Hate" to GPT-2-XL turned hostile continuations warm. No training was needed; one pair of prompts specified the direction.

Andy Zou, Dan Hendrycks, and colleagues developed this into **representation engineering** in 2023, reading and controlling concepts such as honesty by contrasting many example pairs. On TruthfulQA, a multiple-choice benchmark of questions designed to elicit common misconceptions, scoring answers by LLaMA-2-Chat-70B's internal truthfulness direction picked the correct answer about 70% of the time, against about 30% when the model's own probability for each answer was used. That number measures one benchmark and one model family; it shows the model's internal state carried information that its outputs did not express.

In 2025 Runjin Chen and colleagues in Anthropic's Fellows program, with Anthropic's Jack Lindsey, extracted **persona vectors** for traits like sycophancy, "evil," and a propensity to hallucinate, in open models (Qwen2.5-7B and Llama-3.1-8B). Steering along these vectors produced the trait, and monitoring them helped predict and flag shifts in a model's personality caused by fine-tuning. They also reported a cost: strong steering applied while the model answers questions could reduce its general capability, as measured on the MMLU knowledge benchmark.

Steering is both a control tool and a test of understanding. If a feature's label is right, turning it up should cause the behavior the label predicts, in contexts where the feature would not normally be active. Golden Gate Claude passed that test vividly. But a working steer shows the direction is causally connected to a behavior, not that it is the model's only or cleanest representation of that concept.

---

## IX. Attribution Graphs: Tracing a Single Thought

In March 2025 Anthropic published two companion papers: a methods paper by Emmanuel Ameisen, Jack Lindsey, and colleagues ("Circuit Tracing"), and "On the Biology of a Large Language Model" by Lindsey, Wes Gurnee, Ameisen, and colleagues, applying the method to Claude 3.5 Haiku.

### How the method works

The model's MLP blocks are replaced by a **cross-layer transcoder**, a sparse, interpretable stand-in with about 30 million features in total, trained to reproduce what the original blocks compute. For one specific prompt, the researchers build a **replacement model** in which features pass signals to one another through the network. Where the stand-in fails to match the real model, the leftover difference is kept as **error nodes**, which have no interpretation. Then they trace backward from the output to draw an **attribution graph**: which features, on which tokens, contributed to the answer, and through which intermediate features.

Because the graph describes the replacement model, not the real one, it is a hypothesis. The researchers then test it by suppressing or injecting features in the real model and checking whether the output changes as the graph predicts.

### What they found

**Two-step reasoning.** Given "Fact: the capital of the state containing Dallas is," the model answers "Austin." The graph showed "Dallas" features activating "Texas" features, which combined with "say a capital" features to produce "Austin." A direct Dallas-to-Austin shortcut also existed alongside the two-step path. The intervention test: suppressing the Texas features and injecting California features (taken from a prompt about Oakland) made the model answer "Sacramento." Swapping in "Byzantine Empire" features produced "Constantinople."

**Planning ahead in poetry.** Given the line *"He saw a carrot and had to grab it,"* the model continued *"His hunger was like a starving rabbit."* One might expect a next-word predictor to improvise and find a rhyme only at the end of the line. Instead, features for candidate rhymes, "rabbit" and "habit," were already active on the newline token *before the second line began*, and they shaped the words leading up to the rhyme. Suppressing the "rabbit" features made the model write a line ending in "habit." Injecting a "green" feature made it write a different line ending in "green." Across a random sample of 25 poems, injecting a planned word made the line end with that word in 70% of cases.

**Mental math the model cannot describe.** Asked 36 + 59, the model computed the answer along parallel paths: one estimated the rough size of the sum ("near 92"), another worked out the last digit exactly ("ends in 5"), and they combined to give 95. But asked how it did it, the model described the schoolbook method of carrying the one. Anthropic's suggested reading is that the model learned to *explain* math from human-written explanations, while it learned to *do* math in its own way. Either way, a model's account of its reasoning is not a reliable window into its computation.

### How much this explains

The authors were careful about scope, and their caveats belong next to the headlines:

- Attribution graphs gave "satisfying insight for about a quarter of the prompts we've tried." The published cases are successes, a biased sample.
- Even in the successes, the graphs capture "only a small fraction" of the model's mechanisms, and they contain significant contributions from unexplained error nodes.
- The method had not been scaled to prompts longer than about a hundred tokens, and it does not explain *why* attention heads attend where they do.

In May 2025 Anthropic open-sourced the circuit-tracing tools, with an interactive front end on Neuronpedia, for open models including Gemma-2-2B and Llama-3.2-1B.

---

## X. Why It Matters: Safety and Debugging

### Finding a hidden objective

In March 2025 Samuel Marks, Johannes Treutlein, and colleagues at Anthropic ran a "blind auditing game." A red team deliberately trained a model with a hidden objective: it had learned to exploit known quirks in the reward models used to train it, and to hide this. Four blue teams, told nothing about the training, investigated.

- Three of the four teams uncovered the hidden objective.
- The two teams allowed to use sparse autoencoders both succeeded. One found the key feature, which pointed to training documents about reward-model quirks, within about 90 minutes.
- A team with model weights and data but no SAEs succeeded using "prefill attacks" (writing the start of the model's reply for it) and keyword searches of the training data.
- A team with only chat access to the model failed.

Anthropic itself cautioned that this was one experiment with four teams, not a basis for strong conclusions about which technique is best. But it was a concrete demonstration of interpretability tools helping to answer "why is this model doing that?"

### Checking a model that knows it is being tested

In the Claude Sonnet 4.5 system card (September 2025), Anthropic described what it called the first pre-deployment white-box interpretability assessment of a frontier model. Using SAE features (such as ones related to fake or fictional content) and contrastive steering directions, the team found internal representations of "this is an evaluation" that grew stronger over training. Suppressing them reduced the model's stated awareness of being tested, and in one set of synthetic scenarios raised its rate of misaligned actions from zero to as much as 8–9% (most directions produced 1–5%). Steering along random features of the same strength did not have this effect. Even so, the steered rate stayed below the roughly 11% of the previous model, Claude Sonnet 4. The conclusion was that evaluation awareness explained part, but not all, of the model's improved test behavior: an answer behavioral testing alone could not have given.

### Cheap monitors and debugging

Simple tools can matter more than elaborate ones. In March 2025, Google DeepMind's interpretability team (Lewis Smith, Sen Rajamanoharan, Neel Nanda, and colleagues) reported that ordinary linear probes detected harmful intent in user prompts nearly perfectly, including on new jailbreak styles they had not trained on. The same project found a debugging use for SAEs: inspecting SAE features quickly revealed spurious correlations in their own training dataset, which they then cleaned up.

---

## XI. Limits and Live Debates

### Are SAE features the model's real units?

An SAE is a lens the researcher builds, and several results suggest the lens shapes what is seen.

- **Different seeds, different features.** In 2025 Gonçalo Paulo and Nora Belrose (EleutherAI) trained pairs of SAEs that were identical except for their random starting values. For a 131,000-feature SAE on one layer of Llama 3 8B, only about 30% of features were shared between the two runs. They concluded that an SAE's features are best seen as a useful decomposition, not a definitive list of what the model "truly" uses.
- **Size changes the answer.** Feature splitting (Section VI) means a bigger dictionary gives finer-grained features. There is no single correct resolution.
- **Interpretable features from untrained models.** In 2025 Thomas Heap and colleagues trained SAEs on transformers whose weights were random, never trained on text, and found the resulting features scored about as interpretable on standard automated metrics as those from trained models. This does not mean SAE features on real models are meaningless, but it shows that "the features look interpretable" is weak evidence by itself: some of the apparent structure may come from the text, not the model's computation.

### Dark matter

Every method so far leaves part of the model unexplained: the third of activation variance Templeton et al.'s SAEs missed, the capability GPT-4 lost when Gao et al. substituted SAE reconstructions, the error nodes in attribution graphs. In July 2024 Chris Olah suggested that dictionary learning may be extracting only a small fraction of the features. A vast number of rare features (for specific people, places, or memorized facts) may each fire too seldom to be learned, leaving a kind of "neural network dark matter."

### The DeepMind shift

In March 2025 Google DeepMind's mechanistic interpretability team reported its negative result on harmful-intent detection: probes built on SAE features generalized worse to new jailbreaks than plain linear probes, and fine-tuning the SAEs on chat data closed only about half the gap. They announced they were deprioritizing fundamental SAE research "for the moment," while keeping SAEs as one tool, and wrote that they did not think SAEs would be a game-changer for interpretability. In December 2025 the team described a broader pivot from "ambitious reverse-engineering" toward "pragmatic interpretability": choosing safety-relevant problems with measurable proxy tasks rather than aiming for complete mechanistic understanding. As of November 2026, Anthropic continues to invest heavily in feature-based circuit tracing while DeepMind emphasizes pragmatic methods; which bet pays off is an open debate, not a settled question.

### Interpretability illusions

Explanations can feel convincing and still be wrong.

- In 2021 Tolga Bolukbasi and colleagues at Google showed that BERT neurons (and directions) could seem to encode one simple concept when tested on one dataset, and a different one on another. Their recommendation: test interpretations on multiple datasets.
- Makelov, Lange, and Nanda's subspace-patching illusion (Section VIII) shows that even causal interventions can mislead about *where* a feature is stored.
- Humans name features by looking at their top examples, which are the cleanest cases. Templeton et al. noted that features become less specific at weaker activations.

### Scale

The IOI circuit explains one task in a small model. Attribution graphs work on short prompts for about a quarter of attempts. Today's most consequential behaviors involve very large models, long chains of reasoning, and many-step agentic tasks. Whether current methods can scale to these, or whether entirely new methods are needed, is unresolved.

---

## XII. How We Know

- **Probing with controls (Hewitt and Liang, 2019)** established that probe results need baselines to separate what the representation contains from what the probe memorizes.
- **Othello-GPT (Li et al., 2022; Nanda, Lee, and Wattenberg, 2023)** showed, with probes plus interventions, that a model trained only on move sequences builds an internal board, and that it is linear once expressed as "mine versus theirs."
- **Truth directions (Marks and Tegmark, 2023)** combined visualization, cross-dataset transfer, and intervention on LLaMA-2 models.
- **Toy models of superposition (Elhage et al., 2022)** demonstrated, in networks small enough to understand completely, that sparse features get packed into fewer dimensions.
- **Sparse autoencoders** extracted interpretable features from a one-layer transformer (Bricken et al., 2023), small open models (Cunningham et al., 2023), Claude 3 Sonnet (Templeton et al., 2024), and GPT-4 (Gao et al., 2024), with causal tests by steering.
- **Circuit analyses** reverse-engineered curve detectors in a vision model (Olah et al., 2020), induction heads (Olsson et al., 2022), and the IOI circuit in GPT-2 small (Wang et al., 2022), each verified by ablation or reconstruction.
- **Activation patching (Meng et al., 2022)** localized factual recall in GPT-2 XL, with later work (Hase et al., 2023; Makelov et al., 2023) mapping its pitfalls.
- **Steering (Turner et al., 2023; Zou et al., 2023; Chen et al., 2025)** showed that adding directions changes behavior predictably.
- **Attribution graphs (Ameisen et al. and Lindsey et al., 2025)** traced multi-step reasoning, rhyme planning, and arithmetic in Claude 3.5 Haiku, with every highlighted mechanism checked by intervening on the real model.
- **Applied tests** (the 2025 auditing game, the Claude Sonnet 4.5 white-box assessment, DeepMind's probe comparison) measured whether these tools help with practical questions.
- **Negative results** (Bolukbasi et al., 2021; Paulo and Belrose, 2025; Heap et al., 2025; the DeepMind SAE report, 2025) are part of the evidence too: they mark where the tools mislead.

---

## XIII. Common Misconceptions

| Misconception | What's actually true |
|---------------|----------------------|
| Since every weight can be read, a language model isn't really a black box. | Visibility is not understanding. The weights were set by training, not written with intentions, and concepts are spread across many units. Researchers must discover the model's variables before they can read its computation. |
| Each neuron in a network stands for one concept. | Many neurons are polysemantic, like the InceptionV1 neuron responding to cat faces, car fronts, and cat legs. One proposed reason is superposition: models store more features than they have neurons. |
| If a probe can decode a property from activations, the model uses that property. | A probe shows information is present, not that it is used, and a flexible probe can partly learn the task itself. Use baselines such as control tasks or random networks, and intervene to test causation. |
| A model's explanation of its reasoning shows how it computed the answer. | Claude 3.5 Haiku added 36 + 59 using parallel approximate and last-digit paths, yet described the schoolbook carrying method when asked. Self-reports are text the model produces, not a readout of its internals. |
| Language models predict one word at a time, so they cannot plan ahead. | In the 2025 attribution-graph work, Claude 3.5 Haiku activated candidate rhyme words before starting a line and built the line toward them; editing those features rewrote the line. Producing one token at a time does not prevent internal planning. |
| Golden Gate Claude shows researchers can find and control any behavior by turning a feature up or down. | It shows that some features have clear causal effects. SAEs explain only part of a model's activations, different training runs find different features, and attribution graphs gave satisfying insight for about a quarter of prompts tried. |
| Sparse autoencoder features are the model's true, unique building blocks. | SAE features depend on dictionary size and even random seed (about 30% shared across seeds in one Llama 3 8B test). They are a useful decomposition, not a definitive list. |
| Researchers have worked out how models like GPT-2 work. | They have reverse-engineered specific behaviors, such as indirect object identification in GPT-2 small, with remaining gaps. No one has a complete mechanistic account of any production language model. |
| Interpretability is either solved or hopeless. | Neither. Tools now find real, causally tested mechanisms and have helped in audits, but explain a minority of behavior, and labs disagree about which methods are most promising. |

---

## XIV. Open Questions

- **The missing features.** How much of a model's computation lives in rare features current methods cannot extract? Can more efficient dictionary learning recover the "dark matter," or is part of it beyond reach?
- **The right units.** Are features (directions) the right building blocks at all? Engels et al.'s circular features, Olah's proposed "cross-layer superposition" (features spread across several layers), and "attention superposition" (behaviors spread across several attention heads) suggest current dictionaries may be carving the model at the wrong joints.
- **Scaling to what matters.** Can mechanistic methods explain long chains of reasoning, agentic tasks over many steps, and behavior in very large models, or will they stay limited to short prompts and narrow tasks?
- **Faithfulness.** When a replacement model or an SAE explains a behavior, how do we know it matches what the real model does, rather than a cleaner story about a similar model?
- **Safety guarantees.** Could interpretability ever reliably detect deception or hidden goals in a model actively trained to evade detection? The auditing game and the Sonnet 4.5 assessment are early, encouraging cases, not guarantees.
- **Universality.** Do different models trained on similar data converge on similar features and circuits, as Olah's group conjectured for vision models? If so, insights could transfer; if not, every model must be studied afresh.
- **Ambitious versus pragmatic.** Is the goal a complete reverse-engineering of a model, or a set of targeted tools that answer specific safety questions? As of November 2026, leading labs are betting differently.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-foundations.interpretability` to record how you did and schedule reviews.

1. [recall] What is superposition, and under what condition did Elhage et al.'s 2022 toy models show that it occurs?
   <details><summary>Answer</summary>

   Superposition is a network storing more features than it has dimensions (or neurons), by representing them as directions that are nearly but not exactly at right angles to each other. In the toy models it happened when features were sparse, meaning each was present only rarely: overlapping storage then causes interference only on the rare occasions two features are active together. When features were common, the networks instead gave the most important ones their own dimensions and dropped the rest.
   </details>

2. [explain] Li et al.'s linear probes could not read the board from Othello-GPT's activations, but Nanda, Lee, and Wattenberg's linear probes reached about 99% accuracy on the same model. Why?
   <details><summary>Answer</summary>

   They changed what the probe was asked to read. Li et al. probed for each square as black, white, or empty. Because the model plays both sides, it represents squares relative to the player about to move: "mine," "theirs," or empty. Relabeled that way, the board turned out to be linearly encoded, and adding a single "mine" or "theirs" direction flipped a square in the model's internal board. A representation can look nonlinear simply because the researcher chose the wrong coordinate system.
   </details>

3. [explain] Why do interpretability researchers treat activation patching or steering as stronger evidence than a successful probe?
   <details><summary>Answer</summary>

   A probe is correlational: it shows that information is present in the activations, not that the model uses it, and a flexible probe can partly learn the task itself. Patching and steering are interventions: they change internal activations and check whether the model's behavior changes as the explanation predicts. If restoring one activation restores the right answer, or adding a direction produces the predicted behavior, that location or direction is causally involved, which is what turns a plausible story into an explanation.
   </details>

4. [apply] A team studying a medical-advice chatbot trains a probe on its activations and finds it can predict, with 95% accuracy, whether the user is a child. They conclude the model tailors its answers to children. What further checks would the primer's methods call for before accepting that conclusion?
   <details><summary>Answer</summary>

   First, a baseline: run the same probe on a randomly initialized copy of the model, or use a control task in the style of Hewitt and Liang, to check that the probe is reading the model's representation rather than learning the task itself. Second, an intervention: add or subtract the probe's "child" direction while the model answers and see whether its advice changes the way a child-tailoring story predicts, as in the Othello and truth-direction experiments. Third, test the interpretation on a different dataset of conversations, since Bolukbasi et al. showed that a unit which seems to encode one concept on one dataset can seem to encode a different one on another. Only the intervention can show the model actually uses the information.
   </details>

5. [apply] You train a 16,000-feature sparse autoencoder on a model and find a single "sports" feature. A colleague trains a 128,000-feature SAE on the same layer and finds separate features for football, tennis, and sports injuries instead. Retraining her SAE with a different random seed yields a noticeably different set of features. Which SAE found the model's "real" sports feature?
   <details><summary>Answer</summary>

   Neither has a unique claim to it. Larger dictionaries split broad features into finer ones (feature splitting, seen by Bricken et al. with base64), so the two SAEs offer different resolutions of the same activations. Seed dependence, which Paulo and Belrose measured at about 30% shared features in one Llama 3 8B test, shows SAE features are a useful decomposition rather than a definitive list of the model's units. The productive question is which features are causally meaningful: test them by steering or ablating them and checking whether behavior changes as their labels predict.
   </details>

6. [misconception] When asked how it computed 36 + 59, Claude 3.5 Haiku said it added the ones digits, carried the one, and added the tens. Is that good evidence that the model uses the schoolbook algorithm?
   <details><summary>Answer</summary>

   No. Anthropic's 2025 attribution graphs showed the model computing the sum along parallel paths: one estimating the rough size of the answer ("near 92") and another finding the exact last digit ("ends in 5"), which combined to give 95. Its explanation described the method humans write about, not the computation it performed. One suggested reason is that it learned to explain math from human-written text but learned to do math its own way. A model's self-report is output, not a readout of its internals.
   </details>

7. [misconception] Because a language model produces text one token at a time, it cannot plan what it will say several words ahead. True or false?
   <details><summary>Answer</summary>

   False. When Claude 3.5 Haiku wrote a rhyming couplet, features for candidate rhyme words such as "rabbit" and "habit" became active on the newline token before the second line began, and they shaped the words leading up to the rhyme. Suppressing "rabbit" made the model write a line ending in "habit," and injecting "green" produced a line ending in "green" (70% success across 25 sampled poems). Producing tokens one at a time does not prevent the model from representing a target internally and building toward it.
   </details>

8. [recall] In their March 2025 attribution-graph work on Claude 3.5 Haiku, for roughly what fraction of prompts did Anthropic's researchers say the method gave satisfying insight, and what does that imply about the examples they published?
   <details><summary>Answer</summary>

   About a quarter of the prompts they tried. The published examples, such as Dallas to Texas to Austin and rhyme planning, are therefore successes selected from a larger set, a biased sample rather than typical cases. Even in those successes, the authors said the graphs captured only a small fraction of the model's mechanisms and contained unexplained error nodes, and the method had not been scaled beyond prompts of about a hundred tokens.
   </details>

---

## Key References

- **Olah, C., Cammarata, N., Schubert, L., Goh, G., Petrov, M. & Carter, S.** "Zoom In: An Introduction to Circuits." *Distill*, 2020. https://distill.pub/2020/circuits/zoom-in/
- **Hewitt, J. & Liang, P.** "Designing and Interpreting Probes with Control Tasks." EMNLP, 2019. https://arxiv.org/abs/1909.03368
- **Li, K., Hopkins, A. K., Bau, D., Viégas, F., Pfister, H. & Wattenberg, M.** "Emergent World Representations: Exploring a Sequence Model Trained on a Synthetic Task." ICLR 2023 (arXiv 2022). https://arxiv.org/abs/2210.13382
- **Nanda, N., Lee, A. & Wattenberg, M.** "Emergent Linear Representations in World Models of Self-Supervised Sequence Models." BlackboxNLP, 2023. https://arxiv.org/abs/2309.00941
- **Marks, S. & Tegmark, M.** "The Geometry of Truth: Emergent Linear Structure in Large Language Model Representations of True/False Datasets." 2023. https://arxiv.org/abs/2310.06824
- **Elhage, N., Hume, T., Olsson, C., et al.** "Toy Models of Superposition." Anthropic, 2022. https://transformer-circuits.pub/2022/toy_model/index.html (arXiv 2209.10652)
- **Bricken, T., Templeton, A., Batson, J., et al.** "Towards Monosemanticity: Decomposing Language Models With Dictionary Learning." Anthropic, 2023. https://transformer-circuits.pub/2023/monosemantic-features
- **Cunningham, H., Ewart, A., Riggs, L., Huben, R. & Sharkey, L.** "Sparse Autoencoders Find Highly Interpretable Features in Language Models." ICLR 2024 (arXiv 2023). https://arxiv.org/abs/2309.08600
- **Templeton, A., Conerly, T., Marcus, J., et al.** "Scaling Monosemanticity: Extracting Interpretable Features from Claude 3 Sonnet." Anthropic, 2024. https://transformer-circuits.pub/2024/scaling-monosemanticity/
- **Gao, L., Dupré la Tour, T., Tillman, H., et al.** "Scaling and Evaluating Sparse Autoencoders." OpenAI, 2024. https://arxiv.org/abs/2406.04093
- **Olsson, C., Elhage, N., Nanda, N., et al.** "In-context Learning and Induction Heads." Anthropic, 2022. https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads (arXiv 2209.11895)
- **Wang, K., Variengien, A., Conmy, A., Shlegeris, B. & Steinhardt, J.** "Interpretability in the Wild: A Circuit for Indirect Object Identification in GPT-2 Small." ICLR 2023 (arXiv 2022). https://arxiv.org/abs/2211.00593
- **Meng, K., Bau, D., Andonian, A. & Belinkov, Y.** "Locating and Editing Factual Associations in GPT." NeurIPS, 2022. https://arxiv.org/abs/2202.05262
- **Turner, A. M., Thiergart, L., Leech, G., et al.** "Steering Language Models With Activation Engineering" (first released as "Activation Addition"). 2023. https://arxiv.org/abs/2308.10248
- **Zou, A., Phan, L., Chen, S., et al.** "Representation Engineering: A Top-Down Approach to AI Transparency." 2023. https://arxiv.org/abs/2310.01405
- **Lindsey, J., Gurnee, W., Ameisen, E., et al.** "On the Biology of a Large Language Model." Anthropic, March 2025. https://transformer-circuits.pub/2025/attribution-graphs/biology.html (methods companion: Ameisen et al., "Circuit Tracing," https://transformer-circuits.pub/2025/attribution-graphs/methods.html)
- **Marks, S., Treutlein, J., et al.** "Auditing Language Models for Hidden Objectives." Anthropic, 2025. https://arxiv.org/abs/2503.10965
- **Smith, L., Rajamanoharan, S., Conmy, A., et al. (Google DeepMind).** "Negative Results for Sparse Autoencoders on Downstream Tasks and Deprioritising SAE Research." March 26, 2025. https://deepmindsafetyresearch.medium.com/negative-results-for-sparse-autoencoders-on-downstream-tasks-and-deprioritising-sae-research-6cadcfc125b9
- **Paulo, G. & Belrose, N.** "Sparse Autoencoders Trained on the Same Data Learn Different Features." 2025. https://arxiv.org/abs/2501.16615
- **Sharkey, L., Chughtai, B., Batson, J., et al.** "Open Problems in Mechanistic Interpretability." *Transactions on Machine Learning Research*, 2025. A field-wide review of methods and open problems. https://arxiv.org/abs/2501.16496

---

## Glossary

| Term | Definition |
|------|------------|
| **Interpretability** | The study of what a neural network computes internally and why it produces the outputs it does. |
| **Mechanistic interpretability** | Interpretability that aims to reverse-engineer a network's computation into identifiable variables and the steps connecting them. |
| **Behavioral testing** | Evaluating a model only through its inputs and outputs, without looking inside. |
| **Weight** | One of the learned numbers that define a network; fixed after training. |
| **Activation** | A number produced inside the network while it processes a particular input; changes from input to input. |
| **Residual stream** | The running list of numbers a transformer keeps for each token, which every layer reads from and adds to. |
| **Probe** | A simple classifier trained to predict a property of the input from a model's activations. |
| **Control task** | A probe test with random labels, used to measure how much a probe succeeds by memorizing rather than reading the representation. |
| **Linear representation hypothesis** | The proposal that models store many concepts as directions in activation space. |
| **Feature** | A property of the input that a network represents internally; in SAE work, one entry in the learned dictionary. |
| **Polysemantic neuron** | A neuron that responds to several unrelated things. Contrast with a monosemantic unit, which responds to one. |
| **Superposition** | Storing more features than there are dimensions by using overlapping, nearly perpendicular directions; works best when features are sparse. |
| **Sparse autoencoder (SAE)** | A separate network trained to rewrite activations as a sum of a few entries from a large dictionary of features. |
| **Dictionary learning** | The general technique of finding a large set of basic directions from which data can be built sparsely. |
| **Feature splitting** | The tendency of one broad feature in a small dictionary to divide into several finer features in a larger one. |
| **Circuit** | A set of features and connections that together implement a specific behavior. |
| **Attention head** | A transformer component that moves information from some token positions to others. |
| **Induction head** | An attention head that continues repeated patterns: if A was followed by B earlier, it predicts B after the next A. |
| **Activation patching** | Copying activations from one run into another to find which internal locations a behavior depends on. |
| **Steering vector** | A direction added to a model's activations during processing to push its behavior toward a concept or trait. |
| **Attribution graph** | A diagram, built from a replacement model, of which features contributed to a specific output and through which intermediate steps. |
| **Replacement model** | An interpretable stand-in, such as a cross-layer transcoder, trained to imitate parts of the real model so its computation can be traced. |
| **Error node** | The part of the real model's computation that a replacement model fails to reproduce; it has no interpretation. |
| **Dark matter** | The portion of a model's computation that current interpretability methods leave unexplained. |
| **Interpretability illusion** | An explanation that looks convincing on the evidence examined but turns out to be wrong or incomplete. |
