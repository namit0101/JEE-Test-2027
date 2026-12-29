import { r, ch, unit, course, source } from './make.js';
export default course({
  subject: 'physics', class_level: 11, total: 70, source: source('SecPart2/Physics_SecP2_2026-27.pdf'),
  marks: [['Units I to III', 23], ['Units IV to VI', 17], ['Units VII to IX', 20], ['Unit X', 10]],
  formative: [],
  units: [
    unit('Physical World and Measurement', ch('Units and Measurements', r`SI units, fundamental and derived; significant figures; uncertainty in results; dimensions and dimensional analysis`, r`
SI has seven base units: metre, kilogram, second, ampere, kelvin, mole and candela.
Significant figures are the reliable digits plus the first uncertain one. Leading zeros do not count.
When multiplying or dividing, keep as many significant figures as the least precise value. When adding, keep the fewest decimal places.
Only quantities with the same dimensions can be added or compared.
Dimensional analysis can check an equation, convert units and suggest a relation, but it cannot find pure numbers such as 1/2 or 2π.
Errors in a product or quotient: relative errors add up. A power multiplies the relative error.`, r`
Force :: $[MLT^{-2}]$
Energy or work :: $[ML^2T^{-2}]$
Error when $Z=\frac{A^pB^q}{C^r}$ :: $\frac{\Delta Z}{Z}=p\frac{\Delta A}{A}+q\frac{\Delta B}{B}+r\frac{\Delta C}{C}$`)),
    unit('Kinematics',
      ch('Motion in a Straight Line', r`frame of reference; basic differentiation and integration for motion; average and instantaneous velocity; uniform acceleration; position-time and velocity-time graphs`, r`
Displacement can be zero or negative; distance cannot be negative.
Instantaneous velocity is the slope of the position-time graph. Acceleration is the slope of the velocity-time graph.
The area under a velocity-time graph is the displacement.
The three equations of motion work only when acceleration is constant.
For free fall take a = −g if up is positive. At the highest point the velocity is zero, but the acceleration is still g downwards.`, r`
Velocity and acceleration :: $v=\frac{dx}{dt},\quad a=\frac{dv}{dt}$
Equations of motion :: $v=u+at,\quad s=ut+\frac{1}{2}at^2,\quad v^2=u^2+2as$
Distance in the nth second :: $s_n=u+\frac{a}{2}(2n-1)$`),
      ch('Motion in a Plane', r`vectors, addition and resolution; scalar and vector products; projectile motion; uniform circular motion`, r`
Vectors add by the triangle or parallelogram law. It is usually easier to add their components.
The dot product gives a number; the cross product gives a vector perpendicular to both.
In projectile motion the horizontal velocity stays constant and the vertical motion is free fall. The path is a parabola.
Range is greatest at 45°. Two angles that add to 90° give the same range.
In uniform circular motion the speed is constant but the velocity changes direction, so there is an acceleration towards the centre.`, r`
Dot and cross products :: $\vec{A}\cdot\vec{B}=AB\cos\theta,\quad |\vec{A}\times\vec{B}|=AB\sin\theta$
Time of flight :: $T=\frac{2u\sin\theta}{g}$
Maximum height :: $H=\frac{u^2\sin^2\theta}{2g}$
Range :: $R=\frac{u^2\sin2\theta}{g}$
Centripetal acceleration :: $a_c=\frac{v^2}{r}=\omega^2r$`)),
    unit('Laws of Motion', ch('Laws of Motion', r`Newton's laws; momentum and impulse; conservation of momentum; equilibrium of forces; friction; circular motion on level and banked roads`, r`
First law: a body keeps its state of rest or uniform motion unless a net force acts. Inertia depends on mass.
Second law: net force equals the rate of change of momentum.
Third law: forces come in equal and opposite pairs that act on two different bodies, so they never cancel each other.
If no external force acts, total momentum is conserved.
Static friction adjusts itself up to a maximum. Kinetic friction is a little less than that maximum.
Draw a free-body diagram for each body before writing equations.
Banking a road lets part of the normal force supply the centripetal force.`, r`
Second law :: $\vec{F}=\frac{d\vec{p}}{dt}=m\vec{a}$
Impulse :: $\vec{J}=\vec{F}\Delta t=\Delta\vec{p}$
Friction :: $f_s\le\mu_sN,\quad f_k=\mu_kN$
Safe speed, level road :: $v_{max}=\sqrt{\mu_srg}$
Best speed, banked road :: $v_0=\sqrt{rg\tan\theta}$`)),
    unit('Work, Energy and Power', ch('Work, Energy and Power', r`work by constant and variable forces; work-energy theorem; power; potential energy of a spring; conservative forces; vertical circle; collisions`, r`
Work is done only by the part of the force along the displacement. Force perpendicular to motion does no work.
For a variable force, work is the area under the force-displacement graph.
Work-energy theorem: the net work done on a body equals the change in its kinetic energy.
For a conservative force (gravity, spring), work does not depend on the path. Friction is non-conservative.
Mechanical energy is conserved if only conservative forces do work.
Momentum is conserved in every collision when there is no external force. Kinetic energy is conserved only in elastic ones.`, r`
Work :: $W=\vec{F}\cdot\vec{d}=Fd\cos\theta$
Kinetic and spring energy :: $K=\frac{1}{2}mv^2,\quad U=\frac{1}{2}kx^2$
Power :: $P=\frac{dW}{dt}=\vec{F}\cdot\vec{v}$
Least speed at the bottom of a vertical circle (string) :: $v=\sqrt{5gr}$
Elastic collision in one dimension :: $u_1-u_2=v_2-v_1$`)),
    unit('Motion of System of Particles and Rigid Body', ch('System of Particles and Rotational Motion', r`centre of mass; torque; angular momentum and its conservation; equilibrium of rigid bodies; rotational equations; moment of inertia and radius of gyration`, r`
The centre of mass moves as if all the mass and all the external force were there.
Torque is the turning effect of a force. It is greatest when the force is perpendicular to the arm.
A rigid body is in equilibrium when both the net force and the net torque are zero.
Moment of inertia plays the role of mass in rotation. It depends on how far the mass is from the axis.
If the net external torque is zero, angular momentum is conserved. A skater spins faster when the arms are pulled in.
Every linear equation has a rotational twin: x to θ, v to ω, a to α, m to I, F to τ.`, r`
Centre of mass of two particles :: $x_{cm}=\frac{m_1x_1+m_2x_2}{m_1+m_2}$
Torque :: $\vec{\tau}=\vec{r}\times\vec{F}=I\vec{\alpha}$ (fixed axis)
Angular momentum :: $\vec{L}=\vec{r}\times\vec{p},\quad L=I\omega$
Moment of inertia :: $I=\sum m_ir_i^2=Mk^2$
Ring, disc (axis through centre, perpendicular to plane) :: $MR^2,\quad \frac{1}{2}MR^2$
Rod about centre, solid sphere about diameter :: $\frac{1}{12}ML^2,\quad \frac{2}{5}MR^2$`)),
    unit('Gravitation', ch('Gravitation', r`Kepler's laws; universal law of gravitation; variation of g with height and depth; gravitational potential energy; escape speed; satellites`, r`
Kepler: planets move in ellipses with the Sun at a focus; they sweep equal areas in equal times; T² is proportional to a³.
Gravity always attracts and acts along the line joining the masses.
g decreases both when you go up and when you go down into the Earth. At the centre it is zero.
Gravitational potential energy is negative, because work is needed to separate the bodies.
Escape speed from the Earth is about 11.2 km/s. It does not depend on the mass of the object.
The total energy of an orbiting satellite is negative, which means it is bound.`, r`
Law of gravitation :: $F=\frac{Gm_1m_2}{r^2}$
g at the surface :: $g=\frac{GM}{R^2}$
Small height, and depth :: $g_h\approx g\left(1-\frac{2h}{R}\right),\quad g_d=g\left(1-\frac{d}{R}\right)$
Potential energy :: $U=-\frac{GMm}{r}$
Escape and orbital speed :: $v_e=\sqrt{\frac{2GM}{R}},\quad v_o=\sqrt{\frac{GM}{r}}$
Energy of a satellite :: $E=-\frac{GMm}{2r}$`)),
    unit('Properties of Bulk Matter',
      ch('Mechanical Properties of Solids', r`stress and strain; Hooke's law; Young's, bulk and shear modulus; Poisson's ratio; elastic energy`, r`
Stress is the restoring force per unit area. Strain is the fractional change in size and has no unit.
Hooke's law: for small deformation, stress is proportional to strain.
A larger Young's modulus means a stiffer material. Steel is more elastic than rubber in physics terms.
Beyond the elastic limit the body does not return fully to its old shape.
Shear modulus is about change of shape; bulk modulus is about change of volume.`, r`
Young's modulus :: $Y=\frac{F/A}{\Delta L/L}=\frac{FL}{A\Delta L}$
Bulk modulus :: $B=-\frac{\Delta P}{\Delta V/V}$
Poisson's ratio :: $\sigma=-\frac{\text{lateral strain}}{\text{longitudinal strain}}$
Elastic energy per unit volume :: $u=\frac{1}{2}\times\text{stress}\times\text{strain}$`),
      ch('Mechanical Properties of Fluids', r`pressure in a fluid; Pascal's law; viscosity and Stokes' law; terminal velocity; streamline and turbulent flow; Bernoulli's theorem; surface tension and capillary rise`, r`
Pressure in a liquid at rest depends on depth, not on the shape of the container.
Pascal's law: pressure applied to an enclosed fluid is passed on equally everywhere. Hydraulic lifts and brakes use it.
Viscosity is friction inside a fluid. A falling ball reaches a constant terminal velocity when the forces balance.
In steady flow, a fluid moves faster where the pipe is narrower.
Bernoulli's theorem is energy conservation for a steady, non-viscous, incompressible flow: where speed is higher, pressure is lower (at the same height).
Surface tension makes a liquid surface as small as possible, so drops are round. Water rises in a narrow glass tube; mercury falls.`, r`
Pressure at depth h :: $P=P_a+\rho gh$
Continuity :: $A_1v_1=A_2v_2$
Bernoulli :: $P+\frac{1}{2}\rho v^2+\rho gh=\text{constant}$
Stokes' law and terminal velocity :: $F=6\pi\eta rv,\quad v_t=\frac{2r^2(\rho-\sigma)g}{9\eta}$
Extra pressure: drop, soap bubble :: $\frac{2S}{r},\quad \frac{4S}{r}$
Capillary rise :: $h=\frac{2S\cos\theta}{r\rho g}$`),
      ch('Thermal Properties of Matter', r`temperature and heat; thermal expansion; anomalous expansion of water; specific heat and calorimetry; latent heat; conduction, convection, radiation; Wien's and Stefan's laws`, r`
Heat is energy moving because of a temperature difference. Temperature tells which way it moves.
For small changes the area coefficient is 2α and the volume coefficient is 3α.
Water is densest at about 4 °C, so lakes freeze from the top and life survives below.
During melting or boiling the temperature stays constant while latent heat is absorbed.
Calorimetry: heat lost by hot bodies equals heat gained by cold bodies if none escapes.
Conduction needs contact, convection needs a moving fluid, and radiation needs no medium.
A hotter body radiates much more, and its peak shifts to a shorter wavelength.`, r`
Expansion :: $\Delta L=\alpha L\Delta T,\quad \gamma=3\alpha$
Heat :: $Q=mc\Delta T,\quad Q=mL$
Conduction :: $\frac{Q}{t}=\frac{KA(T_1-T_2)}{L}$
Wien's law :: $\lambda_mT=b$
Stefan's law (black body) :: $E=\sigma T^4$`)),
    unit('Thermodynamics', ch('Thermodynamics', r`thermal equilibrium and zeroth law; heat, work and internal energy; first law; second law; isothermal, adiabatic, reversible, irreversible and cyclic processes`, r`
Zeroth law: two bodies each in thermal equilibrium with a third are in equilibrium with each other. This defines temperature.
First law is energy conservation: heat supplied = rise in internal energy + work done by the gas.
Internal energy depends only on the state. For an ideal gas it depends only on temperature.
Isothermal: temperature constant, so ΔU = 0. Adiabatic: no heat exchange, so expansion cools the gas.
On a P-V graph, work is the area under the curve. An adiabatic curve is steeper than an isothermal one.
Second law: heat does not flow by itself from cold to hot, and no engine turns all its heat into work.`, r`
First law :: $\Delta Q=\Delta U+\Delta W$
Work by a gas :: $W=\int P\,dV$
Isothermal work :: $W=nRT\ln\frac{V_2}{V_1}$
Adiabatic process :: $PV^\gamma=\text{constant},\quad W=\frac{nR(T_1-T_2)}{\gamma-1}$
Molar heats :: $C_P-C_V=R$`)),
    unit('Behaviour of Perfect Gases and Kinetic Theory of Gases', ch('Kinetic Theory', r`equation of state; assumptions and pressure of a gas; meaning of temperature; rms speed; degrees of freedom and equipartition; specific heats; mean free path; Avogadro's number`, r`
Kinetic theory treats a gas as many tiny particles in random motion that collide elastically.
Pressure comes from particles hitting the walls.
Temperature is a measure of the average kinetic energy of the molecules. It is the same for all gases at the same temperature.
Lighter molecules move faster at the same temperature.
Equipartition: each degree of freedom has energy ½kT per molecule. A monatomic gas has 3 and a rigid diatomic gas has 5.
Mean free path is the average distance between collisions. It is longer when the gas is thinner.`, r`
Ideal gas :: $PV=nRT=Nk_BT$
Pressure :: $P=\frac{1}{3}\rho\overline{v^2}$
Average kinetic energy :: $\frac{3}{2}k_BT$
rms speed :: $v_{rms}=\sqrt{\frac{3RT}{M}}$
Ratio of heats, f degrees of freedom :: $\gamma=1+\frac{2}{f}$`)),
    unit('Oscillations and Waves',
      ch('Oscillations', r`periodic motion; simple harmonic motion; phase; loaded spring; energy in SHM; simple pendulum`, r`
In simple harmonic motion the restoring force is proportional to the displacement and points to the mean position.
SHM is the shadow (projection) of uniform circular motion on a diameter.
Speed is greatest at the mean position and zero at the ends. Acceleration is the opposite.
Total energy stays constant and is proportional to the square of the amplitude.
The period of a simple pendulum depends on its length and g, not on the mass or (for small swings) the amplitude.`, r`
Displacement :: $x=A\cos(\omega t+\phi)$
Speed and acceleration :: $v=\omega\sqrt{A^2-x^2},\quad a=-\omega^2x$
Spring :: $T=2\pi\sqrt{\frac{m}{k}}$
Simple pendulum :: $T=2\pi\sqrt{\frac{l}{g}}$
Total energy :: $E=\frac{1}{2}kA^2$`),
      ch('Waves', r`transverse and longitudinal waves; wave speed; progressive wave; superposition; reflection; standing waves in strings and pipes; harmonics; beats`, r`
A wave carries energy, not matter. In transverse waves particles move across the direction of travel; in longitudinal waves, along it.
Sound in air is longitudinal and needs a medium.
Superposition: where waves meet, their displacements add.
A wave reflected from a fixed end is turned upside down (phase change of π); from a free end it is not.
A standing wave has nodes (no motion) and antinodes (most motion). Neighbouring nodes are half a wavelength apart.
A string fixed at both ends and an open pipe have all harmonics. A pipe closed at one end has only odd ones.
Two close frequencies give beats.`, r`
Progressive wave :: $y=a\sin(kx-\omega t+\phi)$
Speed :: $v=\nu\lambda=\frac{\omega}{k}$
Speed on a string :: $v=\sqrt{\frac{T}{\mu}}$
String or open pipe :: $\nu_n=\frac{nv}{2L}$
Closed pipe :: $\nu_n=\frac{(2n-1)v}{4L}$
Beat frequency :: $\nu_{beat}=|\nu_1-\nu_2|$`)),
  ],
});
