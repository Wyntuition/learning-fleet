---
type: concept-primer
title: "Neural Networks and How They Learn"
status: review
node: ai-foundations.neural-networks-and-learning
written: 2026-11-25
reviews: []
---
# Neural Networks and How They Learn

In 2016 a team of five researchers (Chiyuan Zhang, Samy Bengio, Moritz Hardt, Benjamin Recht, and Oriol Vinyals) took the 50,000 training photos of a standard image benchmark, threw away the true labels ("cat," "truck," "frog"), and attached labels drawn at random. A standard image-recognition network learned to label every one of those training photos "correctly" anyway, memorizing 50,000 meaningless pairings. Trained on the real labels instead, the same network got roughly 86–89% of never-seen photos right. So the network had the capacity to memorize pure noise, yet, given real data, it learned something that carried over to new cases. That puzzle sits at the heart of this primer. A neural network is a very large adjustable function: millions or billions of numbers called **weights**, none set by hand, all tuned by a simple recipe of measuring how wrong the network is and nudging every weight slightly in the direction that makes it less wrong. This primer explains that recipe (the loss function, gradient descent, and backpropagation), why it works far better than anyone in 1960 had reason to expect, and the part of the story that is still not fully understood.

Sister primers: [Tokens and Embeddings: Text as Numbers](tokens-and-embeddings.md), [Transformers and Attention](transformers-and-attention.md), [What AI Is and Is Not](../technology/what-ai-is.md)

---

## I. A Network Is an Adjustable Function

### What one artificial neuron computes

An artificial neuron does three things, in order:

1. **Weighted sum.** It takes a list of input numbers and multiplies each by its own **weight**. A large positive weight means "this input matters a lot and pushes me up"; a negative weight means "this input pushes me down"; a weight near zero means "ignore this input."
2. **Add a bias.** It adds one more adjustable number, the **bias**, which shifts how easily the neuron activates regardless of the inputs.
3. **Activation.** It passes the result through a fixed **activation function** that bends the straight line. The most common one today, the **ReLU** (rectified linear unit), is simple: if the number is negative, output zero; otherwise, output the number unchanged.

A worked example. Suppose a neuron has two inputs, 0.8 and 0.6, with weights 2 and 3 and a bias of −2.5. The weighted sum is 0.8 × 2 + 0.6 × 3 = 3.4; adding the bias gives 0.9; ReLU leaves 0.9 alone, so the neuron outputs 0.9. If the inputs had been 0.2 and 0.1, the sum plus bias would be −1.8, and ReLU would output 0: the neuron stays silent.

The weights and biases together are the network's **parameters**. They are the only things that change during learning. Everything else (how neurons are wired, which activation function they use) is fixed by the designer before training starts.

### Layers

Neurons are arranged in **layers**. The input layer is just the raw data: for a 28 × 28-pixel grayscale image of a handwritten digit, that is 784 numbers, one per pixel's brightness. Each neuron in the next layer takes all 784 as inputs and produces one output; a layer of 100 such neurons turns 784 numbers into 100. A final layer of 10 neurons might produce one score for each digit, 0 through 9. Layers between input and output are called **hidden layers**, because nobody specifies what they should compute; they work it out during training.

Counting parameters makes the scale concrete. That small network has 784 × 100 weights into the hidden layer plus 100 biases, then 100 × 10 weights into the output plus 10 biases: 79,510 parameters. AlexNet, the image network that changed the field in 2012, had about 60 million. OpenAI's GPT-3 language model (2020) had 175 billion. Every one of them is set by the same learning procedure.

The right way to think of a network, then, is as a **function with knobs**. Feed in numbers, get out numbers. Turning the knobs changes which function it computes. Learning means finding knob settings that make the function do something useful.

### Why the bend matters

Without the activation function, a neuron computes just a weighted sum, and a weighted sum of weighted sums is still just a weighted sum, in the same way that doubling a number and then tripling it is the same as multiplying it by six. A network of any depth built only from weighted sums would collapse into a single layer that can only draw straight-line boundaries.

The classic example of what straight lines cannot do is **XOR** ("exclusive or"): output 1 if exactly one of two inputs is on, and 0 if both are on or both are off. Plot the four cases on a square and the two "1" cases sit at opposite corners; no single straight line separates them from the two "0" cases. A single neuron therefore cannot compute XOR. Two layers with a bend can: one hidden neuron detects "at least one input is on," another detects "both are on," and the output neuron fires when the first is active and the second is not. The nonlinearity is what lets a network carve up its input space into regions more complex than half-planes.

### "Neural," loosely

The vocabulary comes from biology. In 1943 Warren McCulloch and Walter Pitts modeled a brain cell as a unit that fires when its weighted inputs cross a threshold, and the name stuck. But an artificial neuron is a few lines of arithmetic; a biological neuron is a living cell with complex electrical and chemical dynamics. Modern networks are best understood as mathematical functions inspired loosely by the brain, not as simulations of it.

---

## II. Measuring Wrongness: The Loss Function

To improve, the network needs a precise score of how wrong it currently is. In **supervised learning** (the setting of this primer), training data comes as pairs: an input and the correct answer, such as a photo and its label. The **loss function** compares the network's output with the correct answer and returns a single number: zero for perfect, larger for worse. Averaged over the training examples, that number is what training tries to push down.

Two loss functions cover most cases:

- **Squared error**, for predicting a quantity like a price or a temperature: take the difference between the prediction and the true value, and square it. Squaring makes all errors positive and punishes big misses much more than small ones: being off by 10 costs 100 times as much as being off by 1.
- **Cross-entropy**, for choosing among categories. The network outputs a probability for each category, and the loss is the negative logarithm of the probability it gave to the right answer. In words: the loss is small when the network was confident and right, moderate when it was unsure, and very large when it was confident and wrong.

| Probability the network gave the correct answer | Cross-entropy loss |
|---|---|
| 0.9 | 0.11 |
| 0.5 | 0.69 |
| 0.1 (an even guess among ten categories) | 2.30 |
| 0.01 | 4.61 |

