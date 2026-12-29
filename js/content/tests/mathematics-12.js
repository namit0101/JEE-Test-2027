import { r, tests } from './make.js';
export default tests(r`
# 1
On real numbers, "a ≤ b" is ~ reflexive and transitive but not symmetric ~ symmetric only ~ an equivalence relation ~ none of reflexive, symmetric or transitive ~ 1 ≤ 2 but 2 ≤ 1 is false.
$f:\mathbb{R}\to\mathbb{R},\ f(x)=x^2$ is ~ neither one-to-one nor onto ~ one-to-one only ~ onto only ~ both ~ f(1) = f(−1), and −1 is never an output.
How many one-to-one functions are there from a set of 3 elements to itself? ~ 6 ~ 9 ~ 27 ~ 3 ~ 3! = 6.
"Is parallel to" on lines in a plane (a line is parallel to itself) is ~ an equivalence relation ~ not symmetric ~ not transitive ~ not reflexive ~ All three properties hold.
$f:\mathbb{R}\to\mathbb{R},\ f(x)=3x-5$ is ~ one-to-one and onto ~ one-to-one but not onto ~ onto but not one-to-one ~ neither ~ Every y has exactly one x = (y + 5)/3.
# 2
What is the principal value of $\sin^{-1}\left(-\frac{1}{2}\right)$? ~ $-\frac{\pi}{6}$ ~ $\frac{7\pi}{6}$ ~ $\frac{\pi}{6}$ ~ $\frac{11\pi}{6}$ ~ The range is −π/2 to π/2.
What is $\cos^{-1}\left(-\frac{1}{2}\right)$? ~ $\frac{2\pi}{3}$ ~ $-\frac{\pi}{3}$ ~ $\frac{\pi}{3}$ ~ $\frac{4\pi}{3}$ ~ The range is 0 to π.
What is $\tan^{-1}(1)$? ~ $\frac{\pi}{4}$ ~ $\frac{\pi}{2}$ ~ $\frac{5\pi}{4}$ ~ 1 ~ tan π/4 = 1.
What is $\sin^{-1}\left(\sin\frac{2\pi}{3}\right)$? ~ $\frac{\pi}{3}$ ~ $\frac{2\pi}{3}$ ~ $-\frac{\pi}{3}$ ~ $\frac{\pi}{6}$ ~ 2π/3 is outside the principal range.
What is the domain of $\cos^{-1}x$? ~ $[-1,1]$ ~ $[0,\pi]$ ~ all real numbers ~ $(-1,1)$ ~ [0, π] is its range.
# 3
A is 2 × 3 and B is 3 × 4. The order of AB is ~ 2 × 4 ~ 3 × 3 ~ 4 × 2 ~ not defined ~ Rows of A, columns of B.
The diagonal entries of a skew-symmetric matrix are all ~ 0 ~ 1 ~ equal but not zero ~ negative ~ a = −a means a = 0.
$(AB)'$ equals ~ $B'A'$ ~ $A'B'$ ~ $AB$ ~ $BA$ ~ The order reverses.
If A is a square matrix, $A+A'$ is ~ symmetric ~ skew-symmetric ~ zero ~ identity ~ Its transpose is itself.
How many entries does a 3 × 4 matrix have? ~ 12 ~ 7 ~ 9 ~ 16 ~ 3 × 4.
# 4
What is $\begin{vmatrix}2&3\\4&5\end{vmatrix}$? ~ −2 ~ 2 ~ 22 ~ −22 ~ 10 − 12.
A is 3 × 3 with |A| = 5. What is |2A|? ~ 40 ~ 10 ~ 30 ~ 20 ~ 2³ × 5.
A square matrix has an inverse only if its determinant is ~ not zero ~ zero ~ positive ~ 1 ~ Such a matrix is non-singular.
A is 3 × 3 with |A| = 4. What is |adj A|? ~ 16 ~ 4 ~ 64 ~ 12 ~ |A|² for order 3.
The area of a triangle with corners (0,0), (4,0) and (0,3) is ~ 6 ~ 12 ~ 7 ~ 3.5 ~ ½ × 4 × 3.
# 5
$f(x)=|x|$ at x = 0 is ~ continuous but not differentiable ~ differentiable but not continuous ~ both ~ neither ~ There is a sharp corner.
What is the derivative of $\sin(x^2)$? ~ $2x\cos(x^2)$ ~ $\cos(x^2)$ ~ $2x\sin(x^2)$ ~ $-2x\cos(x^2)$ ~ Chain rule.
What is the derivative of $\tan^{-1}x$? ~ $\frac{1}{1+x^2}$ ~ $\frac{1}{\sqrt{1-x^2}}$ ~ $\sec^2x$ ~ $-\frac{1}{1+x^2}$ ~ A standard result.
If $x=at^2,\ y=2at$, then $\frac{dy}{dx}$ is ~ $\frac{1}{t}$ ~ $t$ ~ $2t$ ~ $\frac{2}{t}$ ~ 2a ÷ 2at.
What is the derivative of $x^x$ (x > 0)? ~ $x^x(1+\ln x)$ ~ $x\cdot x^{x-1}$ ~ $x^x\ln x$ ~ $x^x$ ~ Take logs first.
# 6
The radius of a circle grows at 2 cm/s. How fast does the area grow when r = 5 cm? ~ 20π cm²/s ~ 10π cm²/s ~ 25π cm²/s ~ 4π cm²/s ~ 2πr × dr/dt.
$f(x)=x^2-4x$ is increasing for ~ x > 2 ~ x < 2 ~ all x ~ x > 0 only ~ f′ = 2x − 4 > 0.
What is the least value of $x^2-6x+10$? ~ 1 ~ 10 ~ 3 ~ −1 ~ It is (x − 3)² + 1.
At a point f′ = 0 and f″ < 0. The point is a ~ local maximum ~ local minimum ~ point where f is zero ~ point where the test fails ~ The curve bends down.
Two positive numbers add to 20. Their product is greatest when they are ~ 10 and 10 ~ 5 and 15 ~ 1 and 19 ~ 8 and 12 ~ x(20 − x) is greatest at x = 10.
# 7
$\int 3x^2\,dx$ is ~ $x^3+C$ ~ $6x+C$ ~ $3x^3+C$ ~ $\frac{x^3}{3}+C$ ~ The derivative of x³ is 3x².
$\int_0^{\pi/2}\cos x\,dx$ is ~ 1 ~ 0 ~ −1 ~ $\frac{\pi}{2}$ ~ sin π/2 − sin 0.
$\int\frac{dx}{x^2+9}$ is ~ $\frac{1}{3}\tan^{-1}\frac{x}{3}+C$ ~ $\tan^{-1}\frac{x}{3}+C$ ~ $\frac{1}{9}\tan^{-1}\frac{x}{9}+C$ ~ $\ln(x^2+9)+C$ ~ Here a = 3.
$\int_{-1}^{1}x^3\,dx$ is ~ 0 ~ $\frac{1}{2}$ ~ $\frac{1}{4}$ ~ 2 ~ x³ is an odd function.
$\int xe^x\,dx$ is ~ $e^x(x-1)+C$ ~ $xe^x+C$ ~ $e^x(x+1)+C$ ~ $\frac{x^2}{2}e^x+C$ ~ Integrate by parts.
# 8
The area under y = x from x = 0 to x = 4 (above the x-axis) is ~ 8 ~ 16 ~ 4 ~ 2 ~ ½ × 4 × 4.
The area under $y=x^2$ from 0 to 3 is ~ 9 ~ 27 ~ 3 ~ 6 ~ 27/3.
The area inside $x^2+y^2=16$ is ~ 16π ~ 4π ~ 8π ~ 256π ~ The radius is 4.
The area inside $\frac{x^2}{9}+\frac{y^2}{4}=1$ is ~ 6π ~ 36π ~ 13π ~ 5π ~ πab with a = 3, b = 2.
A region lies fully below the x-axis. Its definite integral is ~ negative, so use the absolute value for area ~ positive ~ always zero ~ not defined ~ y is negative there.
# 9
What is the order of $\frac{d^2y}{dx^2}+\left(\frac{dy}{dx}\right)^3=0$? ~ 2 ~ 3 ~ 1 ~ 6 ~ The highest derivative is the second.
The general solution of $\frac{dy}{dx}=y$ is ~ $y=Ce^x$ ~ $y=x+C$ ~ $y=e^x+C$ ~ $y=Cx$ ~ ln|y| = x + constant.
What is the integrating factor of $\frac{dy}{dx}+2y=x$? ~ $e^{2x}$ ~ $e^{x^2}$ ~ $2x$ ~ $e^{-2x}$ ~ P = 2.
How many constants are in the general solution of a second-order equation? ~ 2 ~ 1 ~ 0 ~ 3 ~ The same as the order.
Which substitution solves a homogeneous equation in x and y? ~ $y=vx$ ~ $y=v+x$ ~ $x=y^2$ ~ $y=\ln x$ ~ It makes the variables separable.
# 10
What is the size of $2\hat{i}-\hat{j}+2\hat{k}$? ~ 3 ~ 9 ~ 5 ~ $\sqrt5$ ~ √(4 + 1 + 4).
Two non-zero vectors have dot product 0. They are ~ perpendicular ~ parallel ~ equal ~ opposite ~ cos 90° = 0.
What is $\hat{i}\times\hat{j}$? ~ $\hat{k}$ ~ $-\hat{k}$ ~ 0 ~ 1 ~ The order i, j, k is cyclic.
The area of a parallelogram with sides $\vec{a}$ and $\vec{b}$ is ~ $|\vec{a}\times\vec{b}|$ ~ $\vec{a}\cdot\vec{b}$ ~ $\frac{1}{2}|\vec{a}\times\vec{b}|$ ~ $|\vec{a}+\vec{b}|$ ~ Half of it is the triangle.
What is $(\hat{i}+2\hat{j}+3\hat{k})\cdot(2\hat{i}+\hat{j}-\hat{k})$? ~ 1 ~ 7 ~ 0 ~ −1 ~ 2 + 2 − 3.
# 11
A line has direction cosines l, m, n. Then $l^2+m^2+n^2$ is ~ 1 ~ 0 ~ 3 ~ any number ~ They make a unit vector.
What are the direction ratios of the line through (1, 2, 3) and (4, 6, 8)? ~ 3, 4, 5 ~ 5, 8, 11 ~ 4, 12, 24 ~ 1, 2, 3 ~ Subtract the coordinates.
Lines with direction ratios 1, 2, 3 and 3, k, 1 are perpendicular. k is ~ −3 ~ 3 ~ 6 ~ −6 ~ 3 + 2k + 3 = 0.
Skew lines are ~ neither parallel nor crossing ~ always parallel ~ always perpendicular ~ in the same plane ~ They lie in different planes.
What are the direction cosines of the z-axis? ~ 0, 0, 1 ~ 1, 0, 0 ~ 1, 1, 0 ~ 1, 1, 1 ~ Its angles with the axes are 90°, 90° and 0°.
# 12
In a linear programming problem, the function to be made largest or smallest is the ~ objective function ~ constraint ~ feasible region ~ corner point ~ Constraints are the limits.
Corner points are (0,0), (4,0), (3,2) and (0,3). The largest value of Z = 2x + 3y is ~ 12 ~ 8 ~ 9 ~ 18 ~ At (3, 2): 6 + 6.
If the feasible region is bounded and not empty, the best value is found at ~ a corner point ~ the origin always ~ the middle ~ no point ~ This is the corner point theorem.
x ≥ 0 and y ≥ 0 keep the region in the ~ first quadrant ~ second quadrant ~ third quadrant ~ fourth quadrant ~ Both values cannot be negative.
Two corner points give the same greatest value of Z. The greatest value is ~ at every point of the segment joining them ~ only at the first ~ nowhere ~ only at the midpoint ~ Z is constant along that edge.
# 13
P(A) = 0.5, P(B) = 0.4 and P(A∩B) = 0.2. What is P(A|B)? ~ 0.5 ~ 0.4 ~ 0.2 ~ 0.8 ~ 0.2/0.4.
A and B are independent with P(A) = 0.3 and P(B) = 0.5. What is P(A∩B)? ~ 0.15 ~ 0.8 ~ 0.2 ~ 0.65 ~ Multiply them.
A die shows an even number. What is the chance that it is 2? ~ $\frac{1}{3}$ ~ $\frac{1}{6}$ ~ $\frac{1}{2}$ ~ $\frac{2}{3}$ ~ The possible outcomes are now 2, 4 and 6.
Bayes' theorem is used to find ~ the chance of a cause when the result is known ~ the mean of data ~ the area under a curve ~ the number of outcomes ~ It works backwards from the result.
Bag 1 has 1 red and 1 black ball; bag 2 has 2 red balls. A bag is picked at random, then a ball. P(red) is ~ $\frac{3}{4}$ ~ $\frac{1}{2}$ ~ $\frac{2}{3}$ ~ $\frac{1}{4}$ ~ ½ × ½ + ½ × 1.
`);
