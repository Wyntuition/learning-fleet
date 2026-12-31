---
type: concept-primer
title: Multiplayer and Networked Games
status: review
node: game-development.multiplayer
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 2 fixed, 3 left for a person; see
      reports/fact-check/multiplayer.md.
---

# Multiplayer and Networked Games

Two players press a button at the same moment, a thousand kilometres apart. Who was first? Neither machine knows. The news from the other side is always late, sometimes lost, and sometimes a lie. Multiplayer programming is the art of hiding this. This primer explains why delay cannot be removed, which methods hide it, what each one costs, and how to make a place where people treat each other well.

Sister primers: [Motion, Collision and Physics](motion-and-physics.md), [Inside a Running Game: Loop, Time and State](game-loop-and-state.md), [Interface, Onboarding and Accessibility](interface-and-accessibility.md)

---

## I. The Problem

### Late, uneven and lost

Three things go wrong on a network:

- **Latency:** the time a message needs. The time there and back is the **ping**, or round-trip time.
- **Jitter:** the latency changes from message to message.
- **Packet loss:** some messages never arrive.

Latency has a hard floor. Light in glass fibre travels about 200,000 kilometres per second. From New York to London is about 5,600 kilometres, so one way needs at least 28 ms, and there and back 56. Real cables are longer, and machines on the way add time: 70 to 80 ms is common.

No programmer can remove this. **Bandwidth**, the amount of data per second, is another thing. A thicker pipe does not make the water arrive earlier.

### How much delay is too much?

It depends on what the player does. Mark and Kajal Claypool compared many studies and grouped actions by **precision** (how small is the target?) and **deadline** (how soon must it happen?). Their rough limits (Claypool and Claypool 2006):

| View | Example | Players notice above about |
|---|---|---|
| Through the eyes of the character | shooter | 100 ms |
| Behind the character | sports, role playing | 500 ms |
| From above, giving orders | strategy | 1,000 ms |

These are averages from the games of that time. Fast fighting games are much stricter.

The lesson for design: **you can choose a game that forgives delay.** Orders to an army hide a second. A duel with swords does not. If your team is small, choose slow actions, or turns.

### Four kinds of playing together

Before any network code, choose the kind:

| Kind | Needs | Difficulty |
|---|---|---|
| **Same screen** | two controllers | low |
| **Taking turns by message** | a small server, patience | low |
| **A few friends, live** | connection, hidden delay | high |
| **Strangers, live** | also search, rating, protection, support | very high |

The jump from the second row to the third is the largest in this shelf. It touches *every* part of the game. Adding live play to a finished single-player game often means writing much of it again.

A design between them: **asynchronous** play. You race against the recorded run of a friend, or find a message that another player left. It feels like company, and nobody waits.

---

## II. Who Is Right?

### Server and clients

If each machine runs its own version, they soon disagree. One must decide. This is **authority**.

- **Dedicated server:** a neutral machine holds the true state. Players' machines, the **clients**, send wishes ("I press forward") and receive results.
- **One player is the host:** cheaper. But the host has no delay, and when the host leaves, the game ends.
- **Peer to peer:** all are equal and exchange inputs. Good for two players. More connections with each player: *n* × (*n* − 1) ÷ 2, so 1 for two and 28 for eight.

```mermaid
flowchart TD
  A["Client A<br/>sends inputs"] --> S["Server decides<br/>the true state"]
  B["Client B<br/>sends inputs"] --> S
  S -->|state| A
  S -->|state| B
```

### Never trust the client

The player owns their machine and can change everything on it. So a client that says "I hit him" can lie.

**Rule:** the client sends *what the player wants to do*, not *what happened*.

| Bad message | Good message |
|---|---|
| "My position is (500, 20)" | "I hold right" |
| "I have 9,999 gold" | "I sell the sword" |
| "I hit player 7" | "I fired at this time in this direction" |

