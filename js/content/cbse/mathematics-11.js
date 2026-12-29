import { r, ch, unit, course, source } from './make.js';
export default course({
  subject: 'mathematics', class_level: 11, total: 80, source: source('SecPart2/Maths_SecP2_2026-27.pdf'),
  marks: [['Unit I: Sets and Functions', 23], ['Unit II: Algebra', 25], ['Unit III: Coordinate Geometry', 12], ['Unit IV: Calculus', 8], ['Unit V: Statistics and Probability', 12]],
  formative: ['Practical problems on union and intersection of two sets', 'Composition of functions', 'General solutions of trigonometric equations', 'Principle of Mathematical Induction', 'Polar form of complex numbers; quadratic equations in complex numbers', 'Linear inequalities in two variables (graphs)', 'General and middle term of a binomial expansion', 'Special sums of n, n² and n³', 'Normal form and general equation of a line', 'Section formula in three dimensions', 'Chain rule', 'Random experiments, outcomes and sample space'],
  units: [
    unit('Sets and Functions',
      ch('Sets', r`representing sets; empty, finite, infinite and equal sets; subsets and intervals; Venn diagrams; union, intersection, difference and complement`, r`
A set is a well-defined collection. It can be written as a list (roster form) or by a rule (set-builder form).
The empty set is a subset of every set, and every set is a subset of itself.
Intervals: (a, b) leaves out both ends, [a, b] includes both.
Union: in A or B or both. Intersection: in both. Difference A − B: in A but not in B.
De Morgan's laws swap union and intersection when you take a complement.`, r`
Number of subsets of a set with n elements :: $2^n$
De Morgan's laws :: $(A\cup B)'=A'\cap B',\quad (A\cap B)'=A'\cup B'$
Difference :: $A-B=A\cap B'$`),
      ch('Relations and Functions', r`ordered pairs and Cartesian product; relations; domain, co-domain and range; standard functions and graphs; algebra of real functions`, r`
In an ordered pair the order matters: (a, b) = (c, d) only if a = c and b = d.
A relation from A to B is any subset of A × B.
A function gives each element of its domain exactly one image. On a graph, a vertical line meets it at most once.
Domain checks: no zero in a denominator, no negative number under a square root, and a positive number inside a log.
Know the graphs of the constant, identity, polynomial, rational, modulus, signum, exponential, logarithmic and greatest integer functions.
The greatest integer function rounds down: [2.7] = 2 and [−1.3] = −2.`, r`
Number of pairs :: $n(A\times B)=n(A)\,n(B)$
Number of relations from A to B :: $2^{n(A)\,n(B)}$
Modulus :: $|x|=x\ (x\ge0),\quad |x|=-x\ (x<0)$`),
      ch('Trigonometric Functions', r`radian and degree measure; unit circle definitions; signs, domain, range and graphs; sum and difference formulas; double and triple angles`, r`
A radian is the angle for an arc equal to the radius. π radians = 180°.
On the unit circle, the point at angle x is (cos x, sin x).
Signs by quadrant: all positive in I, sine in II, tangent in III, cosine in IV (with their reciprocals).
Sine and cosine repeat every 2π, tangent every π.
Sine and cosine stay between −1 and 1. Tangent can take any real value.
cos(−x) = cos x, but sin(−x) = −sin x.`, r`
Arc length (θ in radians) :: $l=r\theta$
Sums :: $\sin(x\pm y)=\sin x\cos y\pm\cos x\sin y$
Sums :: $\cos(x\pm y)=\cos x\cos y\mp\sin x\sin y$
Tangent :: $\tan(x\pm y)=\frac{\tan x\pm\tan y}{1\mp\tan x\tan y}$
Double angle :: $\sin2x=2\sin x\cos x,\quad \cos2x=1-2\sin^2x=2\cos^2x-1$
Triple angle :: $\sin3x=3\sin x-4\sin^3x,\quad \cos3x=4\cos^3x-3\cos x$
Sum to product :: $\sin x+\sin y=2\sin\frac{x+y}{2}\cos\frac{x-y}{2}$`)),
    unit('Algebra',
      ch('Complex Numbers and Quadratic Equations', r`need for complex numbers; algebra of complex numbers; Argand plane`, r`
i is defined by i² = −1, so equations such as x² + 1 = 0 have solutions.
In z = a + ib, a is the real part and b the imaginary part.
Two complex numbers are equal only if both parts are equal.
To divide, multiply top and bottom by the conjugate of the bottom.
On the Argand plane z is the point (a, b), and its modulus is the distance from the origin.
Powers of i repeat every four: i, −1, −i, 1.`, r`
Conjugate and modulus :: $\bar{z}=a-ib,\quad |z|=\sqrt{a^2+b^2}$
Useful result :: $z\bar{z}=|z|^2$
Inverse :: $z^{-1}=\frac{\bar{z}}{|z|^2}$`),
      ch('Linear Inequalities', r`solving linear inequalities in one variable; showing solutions on a number line`, r`
Adding or subtracting the same number keeps the sign of an inequality.
Multiplying or dividing by a negative number reverses the sign. This is the most common mistake.
On a number line, use a hollow circle for < or > and a filled circle for ≤ or ≥.
For two inequalities together, the answer is the part common to both.
Check whether x must be a natural number, an integer or any real number.`, r`
Sign reversal :: $a<b,\ c<0\ \Rightarrow\ ac>bc$`),
      ch('Permutations and Combinations', r`fundamental principle of counting; factorials; formulas for nPr and nCr; simple applications`, r`
If one job can be done in m ways and then another in n ways, both can be done in m × n ways.
Permutation: order matters (arranging). Combination: order does not matter (choosing).
0! = 1.
To keep some things together, treat them as one block, then arrange inside the block.
For "at least one", it is often easier to count everything and subtract "none".`, r`
Permutations :: $^nP_r=\frac{n!}{(n-r)!}$
Combinations :: $^nC_r=\frac{n!}{r!\,(n-r)!}$
Properties :: $^nC_r={}^nC_{n-r},\quad {}^nC_r+{}^nC_{r-1}={}^{n+1}C_r$
With repeated objects :: $\frac{n!}{p!\,q!\,\dots}$`),
      ch('Binomial Theorem', r`theorem for positive integer powers; Pascal's triangle; simple applications`, r`
The expansion of (a + b)ⁿ has n + 1 terms, and the powers in each term add to n.
The coefficients come from Pascal's triangle and read the same from both ends.
For (a − b)ⁿ the signs alternate.
It helps with quick estimates, such as writing 98⁵ as (100 − 2)⁵, and with divisibility proofs.`, r`
Theorem :: $(a+b)^n=\sum_{r=0}^{n}{}^nC_r\,a^{n-r}b^r$
Sum of coefficients :: $^nC_0+{}^nC_1+\dots+{}^nC_n=2^n$`),
      ch('Sequence and Series', r`arithmetic mean; geometric progression, nth term and sum; infinite GP; geometric mean; relation of AM and GM`, r`
In a GP each term is the one before it multiplied by a fixed ratio r.
To pick three numbers in GP, use a/r, a, ar. The product is then simply a³.
An infinite GP has a finite sum only if |r| < 1.
For two positive numbers, AM is never less than GM. They are equal only when the numbers are equal.`, r`
nth term of a GP :: $a_n=ar^{n-1}$
Sum of n terms :: $S_n=\frac{a(r^n-1)}{r-1},\ r\ne1$
Infinite sum :: $S=\frac{a}{1-r},\ |r|<1$
Means :: $A=\frac{a+b}{2}\ \ge\ G=\sqrt{ab}$`)),
    unit('Coordinate Geometry',
      ch('Straight Lines', r`slope; angle between lines; forms of the equation of a line; distance of a point from a line`, r`
Slope is the tangent of the angle a line makes with the positive x-axis. A vertical line has no defined slope.
Parallel lines have equal slopes. For perpendicular lines the slopes multiply to −1 (when both are defined).
Choose the form that fits what is given: a point and the slope, two points, or the intercepts.
Three points are on one line if the slopes between them are equal.`, r`
Slope :: $m=\tan\theta=\frac{y_2-y_1}{x_2-x_1}$
Point-slope and slope-intercept :: $y-y_1=m(x-x_1),\quad y=mx+c$
Intercept form :: $\frac{x}{a}+\frac{y}{b}=1$
Angle between lines :: $\tan\theta=\left|\frac{m_2-m_1}{1+m_1m_2}\right|$
Distance of a point :: $d=\frac{|Ax_1+By_1+C|}{\sqrt{A^2+B^2}}$`),
      ch('Conic Sections', r`circle, parabola, ellipse and hyperbola as sections of a cone; standard equations and simple properties`, r`
Cutting a cone with a plane gives a circle, ellipse, parabola or hyperbola. Special cuts give a point, a line or a pair of lines.
A parabola is the set of points equally far from a fixed point (focus) and a fixed line (directrix).
Ellipse: the sum of distances to two foci is constant. Hyperbola: the difference is constant.
Eccentricity: circle 0, ellipse between 0 and 1, parabola 1, hyperbola more than 1.
In an ellipse the larger denominator shows the direction of the major axis.`, r`
Circle :: $(x-h)^2+(y-k)^2=r^2$
Parabola :: $y^2=4ax$, focus $(a,0)$, latus rectum $4a$
Ellipse :: $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\quad c^2=a^2-b^2$
Hyperbola :: $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,\quad c^2=a^2+b^2$
Eccentricity, latus rectum :: $e=\frac{c}{a},\quad \frac{2b^2}{a}$`),
      ch('Introduction to Three-dimensional Geometry', r`axes and planes in space; coordinates of a point; distance between two points`, r`
Three perpendicular axes divide space into 8 parts called octants.
A point is written (x, y, z). On the x-axis y = z = 0; on the XY-plane z = 0.
The distance of (x, y, z) from the XY-plane is |z|.
Use distances to show that a triangle is right-angled or isosceles, or that points lie on one line.`, r`
Distance :: $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$`)),
    unit('Calculus', ch('Limits and Derivatives', r`idea of a limit; limits of polynomial, rational, trigonometric, exponential and log functions; derivative as rate of change and slope; derivative rules`, r`
A limit is the value f(x) gets close to as x gets close to a. The function need not be defined at a.
A limit exists only if the left-hand and right-hand limits are equal.
If you get 0/0, factorise, rationalise or use a standard limit.
The derivative is the rate of change, and also the slope of the tangent.
In trigonometric limits, x must be in radians.`, r`
First principle :: $f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$
Standard limits :: $\lim_{x\to a}\frac{x^n-a^n}{x-a}=na^{n-1},\quad \lim_{x\to0}\frac{\sin x}{x}=1$
Standard limits :: $\lim_{x\to0}\frac{e^x-1}{x}=1,\quad \lim_{x\to0}\frac{\ln(1+x)}{x}=1$
Derivatives :: $(x^n)'=nx^{n-1},\ (\sin x)'=\cos x,\ (\cos x)'=-\sin x$
Product and quotient :: $(uv)'=u'v+uv',\quad \left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$`)),
    unit('Statistics and Probability',
      ch('Statistics', r`range; mean deviation; variance and standard deviation for ungrouped and grouped data`, r`
Measures of dispersion tell how spread out the data are. Two sets can have the same mean but a very different spread.
Range is the largest value minus the smallest.
Mean deviation is the average distance from the mean or median, ignoring signs.
Variance is the average of squared distances from the mean. Standard deviation is its square root and has the same unit as the data.
Adding a constant to every value does not change the variance. Multiplying by k multiplies it by k².`, r`
Mean deviation about the mean :: $\frac{\sum f_i|x_i-\bar{x}|}{N}$
Variance :: $\sigma^2=\frac{\sum f_i(x_i-\bar{x})^2}{N}=\frac{\sum f_ix_i^2}{N}-\bar{x}^2$`),
      ch('Probability', r`events; "not", "and", "or"; exhaustive and mutually exclusive events; axiomatic probability`, r`
An event is a subset of the sample space.
Mutually exclusive events cannot happen together. Exhaustive events cover every outcome.
Axioms: probability is never negative, the whole sample space has probability 1, and probabilities of mutually exclusive events add.
"A or B" is the union, "A and B" the intersection, "not A" the complement.`, r`
Addition rule :: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$
Not A :: $P(A')=1-P(A)$
A but not B :: $P(A\cap B')=P(A)-P(A\cap B)$`)),
  ],
});