That third row gives a useful benchmark: a ten-category classifier that knows nothing and spreads its probability evenly starts training at a loss of about 2.3, and anything below that means it has learned something.

### The loss landscape

Here is the picture that makes the rest of this primer work. Imagine a network with just two weights. For every possible pair of weight values there is some average loss over the training set. Plot the two weights as east–west and north–south, and the loss as altitude, and you get a landscape of hills and valleys. Training means finding a low point in that landscape.

A real network has millions or billions of weights, so its landscape has millions or billions of directions instead of two. Nobody can picture that, and nobody can map it: evaluating the loss at even a tiny fraction of possible weight settings would take longer than the age of the universe. What we can do cheaply is stand at one point and ask which way is downhill.

---

## III. Gradient Descent: Walking Downhill in Fog

### The hiker in the fog

Picture a hiker on a mountainside in fog so thick she can see only the ground at her feet. She wants to reach the valley floor. A sensible strategy: feel which direction slopes most steeply downward, take a step that way, and repeat. She never sees the whole mountain, but step by step she descends.

That is **gradient descent**. The **gradient** is the collection of slopes: for each weight, how much the loss would change if that weight were nudged up slightly. If increasing a weight would increase the loss, decrease that weight; if increasing it would decrease the loss, increase it. Every weight moves at once, each by an amount proportional to its own slope. Then the network recomputes the loss and the slopes from its new position, and repeats, typically many thousands to millions of times.

The idea is old. Augustin-Louis Cauchy described stepping against the slope to minimize a function in an 1847 note to the French Academy of Sciences, motivated by calculating the orbits of heavenly bodies.

### The learning rate

How big should each step be? The step size is set by a number called the **learning rate**: each weight moves by the learning rate times its slope. A small worked example with one weight shows why this choice matters. Suppose the loss is (*w* − 3)², a valley with its floor at *w* = 3, and we start at *w* = 0, where the slope is −6.

| Learning rate | What happens |
|---|---|
| 0.01 | First step moves *w* to 0.06. Correct direction, but it would take hundreds of steps to get close. |
| 0.1 | First step moves *w* to 0.6; each step closes 20% of the remaining gap. Smooth, steady descent. |
| 1.0 | First step jumps to *w* = 6, just as far from the floor on the other side; the next jumps back to 0. It bounces forever. |
| 1.1 | First step overshoots to 6.6, then −1.32, then 8.18. Each jump lands farther away; the loss grows from 9 to about 13 to about 19 and keeps climbing. |

Real training shows the same symptoms. Too small a learning rate makes the loss creep down so slowly that training wastes time or stalls. Too large a rate makes the loss jump around, climb, and, in the worst case, grow so large the computer can no longer represent it, a failure engineers recognize when the loss turns into "NaN" ("not a number"). Practitioners usually lower the learning rate as training goes on: big steps to cross the landscape quickly, small steps to settle into a valley. When Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton trained AlexNet in 2012, they started at 0.01 and divided the rate by ten whenever the network's error on held-out images stopped improving, three times in all.

### Valleys, plateaus, and saddles

Gradient descent only sees the local slope, so it has no guarantee of finding the lowest point in the whole landscape. It may settle in a local dip. For decades this was considered the central worry about training neural networks. In 2014 Yann Dauphin, Yoshua Bengio, and colleagues argued, drawing on statistical physics, random-matrix theory, and experiments, that in very high-dimensional landscapes the more common obstacle is a different shape: **saddle points**, places that slope up in some directions and down in others, surrounded by nearly flat plateaus where descent slows to a crawl and can look deceptively like being stuck in a valley. In practice, large networks usually reach very low training loss, as the random-label experiment in the opening showed. Why the landscape is so forgiving is discussed under Open Questions.

---

## IV. Backpropagation: Assigning Blame Efficiently

### The bookkeeping problem

Gradient descent needs the slope of the loss with respect to every weight. The obvious way to get a slope is to nudge one weight, rerun the network, and see how much the loss changes. That costs one full run of the network (a **forward pass**) per weight. For AlexNet's 60 million weights, it would take 60 million forward passes to compute the gradient for a single step, and training takes hundreds of thousands of steps. The naive method is hopeless.

**Backpropagation** computes all the slopes at once for roughly the cost of a few forward passes. It is not a different learning rule; it is a fast way to do the bookkeeping that gradient descent needs.

### The chain rule: rates multiply

The key fact comes from calculus, but it can be stated in words. If turning gear A one notch turns gear B three notches, and turning B one notch turns gear C two notches, then turning A one notch turns C six notches. When one quantity affects another only through a chain of intermediate steps, the overall rate of influence is the product of the rates along the chain. That is the **chain rule**.

A network is exactly such a chain. A weight in the first layer affects that neuron's output, which affects every neuron in the next layer, which affects the next layer, and so on, until the final output determines the loss. The slope of the loss with respect to an early weight is built by multiplying local rates along every path from that weight to the loss, and adding up the paths.

### Running blame backward

Backpropagation organizes this computation so nothing is calculated twice:

1. **Forward pass.** Run the input through the network, layer by layer, and remember every neuron's output along the way.
2. **Start at the loss.** Compute how much the loss would change if each output neuron's value changed. This is easy because the loss formula is right there.
3. **Pass blame backward.** For the last hidden layer, each neuron's share of the blame is the blame of the neurons it feeds into, weighted by the connections between them (and by the local slope of its own activation function). With that, the slope for every weight feeding that layer follows immediately. Then repeat the same step for the layer before, reusing the blame just computed, all the way back to the input.

The efficiency comes from reuse: the blame assigned to a layer is computed once and then shared by every weight upstream of it. For the networks used today, which consist mostly of large matrix multiplications, the backward pass costs roughly twice as much computation as the forward pass. That ratio is the standard accounting Jared Kaplan and colleagues at OpenAI used in their 2020 study of language-model scaling, where they estimated a full training step at about three times the cost of a forward pass. So instead of one forward pass per weight, backpropagation delivers every weight's slope for about the cost of three forward passes, whether the network has a thousand weights or a billion.

