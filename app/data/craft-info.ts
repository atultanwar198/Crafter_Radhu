export type CraftGuide = {
  time: string;
  difficulty: string;
  materials: string[];
  tools: string[];
  steps: { title: string; description: string }[];
  tip: string;
};

export const craftGuides: Record<string, CraftGuide> = {
  "sunshine-wall-hanging": {
    time: "About 1–2 hours",
    difficulty: "Easy",
    materials: ["Colorful cardstock or felt", "Cotton cord or ribbon", "Wooden dowel", "Buttons or beads", "Craft glue"],
    tools: ["Scissors", "Pencil", "Ruler", "Hole punch"],
    steps: [
      { title: "Plan the sunshine", description: "Sketch a simple sun, petals, and leaves on scrap paper. Pick a small color palette before cutting." },
      { title: "Cut and layer", description: "Cut out the shapes, then layer smaller pieces over larger ones to give the design a little depth." },
      { title: "Add the details", description: "Glue on buttons, beads, or hand-drawn accents. Let the glue dry fully before assembling." },
      { title: "Hang it up", description: "Tie the cord to both ends of the dowel, attach your decorations, and check that everything hangs evenly." },
    ],
    tip: "Try the arrangement on the table before gluing so you can adjust the colors and spacing.",
  },
  "laddu-gopal-festive-outfit": {
    time: "About 2–3 hours",
    difficulty: "Intermediate",
    materials: ["Soft, lightweight fabric", "Decorative trim or lace", "Embroidery thread", "Small beads or sequins", "Matching sewing thread"],
    tools: ["Fabric scissors", "Needle", "Measuring tape", "Fabric chalk", "Pins"],
    steps: [
      { title: "Measure and plan", description: "Measure the intended outfit carefully and sketch the pieces, allowing a little extra room for hems and seams." },
      { title: "Cut the fabric", description: "Fold the fabric with its right sides together, mark the pattern, and cut each piece slowly and accurately." },
      { title: "Sew the shape", description: "Join the pieces with small, even stitches, then finish the edges so the fabric is comfortable and neat." },
      { title: "Decorate gently", description: "Add trim and lightweight embellishments, securing every detail firmly and checking that no sharp edges remain." },
    ],
    tip: "Test the fit with a paper mock-up first. Keep embellishments securely attached and appropriate to the final use.",
  },
  "paper-garden-bouquet": {
    time: "About 1–2 hours",
    difficulty: "Easy",
    materials: ["Colored craft paper", "Green paper for stems and leaves", "Floral wire or paper straws", "Craft glue", "Floral tape"],
    tools: ["Scissors", "Pencil", "Ruler", "Bone folder or blunt scoring tool"],
    steps: [
      { title: "Make petal shapes", description: "Draw a few petal sizes on paper and cut several layers for each flower." },
      { title: "Shape the blooms", description: "Curl the petal edges gently around a pencil, then layer and glue the petals around a small center." },
      { title: "Build the stems", description: "Wrap floral wire or a paper straw with green paper or floral tape. Add a few cut leaves." },
      { title: "Arrange the bouquet", description: "Group the flowers at different heights and tie or wrap the stems together." },
    ],
    tip: "Mix two or three paper shades in each flower for a soft, layered look.",
  },
  "clay-friend-miniatures": {
    time: "About 2–3 hours, plus drying",
    difficulty: "Easy",
    materials: ["Air-dry clay", "Acrylic paints", "Clear water-based sealer", "Small amount of water"],
    tools: ["Modeling tool or toothpick", "Soft paintbrushes", "Work mat", "Small cup for water"],
    steps: [
      { title: "Condition the clay", description: "Knead a small piece until it feels smooth and workable. Keep unused clay covered so it does not dry out." },
      { title: "Shape a character", description: "Form the main body, then add simple ears, arms, or other features. Smooth joins with a lightly damp fingertip." },
      { title: "Let it dry", description: "Leave the figure on a flat surface and allow it to dry completely, following the clay package directions." },
      { title: "Paint and seal", description: "Add a few cheerful details with acrylic paint. Once dry, apply a thin coat of water-based sealer if desired." },
    ],
    tip: "Make details slightly larger than you think you need; tiny parts can be fragile once dry.",
  },
  "window-full-of-color": {
    time: "About 1–2 hours, plus drying",
    difficulty: "Beginner",
    materials: ["Canvas or thick watercolor paper", "Acrylic or gouache paints", "Water", "Optional painter’s tape"],
    tools: ["Paintbrushes in a few sizes", "Palette", "Pencil", "Water jar", "Paper towel"],
    steps: [
      { title: "Sketch the scene", description: "Lightly draw a simple window shape and decide where the main blocks of color will go." },
      { title: "Paint the background", description: "Block in the larger areas first, such as the wall, sky, or view beyond the window." },
      { title: "Add the details", description: "Use a smaller brush for the window frame, plants, and little highlights. Let one layer dry before adding another." },
      { title: "Finish and dry", description: "Clean up the edges, add any final touches, then leave the painting flat until fully dry." },
    ],
    tip: "Limit your first version to a few colors; repeating them across the scene helps it feel cohesive.",
  },
  "wear-your-art-accessories": {
    time: "About 1–2 hours",
    difficulty: "Easy",
    materials: ["Felt or sturdy fabric", "Embroidery thread", "Beads or buttons", "Accessory finding or pin back", "Fabric glue (optional)"],
    tools: ["Needle", "Scissors", "Pencil or fabric marker", "Small pliers if using findings"],
    steps: [
      { title: "Choose a design", description: "Draw a small, bold motif that will read clearly at accessory size. Keep the shape simple." },
      { title: "Cut and decorate", description: "Cut two matching fabric pieces. Embroider or stitch the decoration onto the front piece." },
      { title: "Join the layers", description: "Place the pieces together and sew around the edge, leaving a small opening if you want a lightly padded piece." },
      { title: "Attach the finding", description: "Secure the pin, clip, or backing firmly. Check that it sits flat and that all thread ends are tucked away." },
    ],
    tip: "Use washable, colorfast materials if the accessory may be handled often, and secure small parts carefully.",
  },
  "festive-paper-lantern": {
    time: "About 45–60 minutes",
    difficulty: "Easy",
    materials: ["Two sheets of colored paper", "Glue stick or double-sided tape", "Ribbon or paper handle", "Optional tissue paper"],
    tools: ["Scissors", "Ruler", "Pencil", "Hole punch"],
    steps: [
      { title: "Prepare the paper", description: "Cut a narrow strip from one sheet for the handle. Fold the other sheet in half lengthwise." },
      { title: "Cut the slits", description: "Starting at the folded edge, cut parallel lines toward the open edge, stopping before the edge." },
      { title: "Shape the lantern", description: "Open the paper, curve it into a cylinder, and join the short edges with tape or glue." },
      { title: "Add the handle", description: "Attach the paper strip across the top. Use the lantern as a decoration only; keep it away from flames and heat." },
    ],
    tip: "Use battery-powered lights nearby rather than placing candles or hot bulbs inside a paper lantern.",
  },
  "little-floral-keepsake": {
    time: "About 1–2 hours, plus drying",
    difficulty: "Easy",
    materials: ["Small wood or papier-mâché base", "Acrylic paint", "Paper or fabric flowers", "Craft glue", "Water-based sealer (optional)"],
    tools: ["Paintbrushes", "Scissors", "Pencil", "Palette", "Fine-tip marker"],
    steps: [
      { title: "Prepare the base", description: "Wipe the surface clean and apply a thin base coat. Let it dry before adding color." },
      { title: "Choose a layout", description: "Arrange the flowers and leaves on the unpainted surface first to find a balanced composition." },
      { title: "Paint and attach", description: "Add a simple painted background, then glue down the floral pieces once the paint has dried." },
      { title: "Add finishing details", description: "Draw small accents or a border, then allow the whole piece to dry before displaying it." },
    ],
    tip: "Keep one area of the design simple so the floral details have room to stand out.",
  },
};
