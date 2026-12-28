# What kind of simulation it is

It is a finite element calculation: every plate and stick is cut into small parts, and the program looks for the position in which all forces are in balance. The joints are springs with a little play. Nothing moves in time: wind and snow are steady forces.

## The building
| | In plain words | For engineers |
|---|---|---|
| Plates | Each plate is a net of flat triangles, about 200 mm wide. They stretch and bend | Shells: in the plane a triangle with drilling freedoms ([Felippa's OPT](https://doi.org/10.1016/S0045-7825(03)00253-6)), for bending the discrete Kirchhoff triangle (DKT). No shear through the thickness |
| Sticks | Each stick is a row of straight parts. They stretch, bend and twist | Euler–Bernoulli beams, 12 degrees of freedom |
| Seams between plates | About every 200 mm, at both faces, a spring in each direction. It does nothing until the play is used up, then it pushes back | Gap springs, linear after contact, different in pull and push. Strength is checked afterwards: root of the sum of squares over pull, slide and out. No yielding |
| Joints between sticks | A spring in each direction, with play. The sticks can turn against each other, unless the building says otherwise | Pinned, with slip |
| Coming to rest | The program tries, sees which joints touch, and tries again, until less than 1 N is out of balance | Newton's method with line search on the total energy. Then repeated with the forces that the moved shape adds (P-Δ, from the geometric stiffness of every triangle and stick), until they stop changing. Small rotations. The finer calculation of the hive does not do this yet |
| A plate that twists away | On a coarse net a thin plate is held at few points, and can twist away alone while the building stands. Then we calculate again with plates that tilt as wholes, and count that plate | When the added forces grow, the P-Δ loop halves its step, down to 1/16. If they still grow, it starts once more with the mean slope of each plate (no P-δ inside plates). If it runs away again, the building falls. The first way calls a post fallen from about 0.95 of its buckling load, the second a tall plate between 1.05 and 1.2 |

## The wood
| | In plain words | For engineers |
|---|---|---|
| Grain in plywood | Half the layers run each way, so a plate is equally stiff both ways, but gives easily when it is pushed out of square | Orthotropic, E equal on both axes, low G. See the numbers below |
| Hollow plates | Two thin faces with webs between. They bend less along the webs than across them | Faces count 90% along the webs and 27% across. Both are guesses |
| Grain in sticks | Only the stiffness along the grain is used. Pressing across the grain is not looked at | E parallel and G of C24. No perpendicular or rolling shear check |
| When it breaks | A piece fails when its stress passes a fixed limit, a joint when its force does. In the calculation nothing breaks: more than 100% means that it would | Linear elastic. For plates the highest 5% of triangles are left out, for sticks bending and normal force are added and Euler buckling is checked |
| Water, time | Not counted | No creep, moisture or load duration factor |

## The ground
| | In plain words | For engineers |
|---|---|---|
| The soil | Does not give way | Rigid. No soil model |
| Standing on it | Feet are springs. They push up strongly | 100 kN/mm for each meter of wall, 200 kN |
| Held down | Yes, we assume an anchor. **Nobody has designed one yet** | After 0.3 mm: 15 kN/mm, 10 kN for each meter of wall |
| Held sideways | Yes, in the same way | 20 kN/mm, 10 kN for each meter of wall |

## The loads
| | In plain words | For engineers |
|---|---|---|
| Weight | Every piece pulls down with its own weight | × 1.35, or × 0.9 in a storm that lifts |
| Skin and insulation | A weight on each square meter of outer wall and roof | 0.35 kN/m² × 1.35, or × 0.9 in a storm that lifts |
| People and furniture | On floors, except in a storm that lifts | 2 kN/m² × 1.5, in a storm × 0.7 |
| Snow all over | Presses straight down on the roof, less where it is steep | 1.2 kN/m² of ground plan × 1.5. From 30° to 60° it falls to nothing |
| Snow on one half | The same snow on one side of the middle, half of it on the other side | Load × 1 and × 0.5, split through the middle of the building |
| Storm that presses | Wind from one of eight sides. It pushes on the wall it meets, pulls on the sides and the back, and air pressure inside pulls the walls in | 0.7 × 1.11 × 1.5 kN/m² × pressure coefficient by angle, inside −0.3. Roof +0.5 toward the wind, −0.4 away. Half the snow comes with it |
| Storm that lifts | The same wind, but it sucks at the roof, and air pressure inside pushes out | Inside +0.2. Roof −1.1 toward the wind, −0.8 away |
| Crooked building | Everything leans a little from the start | Sideways 1/200 of all weight, with the wind |
| Movement | Measured with all these safety factors, so it is larger than on a real day | Total displacement under factored load |