### Who invented it

The general method, now called **reverse-mode automatic differentiation**, was first described by Seppo Linnainmaa in his 1970 master's thesis at the University of Helsinki, without reference to neural networks. Paul Werbos proposed applying it to train neural networks in work spanning his 1974 Harvard PhD thesis and a 1982 paper; accounts differ on how fully the 1974 thesis worked out the neural-network version, with Jürgen Schmidhuber, a researcher who has written extensively on the field's history, dating the first explicit neural-network application to 1982. David Parker and Yann LeCun independently rediscovered it around 1985.

What made it famous was a four-page 1986 paper in *Nature* by David Rumelhart, Geoffrey Hinton, and Ronald Williams, "Learning representations by back-propagating errors." Its most striking demonstration involved two family trees, one English and one Italian, with twelve people each and the same structure. The network was given facts like "Colin has-aunt ___" and had to fill in the blank. Each person was fed in as an arbitrary on/off unit, with nothing in the input to indicate nationality, generation, or family branch. After training, the authors examined a small hidden layer of six neurons and found that one had come to distinguish English from Italian people, one encoded which generation a person belonged to, and another encoded which branch of the family they came from. The network then correctly answered the four facts it had never been trained on. Backpropagation had not just fit the data; it had invented useful internal concepts that nobody programmed. That ability, learning features rather than being handed them, is what the title of the paper meant by "learning representations."

### Vanishing gradients

Backpropagation multiplies many local rates together. If those rates are mostly smaller than one, the product shrinks exponentially as it travels back through the layers, and the earliest layers receive almost no signal about how to change. Sepp Hochreiter analyzed this **vanishing gradient problem** in his 1991 diploma thesis at the Technical University of Munich, and Yoshua Bengio, Patrice Simard, and Paolo Frasconi analyzed it for networks that process sequences in 1994. It was a major reason deep networks were hard to train for two decades. Part of the fix was the ReLU activation: for positive inputs its slope is exactly one, so it does not shrink the signal. Krizhevsky and colleagues reported in 2012 that a network using ReLUs reached a given training error on a standard image benchmark six times faster than the same network using a traditional S-shaped activation.

Today, software frameworks perform backpropagation automatically for any network an engineer writes down; nobody derives the slopes by hand anymore.

---

## V. Learning in Mini-Batches

### Estimating the slope from a sample

The true loss is an average over the entire training set, which might be millions of images or trillions of words. Computing the exact gradient means running every example through the network before taking a single step. That is accurate but slow.

**Stochastic gradient descent** takes a shortcut: estimate the slope from a small random sample, called a **mini-batch**, take a step, then draw a fresh sample. A mini-batch of a hundred examples gives a noisy but unbiased estimate of the downhill direction, at a tiny fraction of the cost. Many noisy steps beat a few perfect ones. The hiker no longer feels the ground carefully in every direction; she glances at a few patches and moves, and she gets downhill much sooner.

The mathematical ancestor is Herbert Robbins and Sutton Monro's 1951 paper "A Stochastic Approximation Method," which showed how to home in on a target using only noisy measurements, provided the steps shrink at a suitable rate.

Three terms recur in every account of training:

- **Batch size:** the number of examples used to estimate each step. AlexNet used 128.
- **Step (or iteration):** one update of all the weights.
- **Epoch:** one full pass through the training set. AlexNet trained for roughly 90 epochs over its 1.2 million images, which took five to six days.

### Is the noise a feature?

The randomness of mini-batches may do more than save time. In 2016 Nitish Shirish Keskar and colleagues reported that networks trained with very large batches tended to generalize worse than ones trained with small batches, even when both reached the same training loss, and they proposed that the noise from small batches steers training toward wide, flat valleys rather than narrow, sharp ones. This is one proposed explanation, and it is disputed; see Open Questions.

---

## VI. Memorizing Versus Generalizing

### The real goal

Low training loss is not the goal. The goal is good performance on new inputs the network has never seen, which is called **generalization**. A student who memorizes last year's answer key scores perfectly on last year's exam and fails this year's. A network can do the same: fit its training examples, including their quirks and errors, without learning the pattern that produced them. That failure is **overfitting**.

The classical illustration is curve fitting. Ten noisy points that really lie along a gentle curve can be fit with a smooth line that misses each point slightly, or with a wildly wiggling curve that passes exactly through every point. The wiggly curve has zero training error and makes terrible predictions between and beyond the points. The opposite failure, **underfitting**, is a model too rigid to capture the pattern at all, like fitting a straight line to a clear curve.

### Training, validation, and test sets

Because training loss can't tell you whether a network generalizes, practitioners split their data into three parts before training begins:

| Split | Used for | Rule |
|---|---|---|
| **Training set** | Computing the loss and gradients that adjust the weights | The network sees these examples over and over |
| **Validation set** | Choosing between options: when to stop, which learning rate, how large a network | Never used to adjust weights directly, but consulted repeatedly to make decisions |
| **Test set** | One final, honest estimate of performance on new data | Looked at once, after all decisions are made |

The test set must stay untouched for a subtle reason. Every time you look at a score and make a choice based on it, information about that data leaks into your decisions. If you try 50 variations and keep whichever scored best on some set of examples, you have selected partly for luck on those particular examples, so the winning score overstates how well the model will do on genuinely new data. That is acceptable for the validation set, because you then confirm on the test set. But if the test set is also used for choosing, nothing honest remains to measure with. The test score is only trustworthy if it played no part in any decision.

### Watching the curves

During training, engineers plot two curves: loss on the training set and loss on the validation set. Early on, both fall together; the network is learning real patterns. In the classical picture, at some point the training loss keeps falling while the validation loss bottoms out and starts rising: the network has begun memorizing quirks of the training set. **Early stopping** means keeping the weights from the point where validation loss was lowest.

Other standard defenses against overfitting:

