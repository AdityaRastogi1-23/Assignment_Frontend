
import { useEffect, useState } from "react";
import API from "../api/api";

const Projects = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [projects, setProjects] = useState([]);
  const [members, setMembers] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

 
  const fetchProjects = async () => {
    try {
      const res = await API.get("/projects");
      setProjects(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  
  const fetchUsers = async () => {
    try {
      const res = await API.get("/users"); 
      setMembers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  
  const createProject = async () => {
    try {
      await API.post("/projects", {
        title,
        description,
      });

      setTitle("");
      setDescription("");
      setShowForm(false);

      fetchProjects(); 
    } catch (error) {
      console.log(error);
    }
  };


  const assignMember = async (projectId, userId) => {
    try {
      await API.post("/projects/add-member", {
        projectId,
        userId,
      });

      fetchProjects(); 
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6">

      <h2 className="text-xl font-semibold mb-4">
        Projects
      </h2>

      
      {user?.role === "admin" && (
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 text-white px-3 py-1 rounded mb-3"
        >
          + Create Project
        </button>
      )}

     
      {showForm && (
        <div className="bg-white p-4 rounded shadow mb-4">

          <input
            className="border p-2 w-full mb-2"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mb-2"
            placeholder="Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            onClick={createProject}
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            Save Project
          </button>

        </div>
      )}

      
      {projects.length === 0 ? (
        <p className="text-gray-500">No projects found</p>
      ) : (
        projects.map((project) => (
          <div
            key={project._id}
            className="bg-white p-4 rounded shadow mb-3"
          >

            <h3 className="font-semibold">
              {project.title}
            </h3>

            <p className="text-sm text-gray-500 mb-2">
              {project.description}
            </p>

            
            {user?.role === "admin" && (
              <select
                onChange={(e) =>
                  assignMember(project._id, e.target.value)
                }
                className="border p-1 mt-2"
              >
                <option>Select Member</option>

                {members.map((m) => (
                  <option key={m._id} value={m._id}>
                    {m.name}
                  </option>
                ))}
              </select>
            )}

          </div>
        ))
      )}

    </div>
  );
};

export default Projects;