The server checks: can this player move so fast? Do they own the sword? Was there a wall?

And do not *send* what the player may not know. If the client knows where the hidden enemy stands, a cheat can show it. Send only what can be seen or heard.

### State or inputs?

There are two basic ways to keep machines the same.

**Send the state.** The server sends where things are, many times per second. An error repairs itself with the next message. The cost grows with the number of things.

**Send only the inputs.** Every machine calculates the same game from the same inputs. This is **lockstep**. Ten thousand soldiers cost no more than ten. But the calculation must be *exactly* equal on all machines, and the game must wait for the slowest player. One different bit, and the worlds drift apart: a **desync**.

**Worked example.** 1,000 units, 12 bytes each, 20 times per second: 1,000 × 12 × 20 = 240,000 bytes per second for each player. Inputs of 4 players, 8 bytes each, 20 times per second: 640 bytes per second.

---

## III. Hiding the Delay

### Prediction

With 100 ms ping, a naive game moves your hero a tenth of a second after you press. That feels like mud.

**Client-side prediction:** your machine moves the hero *at once*, on the assumption that the server will agree. It also remembers each input with a number.

**Reconciliation:** the server's answer comes later: "After input 57 you were at 10.0." Your machine takes this as true and replays inputs 58, 59 and 60 on top.

**Worked example.** You move 1 metre per input. You are at input 60 and see yourself at 13.0. The server says: at input 57 you were at 10.0. Replay three inputs: 13.0. No visible correction. Now suppose an ice wall stopped you: the server says 9.0 at input 57. Replay gives at most 12.0 and you are pulled back. That jump is called **rubber banding**.

```mermaid
sequenceDiagram
  participant C as You
  participant S as Server
  C->>C: move at once
  C->>S: input 57
  S->>S: check, move
  S->>C: at 57 you were here
  C->>C: replay 58 to 60
```

### Showing the others

You can predict yourself, because you know your inputs. You do not know those of others. Their positions come perhaps 20 times per second, and your screen draws 60.

| Method | How it draws others | Price |
|---|---|---|
| **Interpolation** | a little *in the past*, between two positions that you really know | smooth and correct, but late, often by about 100 ms |
| **Extrapolation** | continues their last movement into the future | not late, but wrong at every turn: they jump back |

Most action games interpolate people and extrapolate things that move predictably, such as ships.

**The strange result:** you see *yourself* in the present and *everyone else* in the past. Two players never see the same world at the same moment.

### Turning back the clock

You aim at a runner and fire. On your screen it is a clear hit. But you saw the runner where they were 150 ms ago. On the server they are already 1 metre further.

**Lag compensation:** the server keeps the positions of the last second. When your shot arrives, it calculates what you *saw*, moves the others back, tests the shot, and returns to the present.

**Worked example.** The runner moves 7 m/s. Your message needs 50 ms, and you see others 100 ms in the past: 150 ms in total. 7 × 0.15 = 1.05 metres. Without compensation you must aim a metre ahead of the picture.

The price is paid by the runner: they are already behind the wall, and still they are hit. Games limit how far the clock may go back, because otherwise a player with a bad connection has an advantage.

### Rollback

Fighting games use inputs only, and every frame counts. The older method, **delay-based**, waits for the other player's input before it draws. On a bad line the game stutters.

**Rollback** does not wait. It guesses that the other player keeps doing the same as before, which is true in most frames. If the guess was wrong, it goes back to the last sure state, calculates the frames again with the right input, and continues, all in one frame.

**Worked example.** 60 frames per second, 100 ms from press to arrival: 6 frames. If the guess fails, the machine must calculate 6 frames again *and* the new one within 16.7 ms: about 2.4 ms for each. Many teams add 2 or 3 frames of steady input delay, so that fewer frames must be repeated. An article on the game *Killer Instinct* describes a fixed delay of 3 frames and says that players could play at a ping close to 200 ms (Infil 2019).

