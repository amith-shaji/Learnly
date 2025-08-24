import React, { useState } from "react";
import "./Login.css";

const Arts= () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      name: "Paper Plate Animals",
      image: "/paper.jpeg",
      description: "Turn paper plates into your favorite animals!",
      materials: ["Paper plates", "Paint or markers", "Glue", "Scissors", "Googly eyes"],
      steps: [
        "Paint the paper plate in the color of your animal (e.g., yellow for a lion).",
        "Cut out ears, noses, and other features from colored paper.",
        "Glue the features onto the plate.",
        "Add googly eyes for a fun touch!",
      ],
      benefits: [
        "Encourages creativity and imagination.",
        "Improves fine motor skills.",
        "Teaches recycling by reusing paper plates.",
      ],
    },
    {
      id: 2,
      name: "DIY Friendship Bracelets",
      image: "/bracelet.jpeg",
      description: "Make colorful bracelets for your friends!",
      materials: ["Embroidery thread", "Scissors", "Tape"],
      steps: [
        "Cut 3-4 strands of embroidery thread (about 24 inches long).",
        "Tie a knot at one end and tape it to a table.",
        "Braid or knot the threads to create a pattern.",
        "Tie the ends together to finish the bracelet.",
      ],
      benefits: [
        "Improves hand-eye coordination.",
        "Encourages sharing and kindness.",
        "A fun way to express creativity.",
      ],
    },
    {
      id: 3,
      name: "Popsicle Stick Picture Frames",
      image: "/stick.jpg",
      description: "Create a frame for your favorite photos!",
      materials: ["Popsicle sticks", "Glue", "Paint or markers", "Decorations (e.g., stickers, glitter)"],
      steps: [
        "Glue 4 popsicle sticks together to form a square frame.",
        "Paint or decorate the frame with markers, stickers, or glitter.",
        "Let the frame dry completely.",
        "Add a photo and display it proudly!",
      ],
      benefits: [
        "Encourages creativity and personalization.",
        "Teaches basic construction skills.",
        "A great gift for family and friends.",
      ],
    },
    {
      id: 4,
      name: "Homemade Playdough",
      image: "/dough.jpeg",
      description: "Make your own playdough at home!",
      materials: ["Flour", "Salt", "Water", "Food coloring", "Vegetable oil"],
      steps: [
        "Mix 2 cups of flour, 1 cup of salt, and 1 cup of water in a bowl.",
        "Add a few drops of food coloring and 1 tablespoon of vegetable oil.",
        "Knead the mixture until it forms a smooth dough.",
        "Store in an airtight container when not in use.",
      ],
      benefits: [
        "Encourages sensory play.",
        "Teaches basic cooking skills.",
        "A fun and reusable craft.",
      ],
    },
    {
      id: 5,
      name: "Nature Collage",
      image: "/collage.jpeg",
      description: "Use leaves, flowers, and twigs to create art!",
      materials: ["Leaves", "Flowers", "Twigs", "Glue", "Paper or cardboard"],
      steps: [
        "Collect leaves, flowers, and twigs from outside.",
        "Arrange them on a piece of paper or cardboard.",
        "Glue the items in place to create your collage.",
        "Let it dry and display your masterpiece!",
      ],
      benefits: [
        "Encourages exploration of nature.",
        "Teaches creativity and design.",
        "A great way to connect with the outdoors.",
      ],
    },
    {
      id: 6,
      name: "Handprint Art",
      image: "/handprint.jpg",
      description: "Turn your handprints into fun artwork!",
      materials: ["Paint", "Paper", "Markers"],
      steps: [
        "Paint your hand with your favorite color.",
        "Press your hand onto a piece of paper to make a handprint.",
        "Use markers to turn the handprint into an animal, tree, or other design.",
        "Let it dry and display your creation!",
      ],
      benefits: [
        "Encourages creativity and self-expression.",
        "A fun way to make personalized art.",
        "Great for keepsakes and gifts.",
      ],
    },
    {
      id: 7,
      name: "DIY Dreamcatcher",
      image: "/dreamcatcher.jpeg",
      description: "Create a dreamcatcher to catch your dreams!",
      materials: ["Embroidery hoop", "Yarn", "Beads", "Feathers", "Scissors"],
      steps: [
        "Wrap yarn around the embroidery hoop to cover it.",
        "Create a web pattern inside the hoop using more yarn.",
        "Add beads and feathers to decorate the dreamcatcher.",
        "Hang it above your bed to catch your dreams!",
      ],
      benefits: [
        "Teaches patience and focus.",
        "Encourages creativity and design.",
        "A fun and meaningful craft.",
      ],
    },
    {
      id: 8,
      name: "Rock Painting",
      image: "/painting.jpg",
      description: "Turn ordinary rocks into works of art!",
      materials: ["Smooth rocks", "Acrylic paint", "Paintbrushes", "Sealer (optional)"],
      steps: [
        "Clean the rocks and let them dry.",
        "Paint designs, patterns, or pictures on the rocks.",
        "Let the paint dry completely.",
        "Seal the rocks with a clear sealer (optional) to protect your art.",
      ],
      benefits: [
        "Encourages creativity and imagination.",
        "A fun outdoor activity.",
        "Great for making gifts or garden decorations.",
      ],
    },
    {
      id: 9,
      name: "Cardboard Tube Binoculars",
      image: "/binoculars.jpeg",
      description: "Make binoculars for your next adventure!",
      materials: ["Cardboard tubes (e.g., toilet paper rolls)", "Paint", "Glue", "String"],
      steps: [
        "Glue two cardboard tubes together side by side.",
        "Paint the tubes in your favorite colors.",
        "Punch holes on the sides and attach a string to wear them around your neck.",
        "Use your binoculars to explore the world!",
      ],
      benefits: [
        "Encourages imaginative play.",
        "Teaches recycling by reusing cardboard tubes.",
        "A fun and easy craft.",
      ],
    },
    {
      id: 10,
      name: "Sock Puppets",
      image: "/sock.jpg",
      description: "Turn old socks into fun puppets!",
      materials: ["Old socks", "Buttons or googly eyes", "Yarn", "Glue", "Markers"],
      steps: [
        "Place the sock on your hand to see where the eyes and mouth should go.",
        "Glue buttons or googly eyes onto the sock for the eyes.",
        "Use yarn for hair and markers to add details like a nose or mouth.",
        "Put on a puppet show with your creations!",
      ],
      benefits: [
        "Encourages creativity and storytelling.",
        "A great way to reuse old socks.",
        "Fun for group activities and performances.",
      ],
    },
  ];

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  return (
    <div className="container mt-5 content">
      <h1 className="text-center mb-4 display-4 text-primary">Arts and Crafts for Kids</h1>
  
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {projects.map((project) => (
          <div key={project.id} className="col">
            <div className="card h-100 shadow-sm" onClick={() => handleProjectClick(project)} style={{ cursor: "pointer" }}>
              <img
                src={project.image}
                alt={project.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{project.name}</h5>
                <p className="card-text text-muted">{project.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
  
      {/* Modal for Project Details */}
      {selectedProject && (
        <div className="modal fade show" style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title">{selectedProject.name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedProject(null)}
                ></button>
              </div>
              <div className="modal-body">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="img-fluid rounded mb-4"
                  style={{ width: "100%", maxHeight: "300px", objectFit: "cover" }}
                />
                <div className="mb-4">
                  <h5>📝 Description</h5>
                  <p>{selectedProject.description}</p>
                </div>
                <div className="mb-4">
                  <h5>📋 Materials Needed</h5>
                  <ul className="list-group">
                    {selectedProject.materials.map((material, index) => (
                      <li key={index} className="list-group-item">
                        {material}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mb-4">
                  <h5>📋 Steps</h5>
                  <ol className="list-group list-group-numbered">
                    {selectedProject.steps.map((step, index) => (
                      <li key={index} className="list-group-item">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h5>🌟 Benefits</h5>
                  <ul className="list-group">
                    {selectedProject.benefits.map((benefit, index) => (
                      <li key={index} className="list-group-item">
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedProject(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Arts;