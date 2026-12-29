import { notes } from './make.js';
export default notes(String.raw`
# 1
## Every number is built from primes
A prime number has exactly two factors: 1 and itself. The Fundamental Theorem of Arithmetic says that every whole number bigger than 1 is either a prime or a product of primes, and that this product is unique apart from the order of the factors. Think of primes as the building blocks of numbers.
To find the prime factors, keep dividing by the smallest prime that works: 2, then 3, then 5, and so on, until 1 is left.
Ex: $360 = 2 \times 180 = 2^3 \times 3^2 \times 5$. No other set of primes multiplies to 360.
Pic: Draw a factor tree. Write 360 at the top, split it into two branches (2 and 180), then split 180, and go on until every branch ends in a prime. Circle the primes at the ends.
## HCF and LCM from prime factors
For the HCF, take only the primes that both numbers share, each with its smallest power. For the LCM, take every prime that appears, each with its largest power. For two numbers, HCF × LCM = product of the numbers. This shortcut does not work for three numbers.
Ex: $12 = 2^2 \times 3$ and $18 = 2 \times 3^2$. HCF $= 2 \times 3 = 6$, LCM $= 2^2 \times 3^2 = 36$. Check: $6 \times 36 = 216 = 12 \times 18$.
## Proving that √2 is irrational
We use proof by contradiction: assume the opposite, then show it leads to something impossible.
Step 1: suppose $\sqrt2 = \frac ab$, where $a$ and $b$ have no common factor. Step 2: squaring gives $a^2 = 2b^2$, so 2 divides $a^2$, and therefore 2 divides $a$. Step 3: write $a = 2c$. Then $4c^2 = 2b^2$, so $b^2 = 2c^2$ and 2 divides $b$ too. Step 4: now $a$ and $b$ share the factor 2, which breaks Step 1. So $\sqrt2$ is irrational. The same steps work for $\sqrt3$ and $\sqrt5$.
Ex: To show $5 - \sqrt3$ is irrational, suppose it equals a rational number $r$. Then $\sqrt3 = 5 - r$ would be rational, which is false.
# 2
## What a zero means
A zero of a polynomial $p(x)$ is a value of $x$ that makes $p(x) = 0$. On a graph, it is the $x$-value where the curve meets the x-axis. A linear polynomial has one zero. A quadratic has at most two, and a cubic at most three.
Pic: Sketch a U-shaped curve (a parabola) for a quadratic. If it cuts the x-axis twice there are two zeros. If it just touches, the two zeros are equal. If it stays above or below the axis, there are no real zeros. The curve opens upward when $a > 0$ and downward when $a < 0$.
## Zeros and coefficients
For $ax^2 + bx + c$ with zeros $\alpha$ and $\beta$: the sum is $\alpha + \beta = -\frac ba$ and the product is $\alpha\beta = \frac ca$. Watch the minus sign in the sum. Many mistakes happen there.
Ex: $x^2 - 5x + 6 = (x - 2)(x - 3)$, so the zeros are 2 and 3. Sum $= 5 = -\frac{(-5)}{1}$ and product $= 6 = \frac61$. Both match.
## Making a quadratic from its zeros
If you know the sum $S$ and the product $P$, one such polynomial is $x^2 - Sx + P$. Any non-zero multiple of it has the same zeros, so the answer is not the only one.
Ex: For sum $-3$ and product 2, the polynomial is $x^2 + 3x + 2$. Its zeros are $-1$ and $-2$.
# 3
## Two lines, three cases
Each linear equation in two variables is a straight line. Solving a pair means finding the point that lies on both lines.
Lines may cross at one point (one solution), be parallel (no solution), or be the same line (infinitely many solutions). A pair with at least one solution is called consistent.
Compare the ratios for $a_1x + b_1y + c_1 = 0$ and $a_2x + b_2y + c_2 = 0$. If $\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$, there is one solution. If $\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$, there is none. If all three ratios are equal, there are infinitely many.
Pic: Draw three small graphs side by side: an X shape (crossing lines), two railway tracks (parallel lines), and one thick line (two lines on top of each other).
## Substitution
Use one equation to write $x$ in terms of $y$ (or the other way). Put this in the second equation, so that only one unknown is left. Best when a coefficient is 1.
Ex: $x + y = 7$ and $2x - y = 2$. From the first, $y = 7 - x$. Then $2x - 7 + x = 2$, so $x = 3$ and $y = 4$.
## Elimination
Multiply the equations so that one variable has equal coefficients. Add or subtract to remove it.
Ex: $3x + 2y = 11$ and $2x + 3y = 9$. Multiply by 3 and 2: $9x + 6y = 33$ and $4x + 6y = 18$. Subtract: $5x = 15$, so $x = 3$ and $y = 1$.
## Word problems
Name the two unknowns first, write one equation for each fact, solve, and check the answer in the words of the question. For a two-digit number with digits $x$ (tens) and $y$ (units), the number is $10x + y$, and with digits reversed it is $10y + x$.
# 4
## The standard form
A quadratic equation is $ax^2 + bx + c = 0$ with $a \ne 0$. Always bring every term to one side before you start. A root is a value of $x$ that makes the equation true.
## Factorisation
Split the middle term into two parts whose sum is $b$ and whose product is $a \times c$. Then group and take out common factors. If a product is zero, at least one factor is zero.
Ex: $2x^2 - 7x + 3 = 0$. Here $a \times c = 6$, and $-6 - 1 = -7$. So $2x^2 - 6x - x + 3 = 0$, then $2x(x - 3) - 1(x - 3) = 0$. The roots are $3$ and $\frac12$.
## The quadratic formula
When factors are hard to see, use $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. The part $D = b^2 - 4ac$ is the discriminant. If $D > 0$, there are two different real roots. If $D = 0$, there are two equal real roots. If $D < 0$, there are no real roots.
Ex: For $x^2 - 4x + k = 0$ to have equal roots, $16 - 4k = 0$, so $k = 4$.
Pic: Sketch three U-shaped curves. One cuts the x-axis twice ($D > 0$), one just touches it ($D = 0$) and one floats above it ($D < 0$). The roots are the points where the curve meets the axis.
## Daily-life problems
These lead to a quadratic when two unknown amounts are multiplied: length and breadth, or speed and time. You usually get two roots. Reject the one that makes no sense, such as a negative length.
Ex: A garden is 3 m longer than it is wide and has area 40 m². If the width is $x$, then $x(x + 3) = 40$, so $x^2 + 3x - 40 = 0$ and $x = 5$ or $-8$. The width is 5 m.
# 5
## What makes an AP
In an arithmetic progression, each term is the one before it plus a fixed number $d$, the common difference. $d$ can be positive, negative or zero. To test a list, subtract each term from the next: all the differences must be the same.
Ex: 7, 4, 1, −2 … is an AP with $d = -3$. But 1, 4, 9, 16 is not, because the differences are 3, 5 and 7.
## The nth term
To reach the nth term you start from $a$ and take $n - 1$ steps, not $n$. So $a_n = a + (n - 1)d$.
Ex: Which term of 3, 8, 13 … is 78? $78 = 3 + (n - 1)5$, so $n - 1 = 15$ and $n = 16$.
Pic: Think of a staircase. The first step has height $a$, and every next step rises by $d$. On the nth step you have climbed $n - 1$ rises after the first one.
## Sum of n terms
Write the sum forwards and backwards and add. Every pair gives $a + l$, where $l$ is the last term. There are $n$ such pairs, so $2S = n(a + l)$. This gives $S_n = \frac n2(a + l) = \frac n2[2a + (n - 1)d]$. Also, $a_n = S_n - S_{n-1}$.
Ex: Sum of the first 100 whole numbers $= \frac{100}{2}(1 + 100) = 5050$.
# 6
## Distance formula
Draw a right triangle between two points. Its sides are the difference of the x-values and the difference of the y-values. By Pythagoras, $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. The order of the points does not matter, because squares remove the sign.
Ex: From (1, 2) to (4, 6): $\sqrt{3^2 + 4^2} = 5$ units.
Pic: Plot the two points. From the lower one go straight across, then straight up to the other. The slanting line is the hypotenuse and is the distance.
## Naming a shape
Find all the sides, and the diagonals too when needed. Three points are in a line if the longest distance equals the sum of the other two. Four equal sides with equal diagonals make a square. Four equal sides with unequal diagonals make a rhombus.
## Section formula
If P divides the line from $(x_1, y_1)$ to $(x_2, y_2)$ inside in the ratio $m : n$, then P is $\left(\frac{mx_2 + nx_1}{m + n}, \frac{my_2 + ny_1}{m + n}\right)$. Notice the cross pattern: $m$ goes with the second point. For the midpoint, take the average of the x-values and of the y-values.
Ex: The point dividing (1, 1) and (7, 4) in the ratio 2 : 1 is $\left(\frac{14 + 1}{3}, \frac{8 + 1}{3}\right) = (5, 3)$.
# 7
## Similar means same shape
Two triangles are similar when their matching angles are equal and their matching sides are in the same ratio. They need not be the same size. Congruent figures are similar with ratio 1. Write the letters in matching order: $\triangle ABC \sim \triangle PQR$ means A matches P, B matches Q and C matches R.
Pic: Think of a photo and its enlarged print. Every angle is the same, and every length grows by the same factor.
## Basic Proportionality Theorem
If a line is drawn parallel to one side of a triangle, it divides the other two sides in the same ratio: $\frac{AD}{DB} = \frac{AE}{EC}$. For the proof, join BE and CD. Compare the areas of triangles ADE and BDE, which have the same height from E, and of ADE and CED, which have the same height from D. Triangles BDE and CED have equal areas because they stand on the same base DE between the same parallels. So the two ratios are equal. The converse is also true: equal ratios make the line parallel.
Ex: In a triangle with DE parallel to BC, AD = 2, DB = 3 and AE = 4. Then $\frac23 = \frac4{EC}$, so EC = 6.
## Tests for similarity
AA: two pairs of angles are equal. SSS: all three pairs of sides are in the same ratio. SAS: one pair of angles is equal and the sides around them are in the same ratio.
Ex: A 6 m pole has a 4 m shadow while a tower has a 28 m shadow. The sun makes equal angles, so the triangles are similar: height $= 28 \times \frac64 = 42$ m.
# 8
## What a tangent is
A tangent touches a circle at exactly one point, the point of contact. A secant cuts it at two points. No tangent can pass through a point inside the circle. One passes through a point on it, and two can be drawn from a point outside it.
## Tangent and radius
The radius to the point of contact is perpendicular to the tangent. Proof idea: every other point of the tangent is outside the circle, so its distance from the centre is more than the radius. So the radius is the shortest distance to the line, and the shortest distance is always the perpendicular.
Ex: From a point 13 cm from the centre of a circle of radius 5 cm, the tangent length is $\sqrt{13^2 - 5^2} = 12$ cm.
Pic: Draw a circle with centre O, an outside point P and a tangent touching at T. Join OT and OP. OTP is a right triangle with the right angle at T.
## Two tangents from outside
Tangents from the same outside point are equal in length. Proof: in the right triangles OQP and ORP, OQ = OR (radii) and OP is common, so they are congruent by RHS. Therefore PQ = PR. The line OP also halves the angle between the tangents.
Ex: A circle sits inside triangle ABC, touching all sides. The two tangent lengths from each corner are equal, so name them $x$, $y$ and $z$. Then $x + y$, $y + z$ and $z + x$ are the three sides.
# 9
## Ratios in a right triangle
Choose an acute angle A. The side facing it is the opposite, the side beside it is the adjacent, and the longest side is the hypotenuse. Then $\sin A = \frac{opp}{hyp}$, $\cos A = \frac{adj}{hyp}$ and $\tan A = \frac{opp}{adj}$. The reciprocals are cosec, sec and cot. The ratios depend only on the angle, not on the size of the triangle.
Pic: Draw a right triangle and mark angle A. Label the sides from the view of A. Now mark the other acute angle: opposite and adjacent change places, but the hypotenuse stays the same.
Ex: If $\tan A = \frac34$, take sides 3 and 4. The hypotenuse is 5, so $\sin A = \frac35$ and $\cos A = \frac45$.
## Standard angles
sin of 0°, 30°, 45°, 60°, 90° is $0, \frac12, \frac1{\sqrt2}, \frac{\sqrt3}2, 1$. cos has the same values in reverse order. Divide sin by cos to get tan: $0, \frac1{\sqrt3}, 1, \sqrt3$, and not defined at 90°.
The values come from two shapes: half of an equilateral triangle for 30° and 60°, and half of a square for 45°.
Ex: $2\sin 30^\circ + \tan 45^\circ = 2 \times \frac12 + 1 = 2$.
## Common mistakes
$\sin A$ is one number, not sin times A. $\sin^2 A$ means $(\sin A)^2$. For acute angles, sin and cos are never more than 1.
# 10
## Where the main identity comes from
In a right triangle, $opp^2 + adj^2 = hyp^2$. Divide by $hyp^2$ and you get $\sin^2 A + \cos^2 A = 1$. It is true for every angle, which is why it is called an identity.
Divide it by $\cos^2 A$ to get $1 + \tan^2 A = \sec^2 A$. Divide it by $\sin^2 A$ to get $\cot^2 A + 1 = \csc^2 A$.
Pic: Draw a right triangle with hypotenuse 1. Its other two sides are exactly $\sin A$ and $\cos A$. The identity is just Pythagoras for this triangle.
## How to prove an identity
Start from the harder side. Change everything into sin and cos. Take a common denominator. Then look for $1 - \sin^2 A$ or $1 - \cos^2 A$ and replace it. Never move terms across the equals sign, because that assumes what you want to prove.
Ex: Prove $\frac{\sin A}{1 + \cos A} + \frac{1 + \cos A}{\sin A} = 2\csc A$. The left side is $\frac{\sin^2 A + 1 + 2\cos A + \cos^2 A}{\sin A(1 + \cos A)} = \frac{2(1 + \cos A)}{\sin A(1 + \cos A)} = \frac2{\sin A}$.
## A useful trick
$(\sec A - \tan A)(\sec A + \tan A) = 1$. So if you know one bracket, the other is its reciprocal.
Ex: If $\sec A + \tan A = 3$, then $\sec A - \tan A = \frac13$. Adding gives $\sec A = \frac53$.
# 11
## Lines and angles of sight
The line of sight goes from your eye to the object. If you look up, its angle with the horizontal is the angle of elevation. If you look down, it is the angle of depression. The angle of depression from a tower to a boat equals the angle of elevation from the boat to the tower, because they are alternate angles.
Pic: Draw a tower as a vertical line and the ground as a horizontal line. Join the top to a point on the ground. The angle at the ground point is the elevation. Draw a dotted horizontal line at the top: the angle below it is the depression.
## Steps to solve
Draw a clear figure. Mark the right angle, the known length and the unknown. Choose the ratio that links them. When height and ground distance are involved, it is nearly always tan.
Ex: From 30 m away, the top of a tower is seen at 60°. Height $= 30\tan 60^\circ = 30\sqrt3 \approx 52$ m.
## Two triangles
Write one equation from each triangle. They share a side, usually the height, so you can remove it.
Ex: The elevation of a tower changes from 30° to 60° when you walk 40 m towards it. Let the height be $h$ and the nearer distance $x$. Then $h = x\sqrt3$ and $h\sqrt3 = x + 40$. So $3x = x + 40$, giving $x = 20$ and $h = 20\sqrt3$ m.
# 12
## Sector
A sector is a slice of the circle between two radii. Its angle at the centre decides its share of the whole circle: $\frac\theta{360}$. So area $= \frac\theta{360}\pi r^2$ and arc length $= \frac\theta{360}2\pi r$.
Ex: For $r = 6$ cm and $\theta = 60^\circ$, area $= \frac16 \times \pi \times 36 = 6\pi$ cm².
Pic: Think of a pizza cut into 6 equal slices. Each slice is a 60° sector, one sixth of the pizza.
## Segment
A segment is the region between a chord and its arc. Area of the minor segment = area of the sector − area of the triangle made by the two radii and the chord. The major segment is the rest of the circle.
For 60° the triangle is equilateral, with area $\frac{\sqrt3}4r^2$. For 90° it is $\frac12r^2$. For 120° drop a perpendicular from the centre to the chord. The area is again $\frac{\sqrt3}4r^2$.
Ex: For $r = 10$ cm and 90°, with $\pi = 3.14$: sector $= 78.5$, triangle $= 50$, so the segment is 28.5 cm².
## Reading the question
Check whether you need the minor or the major part, and whether the length asked is the arc only or the full boundary. The boundary of a sector is the arc plus two radii.
# 13
## Break the solid into parts
Many objects are two simple solids joined together. A tent is a cylinder with a cone on top. A capsule is a cylinder with a hemisphere at each end. A toy top is a cone on a hemisphere.
Pic: Draw the object, then draw a dotted line where the two parts meet. That dotted circle is hidden inside. It is not part of the outer surface.
## Surface area
Add only the areas you can touch. Leave out the joined faces. For a cone on a hemisphere, the total is $\pi rl + 2\pi r^2$. The slant height is $l = \sqrt{r^2 + h^2}$.
Ex: A toy is a cone of height 4 cm on a hemisphere of radius 3 cm. $l = 5$. Surface $= \pi \times 3 \times 5 + 2\pi \times 9 = 33\pi$ cm².
## Volume
Volumes always add (or subtract if a part is scooped out). The join does not matter.
Ex: For the same toy, volume $= \frac13\pi \times 9 \times 4 + \frac23\pi \times 27 = 12\pi + 18\pi = 30\pi$ cm³.
## When a shape is scooped out
Hollowing a hemisphere out of a cube face reduces the volume but increases the surface: the flat circle $\pi r^2$ is lost and the curved $2\pi r^2$ is gained. Use the same units everywhere, and remember 1000 cm³ = 1 litre.
# 14
## Mean of grouped data
We do not know the exact values in a class, so we let the class mark (the middle) stand for all of them. Mean $= \frac{\sum f_ix_i}{\sum f_i}$. If the numbers are large, subtract an assumed mean $a$ first: mean $= a + \frac{\sum f_id_i}{\sum f_i}$.
Ex: Classes 0–10, 10–20, 20–30 with frequencies 2, 5, 3. Class marks 5, 15, 25. Mean $= \frac{10 + 75 + 75}{10} = 16$.
## Median
The median is the middle value. Make a cumulative frequency column. Find the class where the running total first reaches $\frac n2$ or more. Then median $= l + \frac{\frac n2 - cf}{f} \times h$. Here $cf$ is the total before that class.
Pic: Imagine all the students standing in a line from lowest to highest marks. The median is the mark of the one in the middle. The formula moves you the right distance into that student's class.
## Mode
The modal class has the highest frequency. Mode $= l + \frac{f_1 - f_0}{2f_1 - f_0 - f_2} \times h$, where $f_0$ and $f_2$ are the frequencies just before and just after.
Ex: In the data above the modal class is 10–20: mode $= 10 + \frac{5 - 2}{10 - 2 - 3} \times 10 = 16$.
## Which one to use
The mean uses all values, but very large or small values pull it. The median is safer then. The mode tells you the most common size, such as the shoe size a shop should stock. As a rough check, 3 × median = mode + 2 × mean.
# 15
## The basic idea
Probability tells how likely an event is, on a scale from 0 (impossible) to 1 (certain). When all outcomes are equally likely, $P(E) = \frac{\text{favourable outcomes}}{\text{all outcomes}}$.
The event "not E" has probability $1 - P(E)$. This often saves work.
Ex: In one throw of a die, P(number more than 4) $= \frac26 = \frac13$, and P(not more than 4) $= \frac23$.
## Listing outcomes
For two coins the outcomes are HH, HT, TH and TT: four, not three. HT and TH are different. For two dice there are 36 outcomes.
Pic: Draw a 6 by 6 grid. The rows are the first die and the columns are the second. Shade the cells that match the event and count them.
Ex: P(sum is 9) with two dice: (3,6), (4,5), (5,4), (6,3), so $\frac4{36} = \frac19$.
## Playing cards
A pack has 52 cards: 4 suits of 13. Hearts and diamonds are red; spades and clubs are black. Jack, queen and king are the 12 face cards. An ace is not a face card.
Ex: P(red king) $= \frac2{52} = \frac1{26}$.
## Checking your answer
A probability can never be negative or more than 1. If you get such a value, count again. The probabilities of all the single outcomes always add up to 1. "At least one" is often quickest as 1 − P(none).
Ex: Two coins are tossed. P(no head) $= \frac14$, so P(at least one head) $= 1 - \frac14 = \frac34$.
`);