- **More data**, which makes memorization harder and the true pattern clearer.
- **Weight decay**, a small penalty that pulls all weights toward zero, favoring simpler functions. AlexNet used it.
- **Dropout**, introduced by Hinton's group at the University of Toronto and described fully by Nitish Srivastava and colleagues in 2014: during training, hidden neurons are randomly switched off on each example (AlexNet switched off each neuron in its first two fully connected layers with probability one half), so no neuron can rely on particular partners and the network must learn redundant, robust features.
- **Data augmentation**, creating extra training examples by flipping, cropping, or otherwise altering existing ones in ways that should not change the answer.

### The classical trade-off

Classical statistics summarizes all of this as the **bias–variance trade-off**. A model that is too simple has high bias: it systematically misses the pattern. A model that is too flexible has high variance: it fits noise, so its predictions swing depending on which particular examples it happened to see. Plot test error against model size and you expect a U shape: error falls as the model gains enough flexibility to capture the pattern, then rises as it gains enough to memorize noise. The sweet spot is in the middle. Section VIII explains why modern neural networks, inconveniently, do not stay on that U.

The engineering side of these ideas, including how overfitting shows up when adapting an existing model to a narrow task, is covered in [Fine-Tuning and Training for Production AI Systems](../agent-systems/fine-tuning-and-training.md).

---

## VII. Why Depth Helps

### What the universal approximation theorem actually says

In 1989 George Cybenko, and independently Kurt Hornik, Maxwell Stinchcombe, and Halbert White, proved what is now called the **universal approximation theorem**. In words: a network with just one hidden layer, given enough neurons and a suitable activation function, can approximate any continuous function on a bounded range of inputs as closely as you like. Moshe Leshno and colleagues extended it in 1993 to essentially any activation function that is not a polynomial, which includes ReLU.

The theorem is often quoted as "neural networks can learn anything." It says much less:

- **It says such a network exists, not how big it is.** The required number of neurons can be astronomically large.
- **It says nothing about finding the weights.** Gradient descent might never reach the right settings.
- **It says nothing about generalization.** A network that matches a function perfectly on the training examples can still be wrong everywhere else.

An analogy: a large enough pile of Lego bricks can approximate any shape. That is true, and it tells you nothing about how many bricks a given shape needs or how to assemble them.

The theorem also says nothing in favor of a single hidden layer being a good design. Depth turns out to matter a great deal.

### Depth as reuse

A deep network builds its answer in stages, and each stage can reuse what earlier stages computed. A rough analogy is folding paper: each fold doubles the number of layers, so ten folds produce over a thousand layers with only ten actions. Composing simple functions can produce very complex ones cheaply.

Matus Telgarsky proved a precise version in 2016. For any whole number *k*, there are functions that a deep, narrow network computes with about *k*³ layers and only a handful of neurons in each, but that any network with only about *k* layers cannot even approximate unless it has at least 2^*k* neurons, a number that grows exponentially. Some functions are cheap to build in many stages and enormously expensive to build in few. In 2012, Krizhevsky and colleagues reported a practical version: removing any one of AlexNet's five convolutional layers, each holding no more than 1% of the network's parameters, made it perform worse.

### Feature hierarchies

What do the stages actually compute? In 2013–2014 Matthew Zeiler and Rob Fergus at New York University developed a technique for visualizing which input patterns most strongly activate neurons in each layer of a trained image network. They found a clear progression:

| Layer | What its neurons responded to |
|---|---|
| 1 | Edges at particular orientations, and patches of color |
| 2 | Corners and other combinations of edges and colors |
| 3 | More complex textures, such as mesh patterns and text |
| 4 | Parts specific to certain kinds of object, such as dog faces and bird legs |
| 5 | Whole objects in varied poses, such as keyboards and dogs |

Nobody told the network to detect edges first and dog faces later. Training on labeled photos alone produced a hierarchy in which each layer builds more abstract features out of the previous layer's simpler ones, the same kind of invented internal concept that the 1986 family-tree network showed in miniature. A shallow network would have to detect "dog face" directly from raw pixels, with no reusable edges or textures to build from.

---

## VIII. The Puzzle of Huge Networks

### More parameters than examples

Classical statistics gives a clear warning: a model with more adjustable parameters than training examples can fit anything, noise included, and should generalize badly. Modern networks routinely have far more parameters than training examples and generalize well anyway.

The 2016 experiment from the opening, published at the ICLR conference in 2017 as "Understanding deep learning requires rethinking generalization," made the puzzle impossible to ignore. On the CIFAR-10 benchmark (50,000 small training photos in ten categories), Zhang and colleagues found:

- With labels assigned at random, several standard networks reached essentially 100% training accuracy. On new photos they scored about 10%, exactly chance for ten categories, because there was nothing real to learn.
- Convolutional networks also reached zero training error on photos replaced entirely by random pixel noise.
- Memorizing random labels took only a small constant factor longer than learning the real ones.
- With true labels, the same kind of network reached 100% training accuracy and roughly 86–89% accuracy on new photos, depending on the regularization used. Turning off weight decay and data augmentation lowered test accuracy only modestly.

The conclusion: these networks have more than enough capacity to memorize their training sets outright, and standard regularization is not what stops them. Something else makes them prefer, among all the ways to fit the data, ones that generalize. Classical measures of model capacity could not explain the gap, as the authors showed.

### Double descent

In a paper posted in December 2018 and published in *PNAS* in 2019, Mikhail Belkin, Daniel Hsu, Siyuan Ma, and Soumik Mandal described a shape that reconciles the two pictures. As model size grows, test error first follows the classical U: it falls, then rises. It peaks at the **interpolation threshold**, the size at which the model has just barely enough capacity to fit every training example exactly. Then, as the model keeps growing past that point, test error falls again, often below the bottom of the original U. They called this **double descent** and demonstrated it in simple models and two-layer neural networks.

Their proposed explanation: at the threshold, there is essentially only one way to fit all the data, and it is forced to contort itself through every noisy point. Far past the threshold, there are countless ways to fit the data exactly, and the training method tends to pick a smooth, simple one among them. Extra capacity, beyond the threshold, buys room to fit the data gracefully rather than room to overfit.

