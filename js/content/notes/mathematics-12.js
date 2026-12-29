import { notes } from './make.js';
export default notes(String.raw`
# 1
## Types of relation
A relation R on a set A is a set of pairs. It is reflexive if every element is related to itself. It is symmetric if whenever $a$ is related to $b$, $b$ is related to $a$. It is transitive if $a$ to $b$ and $b$ to $c$ always gives $a$ to $c$.
To show that a property fails, one counter-example is enough. To show that it holds, you must give a general argument.
Ex: "Is less than" on real numbers is transitive, but not reflexive ($2 < 2$ is false) and not symmetric.
## Equivalence relations
If all three hold, it is an equivalence relation. It splits the set into separate groups called equivalence classes. Members of one group are all related to each other and to nobody outside.
Ex: On integers, let $a$ be related to $b$ if $a - b$ is divisible by 3. There are three classes: numbers with remainder 0, 1 and 2.
Pic: Picture students sorted into rooms by class. "Is in the same class as" is an equivalence relation, and each room is one equivalence class.
## One-to-one and onto
One-one (injective): different inputs give different outputs. To test it, assume $f(x_1) = f(x_2)$ and show $x_1 = x_2$. Onto (surjective): every element of the co-domain is an output. To test it, take any $y$ and solve $f(x) = y$ inside the domain. If both hold, $f$ is a bijection and has an inverse.
Ex: $f(x) = 2x + 3$ on the real numbers. One-one: $2x_1 + 3 = 2x_2 + 3$ gives $x_1 = x_2$. Onto: $x = \frac{y - 3}2$ is always real. So it is a bijection.
Ex: $f(x) = x^2$ on the real numbers is not one-one, since $f(2) = f(-2)$, and not onto, since $-1$ is never reached.
# 2
## Why we restrict the domain
$\sin x$ gives the same value for many angles, so it has no inverse on all real numbers. We keep only a part where each value comes once. That part is the principal range of the inverse.
## Domains and ranges
$\sin^{-1}x$: domain $[-1, 1]$, range $[-\frac\pi2, \frac\pi2]$. $\cos^{-1}x$: domain $[-1, 1]$, range $[0, \pi]$. $\tan^{-1}x$: domain all real numbers, range $(-\frac\pi2, \frac\pi2)$.
$\sin^{-1}x$ means the angle whose sine is $x$. It is not $\frac1{\sin x}$.
Pic: Draw $y = \sin x$ from $-\frac\pi2$ to $\frac\pi2$. Now draw its mirror image in the line $y = x$. That image is the graph of $\sin^{-1}x$.
## Principal values
Find an angle in the principal range with the given ratio. For negative values, $\sin^{-1}(-x) = -\sin^{-1}x$ and $\tan^{-1}(-x) = -\tan^{-1}x$, but $\cos^{-1}(-x) = \pi - \cos^{-1}x$.
Ex: $\sin^{-1}(-\frac12) = -\frac\pi6$. But $\cos^{-1}(-\frac12) = \pi - \frac\pi3 = \frac{2\pi}3$.
## A common trap
$\sin^{-1}(\sin x) = x$ only when $x$ is in the principal range. If it is not, first change the angle.
Ex: $\sin^{-1}(\sin\frac{5\pi}6)$: $\frac{5\pi}6$ is outside the range. $\sin\frac{5\pi}6 = \frac12$, so the answer is $\frac\pi6$.
Ex: Simplify $\tan^{-1}\frac{\cos x}{1 + \sin x}$. Using half angles it is $\tan^{-1}\left(\tan\left(\frac\pi4 - \frac x2\right)\right) = \frac\pi4 - \frac x2$, for $-\frac\pi2 < x < \frac{3\pi}2$.
# 3
## What a matrix is
A matrix is a table of numbers. Its order is rows × columns. $a_{ij}$ is the entry in row $i$ and column $j$. Two matrices are equal only when they have the same order and every matching entry is equal.
Row and column matrices have a single row or column. A square matrix has equal numbers of both. The identity matrix $I$ has 1 on the main diagonal and 0 elsewhere.
## Adding and multiplying
Add only matrices of the same order, entry by entry. A scalar multiplies every entry. For $AB$ to exist, the columns of A must equal the rows of B. Each entry is a row of A times a column of B.
In general $AB \ne BA$. Also, $AB = O$ does not mean that A or B is zero.
Ex: $\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}0&1\\1&0\end{bmatrix} = \begin{bmatrix}2&1\\4&3\end{bmatrix}$.
Pic: Lay a row of the first matrix flat, stand a column of the second beside it, multiply the matching numbers and add. A shop does this: quantities (row) times prices (column) gives the bill.
## Transpose
Turn rows into columns: $A'$. Then $(AB)' = B'A'$, in reverse order. A is symmetric if $A' = A$ and skew-symmetric if $A' = -A$. The diagonal of a skew-symmetric matrix is all zeros.
Every square matrix is a sum of both kinds: $A = \frac12(A + A') + \frac12(A - A')$.
Ex: For $A = \begin{bmatrix}1&4\\2&3\end{bmatrix}$ the symmetric part is $\begin{bmatrix}1&3\\3&3\end{bmatrix}$ and the skew part is $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$.
## Inverse
If $AB = BA = I$, then B is the inverse of A, written $A^{-1}$. Only some square matrices have one, and it is unique. $(AB)^{-1} = B^{-1}A^{-1}$.
# 4
## Finding a determinant
For order 2: $\begin{vmatrix}a&b\\c&d\end{vmatrix} = ad - bc$. For order 3, expand along any row or column with the signs $+ - +$. Choose the one with most zeros. For order $n$, $|kA| = k^n|A|$, and $|AB| = |A||B|$.
Ex: $\begin{vmatrix}2&0&1\\1&3&2\\0&1&4\end{vmatrix} = 2(12 - 2) - 0 + 1(1 - 0) = 21$.
## Minors and cofactors
The minor $M_{ij}$ is the determinant left after removing row $i$ and column $j$. The cofactor is $A_{ij} = (-1)^{i+j}M_{ij}$.
Pic: Think of a chessboard of signs starting with + in the top left corner. The minor takes the sign of its square.
## Area of a triangle
Area $= \frac12\begin{vmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{vmatrix}$, taking the positive value. If it is 0, the points are in one line.
Ex: For (0, 0), (4, 0), (0, 3) the area is $\frac12 \times 12 = 6$.
## Adjoint and inverse
The adjoint is the transpose of the matrix of cofactors. $A^{-1} = \frac1{|A|}\text{adj}A$, which exists only when $|A| \ne 0$ (A is non-singular). For order 2, swap the diagonal entries and change the signs of the others.
Ex: $A = \begin{bmatrix}3&1\\5&2\end{bmatrix}$ has $|A| = 1$, so $A^{-1} = \begin{bmatrix}2&-1\\-5&3\end{bmatrix}$.
## Solving equations
Write the equations as $AX = B$. If $|A| \ne 0$, there is one solution: $X = A^{-1}B$. If $|A| = 0$, find $(\text{adj}A)B$. If that is not zero, there is no solution. If it is zero, there may be infinitely many solutions or none.
Ex: $3x + y = 5$ and $5x + 2y = 9$: $X = \begin{bmatrix}2&-1\\-5&3\end{bmatrix}\begin{bmatrix}5\\9\end{bmatrix} = \begin{bmatrix}1\\2\end{bmatrix}$. So $x = 1$, $y = 2$.
# 5
## Continuity
A function is continuous at $a$ if the left limit, the right limit and $f(a)$ are all equal. Polynomials, sin, cos and $e^x$ are continuous everywhere.
Pic: You can draw a continuous graph without lifting your pencil. A jump, a hole or a break means it is not continuous there.
Ex: $f(x) = kx + 1$ for $x \le 5$ and $3x - 5$ for $x > 5$. For continuity at 5, $5k + 1 = 10$, so $k = \frac95$.
## Differentiability
A function is differentiable at $a$ if the left and right slopes are equal. Differentiable functions are always continuous, but not the other way: $|x|$ is continuous at 0 but has a sharp corner, so it has no derivative there.
## Chain rule
For a function inside a function, differentiate the outer one, then multiply by the derivative of the inner one: $\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}$.
Ex: $y = \sin(x^2)$ gives $\frac{dy}{dx} = 2x\cos(x^2)$.
## Implicit, parametric and inverse functions
If $y$ is mixed with $x$, differentiate both sides and remember $\frac d{dx}y^2 = 2y\frac{dy}{dx}$. If $x$ and $y$ depend on $t$, $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$. Learn: $\frac d{dx}\sin^{-1}x = \frac1{\sqrt{1 - x^2}}$ and $\frac d{dx}\tan^{-1}x = \frac1{1 + x^2}$.
Ex: $x^2 + y^2 = 25$: $2x + 2y\frac{dy}{dx} = 0$, so $\frac{dy}{dx} = -\frac xy$.
## Logarithmic differentiation
When the power contains $x$, take logs first.
Ex: $y = x^x$. $\log y = x\log x$. So $\frac1y\frac{dy}{dx} = 1 + \log x$ and $\frac{dy}{dx} = x^x(1 + \log x)$.
## Second derivative
Differentiate twice: $\frac{d^2y}{dx^2}$. For parametric form, differentiate $\frac{dy}{dx}$ with respect to $t$ and divide by $\frac{dx}{dt}$. Never just divide the two second derivatives.
# 6
## Rate of change
$\frac{dy}{dx}$ tells how fast $y$ changes with $x$. In a real problem, write the formula that links the quantities, differentiate with respect to time, and put in the values last.
Ex: A circle's radius grows at 3 cm/s. When $r = 10$: $\frac{dA}{dt} = 2\pi r\frac{dr}{dt} = 60\pi$ cm²/s.
## Increasing and decreasing
If $f'(x) > 0$ on an interval, $f$ is increasing. If $f'(x) < 0$, it is decreasing. Find where $f'(x) = 0$, mark these points on a number line, and test the sign in each part.
Ex: $f(x) = x^2 - 4x$ has $f'(x) = 2x - 4$. It decreases for $x < 2$ and increases for $x > 2$.
Pic: Walk along the graph from left to right. Uphill means the slope is positive and downhill means it is negative. At a hilltop or valley bottom the path is flat for a moment.
## Maxima and minima
Critical points are where $f' = 0$ or $f'$ does not exist. First derivative test: + to − is a maximum, − to + is a minimum, no change is neither. Second derivative test: $f'' < 0$ is a maximum, $f'' > 0$ is a minimum, and if $f'' = 0$ go back to the first test.
On a closed interval, compare the values at the critical points and at both ends.
## Real-life problems
Draw a figure. Write the quantity to be made largest or smallest. Use the given condition to leave only one variable. Differentiate, solve and test.
Ex: A rectangle has perimeter 40 m. Area $A = x(20 - x)$, so $A' = 20 - 2x = 0$ gives $x = 10$. $A'' = -2 < 0$, so the largest area is the square, 100 m².
# 7
## Reverse of differentiation
$\int f(x)\,dx = F(x) + C$ if $F'(x) = f(x)$. We add $C$ because the derivative of a constant is zero. You can always check an answer by differentiating.
$\int x^n\,dx = \frac{x^{n+1}}{n + 1} + C$ for $n \ne -1$, and $\int\frac1x\,dx = \log|x| + C$.
## Substitution
Look for a function whose derivative is also there. Call it $t$.
Ex: $\int2x\cos(x^2)\,dx$. Put $t = x^2$, $dt = 2x\,dx$. The answer is $\sin(x^2) + C$.
## Partial fractions
Split a fraction with a factorised denominator into simpler ones. If the top has a degree equal to or higher than the bottom, divide first.
Ex: $\frac1{(x + 1)(x + 2)} = \frac1{x + 1} - \frac1{x + 2}$, so its integral is $\log\left|\frac{x + 1}{x + 2}\right| + C$.
## By parts
$\int uv\,dx = u\int v\,dx - \int\left(u'\int v\,dx\right)dx$. Choose $u$ by the order ILATE: Inverse, Log, Algebraic, Trigonometric, Exponential.
Ex: $\int xe^x\,dx = xe^x - e^x + C$. And $\int e^x(f(x) + f'(x))\,dx = e^xf(x) + C$.
## Definite integrals
$\int_a^bf(x)\,dx = F(b) - F(a)$. No constant is needed. When you substitute, change the limits too.
Useful properties: $\int_a^bf(x)\,dx = \int_a^bf(a + b - x)\,dx$. For $\int_{-a}^a$: an odd function gives 0 and an even function gives $2\int_0^a$.
Ex: $I = \int_0^{\pi/2}\frac{\sin x}{\sin x + \cos x}dx$. Replace $x$ by $\frac\pi2 - x$ and add: $2I = \int_0^{\pi/2}1\,dx = \frac\pi2$, so $I = \frac\pi4$.
Pic: The definite integral is the area between the curve and the x-axis. Parts below the axis count as negative.
# 8
## Area as a sum of strips
Pic: Fill the region with thin vertical strips. Each has width $dx$ and height $y$, so its area is $y\,dx$. Adding them all is the integral $\int_a^by\,dx$.
You can also use flat strips: $\int_c^dx\,dy$. Choose whichever makes the equation simpler.
## Steps
Draw the curve. Mark the region. Find the limits where the curves meet or where the lines are given. Use symmetry to reduce work. Area is positive, so if the curve is below the axis, take the modulus of that part.
## Circle and ellipse
For $x^2 + y^2 = a^2$, area $= 4\int_0^a\sqrt{a^2 - x^2}\,dx = \pi a^2$. For $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, area $= \pi ab$.
The integral needed is $\int\sqrt{a^2 - x^2}\,dx = \frac x2\sqrt{a^2 - x^2} + \frac{a^2}2\sin^{-1}\frac xa + C$.
Ex: The ellipse $\frac{x^2}{16} + \frac{y^2}9 = 1$ has area $\pi \times 4 \times 3 = 12\pi$.
## Parabola and lines
Find where the curve and the line meet first; these points are the limits. For an area between two curves, integrate the upper one minus the lower one. If a graph crosses the x-axis, split the integral there and add the positive areas.
Ex: Area between $y^2 = 4x$ and $x = 3$: the curve is symmetric, so $2\int_0^32\sqrt x\,dx = 4\cdot\frac23\cdot3\sqrt3 = 8\sqrt3$.
Ex: Area under $y = 3x + 2$ from $x = -1$ to 1. The line crosses the axis at $-\frac23$. The part below has area $\frac16$ and the part above $\frac{25}6$. Total $= \frac{13}3$. Integrating straight across would give 4, which is wrong.
# 9
## Order and degree
A differential equation contains derivatives. Order is the highest derivative present. Degree is the power of that highest derivative, once the equation is a polynomial in the derivatives. If a derivative is inside sin or $e$, the degree is not defined.
Ex: $\left(\frac{d^2y}{dx^2}\right)^3 + \frac{dy}{dx} = 0$ has order 2 and degree 3.
## Solutions
The general solution has as many constants as the order. A particular solution has the constants fixed by a given condition.
Pic: The general solution is a whole family of curves, like many parallel tracks. The given point picks out the one track that passes through it.
## Separating variables
Bring all $y$ to one side and all $x$ to the other. Then integrate both.
Ex: $\frac{dy}{dx} = 2xy$. $\frac{dy}y = 2x\,dx$, so $\log|y| = x^2 + C$ and $y = Ae^{x^2}$.
## Homogeneous equations
If $\frac{dy}{dx}$ can be written using only $\frac yx$, put $y = vx$, so $\frac{dy}{dx} = v + x\frac{dv}{dx}$. The variables then separate. At the end, replace $v$ by $\frac yx$.
Ex: $\frac{dy}{dx} = \frac{x + y}x = 1 + \frac yx$. Then $v + x\frac{dv}{dx} = 1 + v$, so $v = \log|x| + C$ and $y = x\log|x| + Cx$.
## Linear equations
For $\frac{dy}{dx} + Py = Q$, find the integrating factor $IF = e^{\int P\,dx}$. Then $y \times IF = \int Q \times IF\,dx + C$.
Ex: $\frac{dy}{dx} + \frac yx = x$: $IF = x$, so $xy = \frac{x^3}3 + C$.
# 10
## Kinds of vectors
A vector has size and direction. A unit vector has size 1: $\hat a = \frac{\vec a}{|\vec a|}$. The zero vector has size 0. Collinear vectors are parallel to the same line. Position vector: from the origin to a point. $\vec{AB} = \vec b - \vec a$.
## Components
$\vec a = x\hat i + y\hat j + z\hat k$, $|\vec a| = \sqrt{x^2 + y^2 + z^2}$. Direction ratios are $x, y, z$. Direction cosines are these divided by $|\vec a|$, and $l^2 + m^2 + n^2 = 1$.
Ex: For $2\hat i - \hat j + 2\hat k$ the size is 3 and the direction cosines are $\frac23, -\frac13, \frac23$.
## Section formula
The point dividing AB in the ratio $m : n$ inside is $\frac{m\vec b + n\vec a}{m + n}$. Outside: $\frac{m\vec b - n\vec a}{m - n}$.
## Dot product
$\vec a\cdot\vec b = |\vec a||\vec b|\cos\theta = a_1b_1 + a_2b_2 + a_3b_3$. The result is a number. It is 0 when the vectors are perpendicular. The projection of $\vec a$ on $\vec b$ is $\frac{\vec a\cdot\vec b}{|\vec b|}$.
Pic: Shine a torch straight down on a slanting stick. The length of its shadow on the ground is the projection.
Ex: $(\hat i + 2\hat j)\cdot(2\hat i - \hat j) = 2 - 2 = 0$, so they are at right angles.
## Cross product
$\vec a \times \vec b$ is a vector at right angles to both, with size $|\vec a||\vec b|\sin\theta$. Find it with a determinant with rows $\hat i\ \hat j\ \hat k$, $\vec a$, $\vec b$. Its size is the area of the parallelogram; half of it is the area of the triangle. $\vec b \times \vec a = -\vec a \times \vec b$. It is zero for parallel vectors.
Ex: $\vec a = \hat i + \hat j$ and $\vec b = \hat j + \hat k$: $\vec a \times \vec b = \hat i - \hat j + \hat k$, so the parallelogram has area $\sqrt3$.
# 11
## Direction of a line
Direction ratios are any three numbers proportional to the direction cosines. For the line through two points, use the differences of the coordinates.
Ex: Through (1, 2, 3) and (3, 5, 9): ratios 2, 3, 6 and cosines $\frac27, \frac37, \frac67$.
## Equation of a line
Vector form: $\vec r = \vec a + \lambda\vec b$. You start at the point $\vec a$ and move along $\vec b$. Cartesian form: $\frac{x - x_1}a = \frac{y - y_1}b = \frac{z - z_1}c$.
Before reading the direction, make every coefficient of $x$, $y$, $z$ equal to 1.
Ex: $\frac{3 - x}2 = \frac{y + 1}4 = \frac z5$ is really $\frac{x - 3}{-2} = \frac{y + 1}4 = \frac z5$. The direction is $(-2, 4, 5)$.
## Angle between lines
$\cos\theta = \left|\frac{\vec b_1\cdot\vec b_2}{|\vec b_1||\vec b_2|}\right|$. Perpendicular: $a_1a_2 + b_1b_2 + c_1c_2 = 0$. Parallel: the ratios are proportional.
## Skew lines
Skew lines are not parallel and never meet, because they lie in different planes.
Pic: One road runs north on the ground and a flyover runs east above it. They never meet. The shortest distance is the vertical pillar between them, at right angles to both.
Shortest distance $= \left|\frac{(\vec b_1 \times \vec b_2)\cdot(\vec a_2 - \vec a_1)}{|\vec b_1 \times \vec b_2|}\right|$. If this is 0, the lines meet. For parallel lines use $\frac{|\vec b \times (\vec a_2 - \vec a_1)|}{|\vec b|}$.
Ex: Line 1 is the x-axis. Line 2 passes through (0, 0, 4) in the direction of $\hat j$. $\hat i \times \hat j = \hat k$, so the distance is $|\hat k\cdot4\hat k| = 4$.
# 12
## What it is for
Linear programming finds the best value (largest profit, smallest cost) when there are limits. The quantity to improve is the objective function $Z = ax + by$. The limits are linear inequalities called constraints. Usually $x \ge 0$ and $y \ge 0$ too.
## The feasible region
Draw each constraint as a line. Test the origin to see which side to shade. The part common to all is the feasible region. Any point in it is allowed.
Pic: Each constraint is a fence. Together the fences close off a field, always with straight sides and no dents. The best answer is at one of the corner posts.
## Corner point method
Find all corner points, work out Z at each and pick the best. If two corners give the same best value, every point on the side joining them is also best.
Ex: Maximise $Z = 3x + 2y$ with $x + y \le 4$, $x \le 3$, $x, y \ge 0$. Corners: (0, 0), (3, 0), (3, 1), (0, 4). Values: 0, 9, 11, 8. The maximum is 11 at (3, 1).
## Unbounded regions
If the region has no end, the corner value may not be the answer. For a maximum M, draw $ax + by > M$. If it shares points with the region, there is no maximum. For a minimum $m$, do the same with $ax + by < m$. If the constraints have no common region, there is no solution.
# 13
## Conditional probability
$P(A|B)$ is the chance of A when we already know B has happened: $P(A|B) = \frac{P(A \cap B)}{P(B)}$. B becomes the new sample space.
Ex: A die shows an even number. P(it is 6) $= \frac13$, not $\frac16$.
## Multiplication and independence
$P(A \cap B) = P(A)P(B|A)$. A and B are independent if one does not affect the other: $P(A \cap B) = P(A)P(B)$. Do not mix this up with mutually exclusive. Two events with non-zero chances cannot be both.
Ex: Two cards are drawn one after the other without putting back. P(both aces) $= \frac4{52} \times \frac3{51} = \frac1{221}$.
## Total probability
If one of $E_1, E_2, \ldots$ must happen first, then $P(A) = \sum P(E_i)P(A|E_i)$.
Pic: Draw a tree. The first branches are the causes $E_i$ and the second branches are A or not A. Multiply along each path. Add the paths that end in A.
## Bayes' theorem
It goes backwards: we see the result and ask for the cause. $P(E_i|A) = \frac{P(E_i)P(A|E_i)}{\sum P(E_j)P(A|E_j)}$. That is, one path divided by all the paths that end in A.
Ex: Bag 1 has 3 red and 4 black balls. Bag 2 has 5 red and 6 black. A bag is chosen at random and a red ball comes out. P(it was Bag 2) $= \frac{\frac12\cdot\frac5{11}}{\frac12\cdot\frac37 + \frac12\cdot\frac5{11}} = \frac{35}{68}$.
`);
