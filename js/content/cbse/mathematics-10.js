import { r, ch, unit, course, source } from './make.js';
export default course({
  subject: 'mathematics', class_level: 10, total: 80, source: source('SecPart1/Maths_SecP1X_2026-27.pdf'),
  marks: [['Unit I: Number Systems', 6], ['Unit II: Algebra', 20], ['Unit III: Coordinate Geometry', 6], ['Unit IV: Geometry', 15], ['Unit V: Trigonometry', 12], ['Unit VI: Mensuration', 10], ['Unit VII: Statistics and Probability', 11]],
  formative: [],
  units: [
    unit('Number Systems',
      ch('Real Numbers', r`Fundamental Theorem of Arithmetic; proofs that √2, √3 and √5 are irrational`, r`
Every whole number above 1 is a product of primes in exactly one way, apart from the order. This is the Fundamental Theorem of Arithmetic.
HCF: multiply the smallest powers of the common primes. LCM: multiply the largest powers of all the primes.
To prove √2 is irrational, assume it equals a/b in lowest terms. Then 2 divides both a and b, which contradicts "lowest terms".
A rational number plus an irrational number is always irrational, for example 3 + 2√5.`, r`
For two positive integers :: $\mathrm{HCF}(a,b)\times\mathrm{LCM}(a,b)=a\times b$`)),
    unit('Algebra',
      ch('Polynomials', r`zeros of a polynomial; relation between zeros and coefficients of a quadratic`, r`
A zero of p(x) is a value of x that makes p(x) = 0. On a graph, zeros are where the curve meets the x-axis.
A quadratic polynomial has at most 2 zeros.
The graph of a quadratic is a parabola. It opens upwards if a > 0 and downwards if a < 0.
If you know the sum S and product P of the zeros, one such quadratic is x² − Sx + P.`, r`
Sum of zeros of $ax^2+bx+c$ :: $\alpha+\beta=-\frac{b}{a}$
Product of zeros :: $\alpha\beta=\frac{c}{a}$`),
      ch('Pair of Linear Equations in Two Variables', r`graphical method; consistency; conditions for number of solutions; substitution and elimination; word problems`, r`
Each linear equation in x and y is a straight line. The solution is the point where the two lines meet.
Lines that cross: one solution. Parallel lines: no solution (inconsistent). Same line: infinitely many solutions.
Substitution: write one variable in terms of the other and put it in the second equation.
Elimination: make the coefficients of one variable equal, then add or subtract.
In word problems, first write down clearly what x and y stand for.`, r`
Unique solution :: $\frac{a_1}{a_2}\neq\frac{b_1}{b_2}$
No solution :: $\frac{a_1}{a_2}=\frac{b_1}{b_2}\neq\frac{c_1}{c_2}$
Infinitely many solutions :: $\frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}$`),
      ch('Quadratic Equations', r`standard form; solving by factorisation and formula; discriminant and nature of roots; daily-life problems`, r`
Write the equation as ax² + bx + c = 0 with a ≠ 0 before solving.
Factorisation: split the middle term, then set each factor equal to zero.
The discriminant tells you the kind of roots before you solve.
In word problems, reject answers that make no sense, such as a negative length.`, r`
Quadratic formula :: $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$
Discriminant :: $D=b^2-4ac$
Nature of roots :: $D>0$: two different real roots; $D=0$: two equal real roots; $D<0$: no real roots`),
      ch('Arithmetic Progressions', r`nth term; sum of the first n terms; daily-life problems`, r`
In an AP the difference between any term and the one before it is always the same. It is the common difference d.
d can be positive, negative or zero.
To check whether a number is in an AP, solve for n. It is a term only if n is a positive whole number.
Any term is also the difference of two sums: the sum of n terms minus the sum of n − 1 terms.`, r`
nth term :: $a_n=a+(n-1)d$
Sum of n terms :: $S_n=\frac{n}{2}\left[2a+(n-1)d\right]=\frac{n}{2}(a+l)$
Term from sums :: $a_n=S_n-S_{n-1}$`)),
    unit('Coordinate Geometry',
      ch('Coordinate Geometry', r`distance formula; section formula (internal division)`, r`
A point is written (x, y): x is the distance from the y-axis and y the distance from the x-axis, with signs.
The distance formula comes from Pythagoras' theorem.
To show three points are on one line, check that the two shorter distances add up to the longest.
On the x-axis y = 0; on the y-axis x = 0. This often starts a question.`, r`
Distance :: $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$
Point dividing in ratio m : n :: $\left(\frac{mx_2+nx_1}{m+n},\ \frac{my_2+ny_1}{m+n}\right)$
Midpoint :: $\left(\frac{x_1+x_2}{2},\ \frac{y_1+y_2}{2}\right)$`)),
    unit('Geometry',
      ch('Triangles', r`similar triangles; Basic Proportionality Theorem (with proof) and converse; AA, SSS and SAS similarity`, r`
Similar figures have the same shape but not always the same size. Congruent figures have both the same.
Two triangles are similar if their angles are equal and their sides are in the same ratio.
Basic Proportionality Theorem: a line parallel to one side of a triangle divides the other two sides in the same ratio.
Converse: if a line divides two sides in the same ratio, it is parallel to the third side.
Tests for similarity: AA (two equal angles), SSS (three sides in ratio), SAS (one equal angle with its sides in ratio).
Write the vertices in matching order, or the ratios will be wrong.`, r`
If DE is parallel to BC in triangle ABC :: $\frac{AD}{DB}=\frac{AE}{EC}$
If the triangles are similar :: $\frac{AB}{DE}=\frac{BC}{EF}=\frac{CA}{FD}$`),
      ch('Circles', r`tangent is perpendicular to the radius (with proof); tangents from an outside point are equal (with proof)`, r`
A tangent touches a circle at exactly one point.
The tangent is perpendicular to the radius at the point of contact.
From a point outside the circle there are two tangents, and they are equal in length.
From a point on the circle there is one tangent; from a point inside there is none.
The angle between two tangents from a point and the angle between the radii to the contact points add up to 180°.`, r`
Tangent length from a point at distance d :: $\sqrt{d^2-r^2}$`)),
    unit('Trigonometry',
      ch('Introduction to Trigonometry', r`trigonometric ratios of an acute angle; values for 0°, 30°, 45°, 60°, 90°; relations between ratios`, r`
The ratios compare the sides of a right triangle, seen from one acute angle.
They depend only on the angle, not on the size of the triangle.
As the angle goes from 0° to 90°, sine rises from 0 to 1 and cosine falls from 1 to 0.
tan 90° and sec 90° are not defined; cosec 0° and cot 0° are not defined.`, r`
Ratios :: $\sin A=\frac{\text{opposite}}{\text{hypotenuse}},\ \cos A=\frac{\text{adjacent}}{\text{hypotenuse}},\ \tan A=\frac{\sin A}{\cos A}$
Reciprocals :: $\csc A=\frac{1}{\sin A},\ \sec A=\frac{1}{\cos A},\ \cot A=\frac{1}{\tan A}$
sin 30°, 45°, 60° :: $\frac{1}{2},\ \frac{1}{\sqrt2},\ \frac{\sqrt3}{2}$
tan 30°, 45°, 60° :: $\frac{1}{\sqrt3},\ 1,\ \sqrt3$`),
      ch('Trigonometric Identities', r`proof and use of sin²A + cos²A = 1; simple identities`, r`
An identity is true for every angle for which both sides are defined.
The main identity comes from Pythagoras' theorem.
To prove an identity, start with the harder side and turn everything into sine and cosine if you are stuck.
Do not move terms across the equals sign; work on one side at a time.`, r`
Main identity :: $\sin^2A+\cos^2A=1$
Others :: $1+\tan^2A=\sec^2A,\quad 1+\cot^2A=\csc^2A$`),
      ch('Heights and Distances', r`angles of elevation and depression; problems with at most two right triangles; angles of 30°, 45° and 60°`, r`
Angle of elevation: looking up from the horizontal. Angle of depression: looking down from the horizontal.
The angle of depression from a point equals the angle of elevation back to it.
Always draw a labelled diagram and mark the right angle first.
Most questions use tan, because the height and the ground distance are involved.
With two triangles, write one equation for each and use the side they share.`, r`
Most used ratio :: $\tan\theta=\frac{\text{height}}{\text{distance}}$`)),
    unit('Mensuration',
      ch('Areas Related to Circles', r`area of sectors and segments (segment angles 60°, 90° and 120° only)`, r`
A sector is the "pizza slice" between two radii. A segment is the part between a chord and its arc.
Minor segment area = sector area − triangle area.
Major sector or segment = area of the circle − the minor one.
Read whether the question gives the radius or the diameter, and which value of π to use.`, r`
Area and circumference :: $\pi r^2,\quad 2\pi r$
Sector area :: $\frac{\theta}{360}\times\pi r^2$
Arc length :: $\frac{\theta}{360}\times2\pi r$`),
      ch('Surface Areas and Volumes', r`combinations of any two of: cube, cuboid, sphere, hemisphere, cylinder, cone`, r`
Volumes of joined solids add up. Surface areas do not: leave out the faces that are hidden where they join.
If a shape is scooped out, subtract its volume but add its curved surface.
Keep all measurements in the same unit before you start.
For a cone, find the slant height l first if only the radius and height are given.`, r`
Cylinder :: $V=\pi r^2h,\quad \text{curved area}=2\pi rh$
Cone :: $V=\frac{1}{3}\pi r^2h,\quad \text{curved area}=\pi rl,\ l=\sqrt{r^2+h^2}$
Sphere :: $V=\frac{4}{3}\pi r^3,\quad \text{area}=4\pi r^2$
Hemisphere :: $V=\frac{2}{3}\pi r^3,\quad \text{curved area}=2\pi r^2$`)),
    unit('Statistics and Probability',
      ch('Statistics', r`mean, median and mode of grouped data`, r`
For grouped data the class mark (middle value) stands for the whole class.
The mean can be found by the direct, assumed mean or step deviation method. All give the same answer.
Median class: the class where the cumulative frequency first reaches or passes n/2.
Modal class: the class with the highest frequency.
Classes must be continuous before you use the median or mode formula.`, r`
Mean :: $\bar{x}=\frac{\sum f_ix_i}{\sum f_i}=a+\frac{\sum f_id_i}{\sum f_i}$
Median :: $l+\left(\frac{\frac{n}{2}-cf}{f}\right)h$
Mode :: $l+\left(\frac{f_1-f_0}{2f_1-f_0-f_2}\right)h$`),
      ch('Probability', r`classical definition; simple problems`, r`
Probability measures how likely an event is, from 0 (impossible) to 1 (certain).
The formula works only when all outcomes are equally likely.
List all the outcomes first. Two dice give 36 outcomes; two coins give 4.
A pack has 52 cards: 4 suits of 13, with 12 face cards.`, r`
Probability :: $P(E)=\frac{\text{favourable outcomes}}{\text{all outcomes}}$
Not E :: $P(\bar{E})=1-P(E)$`)),
  ],
});