It demands a game that can be saved, repeated and calculated exactly the same. Plan it on the first day.

### Which method when?

| Game | Good starting point |
|---|---|
| Cards, board games | server with turns; delay does not matter |
| Shared building with friends | server state, predict yourself |
| Shooter | server state, prediction, interpolation, lag compensation |
| Fighting, two players | rollback |
| Strategy with armies | lockstep |
| Large world | server state, send only what is near |
| Racing | state, extrapolation, soft corrections |

And design can hide what code cannot. A short wind-up before a spell gives the message time to travel. A sparkle that starts at once says "I heard you", while the real effect waits for the server.

---

## IV. People

### Fair matches

**Matchmaking** puts players together. It balances three wishes that fight each other: similar skill, short waiting, low latency. With few players online you cannot have all three.

Skill is often measured with a **rating** such as Elo, invented for chess. The expected result of A against B is 1 ÷ (1 + 10^((B − A) ÷ 400)).

**Worked example.** A has 1,600 and B 1,400. A is expected to win 1 ÷ (1 + 10^(−0.5)) ≈ 76% of the time. If A wins, A gains few points; if B wins, B gains many.

**The empty room** is what kills most small online games. If 200 people own the game and 5% are online, that is 10 people in the whole world. Plan for it: computer opponents, play with friends by code, fixed evenings, asynchronous modes.

### Players who cooperate, players who hurt

Rules make behaviour. If only the last hit gives points, friends steal from each other. If the one who heals gets nothing, nobody heals.

Design for good company:

- **Reward help** as clearly as victory.
- **Let people speak without words:** marks on the map, gestures, ready sentences. These also work across languages, and are harder to misuse.
- **Mute, block and report** with one press, from the first day.
- **Limit the harm of one person:** no blocking of doors, no damage to friends in open groups.
- **Real people must read reports.** Filters find words and miss cruelty.

If children may play, there are legal duties about data and contact with strangers. Decide early if you need free chat at all. Many games do well without it.

### The running costs

A single-player game is finished one day. An online game is a service: servers, updates, attacks, support, moderation.

**Worked example.** One server process holds 10 players and costs $0.05 per hour. With 500 players at the same time, you need 50: $2.50 per hour, or about $1,800 per month. If players come for one evening and then only 20 stay, you still need the system around it.

Also plan the end. What happens when you switch the servers off? Fair choices: local play that keeps working, or a server that players can run themselves.

**Test early with a bad network.** Tools can add 150 ms, jitter and 3% loss on your own table. An agent can run four clients and a server on one machine and report each difference between them. Play with this setting *every day*, because at zero delay everything seems to work.

---

## V. How We Know

- **Physics** sets the minimum delay. You can calculate it from the distance.
- **Experiments** add delay and measure results. Claypool and Claypool (2006) brought many together. The limits come from older games and mostly from students.
- **Developers' reports** explain the methods with real games: prediction and rewind in shooters, rollback in fighting games.
- **Your own measurements** of ping, loss and corrections per minute show what your players meet.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A faster connection removes lag." | More bandwidth does not shorten the distance. |
| "Multiplayer can be added at the end." | It changes how every part of the game works. Decide at the start. |
| "The game on my screen is the true game." | You see yourself now and the others in the past. |
| "Rollback is simply better." | It needs exact repeats and fast calculation. For large worlds other methods fit. |
| "Cheating is only a problem of big games." | Any game with a list of best scores will meet it. |
| "If it works on my network, it works." | At home there is almost no delay or loss. Test with a bad network. |

---

## VII. Open Questions

