import { r, ch, unit, course, source } from './make.js';
export default course({
  subject: 'mathematics', class_level: 12, total: 80, source: source('SecPart2/Maths_SecP2_2026-27.pdf'),
  marks: [['Unit I: Relations and Functions', 8], ['Unit II: Algebra', 10], ['Unit III: Calculus', 35], ['Unit IV: Vectors and Three-dimensional Geometry', 14], ['Unit V: Linear Programming', 5], ['Unit VI: Probability', 8]],
  formative: [],
  units: [
    unit('Relations and Functions',
      ch('Relations and Functions', r`reflexive, symmetric, transitive and equivalence relations; one-to-one and onto functions`, r`
Reflexive: every a is related to itself. Symmetric: if a is related to b, then b to a. Transitive: if a to b and b to c, then a to c.
An equivalence relation has all three. It splits the set into separate classes.
One-to-one: different inputs give different outputs. To prove it, show f(a) = f(b) leads to a = b.
Onto: every element of the co-domain is an output. To prove it, solve y = f(x) for x.
One counter-example is enough to show that a property fails.`, r`
Number of one-to-one functions from an n-set to itself :: $n!$`),
      ch('Inverse Trigonometric Functions', r`definition, domain, range and principal values; graphs`, r`
A trigonometric function has an inverse only when its domain is restricted. The chosen range is the principal value branch.
sin⁻¹x is an angle. It is not 1/sin x.
Always check that your answer lies in the principal range. For example, sin⁻¹(sin 2π/3) = π/3.
The graph of an inverse is the mirror image of the function in the line y = x.`, r`
$\sin^{-1}x$ :: domain $[-1,1]$, range $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$
$\cos^{-1}x$ :: domain $[-1,1]$, range $[0,\pi]$
$\tan^{-1}x$ :: domain all real numbers, range $\left(-\frac{\pi}{2},\frac{\pi}{2}\right)$`)),
    unit('Algebra',
      ch('Matrices', r`types and equality; addition, scalar multiplication and product; transpose; symmetric and skew-symmetric matrices; invertible matrices`, r`
An m × n matrix has m rows and n columns.
AB exists only if the columns of A equal the rows of B. In general AB ≠ BA.
AB can be a zero matrix even if neither A nor B is zero.
Symmetric: A′ = A. Skew-symmetric: A′ = −A, so its diagonal is all zeros.
Every square matrix is the sum of a symmetric and a skew-symmetric matrix.
If a matrix has an inverse, that inverse is unique.`, r`
Transpose of a product :: $(AB)'=B'A'$
Symmetric plus skew-symmetric :: $A=\frac{1}{2}(A+A')+\frac{1}{2}(A-A')$
Inverse of a product :: $(AB)^{-1}=B^{-1}A^{-1}$`),
      ch('Determinants', r`determinants up to 3 × 3; minors and cofactors; area of a triangle; adjoint and inverse; solving linear equations by matrices`, r`
Only square matrices have determinants.
A matrix has an inverse exactly when its determinant is not zero (non-singular).
Three points are on one line if the area of their triangle is zero.
To solve AX = B: if |A| ≠ 0 there is one solution.
If |A| = 0, find (adj A)B. If it is not zero there is no solution. If it is zero there may be infinitely many solutions or none.`, r`
Inverse :: $A^{-1}=\frac{1}{|A|}\,\mathrm{adj}\,A$
Solution :: $X=A^{-1}B$
Order n :: $|kA|=k^n|A|,\quad |\mathrm{adj}\,A|=|A|^{n-1}$
Area of a triangle :: $\frac{1}{2}\left|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\right|$`)),
    unit('Calculus',
      ch('Continuity and Differentiability', r`continuity; chain rule; inverse trigonometric, implicit, exponential and log functions; logarithmic differentiation; parametric form; second derivative`, r`
f is continuous at a if the left limit, the right limit and f(a) are all equal.
Every differentiable function is continuous, but not the other way round: |x| is continuous but has no derivative at 0.
Chain rule: differentiate the outside, then multiply by the derivative of the inside.
Implicit: differentiate both sides, remembering that y depends on x.
Use logs first when the variable is in both the base and the power, such as xˣ.
For the second derivative of a parametric curve, differentiate dy/dx with respect to t, then divide by dx/dt.`, r`
Chain rule :: $\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$
Inverse trigonometric :: $(\sin^{-1}x)'=\frac{1}{\sqrt{1-x^2}},\quad (\tan^{-1}x)'=\frac{1}{1+x^2}$
Exponential and log :: $(e^x)'=e^x,\ (a^x)'=a^x\ln a,\ (\ln x)'=\frac{1}{x}$
Parametric :: $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$`),
      ch('Applications of Derivatives', r`rate of change; increasing and decreasing functions; maxima and minima; real-life problems`, r`
dy/dx is the rate at which y changes with x.
f is increasing where f′ > 0 and decreasing where f′ < 0.
Critical points are where f′ = 0 or f′ does not exist.
First derivative test: + to − is a maximum, − to + is a minimum, no change is neither.
Second derivative test: f″ < 0 maximum, f″ > 0 minimum, f″ = 0 the test fails.
On a closed interval, also check the end points for the largest and smallest values.
In word problems, write the quantity in one variable before differentiating.`, r`
Related rates :: $\frac{dy}{dt}=\frac{dy}{dx}\cdot\frac{dx}{dt}$`),
      ch('Integrals', r`integration as the reverse of differentiation; substitution, partial fractions and parts; standard types; Fundamental Theorem; definite integrals and properties`, r`
Integration undoes differentiation. Never forget + C in an indefinite integral.
Substitution: look for a function together with its derivative.
Partial fractions: for a fraction of polynomials. Divide first if the top is not of lower degree.
By parts: choose the first function in the order inverse, log, algebraic, trigonometric, exponential.
In a definite integral, change the limits when you substitute.
The properties of definite integrals often make a hard question short.`, r`
Power and log :: $\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\ (n\ne-1),\quad \int\frac{dx}{x}=\ln|x|+C$
By parts :: $\int u\,v\,dx=u\int v\,dx-\int\left(u'\int v\,dx\right)dx$
Standard :: $\int\frac{dx}{x^2+a^2}=\frac{1}{a}\tan^{-1}\frac{x}{a}+C$
Standard :: $\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac{x}{a}+C$
Exponential type :: $\int e^x\left[f(x)+f'(x)\right]dx=e^xf(x)+C$
Fundamental Theorem :: $\int_a^bf(x)\,dx=F(b)-F(a)$
Property :: $\int_0^af(x)\,dx=\int_0^af(a-x)\,dx$`),
      ch('Application of the Integrals', r`area under lines, circles, parabolas and ellipses in standard form`, r`
Always draw a rough sketch and shade the region first.
Vertical strips give the integral of y dx; horizontal strips give x dy. Choose the easier one.
Area below the x-axis comes out negative, so take its absolute value.
Use symmetry: find one quarter of a circle or ellipse and multiply by 4.`, r`
Area :: $A=\int_a^b|y|\,dx$
Useful integral :: $\int\sqrt{a^2-x^2}\,dx=\frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac{x}{a}+C$
Area of an ellipse :: $\pi ab$`),
      ch('Differential Equations', r`order and degree; general and particular solutions; separation of variables; homogeneous equations; linear equations`, r`
Order is the highest derivative present. Degree is the power of that derivative, once the equation is a polynomial in the derivatives.
Degree is not defined if a derivative sits inside a function such as sin or log.
A general solution has as many constants as the order. A particular solution has none.
Variables separable: move all y to one side and all x to the other, then integrate.
Homogeneous: put y = vx. Linear: multiply by the integrating factor.`, r`
Homogeneous substitution :: $y=vx,\quad \frac{dy}{dx}=v+x\frac{dv}{dx}$
Linear form :: $\frac{dy}{dx}+Py=Q$
Integrating factor :: $\mathrm{IF}=e^{\int P\,dx}$
Solution :: $y\cdot\mathrm{IF}=\int Q\cdot\mathrm{IF}\,dx+C$`)),
    unit('Vectors and Three-dimensional Geometry',
      ch('Vectors', r`types of vectors; components; direction cosines and ratios; section formula; dot product and cross product`, r`
A vector has size and direction. A unit vector has size 1.
Two vectors are collinear if one is a number times the other.
Dot product is a number. It is zero when non-zero vectors are perpendicular.
Cross product is a vector perpendicular to both. It is zero when they are parallel, and changing the order changes its sign.
The size of the cross product is the area of the parallelogram on the two vectors. Half of it is the triangle.`, r`
Unit vector :: $\hat{a}=\frac{\vec{a}}{|\vec{a}|}$
Dot product :: $\vec{a}\cdot\vec{b}=|\vec{a}||\vec{b}|\cos\theta=a_1b_1+a_2b_2+a_3b_3$
Projection of a on b :: $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}$
Cross product :: $|\vec{a}\times\vec{b}|=|\vec{a}||\vec{b}|\sin\theta$
Section formula (m : n, internal) :: $\frac{m\vec{b}+n\vec{a}}{m+n}$`),
      ch('Three-dimensional Geometry', r`direction cosines and ratios of a line; vector and Cartesian equations of a line; angle between lines; skew lines and shortest distance`, r`
Direction cosines are the cosines of the angles with the three axes. Direction ratios are any numbers proportional to them.
A line needs a point and a direction.
Perpendicular lines: the sum of products of direction ratios is zero. Parallel lines: the ratios are proportional.
Skew lines are neither parallel nor meeting. They lie in different planes.
Two non-parallel lines meet if the shortest distance between them is zero.`, r`
Direction cosines :: $l^2+m^2+n^2=1$
Line :: $\vec{r}=\vec{a}+\lambda\vec{b},\quad \frac{x-x_1}{a}=\frac{y-y_1}{b}=\frac{z-z_1}{c}$
Angle :: $\cos\theta=\left|\frac{\vec{b_1}\cdot\vec{b_2}}{|\vec{b_1}||\vec{b_2}|}\right|$
Skew lines :: $d=\left|\frac{(\vec{b_1}\times\vec{b_2})\cdot(\vec{a_2}-\vec{a_1})}{|\vec{b_1}\times\vec{b_2}|}\right|$
Parallel lines :: $d=\frac{|\vec{b}\times(\vec{a_2}-\vec{a_1})|}{|\vec{b}|}$`)),
    unit('Linear Programming', ch('Linear Programming', r`constraints and objective function; graphical method in two variables; bounded and unbounded regions; optimal solutions`, r`
The objective function Z = ax + by is what you want to make largest or smallest.
Constraints are linear inequalities. The region that satisfies them all is the feasible region.
Corner point method: find Z at every corner of the feasible region and compare.
If the region is bounded, both a maximum and a minimum exist, at corners.
If it is unbounded, test the answer: draw ax + by > M (or < m) and check that it shares no point with the region.
If two corners give the same best value, every point on the line joining them does too.`, r`
Objective function :: $Z=ax+by,\quad x\ge0,\ y\ge0$`)),
    unit('Probability', ch('Probability', r`conditional probability; multiplication theorem; independent events; total probability; Bayes' theorem`, r`
Conditional probability P(A|B) is the chance of A when B is known to have happened.
Independent events do not affect each other. This is not the same as mutually exclusive.
Total probability: split an event over all the separate ways it can happen, then add.
Bayes' theorem works backwards: from the result to the chance of each cause.
A tree diagram makes total probability and Bayes questions easier.`, r`
Conditional :: $P(A|B)=\frac{P(A\cap B)}{P(B)},\ P(B)\ne0$
Independent events :: $P(A\cap B)=P(A)P(B)$
Total probability :: $P(A)=\sum_jP(E_j)P(A|E_j)$
Bayes' theorem :: $P(E_i|A)=\frac{P(E_i)P(A|E_i)}{\sum_jP(E_j)P(A|E_j)}$`)),
  ],
});