In December 2019 Preetum Nakkiran and colleagues at Harvard and OpenAI showed double descent in deep networks used in practice, not only as model size grew but also as training continued for more epochs. Their findings carry important caveats about scope:

- The peak was most pronounced when some training labels were deliberately corrupted (15% in a headline image experiment). Without label noise, it was often a plateau rather than a peak.
- Many of the effects disappeared with well-chosen early stopping, though not all.
- Near the threshold, they found cases where training on more data made test performance worse.

Double descent was not entirely new: Marco Loog and colleagues pointed out in a 2020 letter to *PNAS* that similar peaks had been observed for simple linear models as far back as 1989 (Vallet and colleagues) and analyzed theoretically by Manfred Opper and colleagues in 1990. What was new was recognizing that modern networks live far to the right of the peak.

### Why does it work? Partly open

Several partial explanations have support, and none is complete:

- **Implicit bias of the training method.** Among the many weight settings that fit the data, gradient descent started from small random weights seems to land on simple ones. In simplified settings this can be proven: Peter Bartlett, Philip Long, Gábor Lugosi, and Alexander Tsigler showed in 2020 that for linear regression, fitting noisy training data exactly can still yield near-optimal predictions, a phenomenon they named **benign overfitting**, provided the model has many more unimportant directions than training examples. Whether and how this carries over fully to deep networks is not settled.
- **Flat valleys.** Sepp Hochreiter and Jürgen Schmidhuber proposed in 1997 that solutions in wide, flat regions of the loss landscape generalize better, because small shifts between training and test data barely change the loss there. Keskar and colleagues' 2016 batch-size results revived the idea. But in 2017 Laurent Dinh, Razvan Pascanu, Samy Bengio, and Yoshua Bengio showed that for common networks one can rescale the weights to make any valley look arbitrarily sharp without changing what the network computes at all, so simple measures of flatness cannot be the whole story.
- **Structure in real data.** Real images and text are full of regularities. The random-label experiment shows the network can memorize noise, but when real structure is present, learning the structure is apparently easier than memorizing around it.

The honest summary, as of November 2026: researchers can describe when large networks generalize with increasing precision, but there is no accepted complete theory of why.

---

## IX. A Short History

| Year | Event |
|---|---|
| 1847 | Augustin-Louis Cauchy describes stepping against the slope to minimize a function. |
| 1943 | Warren McCulloch and Walter Pitts model neurons as threshold logic units. Their connections are fixed; nothing learns. |
| 1951 | Herbert Robbins and Sutton Monro publish stochastic approximation, the ancestor of mini-batch training. |
| 1958 | Frank Rosenblatt, a psychologist at the Cornell Aeronautical Laboratory, publishes the perceptron, a neuron whose weights learn from mistakes. |
| 1962 | Albert Novikoff proves that the perceptron learning rule finds a solution whenever a single layer of weights can solve the problem. |
| 1969 | Marvin Minsky and Seymour Papert publish *Perceptrons*, proving limits of restricted single-layer perceptrons. |
| 1970 | Seppo Linnainmaa describes reverse-mode automatic differentiation, the general form of backpropagation. |
| 1986 | Rumelhart, Hinton, and Williams popularize backpropagation and show hidden layers learning useful features. |
| 1989 | Yann LeCun and colleagues at AT&T Bell Laboratories train a network on handwritten ZIP codes from U.S. mail; Cybenko and Hornik and colleagues prove universal approximation. |
| 1991 | Sepp Hochreiter analyzes the vanishing gradient problem. |
| 2009 | Rajat Raina, Anand Madhavan, and Andrew Ng show graphics processors (GPUs) training large networks up to about 70 times faster than a dual-core processor. |
| 2012 | AlexNet wins the ImageNet image-recognition competition by a wide margin. |
| 2019 | Bengio, Hinton, and LeCun receive the 2018 ACM Turing Award for deep learning. |
| 2024 | John Hopfield and Geoffrey Hinton share the Nobel Prize in Physics for foundational work enabling machine learning with artificial neural networks. |

### The perceptron and its critics

Rosenblatt's 1958 perceptron added the missing ingredient to McCulloch and Pitts's neuron: weights that adjust themselves. When the perceptron answered wrongly, the weights from active inputs moved toward the right answer; when it answered correctly, nothing changed. In July 1958 the U.S. Office of Naval Research demonstrated a simulation running on an IBM 704 computer that learned, after about 50 trials, to tell cards marked on the left from cards marked on the right. The next day *The New York Times* reported that the Navy had revealed "the embryo of an electronic computer today that it expects will be able to walk, talk, see, write, reproduce itself and be conscious of its existence." A custom machine, the Mark I Perceptron, followed, with a 20 × 20 grid of 400 light sensors as its eye and weights stored in motor-driven dials.

In 1969 Minsky and Papert's book *Perceptrons* gave rigorous proofs of what such machines could not do. Its central results concerned restricted perceptrons, a single layer of adjustable weights on top of units that each see only a small part of the input: such machines cannot determine whether the number of active inputs is odd or even (XOR is the two-input case of this "parity" problem), nor whether a figure is all one connected piece. The book did not prove that multilayer networks were impossible; its authors expressed skepticism about them and left the question as a challenge. The real gap was that nobody yet had a practical way to train the hidden layers.

Funding and interest in neural networks declined through the 1970s, and the book is often blamed. That account is contested: the sociologist Mikel Olazaran argued in 1996 that the "official history" of the controversy was shaped by the rise of rival symbolic approaches to AI and their funding structures, not simply by the book's mathematics. Neural-network research thinned during this period but did not stop.

### Backpropagation and the long wait

Backpropagation solved the hidden-layer training problem in principle by 1986, and LeCun's 1989 ZIP-code reader showed it working on messy real-world data. But through the 1990s and 2000s, neural networks were one method among many, often outperformed by alternatives that were easier to analyze. Deep networks in particular were hard to train because of vanishing gradients, and computers were too slow and datasets too small to show what large networks could do.

