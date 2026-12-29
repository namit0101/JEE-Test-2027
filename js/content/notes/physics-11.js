import { notes } from './make.js';
export default notes(String.raw`
# 1
## Why units matter
A measurement is a number and a unit. The SI system has seven base units: metre, kilogram, second, ampere, kelvin, mole and candela. All other units are made from them. Speed is m/s and force is kg m/s², called the newton.
## Significant figures
These are the digits we can trust plus the first doubtful one. Zeros between digits count. Leading zeros do not. Trailing zeros count only when there is a decimal point.
When you multiply or divide, keep as many significant figures as the least precise number. When you add or subtract, keep as many decimal places as the number with the fewest.
Ex: $4.237 \div 2.5 = 1.69$, written as 1.7, since 2.5 has two figures. $12.1 + 0.35 = 12.45$, written as 12.4 or 12.5 by the rounding rule for 5 (even digit: 12.4).
## Uncertainty
Repeat a reading and take the mean. If a length is $20.1 \pm 0.1$ cm, the relative error is $\frac{0.1}{20.1}$, about 0.5%. In a product or quotient, relative errors add. For a power, multiply the relative error by the power.
Ex: If $g = \frac{4\pi^2l}{T^2}$, with 1% error in $l$ and 2% in $T$, the error in $g$ is $1 + 2 \times 2 = 5\%$.
## Dimensions
Every quantity can be written using M, L and T (and others). Force is $[MLT^{-2}]$. Only like quantities can be added, so both sides of a correct equation must have the same dimensions. This checks an equation and can suggest a formula, but it cannot give pure numbers such as $\frac12$ or $2\pi$.
Ex: In $v^2 = u^2 + 2as$ every term is $[L^2T^{-2}]$, so it passes the test.
Pic: Think of a balance scale. Metres can only be weighed against metres. If one pan holds metres and the other seconds, the equation is wrong.
# 2
## Describing motion
Choose a frame of reference: an origin, a direction and a clock. Distance is the whole path. Displacement is the change of position, with sign. They are equal only if there is no turning back.
Average velocity $= \frac{\Delta x}{\Delta t}$. Instantaneous velocity is its value over a very tiny time: $v = \frac{dx}{dt}$. Acceleration is $a = \frac{dv}{dt}$.
Ex: If $x = 3t^2 + 2t$, then $v = 6t + 2$ and $a = 6$. At $t = 2$ s, $v = 14$ m/s.
## Reading graphs
On a position–time graph, the slope is velocity. On a velocity–time graph, the slope is acceleration and the area under the line is displacement.
Pic: Draw a velocity–time graph as a slanting line starting at height $u$. The area is a rectangle $ut$ plus a triangle $\frac12at^2$. Together they give $s = ut + \frac12at^2$.
## Uniform acceleration
$v = u + at$, $s = ut + \frac12at^2$, $v^2 = u^2 + 2as$. Use them only when $a$ is constant. Pick a positive direction and keep it.
Ex: A ball is thrown up at 20 m/s. Take up as positive, $a = -10$. At the top $v = 0$: $0 = 400 - 20s$, so $s = 20$ m. The time up is 2 s, and the time down is the same.
## Free fall
Without air resistance, all bodies fall with the same $g$. At the highest point the velocity is zero but the acceleration is still $g$ downward. This is a common trap.
# 3
## Vectors
A vector has size and direction and adds by the triangle or parallelogram rule. Velocity, force and displacement are vectors; mass and time are scalars.
To add two vectors by parts, break each into components: $A_x = A\cos\theta$ and $A_y = A\sin\theta$. Add the x parts and the y parts, then $R = \sqrt{R_x^2 + R_y^2}$.
Ex: Walk 3 km east and 4 km north. The displacement is 5 km, at $\tan\theta = \frac43$ north of east.
## Two kinds of product
The scalar product is a number: $\vec A\cdot\vec B = AB\cos\theta$. It is zero for perpendicular vectors. The vector product is a vector: its size is $AB\sin\theta$, and its direction is given by the right-hand rule. It is zero for parallel vectors.
## Projectile motion
Treat the two directions separately. Sideways the velocity stays $u\cos\theta$. Up and down, gravity acts. The path is a parabola. Time of flight $T = \frac{2u\sin\theta}g$, height $H = \frac{u^2\sin^2\theta}{2g}$, range $R = \frac{u^2\sin2\theta}g$. The range is greatest at 45°, and is equal for angles $\theta$ and $90^\circ - \theta$.
Pic: Draw an arch. At several points draw a horizontal arrow of the same length and a vertical arrow that shrinks to zero at the top and then grows downward.
Ex: $u = 20$ m/s at 30°, $g = 10$: $T = 2$ s, $H = 5$ m and $R = 20\sqrt3 \approx 35$ m.
## Uniform circular motion
The speed is constant but the direction changes, so there is acceleration towards the centre: $a = \frac{v^2}r = \omega^2r$.
# 4
## Newton's three laws
First: a body keeps its state of rest or steady motion unless a net force acts. This laziness is inertia. Second: force is the rate of change of momentum, $F = \frac{dp}{dt}$, which is $ma$ for constant mass. Third: forces come in equal and opposite pairs. The two act on different bodies, so they never cancel.
Ex: A 5 kg box is pulled by 20 N against 5 N of friction. $a = \frac{20 - 5}5 = 3$ m/s².
## Momentum and impulse
Impulse $= F\Delta t =$ change in momentum. To reduce the force, increase the time. That is why a fielder pulls their hands back while catching.
If no outside force acts, total momentum is conserved.
Ex: A 4 kg gun fires a 0.02 kg bullet at 200 m/s. Recoil speed $= \frac{0.02 \times 200}4 = 1$ m/s.
## Free-body diagram
Pic: Draw the body as a dot. Add only the forces that act on it: weight down, normal push away from the surface, tension along the string, friction along the surface. Do not draw the forces it puts on others.
Then choose axes, break the forces into parts and write $\sum F = ma$ for each axis.
## Friction
Static friction adjusts itself up to $\mu_sN$. Once sliding starts, kinetic friction is $\mu_kN$, a little less. It opposes relative sliding. On a slope, sliding starts when $\tan\theta = \mu_s$.
## Turning on roads
On a level road, friction gives the centripetal force: $v_{max} = \sqrt{\mu_srg}$. On a banked road, the normal force helps. With no need of friction, $v = \sqrt{rg\tan\theta}$.
# 5
## Work
Work is done when a force moves something along its own direction: $W = Fd\cos\theta$. It is positive when force and motion agree, negative when they oppose, and zero at 90°. A person holding a heavy bag at rest does no work on it.
For a changing force, work is the area under the force–displacement graph, $W = \int F\,dx$.
## Work–energy theorem
The net work done on a body equals the change in its kinetic energy: $W = \frac12mv^2 - \frac12mu^2$. It is often quicker than using acceleration.
Ex: A 2 kg body at 3 m/s gets 16 J of net work. $\frac12 \times 2 \times v^2 = 9 + 16$, so $v = 5$ m/s.
## Potential energy
A force is conservative if its work does not depend on the path; gravity and spring forces are. Then we can store energy: $mgh$ for height and $\frac12kx^2$ for a spring. If only such forces act, kinetic + potential energy stays constant.
Pic: Draw a roller coaster. At the top the potential energy bar is tall and the kinetic bar is short. At the bottom they swap. The total height of the two bars never changes.
## Vertical circle
For a stone on a string to just complete the circle, the speed at the top is $\sqrt{gr}$ and at the bottom $\sqrt{5gr}$. The tension is largest at the bottom.
## Collisions and power
Momentum is conserved in every collision. Kinetic energy is conserved only in elastic ones. If equal masses collide head-on elastically, they swap velocities. Power is the rate of doing work: $P = \frac Wt = Fv$. 1 horsepower = 746 W.
Ex: 1 kg at 6 m/s hits and sticks to 2 kg at rest. Common speed $= 2$ m/s. Kinetic energy falls from 18 J to 6 J.
# 6
## Centre of mass
It is the balance point of a body. For two masses, it is nearer the heavier one: $x = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}$. The centre of mass moves as if all the mass and all the outside forces were at that point. If a shell bursts in the air, its pieces scatter, but their centre of mass keeps to the same parabola.
## Torque and angular momentum
Torque is the turning effect of a force: $\tau = rF\sin\theta$. A long spanner or a push far from the hinge turns more easily. Angular momentum is $L = I\omega$, and $\tau = \frac{dL}{dt}$. If there is no outside torque, $L$ is constant.
Ex: A skater pulls in the arms. $I$ becomes smaller, so $\omega$ becomes larger and the skater spins faster.
## Equilibrium
A rigid body is in equilibrium when the total force is zero and the total torque is zero.
Ex: On a see-saw, a 30 kg child sits 2 m from the centre. A 40 kg child must sit at $\frac{30 \times 2}{40} = 1.5$ m on the other side.
## Moment of inertia
It plays the part of mass in rotation: $I = \sum mr^2$. Mass far from the axis counts more. Ring: $MR^2$. Disc: $\frac12MR^2$. Rod about its centre: $\frac1{12}ML^2$. Solid sphere: $\frac25MR^2$. Radius of gyration $k$ is defined by $I = Mk^2$.
Pic: Compare two wheels of equal mass. One has all its mass at the rim, the other is a flat disc. The rim wheel is harder to start and harder to stop.
## Linear and rotational partners
$s \leftrightarrow \theta$, $v \leftrightarrow \omega$, $a \leftrightarrow \alpha$, $m \leftrightarrow I$, $F \leftrightarrow \tau$, $p \leftrightarrow L$. So $\omega = \omega_0 + \alpha t$ and kinetic energy is $\frac12I\omega^2$.
# 7
## Kepler's laws
Planets move in ellipses with the Sun at one focus. The line from the Sun sweeps equal areas in equal times, so a planet moves faster when it is nearer. And $T^2 \propto a^3$, where $a$ is the semi-major axis.
Pic: Draw a stretched circle with the Sun off the centre. Shade a short fat slice near the Sun and a long thin slice far away. They have equal area and take equal time.
## Newton's law
Any two masses attract: $F = \frac{Gm_1m_2}{r^2}$, along the line joining them. At the Earth's surface $g = \frac{GM}{R^2}$, which does not depend on the falling mass.
$g$ falls with height: $g_h = g\left(1 + \frac hR\right)^{-2}$, about $g\left(1 - \frac{2h}R\right)$ near the surface. It also falls with depth: $g_d = g\left(1 - \frac dR\right)$, and is zero at the centre.
Ex: At height $h = R$, $g$ becomes $\frac g4$.
## Energy and escape
Gravitational potential energy is $U = -\frac{GMm}r$. The minus sign shows the bodies are bound. To escape, the total energy must reach zero: $v_e = \sqrt{\frac{2GM}R} = \sqrt{2gR}$, about 11.2 km/s for the Earth. It does not depend on the mass thrown.
## Satellites
Gravity gives the centripetal force: $v = \sqrt{\frac{GM}r}$. Near the Earth this is about 7.9 km/s. A higher satellite moves more slowly and takes longer. The total energy is $-\frac{GMm}{2r}$. Astronauts feel weightless because they and the ship fall together, not because gravity is absent.
Ex: Escape speed is $\sqrt2$ times the speed of a satellite close to the surface: $7.9 \times 1.41 \approx 11.2$ km/s.
# 8
## Stress and strain
Pull, push or twist a solid and it resists. Stress is the restoring force per unit area, in pascals. Strain is the change in size divided by the original size, so it has no unit.
Hooke's law: for small strains, stress is proportional to strain. The constant is the modulus of elasticity.
## Three moduli
Young's modulus is for a change of length: $Y = \frac{FL}{A\Delta L}$. Bulk modulus is for a change of volume under pressure: $B = -\frac{\Delta P}{\Delta V/V}$. Shear modulus is for a change of shape. Steel has a larger $Y$ than rubber, so steel is more elastic in physics: it needs much more stress for the same strain.
Ex: A wire of length 2 m and area $10^{-6}$ m², with $Y = 2 \times 10^{11}$, holds 100 N. $\Delta L = \frac{100 \times 2}{10^{-6} \times 2 \times 10^{11}} = 10^{-3}$ m, or 1 mm.
## The stress–strain curve
Pic: Draw a line that starts straight (Hooke's law), bends at the yield point, rises to a highest point (ultimate strength) and ends at the fracture. Before the elastic limit the wire returns to its size. After it, some stretch stays.
Ductile materials stretch a lot before breaking. Brittle ones break soon after the elastic limit.
## Poisson's ratio and energy
When a wire is stretched it also gets thinner. Poisson's ratio is sideways strain ÷ lengthwise strain. The energy stored per unit volume is $\frac12 \times$ stress $\times$ strain.
Ex: Bridges use I-shaped beams. The material is kept far from the middle, where it resists bending best, and weight is saved.
# 9
## Pressure in fluids
Pressure is force per unit area. In a still liquid $P = P_0 + \rho gh$. It depends on depth, not on the shape of the vessel. Pascal's law: pressure put on an enclosed fluid passes equally to every part.
Ex: In a hydraulic lift, a 50 N push on 10 cm² lifts $50 \times \frac{1000}{10} = 5000$ N on 1000 cm². The small piston must move 100 times farther, so energy is not gained.
## Flow
In streamline flow every particle follows the one before it. At high speed the flow becomes turbulent. For steady flow, $A_1v_1 = A_2v_2$: a narrow pipe means faster flow.
Bernoulli: $P + \frac12\rho v^2 + \rho gh$ is constant along a streamline, for an ideal fluid. Where the speed is high, the pressure is low.
Pic: Draw a pipe with a narrow middle. Draw close lines in the narrow part (fast flow) and put a pressure tube there: its liquid level is lower than at the wide ends.
Ex: Aeroplane wings are shaped so that air above moves faster. The lower pressure above gives lift.
## Viscosity
It is the friction inside a fluid. Stokes' law gives the drag on a small ball: $F = 6\pi\eta rv$. A falling ball reaches a steady terminal velocity when drag plus buoyancy equals weight: $v_t = \frac{2r^2(\rho - \sigma)g}{9\eta}$.
## Surface tension
A liquid surface acts like a stretched skin, because surface molecules are pulled inward. This makes drops round. Extra pressure inside a drop is $\frac{2T}r$ and inside a soap bubble $\frac{4T}r$, since a bubble has two surfaces. In a narrow tube liquid rises by $h = \frac{2T\cos\theta}{r\rho g}$. Water rises in glass, and mercury falls.
# 10
## Heat and temperature
Temperature tells how hot a body is. Heat is energy that flows because of a temperature difference. $K = {}^\circ C + 273.15$.
## Expansion
Most things expand on heating: $\Delta L = \alpha L\Delta T$. For area the constant is $2\alpha$ and for volume $3\alpha$. Water is odd: from 0°C to 4°C it contracts, so it is densest at 4°C.
Ex: In a cold place the top of a lake freezes first. Ice floats and keeps water at 4°C below, so fish survive.
## Calorimetry
$Q = mc\Delta T$ when the temperature changes and $Q = mL$ when the state changes. During melting or boiling the temperature stays fixed. In an insulated vessel, heat lost = heat gained.
Pic: Draw a heating graph of ice: it slopes up, goes flat at 0°C, slopes up, goes flat at 100°C, and slopes up again. The flat parts are the latent heat.
Ex: 100 g of water at 80°C is mixed with 100 g at 20°C. The final temperature is 50°C.
## How heat travels
Conduction: through a solid, $\frac Qt = \frac{KA\Delta T}L$. Convection: by the movement of a fluid, as in sea breezes. Radiation: by electromagnetic waves, with no medium needed.
Stefan's law: power radiated $= \sigma eAT^4$. Wien's law: $\lambda_mT$ is constant, so hotter bodies glow at shorter wavelengths. Newton's law of cooling: for small differences, the rate of cooling is proportional to the difference from the surroundings.
# 11
## Zeroth law
If A and C are each in thermal equilibrium with B, then A and C are in equilibrium with each other. This is what makes a thermometer possible.
## First law
$\Delta Q = \Delta U + \Delta W$. Heat given to a gas raises its internal energy, does work, or both. This is energy conservation. Internal energy depends only on the state; heat and work depend on the path.
Ex: 100 J of heat goes in and the gas does 30 J of work. $\Delta U = 70$ J.
## Processes
Isothermal: temperature constant, so for an ideal gas $\Delta U = 0$ and $PV$ is constant. It must be slow. Adiabatic: no heat is exchanged, and $PV^\gamma$ is constant. It is fast or insulated. Isochoric: volume constant, so no work. Isobaric: pressure constant, $W = P\Delta V$. In a cyclic process $\Delta U = 0$, so net heat = net work.
Pic: On a P–V graph, draw two curves falling from the same point. The steeper one is adiabatic. The area under a curve is the work done. For a loop, the work is the area inside.
Ex: A cycle pump gets hot because the air is compressed quickly (adiabatic) and work turns into internal energy.
## Second law
Heat does not flow by itself from cold to hot, and no engine can turn all its heat into work. A reversible process can be traced back exactly, without leaving any change; it is an ideal, very slow process with no friction. Real processes are irreversible.
# 12
## The gas picture
A gas has a huge number of tiny molecules moving in all directions. We assume they are small compared with the space between them, that they do not pull each other, and that collisions are elastic. Pressure comes from their hits on the walls: $P = \frac13nm\overline{v^2}$, where $n$ is molecules per unit volume.
The ideal gas equation is $PV = \mu RT = Nk_BT$.
## Meaning of temperature
The average kinetic energy of a molecule is $\frac32k_BT$. So temperature is a measure of molecular motion. At the same temperature, all gases have the same average kinetic energy, but lighter molecules move faster: $v_{rms} = \sqrt{\frac{3RT}M}$.
Ex: Hydrogen (M = 2) moves 4 times as fast as oxygen (M = 32) at the same temperature.
Pic: Picture a box with bouncing balls. Heating makes them bounce faster and hit the walls harder and more often. Shrinking the box makes hits more frequent.
## Degrees of freedom
These are independent ways to hold energy. Each gets $\frac12k_BT$ on average (equipartition). Monatomic gas: 3, so $C_v = \frac32R$. Rigid diatomic gas: 5, so $C_v = \frac52R$. In every case $C_p - C_v = R$, and $\gamma = \frac{C_p}{C_v}$ is $\frac53$ and $\frac75$.
## Mean free path
It is the average distance between two collisions: $l = \frac1{\sqrt2n\pi d^2}$. It is shorter in a denser gas. This is why the smell of perfume takes time to cross a room though molecules move at hundreds of metres per second.
# 13
## Periodic and simple harmonic motion
Motion that repeats is periodic. It is simple harmonic (SHM) when the restoring force is proportional to the displacement and points back to the centre: $F = -kx$. Then $a = -\omega^2x$.
The position is $x = A\cos(\omega t + \phi)$. $A$ is the amplitude and $\phi$ the starting phase. $T = \frac{2\pi}\omega$.
Pic: A ball moves steadily on a circle while a lamp shines from the side. Its shadow on a wall moves in SHM.
## Speed and acceleration
$v = \omega\sqrt{A^2 - x^2}$. Speed is greatest at the centre ($A\omega$) and zero at the ends. Acceleration is zero at the centre and greatest at the ends ($A\omega^2$).
## Spring and pendulum
Spring: $T = 2\pi\sqrt{\frac mk}$. It does not depend on amplitude or on gravity. Pendulum: $T = 2\pi\sqrt{\frac lg}$ for small swings. It does not depend on the mass.
Ex: A pendulum clock taken to a mountain runs slow, because $g$ is smaller there and $T$ is longer.
Ex: A 0.5 kg mass on a spring with $k = 200$ N/m: $\omega = \sqrt{400} = 20$ rad/s and $T \approx 0.31$ s.
## Energy
Kinetic energy $= \frac12k(A^2 - x^2)$ and potential energy $= \frac12kx^2$. Their sum, $\frac12kA^2$, is constant. At $x = \frac A{\sqrt2}$ they are equal. Each energy goes up and down twice in one swing.
# 14
## Kinds of waves
A wave carries energy, not matter. In a transverse wave the particles move across the direction of travel, as on a string. In a longitudinal wave they move along it, as in sound. $v = f\lambda$.
On a string $v = \sqrt{\frac T\mu}$. In a gas $v = \sqrt{\frac{\gamma P}\rho}$, so sound is faster in warm air and does not depend on pressure at a fixed temperature.
## Progressive wave
$y = A\sin(kx - \omega t)$ travels to the right, with $k = \frac{2\pi}\lambda$ and $\omega = 2\pi f$. A plus sign means it travels to the left.
Ex: In $y = 0.02\sin(10x - 200t)$, $v = \frac\omega k = 20$ m/s.
## Superposition and reflection
When waves meet, displacements add. A wave reflected from a fixed end is turned upside down (phase change $\pi$); from a free end it is not.
## Standing waves
Two equal waves in opposite directions make a pattern that does not travel. Nodes stay still, and antinodes move most. Neighbouring nodes are $\frac\lambda2$ apart. String fixed at both ends, and open pipe: $f_n = \frac{nv}{2L}$, all harmonics. Pipe closed at one end: $f = \frac{v}{4L}$ and only odd harmonics.
Pic: For a string, draw one loop, then two loops, then three between the same two pegs. These are the first, second and third harmonics.
Ex: A closed pipe 0.85 m long with $v = 340$ m/s has a lowest note of $\frac{340}{3.4} = 100$ Hz.
## Beats
Two close frequencies give a sound that grows and fades. Beats per second $= |f_1 - f_2|$. Musicians tune by making the beats vanish.
`);
