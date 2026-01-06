import projectsData from "../mockData/projects.json";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const projectService = {
  getAll: async () => {
    await delay(300);
    return [...projectsData];
  },

  getById: async (id) => {
    await delay(250);
    const project = projectsData.find((p) => p.Id === parseInt(id));
    if (!project) {
      throw new Error("Project not found");
    }
    return { ...project };
  },

  getFeatured: async () => {
    await delay(300);
    return projectsData.filter((p) => p.featured);
  }
};

export default projectService;