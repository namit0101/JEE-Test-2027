import { notes } from './make.js';
export default notes(String.raw`
# 1
## Charge
There are two kinds of charge. Like charges repel and unlike charges attract. Charge is conserved and comes in whole multiples of $e = 1.6 \times 10^{-19}$ C. Rubbing does not create charge; it only moves electrons from one body to the other.
## Coulomb's law and superposition
$F = \frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r^2}$, with $\frac1{4\pi\varepsilon_0} = 9 \times 10^9$. In a medium the force is divided by its dielectric constant. With many charges, find the force from each one and add them as vectors.
Ex: Two charges of 1 μC, 10 cm apart: $F = \frac{9 \times 10^9 \times 10^{-12}}{0.01} = 0.9$ N. Double the distance and the force becomes one fourth.
## Electric field
Field is force per unit positive test charge: $\vec E = \frac{\vec F}q$. Field lines show it: they begin on + and end on −, never cross, and are close together where the field is strong.
Pic: Draw + and − side by side with curved lines from one to the other. Then draw two + charges: the lines bend away and leave an empty spot in the middle where the field is zero.
## Dipole
A dipole is $+q$ and $-q$ a small distance $2a$ apart, with moment $p = 2qa$ from − to +. Far away its field falls as $\frac1{r^3}$. In a uniform field it feels no net force, but a torque $\tau = pE\sin\theta$ that lines it up with the field.
## Gauss's theorem
Flux is the amount of field passing through a surface: $\phi = EA\cos\theta$. For any closed surface, $\phi = \frac{q_{inside}}{\varepsilon_0}$. Outside charges add nothing to the total flux. To find a field, choose a surface where $E$ is constant.
Ex: For a long wire, take a cylinder of radius $r$ and length $l$. $E \times 2\pi rl = \frac{\lambda l}{\varepsilon_0}$, so $E = \frac{\lambda}{2\pi\varepsilon_0r}$.
# 2
## Potential
Potential at a point is the work done per unit charge to bring a small positive charge there from far away. For a point charge $V = \frac{kq}r$. It is a scalar, so for many charges just add the values with their signs.
Field and potential are linked: $E = -\frac{dV}{dr}$. The field points from high to low potential.
Ex: Midway between $+q$ and $-q$ the potential is zero but the field is not. Midway between two equal + charges, the field is zero but the potential is not.
## Equipotential surfaces
All points on one have the same potential, so no work is needed to move a charge on it. The field is always at right angles to it.
Pic: Around a point charge draw circles (equipotentials) and straight lines coming out (field). They cross at 90°, like the rings and spokes of a wheel.
## Conductors
Inside a conductor at rest the field is zero, and all extra charge sits on the surface. The whole conductor is at one potential. A hollow metal box shields what is inside.
Ex: In a thunderstorm a closed car is safer than standing under a tree, because the metal body shields the inside.
## Capacitors
A capacitor stores charge: $C = \frac QV$. For parallel plates $C = \frac{\varepsilon_0A}d$. With a dielectric it becomes $KC$. In parallel $C = C_1 + C_2$; in series $\frac1C = \frac1{C_1} + \frac1{C_2}$. This is the opposite of resistors. Energy $U = \frac12CV^2 = \frac{Q^2}{2C}$.
Ex: A charged capacitor is cut off from the battery and a slab with $K = 2$ is put in. $Q$ is fixed, $C$ doubles, $V$ halves and the energy halves. If the battery stays joined, $V$ is fixed, and both the charge and the energy double.
# 3
## What a current is
Electrons in a metal move randomly at high speed. A field adds a small steady drift: $v_d = \frac{eE\tau}m$, often less than 1 mm/s. Current $I = neAv_d$. A lamp lights at once because the field travels through the whole wire almost at the speed of light.
## Ohm's law
$V = IR$ and $R = \rho\frac lA$. In metals $\rho$ rises with temperature because collisions are more frequent. In semiconductors it falls because more charge carriers are freed. A diode does not follow Ohm's law.
## Cells
A cell has internal resistance $r$. When it gives current, $V = \varepsilon - Ir$. Cells in series add emf and resistance. Identical cells in parallel keep the same emf, but the internal resistance falls.
Ex: A 12 V battery with $r = 1$ Ω feeds 5 Ω. $I = \frac{12}6 = 2$ A and the terminal voltage is 10 V.
## Kirchhoff's rules
Junction rule: the total current into a point equals the total current out. Loop rule: the sum of voltage changes around a closed loop is zero. When you cross a resistor along the current, write $-IR$. When you go through a cell from − to +, write $+\varepsilon$. A negative answer only means the current flows the other way.
Pic: Think of a walk in the hills. You climb at a cell and go down at each resistor. When you return to the start, your height is the same.
## Wheatstone bridge
Four resistors make a diamond with a galvanometer across the middle. No current flows in it when $\frac PQ = \frac RS$. Then the galvanometer arm can be ignored.
Ex: If P = 10, Q = 20 and R = 15 Ω, balance needs S = 30 Ω.
# 4
## Currents make fields
Oersted saw a compass turn near a wire with current. Biot–Savart law gives the field of a small piece: $dB = \frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^2}$. At the centre of a loop, $B = \frac{\mu_0NI}{2R}$.
Ampere's law: $\oint\vec B\cdot d\vec l = \mu_0I$ enclosed. Long wire: $B = \frac{\mu_0I}{2\pi r}$. Long solenoid: $B = \mu_0nI$ inside, and nearly zero outside.
Ex: 1 cm from a wire with 5 A, $B = \frac{2 \times 10^{-7} \times 5}{0.01} = 10^{-4}$ T.
Pic: Grip the wire with your right hand, thumb along the current. Your fingers show the circular field lines.
## Force on a moving charge
$\vec F = q(\vec E + \vec v \times \vec B)$. The magnetic part is always at right angles to the velocity, so it changes the direction but not the speed. A charge entering at 90° moves in a circle: $r = \frac{mv}{qB}$. The time period $\frac{2\pi m}{qB}$ does not depend on speed. At other angles the path is a helix.
## Force on wires
$F = BIl\sin\theta$. Two parallel wires attract if the currents are in the same direction and repel if they are opposite. Force per metre is $\frac{\mu_0I_1I_2}{2\pi d}$.
## Coil and galvanometer
A coil in a field feels torque $\tau = NIAB\sin\theta$. In a moving coil galvanometer, a radial field keeps $\sin\theta = 1$, so the turn is proportional to the current. Add a small resistance in parallel (shunt) to make an ammeter, and a large one in series to make a voltmeter.
Ex: A 50 Ω galvanometer reads full scale at 1 mA. For a 10 V voltmeter, $R = \frac{10}{0.001} - 50 = 9950$ Ω in series.
# 5
## Bar magnet
A bar magnet acts like a solenoid. Its field lines leave the north pole, enter the south pole and close inside. Cutting it gives two smaller magnets: single poles are not found. Gauss's law for magnetism says the net magnetic flux through a closed surface is always zero.
The magnetic field far away on the axis is $\frac{\mu_0}{4\pi}\frac{2m}{r^3}$ and on the equator $\frac{\mu_0}{4\pi}\frac m{r^3}$, just like an electric dipole.
## Magnet in a field
Torque is $\tau = mB\sin\theta$ and energy is $U = -mB\cos\theta$. The energy is lowest when the magnet points along the field, so a compass settles that way.
Ex: To turn a magnet of $m = 2$ A m² from along to against a field of 0.1 T takes $2mB = 0.4$ J.
## Three kinds of material
Diamagnetic: weakly pushed away; susceptibility is small and negative. Examples are bismuth, copper and water. Paramagnetic: weakly attracted; small and positive, as in aluminium and oxygen. Ferromagnetic: strongly attracted; large and positive, as in iron, cobalt and nickel.
Pic: Draw field lines passing a sample. In a diamagnet they bend out and avoid it. In a paramagnet a few more pass in. In a ferromagnet they crowd in.
## Magnetisation and temperature
Magnetisation is magnetic moment per unit volume. $B = \mu_0(H + M)$ and $\mu_r = 1 + \chi$. Heat disturbs the order. For a paramagnet $\chi \propto \frac1T$ (Curie's law). Above its Curie temperature a ferromagnet becomes a paramagnet. Diamagnetism hardly changes with temperature.
Ex: An iron magnet heated red hot stops attracting pins, because it is above its Curie temperature of about 770°C.
# 6
## Faraday's laws
Whenever the magnetic flux $\phi = BA\cos\theta$ through a coil changes, an emf is induced: $\varepsilon = -N\frac{d\phi}{dt}$. You can change the field, the area or the angle. A steady flux, however large, gives nothing.
Ex: Flux through 100 turns falls from 0.02 Wb to 0 in 0.1 s. The emf is $100 \times \frac{0.02}{0.1} = 20$ V.
## Lenz's law
The induced current opposes the change that makes it. That is the minus sign, and it follows from energy conservation: you must do work to get electrical energy.
Pic: Push the north pole of a magnet towards a ring. The near face of the ring becomes a north pole and pushes back. Pull it away: the face becomes a south pole and tries to hold it.
## Moving rod
A rod of length $l$ moving at speed $v$ at right angles to a field has emf $Blv$. If it closes a circuit of resistance $R$, then $I = \frac{Blv}R$, and a drag force $BIl$ acts against the motion.
## Self and mutual induction
A coil opposes changes in its own current: $\varepsilon = -L\frac{dI}{dt}$. $L$ acts like inertia for current. For a long solenoid $L = \mu_0n^2Al$, and the stored energy is $\frac12LI^2$. A changing current in one coil induces an emf in a coil nearby: $\varepsilon_2 = -M\frac{dI_1}{dt}$.
Ex: When a circuit with a large coil is switched off suddenly, a spark jumps at the switch, because the current falls very fast and the emf is large.
# 7
## AC values
$V = V_0\sin\omega t$. The average over a full cycle is zero, so we use the rms value: $V_{rms} = \frac{V_0}{\sqrt2}$. It gives the same heating as a DC of that value. Our 220 V supply has a peak of about 311 V.
## R, L and C
Resistor: voltage and current are in step. Inductor: current lags by 90°, and $X_L = \omega L$. Capacitor: current leads by 90°, and $X_C = \frac1{\omega C}$. An inductor blocks high frequencies; a capacitor blocks DC.
Pic: Draw arrows (phasors) from one point. The $V_R$ arrow points along the current, $V_L$ points up and $V_C$ points down. Subtract $V_C$ from $V_L$, then use Pythagoras with $V_R$.
## Series LCR and resonance
$Z = \sqrt{R^2 + (X_L - X_C)^2}$ and $\tan\phi = \frac{X_L - X_C}R$. When $X_L = X_C$, the impedance is just $R$ and the current is largest: $\omega_0 = \frac1{\sqrt{LC}}$. A radio picks a station this way.
Ex: $R = 3$ Ω, $X_L = 8$ Ω, $X_C = 4$ Ω: $Z = \sqrt{9 + 16} = 5$ Ω and the power factor is $\frac35 = 0.6$.
## Power
$P = V_{rms}I_{rms}\cos\phi$. In a pure inductor or capacitor $\cos\phi = 0$, so the current does no net work: it is wattless.
## Generator and transformer
A coil turning in a field gives $\varepsilon = NBA\omega\sin\omega t$. A transformer changes AC voltage: $\frac{V_s}{V_p} = \frac{N_s}{N_p}$. If voltage goes up, current goes down. Power is sent at high voltage so that the current, and the loss $I^2R$, is small. A transformer does not work on steady DC.
# 8
## The missing current
While a capacitor charges, there is current in the wires but no charge crosses the gap. Maxwell said that the changing electric field in the gap acts like a current: $I_d = \varepsilon_0\frac{d\phi_E}{dt}$. This displacement current equals the current in the wire, and it also makes a magnetic field.
Pic: Draw two plates with a gap. Show arrows of current in both wires, and in the gap draw growing electric field lines. Circle all three with the same magnetic field loops.
## What electromagnetic waves are
A changing electric field makes a magnetic field, and a changing magnetic field makes an electric field. Together they travel as a wave. Oscillating charges are the source. $E$ and $B$ are at right angles to each other and to the direction of travel, and are in step. The waves are transverse and need no medium. $c = \frac1{\sqrt{\mu_0\varepsilon_0}} = 3 \times 10^8$ m/s and $\frac{E_0}{B_0} = c$.
Ex: If $E_0 = 300$ V/m, then $B_0 = \frac{300}{3 \times 10^8} = 10^{-6}$ T.
## The spectrum
From long to short wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Frequency and photon energy rise in the same order.
Radio: broadcasting. Microwave: radar and ovens. Infrared: remote controls and heat lamps. Visible: sight. Ultraviolet: killing germs in water purifiers. X-rays: pictures of bones. Gamma rays: treating cancer.
Ex: A microwave oven works because the wave frequency suits water molecules. They take in energy and warm the food. A dry plate stays cooler.
# 9
## Mirrors and refraction
Use one sign rule: measure from the pole, with distances along the incoming light positive. Mirror: $\frac1v + \frac1u = \frac1f$, $m = -\frac vu$. Snell's law: $n_1\sin i = n_2\sin r$. A tank of depth $d$ looks only $\frac dn$ deep from above.
## Total internal reflection
Light going from a denser to a rarer medium at more than the critical angle is fully reflected: $\sin i_c = \frac1n$. Optical fibres carry light by repeated total reflection. Diamonds sparkle because their critical angle is small, about 24°.
Ex: For glass with $n = 1.5$, $\sin i_c = \frac23$, so $i_c \approx 42^\circ$.
## Lenses
Curved surface: $\frac{n_2}v - \frac{n_1}u = \frac{n_2 - n_1}R$. Lens maker's formula: $\frac1f = (n - 1)\left(\frac1{R_1} - \frac1{R_2}\right)$. Thin lens: $\frac1v - \frac1u = \frac1f$. Power $P = \frac1f$, and powers in contact add. In water a glass lens becomes weaker, because $n$ relative to water is smaller.
Ex: An object 30 cm from a lens with $f = 20$ cm: $\frac1v = \frac1{20} - \frac1{30} = \frac1{60}$. The image is 60 cm away, real, inverted and twice as big.
## Prism
$A + \delta = i + e$. At least deviation, the ray inside is symmetric and $n = \frac{\sin\frac{A + \delta_m}2}{\sin\frac A2}$. For a thin prism $\delta = (n - 1)A$.
## Microscope and telescope
Compound microscope: the objective, with short focal length, makes a real enlarged image; the eyepiece acts as a magnifier. $m \approx \frac L{f_o}\frac D{f_e}$. Telescope: the objective has a long focal length and a large opening. In normal setting $m = \frac{f_o}{f_e}$ and length $= f_o + f_e$. Reflecting telescopes use mirrors, which have no colour error.
Pic: For a telescope draw a big lens on the left and a small one on the right. Parallel rays from a star meet at the common focus between them and leave the eyepiece parallel, at a larger angle.
# 10
## Wavefronts
A wavefront joins points in the same phase. Huygens: every point of a wavefront sends out small wavelets, and the surface touching them all is the next wavefront. Rays are at right angles to wavefronts. This idea explains reflection and refraction and gives $\frac{\sin i}{\sin r} = \frac{v_1}{v_2}$. In a denser medium the speed and wavelength fall, but the frequency stays the same.
Pic: Drop a stone in a pond and draw the rings. Far away, a small part of a ring looks straight: a plane wavefront.
## Interference
Two waves add. Path difference $n\lambda$ gives brightness; $(n + \frac12)\lambda$ gives darkness. The sources must be coherent: same frequency and a fixed phase difference. Two separate bulbs are not coherent, so we split one source into two.
## Young's experiment
Fringe width $\beta = \frac{\lambda D}d$. All fringes are equally wide. They spread if the screen moves away, the slits come closer, or the wavelength is longer.
Ex: $\lambda = 600$ nm, $D = 1$ m, $d = 1$ mm: $\beta = 0.6$ mm. In water ($n = \frac43$) it becomes 0.45 mm.
Intensity: $I = 4I_0\cos^2\frac\phi2$.
## Single-slit diffraction
Light bends round edges and spreads. A slit of width $a$ gives a wide bright centre with weak side bands. Dark bands are at $a\sin\theta = n\lambda$. The width of the central band is $\frac{2\lambda D}a$, twice the others. A narrower slit spreads the light more.
Ex: You hear someone round a corner but cannot see them. Sound has a wavelength near the size of the door, so it bends a lot; light's wavelength is far smaller.
# 11
## The photoelectric effect
Light of high enough frequency knocks electrons out of a metal. Experiments show: the emission is instant; there is a threshold frequency below which nothing happens, however bright the light; the maximum energy depends on frequency, not on brightness; brightness only changes the number of electrons.
The wave picture cannot explain this.
## Einstein's answer
Light comes in packets called photons, each with energy $h\nu$. One photon gives its energy to one electron: $K_{max} = h\nu - \phi_0$. The work function $\phi_0$ is the energy needed to leave the metal. The stopping potential is $eV_0 = K_{max}$.
Ex: Light of 5 eV on a metal of work function 2 eV: $K_{max} = 3$ eV and $V_0 = 3$ V. Light of 1.5 eV frees nothing.
Pic: Plot $V_0$ against $\nu$. It is a straight line. Its slope $\frac he$ is the same for every metal; it meets the frequency axis at the threshold.
## The photon
A photon has energy $h\nu = \frac{hc}\lambda$ and momentum $\frac h\lambda$, moves at $c$, and has no charge. A handy form: $E$ in eV $= \frac{1240}{\lambda\text{ in nm}}$.
## Matter waves
de Broglie said that moving matter has a wavelength: $\lambda = \frac h{mv} = \frac h{\sqrt{2mK}}$. For an electron through $V$ volts, $\lambda = \frac{1.227}{\sqrt V}$ nm.
Ex: For 100 V, $\lambda \approx 0.12$ nm, the size of an atom, so crystals can diffract electrons. A cricket ball has a wavelength far too tiny to notice.
# 12
## Alpha scattering
Most alpha particles went straight through gold foil, some bent, and about 1 in 8000 bounced back. So the atom is mostly empty, with its positive charge and nearly all its mass in a tiny nucleus. At the distance of closest approach all kinetic energy has become potential energy: $d = \frac{2kZe^2}K$.
Pic: Draw a tiny dot in a wide space. Most arrows pass by untouched, a few curve, and the one aimed straight at the dot turns back.
## Trouble with Rutherford's model
A circling electron accelerates, so it should radiate energy, spiral in and give a continuous spectrum. Real atoms are stable and give sharp lines.
## Bohr's model
Electrons stay in certain orbits without radiating. Angular momentum is $\frac{nh}{2\pi}$. Light is given out or taken in only in jumps: $h\nu = E_2 - E_1$.
For hydrogen $r_n = 0.53n^2$ Å, $v_n \propto \frac1n$ and $E_n = -\frac{13.6}{n^2}$ eV. Total energy = −(kinetic energy), and potential energy is twice the total.
Ex: From $n = 3$ to $n = 2$: $E = 13.6\left(\frac14 - \frac19\right) = 1.89$ eV. The wavelength is $\frac{1240}{1.89} \approx 656$ nm, a red line.
## Hydrogen spectrum
$\frac1\lambda = R\left(\frac1{n_1^2} - \frac1{n_2^2}\right)$. Jumps to $n = 1$ make the Lyman series (ultraviolet), to 2 Balmer (visible), to 3 Paschen (infrared). Bohr's model works only for atoms with one electron.
# 13
## Inside the nucleus
A nucleus has Z protons and N neutrons; A = Z + N. Isotopes have the same Z, isobars the same A and isotones the same N. The radius is $R = R_0A^{1/3}$ with $R_0 = 1.2$ fm. So volume is proportional to A, and all nuclei have nearly the same huge density, about $2.3 \times 10^{17}$ kg/m³.
Ex: Nuclei with A = 27 and A = 64 have radii in the ratio 3 : 4.
## Nuclear force
It is the strongest force, but it acts only over a few femtometres. It is the same between any two nucleons, whatever their charge. It attracts, except at very short distances (below about 0.8 fm), where it repels.
## Mass defect and binding energy
A nucleus has less mass than its separate parts. The missing mass $\Delta m$ appears as binding energy: $E_b = \Delta mc^2$. 1 u equals 931.5 MeV.
Ex: For helium-4, $\Delta m = 0.0304$ u, so $E_b \approx 28.3$ MeV, or about 7.1 MeV per nucleon.
## The binding energy curve
Pic: Draw a curve that rises quickly from the left, has a flat top near A = 56 at about 8.75 MeV, and falls slowly to about 7.6 MeV at uranium. The top is where nuclei are most stable.
Moving towards the top releases energy. A heavy nucleus can split (fission): uranium-235 takes in a slow neutron and gives about 200 MeV and more neutrons. Light nuclei can join (fusion), as in the Sun, where hydrogen becomes helium. Fusion needs a very high temperature to overcome the repulsion of the charges.
# 14
## Energy bands
In a solid, atomic levels spread into bands. The valence band holds the bonding electrons, and the conduction band holds free ones. Metals: the bands overlap. Insulators: a wide gap, more than 3 eV. Semiconductors: a small gap, 1.1 eV for silicon and 0.7 eV for germanium. Heat lifts some electrons across, so their conductivity rises with temperature.
Pic: Draw two boxes one above the other. For a metal they touch, for a semiconductor there is a thin gap, and for an insulator a wide gap.
## Doping
A pure semiconductor has equal electrons and holes. Adding a group 15 element such as phosphorus gives extra electrons: n-type. Adding a group 13 element such as boron gives extra holes: p-type. The crystal as a whole stays neutral. In both, $n_en_h = n_i^2$.
## The p–n junction
Where p meets n, electrons and holes diffuse and combine. This leaves a depletion region with no free carriers and a barrier potential (about 0.7 V for Si).
Forward bias (p to +): the barrier falls and current flows. Reverse bias: the barrier rises and only a tiny current flows, until breakdown.
Ex: A silicon diode in series with 100 Ω across 5.7 V in forward bias: $I = \frac{5.7 - 0.7}{100} = 50$ mA.
## Rectifier
A diode passes current one way, so it can change AC to DC. A half-wave rectifier uses one diode and only half of each cycle; the output frequency equals the input. A full-wave rectifier uses both halves; the output frequency is double: 100 Hz from 50 Hz. A capacitor across the load smooths the output.
`);
