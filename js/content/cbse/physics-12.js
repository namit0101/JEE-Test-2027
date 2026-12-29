import { r, ch, unit, course, source } from './make.js';
export default course({
  subject: 'physics', class_level: 12, total: 70, source: source('SecPart2/Physics_SecP2_2026-27.pdf'),
  marks: [['Units I and II', 16], ['Units III and IV', 17], ['Units V and VI', 18], ['Units VII and VIII', 12], ['Unit IX', 7]],
  formative: [],
  units: [
    unit('Electrostatics',
      ch('Electric Charges and Fields', r`charge and its conservation; Coulomb's law; superposition; electric field and field lines; electric dipole; flux and Gauss's theorem with applications`, r`
Charge is conserved and comes in whole multiples of e.
Force between point charges acts along the line joining them. With many charges, add the forces as vectors.
Field lines start on positive and end on negative charges. They never cross, and never form closed loops.
A dipole in a uniform field feels no net force but does feel a torque that turns it along the field.
Gauss's theorem: total flux through a closed surface depends only on the charge inside it.
Choose a Gaussian surface that matches the symmetry: a cylinder for a wire, a sphere for a shell.
Inside a uniformly charged thin shell the field is zero.`, r`
Coulomb's law :: $F=\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r^2}$
Field of a point charge :: $E=\frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}$
Short dipole: on the axis, on the equator :: $E=\frac{1}{4\pi\varepsilon_0}\frac{2p}{r^3},\quad E=\frac{1}{4\pi\varepsilon_0}\frac{p}{r^3}$
Torque on a dipole :: $\vec{\tau}=\vec{p}\times\vec{E}$
Gauss's theorem :: $\oint\vec{E}\cdot d\vec{S}=\frac{q}{\varepsilon_0}$
Long wire, large sheet :: $E=\frac{\lambda}{2\pi\varepsilon_0r},\quad E=\frac{\sigma}{2\varepsilon_0}$`),
      ch('Electrostatic Potential and Capacitance', r`potential of a charge, dipole and system; equipotential surfaces; potential energy; conductors and dielectrics; capacitors in series and parallel; effect of a dielectric; stored energy`, r`
Potential is the work done per unit charge to bring a test charge from infinity. It is a scalar, so potentials simply add.
Field lines are perpendicular to equipotential surfaces, and point towards lower potential.
Inside a conductor at rest the field is zero and the potential is the same everywhere.
A dielectric between the plates raises the capacitance K times.
Battery still connected: voltage stays the same. Battery removed: charge stays the same. Decide this first in dielectric questions.
In series the charge on each capacitor is equal; in parallel the voltage is equal.`, r`
Potential of a point charge :: $V=\frac{1}{4\pi\varepsilon_0}\frac{q}{r}$
Field from potential :: $E=-\frac{dV}{dr}$
Energy of a dipole :: $U=-\vec{p}\cdot\vec{E}$
Parallel plates :: $C=\frac{K\varepsilon_0A}{d}$
Series and parallel :: $\frac{1}{C_s}=\sum\frac{1}{C_i},\quad C_p=\sum C_i$
Stored energy :: $U=\frac{1}{2}CV^2=\frac{Q^2}{2C}$`)),
    unit('Current Electricity', ch('Current Electricity', r`drift velocity and mobility; Ohm's law and V-I graphs; resistivity and temperature; energy and power; internal resistance and emf; cells in series and parallel; Kirchhoff's rules; Wheatstone bridge`, r`
Electrons drift slowly, but the field spreads almost at once, so a lamp lights immediately.
Resistivity of metals rises with temperature; that of semiconductors falls.
Ohm's law is not true for every device. A diode has a curved V-I graph.
The terminal voltage of a cell is less than its emf when it supplies current, and more when it is being charged.
Junction rule: current in = current out (charge is conserved). Loop rule: voltage changes round a loop add to zero (energy is conserved).
A Wheatstone bridge is balanced when no current flows through the galvanometer.`, r`
Drift and current :: $I=neAv_d,\quad v_d=\frac{eE\tau}{m}$
Resistivity and temperature :: $\rho_T=\rho_0\left[1+\alpha(T-T_0)\right]$
Terminal voltage :: $V=\varepsilon-Ir$
Cells in series, n equal :: $I=\frac{n\varepsilon}{R+nr}$
Power :: $P=VI=I^2R=\frac{V^2}{R}$
Balanced bridge :: $\frac{R_1}{R_2}=\frac{R_3}{R_4}$`)),
    unit('Magnetic Effects of Current and Magnetism',
      ch('Moving Charges and Magnetism', r`Oersted's experiment; Biot-Savart law and circular loop; Ampere's law and long wire; solenoid; force on a charge and on a wire; parallel currents; torque on a loop; moving coil galvanometer`, r`
A moving charge or a current makes a magnetic field.
The magnetic force is perpendicular to the velocity, so it does no work and does not change the speed.
A charge moving at right angles to a uniform field goes in a circle; at another angle, in a helix.
Parallel wires with currents in the same direction attract; in opposite directions they repel.
A current loop behaves like a magnetic dipole.
A galvanometer becomes an ammeter with a small resistance (shunt) in parallel, and a voltmeter with a large resistance in series.`, r`
Force on a charge :: $\vec{F}=q(\vec{E}+\vec{v}\times\vec{B})$
Radius and period :: $r=\frac{mv}{qB},\quad T=\frac{2\pi m}{qB}$
Long wire, centre of N-turn loop :: $B=\frac{\mu_0I}{2\pi r},\quad B=\frac{\mu_0NI}{2R}$
Long solenoid :: $B=\mu_0nI$
Force on a wire :: $\vec{F}=I\vec{l}\times\vec{B}$
Force per length, parallel wires :: $\frac{F}{l}=\frac{\mu_0I_1I_2}{2\pi d}$
Torque on a loop :: $\tau=NIAB\sin\theta$`),
      ch('Magnetism and Matter', r`bar magnet and its field; torque on a magnet; dia-, para- and ferromagnetic materials; magnetisation; effect of temperature`, r`
A bar magnet behaves like a solenoid. Magnetic field lines are closed loops, because single magnetic poles have not been found.
Diamagnetic materials (copper, bismuth, water) are weakly repelled. Their susceptibility is small and negative.
Paramagnetic materials (aluminium, sodium, oxygen) are weakly attracted. Susceptibility is small and positive.
Ferromagnetic materials (iron, cobalt, nickel) are strongly attracted because their domains line up.
Heating reduces paramagnetism. Above its Curie temperature a ferromagnet becomes paramagnetic.
Diamagnetism hardly depends on temperature.`, r`
Short magnet: axis, equator :: $B=\frac{\mu_0}{4\pi}\frac{2m}{r^3},\quad B=\frac{\mu_0}{4\pi}\frac{m}{r^3}$
Torque :: $\vec{\tau}=\vec{m}\times\vec{B}$
Magnetisation :: $M=\chi H,\quad B=\mu_0(H+M)$
Relative permeability :: $\mu_r=1+\chi$`)),
    unit('Electromagnetic Induction and Alternating Currents',
      ch('Electromagnetic Induction', r`Faraday's laws; induced emf and current; Lenz's law; self and mutual induction`, r`
An emf is induced whenever the magnetic flux through a circuit changes.
Flux changes if the field, the area or the angle changes.
Lenz's law: the induced current opposes the change that caused it. This is energy conservation.
Self-induction opposes any change of current in the same coil, so an inductor acts like electrical inertia.
Mutual induction: a changing current in one coil induces an emf in a nearby coil. Transformers use it.`, r`
Flux :: $\Phi=BA\cos\theta$
Faraday's law :: $\varepsilon=-N\frac{d\Phi}{dt}$
Moving rod :: $\varepsilon=Blv$
Self and mutual induction :: $\varepsilon=-L\frac{dI}{dt},\quad \varepsilon_2=-M\frac{dI_1}{dt}$
Long solenoid :: $L=\mu_0n^2Al$
Energy in an inductor :: $U=\frac{1}{2}LI^2$`),
      ch('Alternating Current', r`peak and rms values; reactance and impedance; series LCR circuit with phasors; resonance; power and power factor; wattless current; AC generator; transformer`, r`
Meters and appliance ratings give rms values. The 220 V mains has a peak of about 311 V.
In a resistor, current and voltage are in step. In an inductor the current lags by 90°; in a capacitor it leads by 90°.
A capacitor blocks steady DC; an inductor offers more reactance at high frequency.
At resonance the two reactances cancel, impedance is least and current is greatest. Radios are tuned this way.
A pure inductor or capacitor uses no average power. That current is called wattless.
A transformer works only with AC. Stepping the voltage up steps the current down, which cuts losses in long lines.`, r`
rms values :: $I_{rms}=\frac{I_0}{\sqrt2},\quad V_{rms}=\frac{V_0}{\sqrt2}$
Reactance :: $X_L=\omega L,\quad X_C=\frac{1}{\omega C}$
Impedance :: $Z=\sqrt{R^2+(X_L-X_C)^2}$
Resonance :: $\omega_0=\frac{1}{\sqrt{LC}}$
Average power :: $P=V_{rms}I_{rms}\cos\phi,\quad \cos\phi=\frac{R}{Z}$
Ideal transformer :: $\frac{V_s}{V_p}=\frac{N_s}{N_p}=\frac{I_p}{I_s}$`)),
    unit('Electromagnetic Waves', ch('Electromagnetic Waves', r`displacement current; nature of electromagnetic waves; the spectrum and its uses`, r`
A changing electric field acts like a current (displacement current) and makes a magnetic field. This completes Ampere's law.
Accelerating charges produce electromagnetic waves. They need no medium.
The electric and magnetic fields are perpendicular to each other and to the direction of travel, and are in phase.
In order of rising frequency: radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays.
Uses: radio for broadcasting, microwaves for radar and ovens, infrared for remote controls, ultraviolet for killing germs, X-rays for imaging bones, gamma rays for treating cancer.`, r`
Displacement current :: $i_d=\varepsilon_0\frac{d\Phi_E}{dt}$
Speed in vacuum :: $c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}=\frac{E_0}{B_0}$`)),
    unit('Optics',
      ch('Ray Optics and Optical Instruments', r`mirrors; refraction; total internal reflection and optical fibres; refraction at spherical surfaces; lens maker's formula; power; lenses in contact; prism; microscopes and telescopes`, r`
Total internal reflection needs light going from a denser to a rarer medium at more than the critical angle. Optical fibres use it.
The focal length of a lens changes with the medium around it. In a liquid of the same index, a lens has no effect.
Powers of thin lenses in contact simply add, with signs.
In a prism, at minimum deviation the ray passes symmetrically.
Compound microscope: a short-focus objective makes an enlarged image that the eyepiece magnifies again.
Telescope: the objective has a long focal length and a large opening. Reflecting telescopes avoid colour errors.`, r`
Mirror and lens :: $\frac{1}{v}+\frac{1}{u}=\frac{1}{f},\quad \frac{1}{v}-\frac{1}{u}=\frac{1}{f}$
Critical angle :: $\sin i_c=\frac{1}{n}$
Spherical surface :: $\frac{n_2}{v}-\frac{n_1}{u}=\frac{n_2-n_1}{R}$
Lens maker's formula :: $\frac{1}{f}=(n-1)\left(\frac{1}{R_1}-\frac{1}{R_2}\right)$
Prism :: $n=\frac{\sin\frac{A+D_m}{2}}{\sin\frac{A}{2}}$
Telescope (normal adjustment) :: $m=\frac{f_o}{f_e}$ (size)`),
      ch('Wave Optics', r`Huygens' principle; proof of reflection and refraction laws; interference and Young's experiment; coherent sources; single-slit diffraction`, r`
A wavefront joins points in the same phase. Each point on it acts as a source of new wavelets.
Frequency does not change in refraction; speed and wavelength do.
Steady interference needs coherent sources, which keep a constant phase difference. Two separate lamps are not coherent.
Bright fringe: path difference is a whole number of wavelengths. Dark fringe: an odd number of half wavelengths.
In Young's experiment all fringes have equal width. In single-slit diffraction the central maximum is twice as wide as the others and the brightest.
A narrower slit gives a wider central maximum.`, r`
Bright and dark :: $\Delta=n\lambda,\quad \Delta=\left(n+\frac{1}{2}\right)\lambda$
Fringe width :: $\beta=\frac{\lambda D}{d}$
Single slit minima :: $a\sin\theta=n\lambda$
Width of central maximum :: $\frac{2\lambda D}{a}$`)),
    unit('Dual Nature of Radiation and Matter', ch('Dual Nature of Radiation and Matter', r`photoelectric effect and its study; Einstein's equation; particle nature of light; de Broglie relation`, r`
Light can knock electrons out of a metal, but only above a threshold frequency, however bright the light is.
Brighter light (same frequency) gives more electrons, not faster ones.
Higher frequency gives electrons more kinetic energy and a larger stopping potential.
Emission starts almost at once. Wave theory cannot explain these facts; photons can.
On a graph of stopping potential against frequency, the slope is h/e for every metal.
Moving particles also behave as waves. The wavelength matters only for very light particles such as electrons.`, r`
Photon energy :: $E=h\nu=\frac{hc}{\lambda}$
Einstein's equation :: $K_{max}=h\nu-\phi_0=eV_0$
de Broglie wavelength :: $\lambda=\frac{h}{p}=\frac{h}{mv}$
Electron through V volts :: $\lambda\approx\frac{1.227}{\sqrt{V}}\ \mathrm{nm}$`)),
    unit('Atoms and Nuclei',
      ch('Atoms', r`alpha scattering; Rutherford's model; Bohr model; radius, speed and energy of orbits; hydrogen spectrum`, r`
Most alpha particles passed straight through gold foil, but a few bounced back. So an atom is mostly empty, with a tiny, heavy, positive nucleus.
Rutherford's model could not explain why atoms are stable or why spectra have lines.
Bohr: electrons move in fixed orbits without radiating, their angular momentum is a multiple of h/2π, and light is given out or absorbed in a jump between orbits.
Energy is negative because the electron is bound. Hydrogen needs 13.6 eV to ionise from its lowest level.
Lyman lines (to n = 1) are ultraviolet; Balmer lines (to n = 2) include the visible ones.`, r`
Quantum condition :: $mvr=\frac{nh}{2\pi}$
Radius :: $r_n=0.53\,n^2\ \text{Å}$
Energy :: $E_n=-\frac{13.6}{n^2}\ \mathrm{eV}$
Speed :: $v_n\propto\frac{1}{n}$
Spectral lines :: $\frac{1}{\lambda}=R\left(\frac{1}{n_1^2}-\frac{1}{n_2^2}\right)$`),
      ch('Nuclei', r`composition and size; nuclear force; mass-energy and mass defect; binding energy per nucleon curve; fission and fusion`, r`
Isotopes have the same number of protons. Isobars have the same mass number. Isotones have the same number of neutrons.
All nuclei have nearly the same density.
The nuclear force is strong, short-range and the same between any two nucleons.
A nucleus has less mass than its separate parts. The missing mass is its binding energy.
Binding energy per nucleon peaks near iron (about 8.75 MeV). Splitting heavy nuclei or joining light ones releases energy.
Fission powers nuclear reactors; fusion powers the Sun and needs very high temperature.`, r`
Radius :: $R=R_0A^{1/3},\quad R_0\approx1.2\ \mathrm{fm}$
Mass-energy :: $E=mc^2,\quad 1\ \mathrm{u}\approx931.5\ \mathrm{MeV}$
Mass defect :: $\Delta M=Zm_p+(A-Z)m_n-M$
Binding energy :: $E_b=\Delta M\,c^2$`)),
    unit('Electronic Devices', ch('Semiconductor Electronics: Materials, Devices and Simple Circuits', r`energy bands; intrinsic and extrinsic semiconductors; p-n junction; diode characteristics; diode as rectifier`, r`
In conductors the bands overlap, in insulators the gap is large, and in semiconductors it is small (about 1.1 eV for silicon).
Heating a semiconductor frees more carriers, so its resistance falls.
n-type: doped with a 5-valent element, electrons are the majority. p-type: doped with a 3-valent element, holes are the majority. Both stay electrically neutral.
At a p-n junction, carriers cross and leave a depletion region with a barrier voltage.
Forward bias narrows this region and current flows. Reverse bias widens it and only a tiny current flows.
Because it conducts one way, a diode turns AC into DC. A half-wave rectifier uses one diode; a full-wave rectifier uses both halves of the cycle.`, r`
Intrinsic semiconductor :: $n_e=n_h=n_i$
Doped semiconductor :: $n_en_h=n_i^2$
Output ripple frequency: half-wave, full-wave :: $\nu,\quad 2\nu$`)),
  ],
});