### GPUs and AlexNet

Two things changed. First, graphics processors, built to perform huge numbers of simple calculations in parallel for video games, turned out to be ideal for the large matrix multiplications at the core of neural networks. Raina, Madhavan, and Ng reported in 2009 that a GPU cut the time to train a four-layer network with 100 million parameters from several weeks to around a day. Second, large labeled datasets appeared, especially ImageNet, which supplied about 1.2 million training images in 1,000 categories for its annual competition.

In 2012 Krizhevsky, Sutskever, and Hinton at the University of Toronto entered AlexNet: a network with eight learned layers, ReLU activations, dropout, and about 60 million parameters, trained for five to six days on two consumer GPUs. It achieved a top-5 error rate of 15.3% (the share of test images for which the correct label was not among the network's five best guesses), against 26.2% for the second-place entry, which used hand-engineered image features. The gap convinced much of the field almost overnight. Their paper ended on a note that proved prophetic: all their experiments suggested results could be improved simply by waiting for faster GPUs and bigger datasets.

The networks that power today's language models use the same ingredients covered here (weights, a loss function, mini-batch gradient descent, backpropagation) applied to a particular architecture and to text instead of images. How text becomes numbers is the subject of [Tokens and Embeddings: Text as Numbers](tokens-and-embeddings.md); the architecture is the subject of [Transformers and Attention](transformers-and-attention.md).

---

## X. How We Know

- **Learning rules can be proven to work, within limits.** Novikoff's 1962 convergence proof showed the perceptron rule succeeds whenever a single layer can solve the problem; Minsky and Papert's 1969 proofs showed which problems a restricted single layer cannot solve.
- **Hidden layers invent features.** Rumelhart, Hinton, and Williams (1986) examined trained hidden units and found nationality, generation, and family branch encoded without being given; the network generalized to the four facts held out of training.
- **Backpropagation works on real data.** LeCun and colleagues (1989) trained on 7,291 handwritten digits from U.S. mail and measured performance on 2,007 separate test digits.
- **Representation power is a theorem.** Cybenko (1989) and Hornik, Stinchcombe, and White (1989) proved universal approximation; Telgarsky (2016) proved that some functions need exponentially more neurons in shallow networks than in deep ones.
- **Depth matters in practice.** AlexNet (2012) won ImageNet by more than ten percentage points of top-5 error, and its authors found that removing any convolutional layer hurt performance.
- **Layers form a hierarchy.** Zeiler and Fergus's visualizations (2013–2014) showed edges in early layers, textures and parts in middle layers, and whole objects in late layers.
- **Classical capacity theory does not explain generalization.** Zhang and colleagues' randomization tests (2016–2017) showed networks memorizing random labels and random pixels while generalizing well on real data.
- **Test error can fall again past the interpolation threshold.** Belkin and colleagues (2018–2019) and Nakkiran and colleagues (2019) measured double descent; Loog and colleagues (2020) traced earlier observations in linear models to 1989.
- **Benign overfitting is provable in simple settings.** Bartlett, Long, Lugosi, and Tsigler (2020) gave exact conditions for linear regression.

---

## XI. Common Misconceptions

| Misconception | What's actually true |
|---|---|
| Neural networks are simulations of the brain. | The artificial neuron is a weighted sum followed by a simple bend, loosely inspired by brain cells in 1943. Real neurons are far more complex, and whether the brain learns by anything like backpropagation is an open research question. |
| Engineers program the rules a neural network follows. | Engineers choose the architecture, the data, and the loss function. The weights, which determine what the network actually computes, are set by training. The 1986 family-tree network invented features like "generation" that no one specified. |
| Backpropagation is the learning algorithm. | Backpropagation only computes the slopes. Gradient descent (or a variant) uses those slopes to update the weights. They are partners: one does the bookkeeping, the other takes the steps. |
| Geoffrey Hinton invented backpropagation in 1986. | The general method was described by Seppo Linnainmaa in 1970 and proposed for neural networks by Paul Werbos. The 1986 paper by Rumelhart, Hinton, and Williams popularized it and showed it learning useful internal features. |
| Training finds the best possible weights. | Gradient descent follows local slopes and has no guarantee of reaching the lowest point. It finds a low enough point, and with large networks, low training loss is usually easy to reach. Whether that point generalizes is a separate question. |
| Minsky and Papert proved neural networks can't work, and that killed the field. | They proved limits for restricted single-layer perceptrons and expressed doubt, not proof, about multilayer ones. How much their book caused the 1970s decline is disputed by historians. |
| The universal approximation theorem means a network can learn anything. | It says a big enough one-hidden-layer network exists that approximates any continuous function. It gives no bound on its size, no method for finding its weights, and no guarantee it generalizes. |
| A model with more parameters than training examples must overfit badly. | Classical theory predicts this, but modern networks routinely have far more parameters than examples and generalize well. Past the interpolation threshold, test error often falls as size grows (double descent). Why is only partly understood. |
| Lower training loss always means a better model. | Training loss measures fit to examples the network has already seen. What matters is performance on new data, which must be measured on held-out validation and test sets. Zero training loss is compatible with chance-level test performance, as the random-label experiment showed. |

---

## XII. Open Questions

- **Why do huge networks generalize?** Implicit bias toward simple solutions, flat regions of the loss landscape, and structure in real data each explain part of the picture. Benign overfitting has been proven for linear regression, but there is no accepted complete theory for deep networks. The flat-minima idea in particular remains disputed after Dinh and colleagues' 2017 rescaling argument.
- **Why is the landscape so easy to descend?** Training a neural network means minimizing a function with no guarantee of a single valley, a problem that is very hard in general. Yet large networks reach near-zero training loss reliably. Arguments about saddle points (Dauphin and colleagues, 2014) and the benefits of over-parameterization give partial accounts.
- **When does double descent matter in practice?** Nakkiran and colleagues found it strongest with noisy labels and often absent with well-chosen early stopping. They left fully understanding how double descent interacts with early stopping as an open question.
- **Delayed generalization.** In 2022 Alethea Power and colleagues at OpenAI reported "grokking": a small network trained on a modular arithmetic table reached near-perfect training accuracy in under a thousand steps but showed little sign of generalizing until around 100,000 steps, and reached near-perfect accuracy on held-out equations only near a million steps. Why generalization can arrive so long after memorization is actively studied.
- **Does the brain do anything like backpropagation?** Backpropagation needs to send precise error signals backward along the same connections used going forward, which real neurons do not obviously do. Timothy Lillicrap, Geoffrey Hinton, and colleagues reviewed the evidence and candidate brain mechanisms in 2020; the question is unresolved.
- **What exactly have networks learned?** Visualizations like Zeiler and Fergus's give glimpses, but reading the full set of features inside a large network remains difficult. A later primer in this library covers interpretability research.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-foundations.neural-networks-and-learning` to record how you did and schedule reviews.

1. [recall] What three operations does a single artificial neuron perform, and which of the numbers involved change during training?
   <details><summary>Answer</summary>

   It multiplies each input by a weight and adds up the results, adds a bias, and passes the total through a fixed activation function such as ReLU (which outputs zero for negative numbers and leaves positive numbers unchanged). The weights and the bias are the parameters that training adjusts. The activation function and the wiring between neurons are fixed by the designer before training starts.
   </details>

2. [explain] Why does a network need a nonlinear activation function? What would happen if every neuron simply output its weighted sum?
   <details><summary>Answer</summary>

   A weighted sum of weighted sums is just another weighted sum, the way doubling then tripling is the same as multiplying by six. Without the bend, a network of any depth would collapse into the equivalent of a single layer, which can only separate inputs with straight-line boundaries. It could not compute even XOR, whose two "output 1" cases sit at opposite corners of a square. The nonlinearity is what lets stacked layers carve the input space into complex regions.
   </details>

3. [explain] Computing the gradient by nudging each weight and rerunning the network costs one forward pass per weight. Why does backpropagation cost only about three forward passes, no matter how many weights there are?
   <details><summary>Answer</summary>

   It uses the chain rule: the influence of an early weight on the loss is the product of local rates along the paths from that weight to the loss. Backpropagation does one forward pass, remembering every neuron's output, then works backward from the loss one layer at a time. The blame computed for each layer is reused by every weight upstream of it instead of being recalculated, so every slope comes out of a single backward sweep. For today's matrix-heavy networks the backward pass costs about twice the forward pass, so a full gradient costs about three forward passes, against millions of forward passes for the nudging method on a network the size of AlexNet.
   </details>

4. [apply] You are training a ten-category image classifier. The loss after successive steps reads 2.30, 1.95, 3.10, 8.70, 41.2, and then "NaN." What is the most likely problem, and what would you change? What would the log have looked like if the problem were the opposite one?
   <details><summary>Answer</summary>

   The learning rate is almost certainly too high. The first step went downhill, but the steps are so large that each one overshoots the valley and lands somewhere worse, so the loss climbs faster and faster until the numbers grow too large to represent, which is what "NaN" signals. Lower the learning rate and restart. If the rate were too low, the loss would fall steadily but extremely slowly, something like 2.30, 2.29, 2.29, 2.28, wasting time or appearing to stall. A starting loss of about 2.30 is itself expected: it is what a ten-category classifier scores when it spreads its probability evenly.
   </details>

5. [apply] A team building a spam filter tries 300 combinations of network size and learning rate. For each, they train on their training set and record accuracy on their test set. They pick the combination with the highest test accuracy, 97.4%, and report that number as the accuracy users should expect. What is wrong, and how should they have done it?
   <details><summary>Answer</summary>

   By choosing among 300 options based on test accuracy, they used the test set to make decisions. The winner was selected partly for luck on those particular test emails, so 97.4% probably overstates performance on genuinely new email, and nothing untouched is left to check it. They should have split off a separate validation set, compared the 300 combinations on that, picked the winner there, and then evaluated that single chosen model once on the test set. Only a test score that played no part in any decision is an honest estimate.
   </details>

6. [misconception] "The universal approximation theorem proves that one hidden layer is enough, so deep networks are unnecessary." What is wrong with this claim?
   <details><summary>Answer</summary>

   The theorem says a one-hidden-layer network that approximates any continuous function exists, but it puts no limit on how many neurons that takes, says nothing about whether gradient descent can find the weights, and says nothing about generalization. Telgarsky proved in 2016 that some functions computed by deep, narrow networks need exponentially many neurons to approximate with a shallow one. In practice, depth lets networks build a hierarchy of reusable features (edges, then textures, then parts, then objects in Zeiler and Fergus's visualizations), and removing any convolutional layer from AlexNet hurt its performance.
   </details>

7. [misconception] "If a network has more parameters than training examples, it will just memorize the training set and do badly on new data." Is that right?
   <details><summary>Answer</summary>

   Not as a general rule. Such networks can memorize: Zhang and colleagues showed standard networks fitting completely random labels on CIFAR-10, scoring chance on new photos. But the same networks trained on real labels also fit the training set perfectly and still got roughly 86–89% of new photos right. Belkin and colleagues and Nakkiran and colleagues found that test error often peaks near the interpolation threshold, where the model can just barely fit the data, and falls again as models grow larger (double descent). Why heavily over-parameterized networks generalize is only partly understood; implicit bias toward simple solutions is one leading explanation, proven only in simplified settings such as linear regression.
   </details>

8. [recall] What did Minsky and Papert's 1969 book *Perceptrons* actually prove, and what development removed the practical obstacle it highlighted?
   <details><summary>Answer</summary>

   They proved that restricted perceptrons, with a single layer of adjustable weights over units that each see only part of the input, cannot compute certain properties, such as whether the number of active inputs is odd or even (XOR is the two-input case) or whether a figure is connected. They did not prove multilayer networks impossible, though they doubted them. The practical obstacle was that nobody knew how to train hidden layers. Backpropagation, described in general form by Linnainmaa in 1970 and popularized for neural networks by Rumelhart, Hinton, and Williams in 1986, solved that by computing the slope for every weight, including those in hidden layers.
   </details>

---

## Key References

- **Rosenblatt, F.** "The perceptron: A probabilistic model for information storage and organization in the brain." *Psychological Review* 65(6), 386–408, 1958. https://doi.org/10.1037/h0042519
- **Minsky, M. & Papert, S.** *Perceptrons: An Introduction to Computational Geometry.* MIT Press, 1969 (expanded edition 1988).
- **Rumelhart, D. E., Hinton, G. E. & Williams, R. J.** "Learning representations by back-propagating errors." *Nature* 323, 533–536, 1986. https://doi.org/10.1038/323533a0
- **LeCun, Y. et al.** "Backpropagation Applied to Handwritten Zip Code Recognition." *Neural Computation* 1(4), 541–551, 1989. https://doi.org/10.1162/neco.1989.1.4.541
- **Cybenko, G.** "Approximation by superpositions of a sigmoidal function." *Mathematics of Control, Signals and Systems* 2, 303–314, 1989. https://doi.org/10.1007/BF02551274 — and **Hornik, K., Stinchcombe, M. & White, H.** "Multilayer feedforward networks are universal approximators." *Neural Networks* 2(5), 359–366, 1989. https://doi.org/10.1016/0893-6080(89)90020-8
- **Krizhevsky, A., Sutskever, I. & Hinton, G. E.** "ImageNet Classification with Deep Convolutional Neural Networks." *Advances in Neural Information Processing Systems* 25, 2012. https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html
- **Zeiler, M. D. & Fergus, R.** "Visualizing and Understanding Convolutional Networks." *ECCV 2014*, 818–833. arXiv:1311.2901. https://arxiv.org/abs/1311.2901
- **Telgarsky, M.** "Benefits of depth in neural networks." *COLT 2016.* arXiv:1602.04485. https://arxiv.org/abs/1602.04485
- **Zhang, C., Bengio, S., Hardt, M., Recht, B. & Vinyals, O.** "Understanding deep learning requires rethinking generalization." *ICLR 2017.* arXiv:1611.03530. https://arxiv.org/abs/1611.03530
- **Belkin, M., Hsu, D., Ma, S. & Mandal, S.** "Reconciling modern machine-learning practice and the classical bias–variance trade-off." *PNAS* 116(32), 15849–15854, 2019. arXiv:1812.11118. https://doi.org/10.1073/pnas.1903070116
- **Nakkiran, P., Kaplun, G., Bansal, Y., Yang, T., Barak, B. & Sutskever, I.** "Deep Double Descent: Where Bigger Models and More Data Hurt." *ICLR 2020.* arXiv:1912.02292. https://arxiv.org/abs/1912.02292
- **Bartlett, P. L., Long, P. M., Lugosi, G. & Tsigler, A.** "Benign overfitting in linear regression." *PNAS* 117(48), 30063–30070, 2020. https://doi.org/10.1073/pnas.1907378117
- **Dinh, L., Pascanu, R., Bengio, S. & Bengio, Y.** "Sharp Minima Can Generalize For Deep Nets." *ICML 2017.* arXiv:1703.04933. https://arxiv.org/abs/1703.04933
- **Olazaran, M.** "A Sociological Study of the Official History of the Perceptrons Controversy." *Social Studies of Science* 26(3), 611–659, 1996. https://doi.org/10.1177/030631296026003005

---

## Glossary

| Term | Definition |
|------|------------|
| **Neuron (artificial)** | A unit that computes a weighted sum of its inputs, adds a bias, and applies an activation function. |
| **Weight** | An adjustable number that sets how strongly one input influences a neuron. |
| **Bias** | An adjustable number added to a neuron's weighted sum, shifting how easily it activates. |
| **Parameters** | All of a network's weights and biases: the numbers training adjusts. |
| **Activation function** | The fixed nonlinear function applied to a neuron's sum; without it, stacked layers collapse into one. |
| **ReLU** | Rectified linear unit: an activation that outputs zero for negative inputs and the input itself otherwise. |
| **Hidden layer** | A layer between input and output whose computations are not specified by the designer but learned. |
| **Loss function** | A formula that scores how wrong the network's output is compared with the correct answer; zero is perfect. |
| **Cross-entropy** | A loss for classification: the negative logarithm of the probability assigned to the correct answer. |
| **Loss landscape** | The imagined surface of loss values over all possible weight settings; training seeks a low point. |
| **Gradient** | The set of slopes showing how the loss changes as each weight is nudged; it points uphill. |
| **Gradient descent** | Repeatedly moving all weights a small step against the gradient to reduce the loss. |
| **Learning rate** | The number that sets how large each gradient-descent step is. |
| **Backpropagation** | An efficient method for computing every weight's slope by applying the chain rule backward from the loss. |
| **Chain rule** | The calculus fact that rates of change along a chain of dependencies multiply. |
| **Vanishing gradient** | The shrinking of backpropagated signals through many layers, which starves early layers of learning signal. |
| **Stochastic gradient descent** | Gradient descent using slopes estimated from a mini-batch: a small random sample of the training data, drawn fresh for each step. |
| **Epoch** | One complete pass through the training set. |
| **Overfitting** | Fitting the training data, including its noise and quirks, in a way that does not carry over to new data. |
| **Generalization** | Performing well on new inputs that were not in the training set. |
| **Validation set** | Held-out data consulted to make choices during development, such as when to stop training. |
| **Test set** | Held-out data used once, at the end, to estimate performance on genuinely new data. |
| **Universal approximation theorem** | The 1989 result that a large enough one-hidden-layer network can approximate any continuous function on a bounded range. |
| **Double descent** | Test error that falls, rises to a peak near the interpolation threshold, then falls again as models grow larger. |
| **Interpolation threshold** | The model size (or training length) at which a model can just barely fit every training example exactly. |
