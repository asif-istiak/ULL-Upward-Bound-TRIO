// Course examples are adapted for high school exploration. Project data are illustrative.
const programs="https://engineering.louisiana.edu/programs/undergraduate-programs";
const fields=[
{
id:"mechanical",name:"Mechanical",short:"Machines, motion and flight",hook:"How do you soften a landing?",
intro:"Mechanical engineers design moving systems, from aircraft landing gear to the thrusters of an underwater robot. They test how forces, materials and energy change the way a machine behaves.",
career:"A mechanical design engineer might test a shock absorber. An aerospace engineer might compare how landing gear handles different touchdown speeds.",
campus:"Start with Mechanical Engineering. The MCHE 101 Scrambler project challenges a team to move a fragile payload and stop it intact. UL Lafayette has announced an Aerospace Engineering concentration within this major for fall 2027.",
url:"https://louisiana.edu/news/ul-lafayette-expands-space-focused-academic-programs-aerospace-and-computing",link:"Read the aerospace announcement",ask:"How do students test a vehicle before a competition?",
topics:[
["Momentum and impulse","Momentum is mass times velocity. An impulse changes momentum. If the same cart takes twice as long to stop from the same speed, its average net stopping force is halved.","p = mv   •   Δp = average net force × Δt"],
["Heat and energy","A heat engine turns part of a heat input into work. If 200 J enter and the engine delivers 60 J of work in one cycle, its efficiency is 30%. The rest leaves as heat. An ideal Carnot engine sets an upper limit using absolute temperatures.","Efficiency = work out ÷ heat in"],
["Fluid mechanics","A sealed float pushes water aside. The displaced water’s weight equals the buoyant force. In steady flow through a full pipe, narrowing the passage increases water speed when the volume flow rate stays constant.","Volume flow rate = area × mean speed"],
["Materials and stress","An axial load spread over a larger cross section produces less average stress. Stress divided by elastic strain gives Young’s modulus in the linear region. Yield marks the onset of permanent deformation.","Stress = force ÷ area"],
["Machine design","Gears trade speed for turning force, or torque. A 15-tooth driver turning a 45-tooth gear reduces speed to a third. Ignoring losses, it triples torque.","Output rpm = input rpm × driver teeth ÷ driven teeth"],
["Robotics","A sensor measures, a controller decides and an actuator moves. On a remotely operated vehicle (ROV), the operator can close this loop by watching a camera and adjusting the controls.","Wheel speed = π × diameter × rpm ÷ 60"]],
project:["Give a cart a softer stop","25 min","Small toy car, cardboard ramp, paper, tape, ruler and a box","Design a paper bumper that stops a toy car without a hard impact. Work on the floor with a clear path.","Make a low ramp and tape a box beyond its end. Mark one release point.|Fold a paper bumper for the front of the car. Release without pushing. Measure how far the bumper compresses.|Try an accordion fold using the same amount of paper. Run three trials for each design and record compression and rebound.","Which bumper avoided bottoming out most often? Explain why distance alone cannot tell you the peak impact force."],
lab:["Stopping a cart","A 2 kg cart traveling at 3 m/s comes to rest. How much average net force does that take?","Stopping time","s",0.1,1,0.1,0.3,x=>6/x,"N","Average stopping force","6 kg·m/s ÷ stopping time","Double the time. What happens to the force?"]
},
{
id:"electrical",name:"Electrical & Computer",short:"Circuits, signals and code",hook:"What if both switches are on?",
intro:"Electrical engineers work with power and signals. Computer engineers bring circuits and software together. An underwater robot needs both to turn a pilot’s commands into controlled motion.",
career:"A controls engineer tests how a motor responds. An embedded software developer writes the rules that handle two buttons pressed at once.",
campus:"Look at Electrical Engineering and the separate Computer Science major in the College of Sciences. In EECE 140, students use logic gates and truth tables to design digital circuits.",
url:"https://louisiana.edu/majors-minors/computer-science",link:"Explore Computer Science",ask:"Which courses would let me connect the code I write to a motor?",
topics:[
["Current, voltage and power","Current measures the rate of charge flow. Voltage gives energy per charge. For a resistor, voltage equals current times resistance. A 12 V motor drawing 2 A takes 24 W of electrical power.","V = IR   •   P = VI"],
["Binary signals","A bit has two values, 0 and 1. A switch can represent either. Eight bits form a byte. Each additional independent switch doubles the number of combinations.","Number of combinations = 2ⁿ"],
["Boolean algebra","AND requires every condition, OR needs at least one, and NOT inverts. A dot can mean AND, a plus means OR and a prime marks inversion. De Morgan’s rule says that blocking an AND is the same as OR-ing the inverted inputs.","(A · B)′ = A′ + B′"],
["Logic gates and truth tables","A truth table lists the output for every input. For two buttons, test 00, 01, 10 and 11. XOR is true for unequal inputs. A small circle on a gate diagram means inversion.","XOR outputs 0, 1, 1, 0 in that order"],
["Number systems","The four binary places have weights 8, 4, 2 and 1. Binary 1010 is 8 + 2, or ten. Hexadecimal uses A through F for ten through fifteen, so four bits fit in one hex digit.","1101 in binary = 13 in decimal = D in hex"],
["Logic functions","A minterm matches one row of a truth table. Combine the true rows with OR to get a sum of products. A prime means the input is inverted.","XOR = A′B + AB′"],
["Universal gates","NAND reverses AND. NOR reverses OR. Either gate type alone can build any Boolean function. Joining the inputs of a NAND gate creates an inverter.","NAND(A,A) = NOT A"],
["Decoders","An enabled one-hot decoder turns an input code into one active output. A two-bit address chooses one of four lines. Binary 10 activates line 2.","n input bits can address 2ⁿ lines"],
["Multiplexers","A multiplexer, or MUX, connects one selected data input to its output. Two selector bits can choose among four signals, like four cameras sharing one screen.","Selector 01 picks input 1"]],
project:["Program a motor controller","20 min","Paper, pencil and two paper buttons","Build a safe command rule on paper. Forward and reverse together must stop the motor.","Draw four rows for input pairs 00, 01, 10 and 11. Read the first bit as forward and the second as reverse.|Write the expected motor action for each row. Turn your table into an if/else rule.|Have a partner try each combination in a different order. Fix any mismatch and test again.","Why does a simple OR gate fail to handle a conflict? Explain how your rule distinguishes forward from reverse."],
lab:["Power a motor","For a 12 V supply, compare the electrical power a motor draws at different currents.","Current","A",0,5,0.25,2,x=>12*x,"W","Electrical input","12 V × current","Set the current to 1 A, then to 2 A. Does double the power guarantee double the thrust?"]
},
{
id:"civil",name:"Civil",short:"Bridges, rivers and cities",hook:"Can you keep a road from washing away?",
intro:"Civil engineers design the roads, bridges, foundations and water systems communities rely on. Along a Louisiana river, protecting a road may start with understanding how water moves sand.",
career:"A water resources engineer studies flood pathways. A structural engineer checks how a bridge carries traffic, wind and its own weight.",
campus:"Explore Civil Engineering. In the CIVE 101 river model project, teams investigate erosion or sediment transport in a controlled channel. Other course examples include concrete testing and a skyscraper challenge.",
url:programs,link:"Explore engineering majors",ask:"What does the river model tell students about erosion in Louisiana?",
topics:[
["Infrastructure","Transportation engineers plan routes. Structural engineers trace forces through a structure. Geotechnical engineers study the soil and rock beneath it. A bridge needs all three.","Cost estimate = length × cost per unit length"],
["Loads and forces","A bridge’s own weight is a dead load. People and vehicles add live loads. Tension pulls, compression pushes and shear tends to slide adjacent layers past one another.","Weight = mass × 9.81 m/s² near Earth’s surface"],
["Beams, columns and trusses","A beam resists bending, a column usually carries compression and a cable carries tension. A triangular truss resists changes of shape because its side lengths fix its angles.","Uniform load × span = total load"],
["Equilibrium","For a stationary structure, forces and turning moments balance. Sketch the object alone and draw all external forces. A centered 1,200 N load on a weightless simply supported beam gives 600 N at each end.","Moment = force × perpendicular distance"],
["Engineering materials","Concrete works well in compression. Steel reinforcement helps resist tension. Average axial stress measures force per area. For a linear elastic material, divide stress by Young’s modulus to estimate strain.","σ = F/A   •   strain = σ/E"],
["Soil and foundations","A wide footing spreads a load over more ground. Piles can transfer force deeper into soil. Connected spaces in gravel tend to drain well, while some clays swell when wet.","Minimum area = load ÷ allowable pressure"],
["Water and hydraulics","Water at rest creates pressure that increases with depth. Moving water can carry sediment away or deposit it downstream. A fast, narrow stream can carve a new channel.","Gauge pressure = density × gravity × depth"],
["Surveying","Each contour line connects equal elevations. Closely spaced contours suggest a steep slope. Surveyors can use a total station to measure angles and distances or use leveling to find a height change.","New elevation = known elevation + backsight − foresight"]],
project:["Protect a riverbank","30 min","Shallow tray, sand, small stones, cup, ruler and water","Keep a model road at least 3 cm from a retreating riverbank. Keep electronics away and catch all runoff.","Shape a channel in damp sand. Mark the road and record its distance from the bank.|Pour one cup upstream over 20 seconds. Measure how far the bank retreats. Reset the sand.|Place stones along the bend. Repeat with the same slope, time and volume. Repeat each version three times.","Compare average retreat. Did the stones move the erosion somewhere else? Draw where you would inspect next."],
lab:["Share a bridge load","Slide a 1,200 N load along a 6 m simply supported beam. Ignore the beam’s own weight.","Distance from left support","m",0,6,0.25,3,x=>1200*x/6,"N","Right support reaction","1,200 N × position ÷ 6 m","The left support carries the remaining load. Where must you place the load to split it equally?"]
},
];
