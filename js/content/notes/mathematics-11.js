import { notes } from './make.js';
export default notes(String.raw`
# 1
## What counts as a set
A set is a collection where you can say for sure whether something belongs to it. "Even numbers below 10" is a set. "Good songs" is not, because people disagree.
Roster form lists the members: {2, 4, 6, 8}. Set-builder form gives the rule: {x : x is an even natural number below 10}. Order and repetition do not matter. The empty set has no members.
## Subsets and intervals
A is a subset of B if every member of A is also in B. A set with $n$ members has $2^n$ subsets, because each member is either in or out. The empty set is a subset of every set.
An interval is a set of real numbers. $[a, b]$ includes both ends, $(a, b)$ includes neither, and $[a, b)$ includes only $a$.
Ex: {1, 2} has $2^2 = 4$ subsets: the empty set, {1}, {2} and {1, 2}.
## Union, intersection, difference
$A \cup B$ is everything in A or B or both. $A \cap B$ is what they share. $A - B$ is what is in A but not in B. $A'$ is everything outside A. De Morgan's laws: $(A \cup B)' = A' \cap B'$ and $(A \cap B)' = A' \cup B'$.
Pic: Draw a rectangle for all the objects and two circles that overlap. The overlap is the intersection. Both circles together are the union. The left moon shape is $A - B$. Everything outside the left circle is $A'$.
## Counting with sets
When you add the sizes of two sets, the shared part is counted twice, so take it away once: $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.
Ex: In a class, 20 like tea, 15 like coffee and 5 like both. Those who like at least one: $20 + 15 - 5 = 30$.
# 2
## Ordered pairs and products
In an ordered pair the order matters, so (1, 2) and (2, 1) are different. $A \times B$ is the set of all pairs with the first from A and the second from B. If A has $m$ members and B has $n$, the product has $mn$.
## Relations
A relation from A to B is any subset of $A \times B$. The domain is the set of first members used, the range is the set of second members used, and the co-domain is all of B. There are $2^{mn}$ possible relations.
Ex: On {1, 2, 3}, "is less than" is the relation {(1, 2), (1, 3), (2, 3)}. Domain {1, 2}, range {2, 3}.
## Functions
A function gives each input exactly one output. Two inputs may share an output, but one input cannot have two outputs.
Pic: On a graph, imagine sliding a vertical line across. If it ever cuts the curve at two points, the curve is not a function. A circle fails this test; a parabola $y = x^2$ passes.
## Domain and standard graphs
To find a domain, leave out values that make a denominator zero or put a negative number under a square root.
$|x|$ is a V shape, never negative. The greatest integer function $[x]$ is a staircase: $[2.7] = 2$ and $[-1.3] = -2$. The signum function takes only the values $-1$, 0 and 1.
Ex: For $f(x) = \sqrt{9 - x^2}$ we need $9 - x^2 \ge 0$. So the domain is $[-3, 3]$ and the range is $[0, 3]$.
Functions add, subtract, multiply and divide point by point, on the common domain.
# 3
## Radians
One radian is the angle at the centre that cuts an arc equal to the radius. A full turn is $2\pi$ radians, so $\pi$ radians = 180°. Multiply degrees by $\frac\pi{180}$. Arc length $l = r\theta$, with $\theta$ in radians.
Ex: 75° $= 75 \times \frac\pi{180} = \frac{5\pi}{12}$.
## The unit circle
Pic: Draw a circle of radius 1. Start at (1, 0) and turn anticlockwise through angle $x$. The point you reach is $(\cos x, \sin x)$.
This gives the signs in each quadrant. First: all positive. Second: sin. Third: tan. Fourth: cos. It also shows that sin and cos lie between $-1$ and 1 and repeat every $2\pi$. tan repeats every $\pi$, and has breaks at odd multiples of $\frac\pi2$.
## Sum and difference
$\sin(x \pm y) = \sin x\cos y \pm \cos x\sin y$. $\cos(x \pm y) = \cos x\cos y \mp \sin x\sin y$. Notice that the sign flips for cos. $\tan(x + y) = \frac{\tan x + \tan y}{1 - \tan x\tan y}$.
Ex: $\sin75^\circ = \sin(45^\circ + 30^\circ) = \frac1{\sqrt2}\cdot\frac{\sqrt3}2 + \frac1{\sqrt2}\cdot\frac12 = \frac{\sqrt3 + 1}{2\sqrt2}$.
## Double and triple angles
Put $y = x$ in the sum formulas. $\sin2x = 2\sin x\cos x$. $\cos2x = \cos^2x - \sin^2x = 2\cos^2x - 1 = 1 - 2\sin^2x$. Also $\sin3x = 3\sin x - 4\sin^3x$ and $\cos3x = 4\cos^3x - 3\cos x$.
Ex: If $\sin x = \frac35$ with $x$ acute, $\cos x = \frac45$ and $\sin2x = 2\cdot\frac35\cdot\frac45 = \frac{24}{25}$.
# 4
## Why we need i
No real number has square $-1$, so $x^2 + 1 = 0$ has no real root. We define $i$ with $i^2 = -1$. Powers of $i$ repeat in a cycle of four: $i, -1, -i, 1$.
Ex: $i^{39}$: 39 leaves remainder 3 when divided by 4, so $i^{39} = i^3 = -i$.
## Working with a + ib
Add real parts together and imaginary parts together. Multiply like brackets and replace $i^2$ by $-1$. Two complex numbers are equal only when both parts match.
Ex: $(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i$.
## Conjugate and division
The conjugate of $z = a + ib$ is $\bar z = a - ib$. The product $z\bar z = a^2 + b^2 = |z|^2$ is real. To divide, multiply the top and bottom by the conjugate of the bottom.
Ex: $\frac{1 + i}{1 - i} = \frac{(1 + i)^2}{2} = \frac{2i}2 = i$.
## The Argand plane
Pic: Draw axes: real across and imaginary up. Mark $3 + 4i$ at (3, 4). Its distance from the origin is the modulus, $\sqrt{9 + 16} = 5$. The conjugate $3 - 4i$ is its mirror image in the real axis.
A quadratic with real coefficients and negative discriminant has two complex roots which are conjugates.
Ex: $x^2 + 2x + 5 = 0$: $x = \frac{-2 \pm \sqrt{-16}}2 = -1 \pm 2i$.
# 5
## Rules for inequalities
You may add or subtract any number on both sides. You may multiply or divide by a positive number. If you multiply or divide by a negative number, turn the sign round.
Why? $2 < 5$ is true, but multiplying by $-1$ gives $-2$ and $-5$, and $-2 > -5$.
Ex: $5 - 3x \le 11$. Take away 5: $-3x \le 6$. Divide by $-3$ and flip: $x \ge -2$.
## Showing the answer
Pic: Draw a number line. Use a filled dot if the end is included ($\le$ or $\ge$) and an empty dot if not. Then shade the side that works.
For natural numbers or integers, the answer is a list of separate points, not a shaded line.
## Double inequalities
Do the same thing to all three parts.
Ex: $-3 < 2x + 1 \le 7$. Take away 1: $-4 < 2x \le 6$. Halve: $-2 < x \le 3$, or the interval $(-2, 3]$.
## Word problems
"At least" means $\ge$ and "at most" means $\le$.
Ex: Marks of 62 and 48 in two tests. What third mark gives an average of at least 60? $\frac{62 + 48 + x}3 \ge 60$, so $x \ge 70$.
# 6
## The counting principle
If one choice can be made in $m$ ways and, after it, another in $n$ ways, both can be made in $m \times n$ ways. Use multiplication for "and", addition for "or".
Ex: With 3 shirts and 4 trousers there are $3 \times 4 = 12$ outfits.
Pic: Draw a tree. From the start draw 3 branches for shirts. From each, draw 4 branches for trousers. Count the 12 tips.
## Permutations: order matters
$n! = n(n - 1)\ldots1$ and $0! = 1$. Placing $r$ out of $n$ different things in order: $^nP_r = \frac{n!}{(n - r)!}$. If some things are alike, divide by the factorial of each group.
Ex: Arrangements of the letters of LEVEL: 5 letters with L twice and E twice: $\frac{5!}{2!2!} = 30$.
## Combinations: order does not matter
$^nC_r = \frac{n!}{r!(n - r)!}$. A combination is a permutation with the $r!$ orders counted as one. Also $^nC_r = {}^nC_{n-r}$ and $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$.
Ex: A team of 3 from 8 players: $^8C_3 = 56$. Choosing a captain, a vice-captain and a keeper from 8: $^8P_3 = 336$.
## Problems with conditions
Deal with the strict condition first. To keep people together, tie them into one block. To keep them apart, seat the others first and use the gaps. "At least one" is often easier as total − none.
Ex: 5 people in a row with two friends together: treat them as one block, $4! \times 2! = 48$.
# 7
## Pascal's triangle
For small powers you do not need a formula. Each row of the triangle gives the coefficients of the next power, and you build a row by adding neighbours of the row above. The row that starts 1, 5 is for power 5.
Pic: Write 1 at the top. Start and end each row with 1. Every other number is the sum of the two above it: 1 1, then 1 2 1, then 1 3 3 1, then 1 4 6 4 1. These are the coefficients of $(a + b)^n$.
## The theorem
$(a + b)^n = \sum_{r=0}^n {}^nC_ra^{n-r}b^r$. There are $n + 1$ terms. The power of $a$ goes down, the power of $b$ goes up, and they always add to $n$. $^nC_r$ appears because we choose which $r$ brackets give a $b$.
Ex: $(x + 2)^4 = x^4 + 8x^3 + 24x^2 + 32x + 16$.
## Signs and special cases
For $(a - b)^n$ the signs go plus, minus, plus. Put $a = b = 1$ and you get: sum of all coefficients $= 2^n$.
Any one term is $T_{r+1} = {}^nC_ra^{n-r}b^r$. Note that $r$ is one less than the number of the term.
Ex: The third term of $(2x + 1)^5$ has $r = 2$: $^5C_2(2x)^3 = 80x^3$.
## Quick calculations
Split a number near a round number.
Ex: $(98)^3 = (100 - 2)^3 = 1000000 - 60000 + 1200 - 8 = 941192$. And $(1.01)^{10} > 1 + 10 \times 0.01 = 1.1$, using only two terms.
# 8
## Arithmetic mean
The AM of $a$ and $b$ is $\frac{a + b}2$. To put $n$ numbers between $a$ and $b$ so that all form an AP, use $d = \frac{b - a}{n + 1}$.
## Geometric progression
Each term is the one before times a fixed ratio $r$. So $a_n = ar^{n-1}$. To test a list, divide each term by the one before it.
Ex: 3, 6, 12 … has $r = 2$. The 8th term is $3 \times 2^7 = 384$.
## Sum of a GP
Write $S$, multiply by $r$, and subtract: nearly every term cancels. $S_n = \frac{a(r^n - 1)}{r - 1}$ for $r \ne 1$.
If $|r| < 1$, $r^n$ goes towards 0 and the infinite sum is $S = \frac a{1 - r}$.
Ex: $1 + \frac12 + \frac14 + \ldots = \frac1{1 - \frac12} = 2$. And $0.777\ldots = \frac{0.7}{1 - 0.1} = \frac79$.
Pic: Take a square of area 1. Shade half, then half of what is left, then half again. The shading gets closer and closer to the full square but never passes it.
## GM and AM
The GM of two positive numbers is $\sqrt{ab}$. AM ≥ GM always, because $\frac{a + b}2 - \sqrt{ab} = \frac{(\sqrt a - \sqrt b)^2}2 \ge 0$. They are equal only when $a = b$.
Ex: For 4 and 16, AM = 10 and GM = 8.
# 9
## Slope
Slope tells how steep a line is: $m = \tan\theta = \frac{y_2 - y_1}{x_2 - x_1}$. Rising lines have positive slope, falling ones negative, flat ones zero. A vertical line has no slope.
Parallel lines have equal slopes. For perpendicular lines $m_1m_2 = -1$. The acute angle between two lines is $\tan\theta = \left|\frac{m_2 - m_1}{1 + m_1m_2}\right|$.
## Forms of the equation
Point–slope: $y - y_1 = m(x - x_1)$. Two-point: use the slope of the two points in it. Slope–intercept: $y = mx + c$. Intercept: $\frac xa + \frac yb = 1$. General: $Ax + By + C = 0$, with slope $-\frac AB$. Choose the form that fits the facts you have.
Ex: The line through (1, 2) and (3, 8): $m = 3$, so $y - 2 = 3(x - 1)$, or $y = 3x - 1$.
Pic: For $y = 2x + 1$, start at height 1 on the y-axis. Go 1 step right and 2 steps up, and repeat. Join the points.
## Distance of a point from a line
$d = \frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}}$. Bring the equation to the general form first. Between parallel lines, $d = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}$, with the same A and B in both.
Ex: From (2, 3) to $3x + 4y - 8 = 0$: $\frac{|6 + 12 - 8|}5 = 2$ units.
# 10
## Slicing a cone
All four curves come from cutting a double cone with a flat plane. Only the angle of the cut changes. That is why they are called conic sections and why their equations look alike: each one has squares of $x$ or $y$ in it.
Pic: Take a double cone, like two ice-cream cones tip to tip. Cut straight across: a circle. Tilt a little: an ellipse. Tilt until the cut is parallel to the slanting side: a parabola. Cut steeply through both cones: a hyperbola with two branches.
## Circle
All points at distance $r$ from the centre $(h, k)$: $(x - h)^2 + (y - k)^2 = r^2$.
Ex: $x^2 + y^2 - 4x + 6y - 3 = 0$. Complete the squares: $(x - 2)^2 + (y + 3)^2 = 16$. Centre $(2, -3)$, radius 4.
## Parabola
Each point is as far from the focus as from a fixed line, the directrix. For $y^2 = 4ax$, focus $(a, 0)$, directrix $x = -a$ and latus rectum $4a$. The squared letter tells you the axis: $y^2$ opens sideways and $x^2$ opens up or down.
Ex: $y^2 = 12x$ gives $a = 3$, so focus (3, 0) and latus rectum 12.
## Ellipse
The sum of distances from two foci is constant, $2a$. $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $a > b$. $c^2 = a^2 - b^2$, foci $(\pm c, 0)$, $e = \frac ca < 1$ and latus rectum $\frac{2b^2}a$. The larger number below shows the long axis.
Ex: $\frac{x^2}{25} + \frac{y^2}9 = 1$: $c = 4$, foci $(\pm4, 0)$, $e = 0.8$.
## Hyperbola
The difference of distances from the foci is constant. $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, with $c^2 = a^2 + b^2$ and $e > 1$. Here the positive term shows the axis, whichever number is larger.
Ex: $\frac{x^2}9 - \frac{y^2}{16} = 1$: $c = 5$, $e = \frac53$.
# 11
## Axes and octants
Three lines at right angles meet at the origin: the x, y and z axes. Two axes make a plane, so there are three coordinate planes. These cut space into eight octants.
Pic: Look at a corner of your room. The two floor edges are the x and y axes and the vertical edge is the z axis. The floor is the XY-plane and the two walls are the other planes.
A point is $(x, y, z)$. Each number is the distance from one plane. On the x-axis, $y = z = 0$. In the XY-plane, $z = 0$.
Ex: The point $(-2, 3, 5)$ has only $x$ negative, so it is in the second octant. Its distance from the XY-plane is 5.
## Distance formula
Use Pythagoras twice: $PQ = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$.
Ex: From (1, 2, 3) to (3, 5, 9): $\sqrt{4 + 9 + 36} = 7$.
## Using distances
Three points are in one line if two of the distances add to the third. A triangle is right-angled if the squares of two sides add to the square of the third. A point equally far from A and B lies on a plane: set $PA^2 = PB^2$ and simplify.
Ex: A(0, 0, 0), B(1, 1, 1), C(3, 3, 3): AB $= \sqrt3$, BC $= 2\sqrt3$ and AC $= 3\sqrt3$. So they are in one line.
# 12
## The idea of a limit
A limit is the value that $f(x)$ gets close to as $x$ gets close to $a$. What happens exactly at $a$ does not matter. The limit exists only if the left side and right side give the same value.
Pic: Two people walk along a curve towards the same point, one from the left and one from the right. If they meet at the same height, the limit is that height, even if there is a hole there.
## Finding limits
First put $x = a$. If you get a number, that is the answer. If you get $\frac00$, factorise and cancel, or rationalise.
Ex: $\lim_{x\to3}\frac{x^2 - 9}{x - 3} = \lim_{x\to3}(x + 3) = 6$.
Standard limits: $\lim_{x\to a}\frac{x^n - a^n}{x - a} = na^{n-1}$, $\lim_{x\to0}\frac{\sin x}x = 1$ (x in radians), $\lim_{x\to0}\frac{e^x - 1}x = 1$ and $\lim_{x\to0}\frac{\log(1 + x)}x = 1$.
Ex: $\lim_{x\to0}\frac{\sin5x}{3x} = \frac53\lim_{x\to0}\frac{\sin5x}{5x} = \frac53$.
## The derivative
$f'(x) = \lim_{h\to0}\frac{f(x + h) - f(x)}h$. It is the slope of the tangent and also the rate of change. If $x$ is distance and $t$ is time, $\frac{dx}{dt}$ is speed.
Ex: For $f(x) = x^2$: $\frac{(x + h)^2 - x^2}h = 2x + h$, which becomes $2x$.
## Rules
$\frac d{dx}x^n = nx^{n-1}$, $\frac d{dx}\sin x = \cos x$, $\frac d{dx}\cos x = -\sin x$. Product: $(uv)' = u'v + uv'$. Quotient: $\left(\frac uv\right)' = \frac{u'v - uv'}{v^2}$.
Ex: $\frac d{dx}(x^2\sin x) = 2x\sin x + x^2\cos x$.
# 13
## Why we measure spread
Two teams may have the same average, but one may be steady and the other up and down. Measures of spread show this. Range = largest − smallest. It is quick but uses only two values.
Pic: Mark the scores 49, 50, 51 on one number line and 10, 50, 90 on another. Both have mean 50, but the second is spread far wider.
## Mean deviation
Find the distance of each value from the mean (or median), ignore the signs, and take the average: $\frac{\sum f_i|x_i - \bar x|}N$. It is smallest when measured from the median.
Ex: For 2, 4, 6, 8 the mean is 5. Distances: 3, 1, 1, 3. Mean deviation = 2.
## Variance and standard deviation
Instead of dropping signs, square the distances: $\sigma^2 = \frac{\sum f_i(x_i - \bar x)^2}N$. The standard deviation is the square root, so it has the same unit as the data. The shortcut is $\sigma^2 = \frac{\sum f_ix_i^2}N - \bar x^2$.
Ex: For 2, 4, 6, 8: $\frac{4 + 16 + 36 + 64}4 - 25 = 5$, so $\sigma = \sqrt5 \approx 2.24$.
## What changes it
Adding the same number to every value moves the data but keeps the spread. Multiplying every value by $k$ makes the variance $k^2$ times and the standard deviation $|k|$ times. For grouped data, use the class marks as $x_i$.
# 14
## Sample space and events
The sample space S is the set of all outcomes. An event is any subset of it. A simple event has one outcome, and a compound event has more.
Events are sets, so set language works: "not A" is $A'$, "A or B" is $A \cup B$, and "A and B" is $A \cap B$.
## Two special ideas
Mutually exclusive: the events cannot happen together, $A \cap B = \emptyset$. Exhaustive: together they cover everything, $A \cup B \cup \ldots = S$.
Ex: On a die, "even" and "odd" are both mutually exclusive and exhaustive. "Even" and "more than 3" are neither: 4 and 6 are in both, and 1 and 3 are in none.
## Axioms
Every probability is at least 0. $P(S) = 1$. For mutually exclusive events, probabilities add. From these we get $P(A') = 1 - P(A)$ and $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
Pic: Think of a dartboard with total area 1. The probability of an event is the area of its region. If two regions overlap, adding them counts the overlap twice.
Ex: One card is drawn. P(king or heart) $= \frac4{52} + \frac{13}{52} - \frac1{52} = \frac4{13}$.
## Using combinations
When several things are picked at once, count with $^nC_r$.
Ex: Two balls are drawn from 3 red and 2 blue. P(both red) $= \frac{^3C_2}{^5C_2} = \frac3{10}$.
`);