- **Streaming whole games** from a data centre keeps the code and the hidden state away from the player, so many cheats stop working. Programs that watch the picture and press buttons still do. And each press gets the full delay.
- **Can models predict other players better?** "Repeats the last input" is hard to beat for a few frames. Learned guesses are being tested.
- **How do you keep people kind at large scale?** Automatic moderation of voice and text is spreading, and its mistakes hurt people too.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.multiplayer` to record how you did and schedule reviews.

1. [recall] Name three things that go wrong on a network.
   <details><summary>Answer</summary>

   Latency, jitter and packet loss.
   </details>

2. [apply] Two cities are 8,000 kilometres apart. What is the lowest possible round-trip time in fibre?
   <details><summary>Answer</summary>

   16,000 ÷ 200,000 = 0.08 seconds, or 80 ms.
   </details>

3. [explain] Why does the client send "I hold right" and not "I am at 500"?
   <details><summary>Answer</summary>

   The client can lie about results. The server can check a wish against the rules.
   </details>

4. [apply] The server says you were at 20 after input 100. You have since made inputs 101 to 104, each 0.5 metres. Where are you?
   <details><summary>Answer</summary>

   At 22.
   </details>

5. [misconception] "He was behind the wall when I was hit, so the other player cheats." What else can it be?
   <details><summary>Answer</summary>

   Lag compensation. The shooter saw the target before it reached the wall.
   </details>

6. [explain] Why does lockstep suit armies but not a large open world?
   <details><summary>Answer</summary>

   Its cost does not grow with the number of units, but all machines must calculate everything and wait for the slowest.
   </details>

7. [apply] Rollback must repeat 4 frames and calculate 1 new one in 16.7 ms. How long may one frame take?
   <details><summary>Answer</summary>

   16.7 ÷ 5 ≈ 3.3 ms.
   </details>

8. [recall] Which three wishes does matchmaking balance?
   <details><summary>Answer</summary>

   Similar skill, short waiting and low latency.
   </details>

---

## Key References

- **Claypool, M., and Claypool, K. (2006).** "Latency and Player Actions in Online Games." *Communications of the ACM* 49(11). https://ftp.cs.wpi.edu/pub/techreports/pdf/06-13.pdf
- **Glazer, J., and Madhav, S. (2015).** *Multiplayer Game Programming.* Addison-Wesley.
- **Infil (2019).** "Netcode, part 4: Fightin' Words." October 16, 2019. https://words.infil.net/w02-netcode-p4.html
- **Gambetta, G. (n.d.).** "Fast-Paced Multiplayer." https://www.gabrielgambetta.com/client-server-game-architecture.html
- **Bernier, Y. (2001).** "Latency Compensating Methods in Client/Server In-game Protocol Design and Optimization." Valve. https://developer.valvesoftware.com/wiki/Latency_Compensating_Methods_in_Client/Server_In-game_Protocol_Design_and_Optimization
- **Bettner, P., and Terrano, M. (2001).** "1500 Archers on a 28.8: Network Programming in Age of Empires and Beyond." GDC 2001.

---

## Glossary

| Term | Definition |
|------|------------|
| **Latency** | The time that a message needs. |
| **Ping** | The time there and back. |
| **Jitter** | Changes in latency from message to message. |
| **Packet loss** | Messages that never arrive. |
| **Bandwidth** | The amount of data per second. |
| **Asynchronous** | Playing with others at different times. |
| **Authority** | The right to decide the true state. |
| **Clients** | The machines of the players. |
| **Peer to peer** | A connection in which all machines are equal. |
| **Lockstep** | All machines calculate the same game from the same inputs. |
| **Desync** | Worlds on two machines that have drifted apart. |
| **Client-side prediction** | Moving your own character at once, before the server answers. |
| **Reconciliation** | Taking the server's state and replaying later inputs. |
| **Rubber banding** | Being pulled back by a correction. |
| **Interpolation** | Drawing others between two known past positions. |
| **Extrapolation** | Continuing a last known movement into the future. |
| **Lag compensation** | Testing a shot against what the shooter saw. |
| **Rollback** | Guessing inputs, and calculating again when the guess was wrong. |
| **Matchmaking** | Putting players together. |
| **Rating** | A number that estimates a player's skill. |
